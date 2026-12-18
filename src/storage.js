// 存储层:Cloudflare KV,单 key 整读整写,适合域名数量较少的场景。
// 绑定名兼容 DOMAINS_KV(推荐)与 KV(edgetunnel 风格的简写)。
// 列表统一按到期时间升序、同日期按域名升序。

export const KV_KEY = 'domains:index';

/** 取 KV 绑定:优先 DOMAINS_KV,兼容常见简写 KV */
export function getKV(env) {
  return env.DOMAINS_KV ?? env.KV ?? null;
}

export class KVStorage {
  constructor(kv) {
    this.kv = kv;
  }

  async readAll() {
    const raw = await this.kv.get(KV_KEY, 'json');
    return Array.isArray(raw) ? raw : [];
  }

  async writeAll(records) {
    records.sort((a, b) => a.expiresAt.localeCompare(b.expiresAt) || a.domain.localeCompare(b.domain));
    await this.kv.put(KV_KEY, JSON.stringify(records));
  }

  async list() {
    const records = await this.readAll();
    return records.sort((a, b) => a.expiresAt.localeCompare(b.expiresAt) || a.domain.localeCompare(b.domain));
  }

  async create(input, id, now) {
    const records = await this.readAll();
    const record = { id, ...input, createdAt: now, updatedAt: now };
    records.push(record);
    await this.writeAll(records);
    return record;
  }

  async update(id, input, now) {
    const records = await this.readAll();
    const idx = records.findIndex((r) => r.id === id);
    if (idx === -1) return null;
    const record = {
      ...records[idx],
      ...input,
      id,
      createdAt: records[idx].createdAt,
      updatedAt: now,
    };
    records[idx] = record;
    await this.writeAll(records);
    return record;
  }

  async remove(id) {
    const records = await this.readAll();
    const next = records.filter((r) => r.id !== id);
    if (next.length === records.length) return false;
    await this.writeAll(next);
    return true;
  }
}

export function getStorage(env) {
  return new KVStorage(getKV(env));
}

// ============ 设置(来自环境变量) ============
export function isValidTimezone(tz) {
  if (typeof tz !== 'string' || !tz.trim()) return false;
  try {
    new Intl.DateTimeFormat('en-US', { timeZone: tz });
    return true;
  } catch (e) {
    return false;
  }
}

/** 默认设置:提醒天数取 EXPIRE_WARN_DAYS(默认 90 天),时区取 TIMEZONE(默认 Asia/Shanghai) */
export function getDefaultSettings(env) {
  const timezone = env.TIMEZONE && isValidTimezone(env.TIMEZONE) ? env.TIMEZONE : 'Asia/Shanghai';
  const n = parseInt(env.EXPIRE_WARN_DAYS ?? '90', 10);
  const warnDays = Number.isFinite(n) && n >= 1 && n <= 3650 ? n : 90;
  return { warnDays, timezone };
}
