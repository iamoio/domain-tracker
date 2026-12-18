// 登录页,以及未配置登录账号时的提示页
import { BASE_CSS, ICONS } from './ui.js';

const GLOBE_ICON =
  '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M3 12h18"/><path d="M12 3a14 14 0 0 1 3.6 9 14 14 0 0 1-3.6 9 14 14 0 0 1-3.6-9A14 14 0 0 1 12 3z"/></svg>';

const PAGE_CSS = `
.auth-page {
  min-height: 100vh; min-height: 100dvh; display: grid; place-items: center;
  padding: max(24px, env(safe-area-inset-top)) 16px max(24px, env(safe-area-inset-bottom));
  background: var(--bg-grouped);
}
.auth-card {
  width: 100%; max-width: 360px; padding: 28px 24px 24px;
  background: var(--bg-cell); border: 1px solid var(--border); border-radius: 16px; box-shadow: var(--shadow-card);
}
.setup-card { max-width: 440px; }
.auth-head { text-align: center; margin-bottom: 20px; }
.auth-icon {
  display: grid; place-items: center; width: 52px; height: 52px; margin: 0 auto 12px;
  border-radius: 13px; background: var(--accent); color: #ffffff; box-shadow: var(--shadow-sm);
}
.auth-icon svg { width: 28px; height: 28px; }
.auth-head h1 { font-size: var(--text-title-2); line-height: 28px; font-weight: 600; letter-spacing: -0.015em; color: var(--label); }
.auth-head p { margin-top: 4px; }
.setup-card .auth-head h1 { font-size: var(--text-title-3); line-height: 24px; }
.setup-card .auth-head { margin-bottom: var(--space-4); }
.setup-card p { font-size: var(--text-subhead); line-height: 20px; color: var(--label-2); margin-bottom: 10px; }
.auth-card .btn--block { min-height: 40px; margin-top: 4px; }
.form-alert {
  display: flex; align-items: flex-start; gap: var(--space-2); margin-top: 12px;
  padding: 9px 11px; border-radius: var(--radius-sm);
  background: color-mix(in srgb, var(--red) 12%, var(--bg-cell));
  color: var(--label); font-size: var(--text-footnote); line-height: 17px;
}
.form-alert::before { content: ""; width: 7px; height: 7px; margin-top: 5px; border-radius: 50%; background: var(--red); flex: none; }
.form-alert[hidden] { display: none; }
code { font-family: var(--font-mono); font-size: 0.9em; padding: 1px 5px; border-radius: 5px; background: var(--bg-2); color: var(--label); }
pre { margin: 6px 0 14px; padding: 10px 12px; border-radius: var(--radius-sm); background: var(--bg); border: 1px solid var(--border); font-family: var(--font-mono); font-size: var(--text-footnote); line-height: 1.75; overflow-x: auto; color: var(--label); }
pre code { padding: 0; background: none; border-radius: 0; }
.auth-theme-btn {
  position: fixed; right: max(16px, env(safe-area-inset-right)); bottom: max(16px, env(safe-area-inset-bottom));
  z-index: 10; width: 40px; height: 40px; border-radius: 50%;
  background: var(--bg-cell); border: 1px solid var(--border);
  box-shadow: var(--shadow-sm); color: var(--label-2);
}
.auth-theme-btn:hover { background: var(--bg-2); color: var(--label); }
.auth-theme-btn svg { width: 18px; height: 18px; }
`;

function page(title, body, script = '') {
  return `<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<meta name="color-scheme" content="light dark">
<script>try{var t=localStorage.getItem('dt.theme');if(t==='light'||t==='dark')document.documentElement.dataset.theme=t;}catch(e){}</script>
<title>${title}</title>
<style>${BASE_CSS}${PAGE_CSS}</style>
</head>
<body>
  ${body}
  <button class="icon-btn auth-theme-btn" type="button" id="themeToggle" aria-label="切换深色/浅色模式" title="切换深色/浅色模式">${ICONS.moon}</button>
  <script>
    (function () {
      var btn = document.getElementById('themeToggle');
      var SUN = ${JSON.stringify(ICONS.sun)};
      var MOON = ${JSON.stringify(ICONS.moon)};
      var mq = window.matchMedia('(prefers-color-scheme: dark)');
      function effective() {
        var t = document.documentElement.dataset.theme;
        if (t === 'light' || t === 'dark') return t;
        return mq.matches ? 'dark' : 'light';
      }
      function sync() {
        var dark = effective() === 'dark';
        btn.innerHTML = dark ? SUN : MOON;
        var label = dark ? '切换到浅色模式' : '切换到深色模式';
        btn.setAttribute('aria-label', label);
        btn.setAttribute('title', label);
      }
      btn.addEventListener('click', function () {
        var next = effective() === 'dark' ? 'light' : 'dark';
        document.documentElement.dataset.theme = next;
        try { localStorage.setItem('dt.theme', next); } catch (e) {}
        sync();
      });
      if (mq.addEventListener) mq.addEventListener('change', function () { if (!document.documentElement.dataset.theme) sync(); });
      sync();
    })();
  </script>
  <script>${script}</script>
</body>
</html>`;
}

export function renderLogin() {
  return page('登录 · Domain Tracker', `
  <div class="auth-page">
    <form class="auth-card" id="form">
      <div class="auth-head">
        <span class="auth-icon" aria-hidden="true">${GLOBE_ICON}</span>
        <h1>Domain Tracker</h1>
        <p class="t-subhead t-secondary">登录以管理你的域名</p>
      </div>
      <div class="field"><label class="field-label" for="username">账号</label><input class="input" id="username" name="username" autocomplete="username" placeholder="请输入账号" required></div>
      <div class="field"><label class="field-label" for="password">密码</label><input class="input" id="password" name="password" type="password" autocomplete="current-password" placeholder="请输入密码" required></div>
      <button class="btn btn--prominent btn--block" type="submit" id="loginBtn">登录</button>
      <div class="form-alert" id="loginErr" role="alert" hidden></div>
    </form>
  </div>`, `
  const form = document.getElementById('form');
  const err = document.getElementById('loginErr');
  const btn = document.getElementById('loginBtn');
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    err.hidden = true;
    btn.disabled = true;
    try {
      const res = await fetch('/api/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username: form.username.value.trim(), password: form.password.value }),
      });
      if (res.ok) { location.href = '/'; return; }
      const data = await res.json().catch(() => ({}));
      err.textContent = data.error || '登录失败';
    } catch (e) {
      err.textContent = '网络异常，请稍后重试';
    }
    err.hidden = false;
    btn.disabled = false;
  });`);
}

export function renderKvSetup() {
  return page('未绑定 KV 存储 · Domain Tracker', `
  <div class="auth-page">
    <div class="auth-card setup-card">
      <div class="auth-head">
        <span class="auth-icon" aria-hidden="true">${GLOBE_ICON}</span>
        <h1>未绑定 KV 命名空间</h1>
      </div>
      <p>域名数据保存在 Cloudflare KV,绑定后即可使用。变量名填 <code>DOMAINS_KV</code>(或简写 <code>KV</code>)。</p>
      <p>在 Cloudflare 控制台:Worker(或 Pages)→ 设置 → 绑定 → 添加 → KV 命名空间,变量名填 <code>DOMAINS_KV</code>。</p>
      <pre><code># 用 Wrangler 创建命名空间并把 id 填入 wrangler.toml
npx wrangler kv namespace create DOMAINS_KV</code></pre>
      <p>本地开发由 <code>wrangler dev</code> 自动模拟 KV,无需额外操作。</p>
    </div>
  </div>`);
}

export function renderSetup() {
  return page('未配置登录账号 · Domain Tracker', `
  <div class="auth-page">
    <div class="auth-card setup-card">
      <div class="auth-head">
        <span class="auth-icon" aria-hidden="true">${GLOBE_ICON}</span>
        <h1>未配置登录账号</h1>
      </div>
      <p>设置环境变量 <code>AUTH_USERNAME</code> 和 <code>AUTH_PASSWORD</code> 后重新部署，系统即可使用。</p>
      <pre><code>npx wrangler secret put AUTH_USERNAME
npx wrangler secret put AUTH_PASSWORD</code></pre>
      <p>本地开发请在项目根目录的 <code>.dev.vars</code> 中设置。</p>
    </div>
  </div>`);
}
