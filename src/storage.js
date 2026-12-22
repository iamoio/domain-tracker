// 存储层:Cloudflare KV,每条记录一个 key(domain:<id>),避免单 key
// 整读整写在 KV 最终一致下连续添加互相覆盖丢数据。
// 绑定名兼容 DOMAINS_KV(推荐)与 KV(edgetunnel 风格的简写)。
// 列表统一按到期时间升序、同日期按域名升序。

export const KV_KEY = 'domains:index'; // 旧版单 key,仅用于迁移
export const RECORD_PREFIX = 'domain:';

const recordKey = (id) => RECORD_PREFIX + id;
const byExpiry = (a, b) =>
  String(a.expiresAt || '').localeCompare(String(b.expiresAt || '')) ||
  String(a.domain || '').localeCompare(String(b.domain || ''));

/** 取 KV 绑定:优先 DOMAINS_KV,兼容常见简写 KV */
export function getKV(env) {
  return env.DOMAINS_KV ?? env.KV ?? null;
}

export class KVStorage {
  constructor(kv) {
    this.kv = kv;
  }

  /** 旧数据迁移:domains:index 数组拆为单条 key 后删旧 key。
      已有同 id 单条记录时不覆盖(单条更新)。 */
  async migrateLegacy() {
    const raw = await this.kv.get(KV_KEY, 'json');
    if (!Array.isArray(raw)) return;
    for (const record of raw) {
      if (!record || !record.id) continue;
      const existing = await this.kv.get(recordKey(record.id), 'json');
      if (!existing) await this.kv.put(recordKey(record.id), JSON.stringify(record));
    }
    await this.kv.delete(KV_KEY);
  }

  async list() {
    await this.migrateLegacy();
    const records = [];
    let cursor;
    do {
      const page = await this.kv.list({ prefix: RECORD_PREFIX, cursor });
      for (const key of page.keys) {
        const record = await this.kv.get(key.name, 'json');
        if (record && record.id) records.push(record);
      }
      cursor = page.list_complete ? undefined : page.cursor;
    } while (cursor);
    return records.sort(byExpiry);
  }

  async create(input, id, now) {
    const record = { id, ...input, createdAt: now, updatedAt: now };
    await this.kv.put(recordKey(id), JSON.stringify(record));
    return record;
  }

  async update(id, input, now) {
    await this.migrateLegacy();
    const existing = await this.kv.get(recordKey(id), 'json');
    if (!existing) return null;
    const record = { ...existing, ...input, id, createdAt: existing.createdAt, updatedAt: now };
    await this.kv.put(recordKey(id), JSON.stringify(record));
    return record;
  }

  async remove(id) {
    await this.migrateLegacy();
    const existing = await this.kv.get(recordKey(id), 'json');
    if (!existing) return false;
    await this.kv.delete(recordKey(id));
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
