/*!
 * domain-tracker — 单文件 Cloudflare Worker(由 esbuild 从 src/ 打包成根目录 _worker.js)
 *
 * 账号密码通过环境变量关联,不写死在代码里:
 *   AUTH_USERNAME  登录账号
 *   AUTH_PASSWORD  登录密码(线上请设为 Secret)
 * 本地开发在项目根目录 .dev.vars 中设置;线上在 Worker/Pages 的「设置 → 变量和机密」中设置,
 * 或执行 npx wrangler secret put AUTH_USERNAME / AUTH_PASSWORD。
 * 其他变量: EXPIRE_WARN_DAYS(默认 90)、TIMEZONE;绑定: KV(兼容 DOMAINS_KV)。
 * 兼容简写:只设置 ADMIN 时相当于 AUTH_PASSWORD(账号默认 admin)。
 */

import { getKV, getStorage, getDefaultSettings } from './storage.js';
import { REGISTRARS } from './registrars.js';
import { renderApp } from './ui.js';
import { renderKvSetup, renderLogin, renderSetup } from './login.js';
import {
  SESSION_COOKIE, checkLogin, clearCookie, createSession, getCredentials, readCookie, sessionCookie, verifySession,
} from './auth.js';

// ---------- 工具 ----------
function json(data, status = 200, headers = {}) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { 'Content-Type': 'application/json; charset=utf-8', ...headers },
  });
}

const html = (body, status = 200) =>
  new Response(body, { status, headers: { 'Content-Type': 'text/html; charset=utf-8' } });

const redirect = (to) => new Response(null, { status: 302, headers: { Location: to } });

function nowISO() {
  return new Date().toISOString();
}

// ---------- 请求体校验 ----------
const DOMAIN_RE = /^(?=.{1,253}$)([a-z0-9]([a-z0-9-]{0,61}[a-z0-9])?\.)+[a-z]{2,}$/i;
const DATE_RE = /^\d{4}-\d{2}-\d{2}$/;

function parseInput(body) {
  if (typeof body !== 'object' || body === null) return { ok: false, error: '请求体必须是 JSON 对象' };
  const b = body;
  const domain = String(b.domain ?? '').trim().toLowerCase();
  if (!DOMAIN_RE.test(domain)) return { ok: false, error: '域名格式不正确' };
  const registrar = String(b.registrar ?? '').trim();
  const registrarUrl = String(b.registrarUrl ?? '').trim();
  if (registrarUrl && !/^https?:\/\//i.test(registrarUrl)) return { ok: false, error: '续期地址必须以 http(s):// 开头' };
  const manageUrl = String(b.manageUrl ?? '').trim().slice(0, 500);
  if (manageUrl && !/^https?:\/\//i.test(manageUrl)) return { ok: false, error: '管理地址必须以 http(s):// 开头' };
  const registeredAt = String(b.registeredAt ?? '').trim();
  const expiresAt = String(b.expiresAt ?? '').trim();
  if (!DATE_RE.test(registeredAt) || !DATE_RE.test(expiresAt)) {
    return { ok: false, error: '注册时间/到期时间格式必须为 YYYY-MM-DD' };
  }
  if (expiresAt < registeredAt) return { ok: false, error: '到期时间不能早于注册时间' };
  // 单独提醒天数:0 = 跟随全局,最长 10 年(3650 天)
  const rawWarn = Number(b.warnDays ?? 0);
  const warnDays = Number.isInteger(rawWarn) && rawWarn >= 0 && rawWarn <= 3650 ? rawWarn : 0;
  return {
    ok: true,
    input: {
      domain,
      registrar,
      registrarUrl,
      registeredAt,
      expiresAt,
      notes: String(b.notes ?? '').trim().slice(0, 500),
      manageUrl,
      account: String(b.account ?? '').trim().slice(0, 200),
      password: String(b.password ?? '').slice(0, 200),
      warnDays,
    },
  };
}

// ---------- 主入口 ----------
export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const isApi = url.pathname.startsWith('/api/');

    // 未配置登录账号:不提供任何功能,只提示如何配置
    const cred = getCredentials(env);
    if (!cred) return isApi ? json({ error: '未配置登录账号' }, 503) : html(renderSetup(), 503);

    // 未绑定 KV:给出配置提示,不提供功能
    if (!getKV(env)) {
      return isApi
        ? json({ error: '未绑定 KV 命名空间,请在 Worker 设置 → 绑定 中添加 KV,变量名填 DOMAINS_KV 或 KV' }, 503)
        : html(renderKvSetup(), 503);
    }

    // 登录 / 退出
    if (url.pathname === '/api/login' && request.method === 'POST') {
      const body = (await request.json().catch(() => ({}))) ?? {};
      if (!(await checkLogin(cred, body.username, body.password))) return json({ error: '账号或密码错误' }, 401);
      return json({ ok: true }, 200, { 'Set-Cookie': sessionCookie(await createSession(cred)) });
    }
    if (url.pathname === '/api/logout' && request.method === 'POST') {
      return json({ ok: true }, 200, { 'Set-Cookie': clearCookie() });
    }

    // 登录页:未登录时展示,已登录时跳回管理页
    const loggedIn = await verifySession(cred, readCookie(request, SESSION_COOKIE));
    if (url.pathname === '/login' && request.method === 'GET') {
      return loggedIn ? redirect('/') : html(renderLogin());
    }

    // 会话校验:未登录时页面跳转到登录页,接口返回 401
    if (!loggedIn) {
      return isApi ? json({ error: '未登录' }, 401) : redirect('/login');
    }

    if (url.pathname === '/' && request.method === 'GET') {
      const settings = getDefaultSettings(env);
      return html(renderApp({
        username: cred.username,
        registrars: REGISTRARS,
        warnDays: settings.warnDays,
        timezone: settings.timezone,
      }));
    }

    const storage = getStorage(env);
    try {
      if (url.pathname === '/api/domains' && request.method === 'GET') {
        return json({ domains: await storage.list() });
      }
      if (url.pathname === '/api/domains' && request.method === 'POST') {
        const parsed = parseInput(await request.json().catch(() => null));
        if (!parsed.ok) return json({ error: parsed.error }, 400);
        const record = await storage.create(parsed.input, crypto.randomUUID(), nowISO());
        return json({ domain: record }, 201);
      }
      const idMatch = url.pathname.match(/^\/api\/domains\/([0-9a-f-]{36})$/i);
      if (idMatch && request.method === 'PUT') {
        const parsed = parseInput(await request.json().catch(() => null));
        if (!parsed.ok) return json({ error: parsed.error }, 400);
        const record = await storage.update(idMatch[1], parsed.input, nowISO());
        return record ? json({ domain: record }) : json({ error: '域名不存在' }, 404);
      }
      if (idMatch && request.method === 'DELETE') {
        const removed = await storage.remove(idMatch[1]);
        return removed ? json({ ok: true }) : json({ error: '域名不存在' }, 404);
      }
      return json({ error: 'Not Found' }, 404);
    } catch (err) {
      console.error(err);
      return json({ error: '服务器内部错误,请检查 KV 绑定 DOMAINS_KV 与变量配置' }, 500);
    }
  },
};
