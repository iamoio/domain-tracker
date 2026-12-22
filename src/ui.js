// 管理页面(登录后才能进入):顶部工具栏 + 概览 + 分组列表 + 表单 Sheet。
// 设计遵循 Apple HIG(web-build 轨道):系统语义色与字体栈、分组列表、分段控件、强制对比度与减弱动态效果。
// 布局为固定设计(宽屏居中、窄屏自适应);暗色外观跟随系统。

import { CUSTOM_REGISTRAR } from './registrars.js';

export const BRAND_HTML =
  '<span class="brand-mark" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M3 12h18"/><path d="M12 3a14 14 0 0 1 3.6 9 14 14 0 0 1-3.6 9 14 14 0 0 1-3.6-9A14 14 0 0 1 12 3z"/></svg></span><span class="brand-name">Domain Tracker</span>';

// lucide 风格内联图标(线性图标,线宽与相邻文字匹配)
export const ICONS = {
  user: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><circle cx="12" cy="8" r="4"/><path d="M4 20.5c0-4 3.6-6.5 8-6.5s8 2.5 8 6.5V21H4v-.5z"/></svg>',
  sun: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="4.25" fill="currentColor" stroke="none"/><path d="M12 2v2.2"/><path d="M12 19.8V22"/><path d="M2 12h2.2"/><path d="M19.8 12H22"/><path d="m4.7 4.7 1.6 1.6"/><path d="m17.7 17.7 1.6 1.6"/><path d="m4.7 19.3 1.6-1.6"/><path d="m17.7 6.3 1.6-1.6"/></svg>',
  moon: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79Z"/></svg>',
  sort: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m3 8 4-4 4 4"/><path d="M7 4v16"/><path d="m21 16-4 4-4-4"/><path d="M17 20V4"/></svg>',
  listView: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M8 6h13"/><path d="M8 12h13"/><path d="M8 18h13"/><path d="M3 6h.01"/><path d="M3 12h.01"/><path d="M3 18h.01"/></svg>',
  gridView: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/></svg>',
  check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg>',
  search: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m21 21-4-4"/></svg>',
  plus: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14"/><path d="M12 5v14"/></svg>',
  arrowUpRight: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 17 17 7"/><path d="M8 7h9v9"/></svg>',
  x: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>',
  chevronDown: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>',
  globe: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M3 12h18"/><path d="M12 3a14 14 0 0 1 3.6 9 14 14 0 0 1-3.6 9 14 14 0 0 1-3.6-9A14 14 0 0 1 12 3z"/></svg>',
  eye: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0"/><circle cx="12" cy="12" r="3"/></svg>',
  eyeOff: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10.733 5.076a10.744 10.744 0 0 1 11.205 6.575 1 1 0 0 1 0 .696 10.747 10.747 0 0 1-1.444 2.49"/><path d="M14.084 14.158a3 3 0 0 1-4.242-4.242"/><path d="M17.479 17.499a10.75 10.75 0 0 1-15.417-5.151 1 1 0 0 1 0-.696 10.75 10.75 0 0 1 4.446-5.143"/><path d="m2 2 20 20"/></svg>'
};

// 各页面共用的基础样式:系统语义色令牌、字体刻度、按钮、输入控件、焦点与无障碍
export const BASE_CSS = `
:root {
  color-scheme: light dark;

  /* 背景:暖纸感分组底色 + 卡片面(参考 status.owo.nz) */
  --bg: #f5f4f1; --bg-2: #ebe8e2; --bg-grouped: #f5f4f1; --bg-cell: #fdfcfa; --bg-elevated: #fdfcfa;

  /* 文本 */
  --label: #262523;
  --label-2: #68635c;
  --label-3: #948e85;
  --label-4: rgba(38, 37, 35, 0.12);
  --placeholder: #6f6961;
  --separator: rgba(38, 37, 35, 0.11);
  --border: rgba(38, 37, 35, 0.11);
  --border-strong: rgba(38, 37, 35, 0.22);

  /* 填充 */
  --fill: rgba(38, 37, 35, 0.08);
  --fill-2: rgba(38, 37, 35, 0.05);
  --switch-off: #e6e2dc;
  --segment-selected: #fdfcfa;
  --segment-track: #ebe8e2;

  /* 强调与状态:陶土色 + 自然状态色 */
  --accent: #c8623f;
  --accent-soft: rgba(200, 98, 63, 0.12);
  --accent-fill: #262523;
  --accent-text: #a8462f;
  --primary-ink: #fdfcfa;
  --red: #b84a32;
  --red-text: #b84a32;
  --green: #5f8a52;
  --orange: #8a5f14;
  --gray: #8f8a83;

  /* 圆角与间距 */
  --radius-sm: 8px;
  --radius-md: 10px;
  --radius-lg: 14px;
  --radius-pill: 999px;
  --space-1: 4px; --space-2: 8px; --space-3: 12px; --space-4: 16px;
  --space-5: 20px; --space-6: 24px; --space-8: 32px;

  /* 字体与文字刻度 */
  --font: -apple-system, BlinkMacSystemFont, "SF Pro Text", "PingFang SC", "Segoe UI", Roboto, "Helvetica Neue", "Microsoft YaHei", Arial, sans-serif;
  --font-mono: ui-monospace, "SF Mono", Menlo, Consolas, "Liberation Mono", "PingFang SC", "Microsoft YaHei", monospace;
  --text-large-title: 1.5rem;
  --text-title-2: 1.25rem;
  --text-title-3: 1.0625rem;
  --text-headline: 0.875rem;
  --text-body: 0.875rem;
  --text-subhead: 0.8125rem;
  --text-footnote: 0.75rem;
  --text-caption-1: 0.6875rem;
  --text-caption-2: 0.625rem;

  /* 阴影 */
  --shadow-sm: 0 1px 2px rgba(0, 0, 0, 0.04);
  --shadow-card: 0 1px 2px rgba(0, 0, 0, 0.04), 0 12px 28px -22px rgba(0, 0, 0, 0.18);
  --shadow-pop: 0 10px 30px rgba(0, 0, 0, 0.14);

  /* 动效 */
  --ease-sheet: cubic-bezier(0.32, 0.72, 0, 1);
  --dur-base: 0.35s;
  --dur-fast: 0.15s;
}

@media (prefers-color-scheme: dark) {
  :root:not([data-theme="light"]) {
    --bg: #1a1917; --bg-2: #2f2d2a; --bg-grouped: #1a1917; --bg-cell: #232120; --bg-elevated: #2a2826;
    --label: #f2ece5;
    --label-2: #a8a198;
    --label-3: #7d776f;
    --label-4: rgba(255, 247, 240, 0.14);
    --placeholder: #989187;
    --separator: rgba(255, 247, 240, 0.10);
    --border: rgba(255, 247, 240, 0.10);
    --border-strong: rgba(255, 247, 240, 0.22);
    --fill: rgba(255, 247, 240, 0.09);
    --fill-2: rgba(255, 247, 240, 0.06);
    --switch-off: #39393d;
    --segment-selected: #3b3835;
    --segment-track: rgba(255, 247, 240, 0.07);
    --accent: #e08b6e;
    --accent-soft: rgba(224, 139, 110, 0.14);
    --accent-fill: #efe8e1;
    --accent-text: #e58a6c;
    --primary-ink: #1f1d1b;
    --red: #e58a6c;
    --red-text: #e58a6c;
    --green: #8db57c;
    --orange: #dcb062;
    --gray: #8f8a83;
    --shadow-sm: 0 1px 2px rgba(0, 0, 0, 0.25);
    --shadow-card: 0 1px 2px rgba(0, 0, 0, 0.25), 0 14px 30px -22px rgba(0, 0, 0, 0.6);
    --shadow-pop: 0 12px 32px rgba(0, 0, 0, 0.45);
  }
}

/* 手动切换:浅色 / 深色(顶栏按钮写入 data-theme) */
:root[data-theme="light"] { color-scheme: light; }
:root[data-theme="dark"] {
  color-scheme: dark;
  --bg: #1a1917; --bg-2: #2f2d2a; --bg-grouped: #1a1917; --bg-cell: #232120; --bg-elevated: #2a2826;
  --label: #f2ece5;
  --label-2: #a8a198;
  --label-3: #7d776f;
  --label-4: rgba(255, 247, 240, 0.14);
  --placeholder: #989187;
  --separator: rgba(255, 247, 240, 0.10);
  --border: rgba(255, 247, 240, 0.10);
  --border-strong: rgba(255, 247, 240, 0.22);
  --fill: rgba(255, 247, 240, 0.09);
  --fill-2: rgba(255, 247, 240, 0.06);
  --switch-off: #39393d;
  --segment-selected: #3b3835;
  --segment-track: rgba(255, 247, 240, 0.07);
  --accent: #e08b6e;
  --accent-soft: rgba(224, 139, 110, 0.14);
  --accent-fill: #efe8e1;
  --accent-text: #e58a6c;
  --primary-ink: #1f1d1b;
  --red: #e58a6c;
  --red-text: #e58a6c;
  --green: #8db57c;
  --orange: #dcb062;
  --gray: #8f8a83;
  --shadow-sm: 0 1px 2px rgba(0, 0, 0, 0.25);
  --shadow-card: 0 1px 2px rgba(0, 0, 0, 0.25), 0 14px 30px -22px rgba(0, 0, 0, 0.6);
  --shadow-pop: 0 12px 32px rgba(0, 0, 0, 0.45);
}

/* ---------- 基础 ---------- */
*, *::before, *::after { box-sizing: border-box; }
html { -webkit-text-size-adjust: 100%; font-size: 100%; background: var(--bg-grouped); }
body {
  margin: 0; font-family: var(--font); font-size: var(--text-body); line-height: 21px;
  color: var(--label); background: var(--bg-grouped);
  -webkit-font-smoothing: antialiased; -moz-osx-font-smoothing: grayscale;
  text-rendering: optimizeLegibility; min-height: 100vh;
}
a { color: inherit; text-decoration: none; }
button, input, select, textarea { font: inherit; color: inherit; }
button { -webkit-tap-highlight-color: transparent; }
::selection { background: var(--accent-soft); }

.t-title-2 { font-size: var(--text-title-2); line-height: 28px; font-weight: 600; letter-spacing: -0.015em; }
.t-title-3 { font-size: var(--text-title-3); line-height: 24px; font-weight: 600; letter-spacing: -0.01em; }
.t-headline { font-size: var(--text-headline); line-height: 20px; font-weight: 600; }
.t-body { font-size: var(--text-body); line-height: 21px; font-weight: 400; }
.t-subhead { font-size: var(--text-subhead); line-height: 19px; font-weight: 400; }
.t-footnote { font-size: var(--text-footnote); line-height: 17px; font-weight: 400; }
.t-caption-1 { font-size: var(--text-caption-1); line-height: 15px; font-weight: 400; letter-spacing: 0.01em; }
.t-secondary { color: var(--label-2); }
.num { font-variant-numeric: tabular-nums; }

:focus-visible { outline: 2px solid var(--label-2); outline-offset: 2px; border-radius: 6px; }

.visually-hidden {
  position: absolute !important; width: 1px; height: 1px; padding: 0; margin: -1px;
  overflow: hidden; clip: rect(0, 0, 0, 0); white-space: nowrap; border: 0;
}

/* ---------- 按钮 ---------- */
.btn {
  display: inline-flex; align-items: center; justify-content: center; gap: 6px;
  min-height: 36px; min-width: 36px; padding: 0 14px; border: 0; border-radius: var(--radius-sm);
  font-family: var(--font); font-size: var(--text-subhead); line-height: 1; font-weight: 500;
  cursor: pointer; white-space: nowrap; text-decoration: none;
  transition: background-color var(--dur-fast) ease-out, color var(--dur-fast) ease-out, border-color var(--dur-fast) ease-out, transform var(--dur-fast) ease-out, opacity var(--dur-fast) ease-out;
}
.btn svg { width: 15px; height: 15px; flex: none; }
.btn:active { transform: scale(0.98); }
.btn--prominent { background: var(--accent-fill); color: var(--primary-ink); }
.btn--prominent:hover { opacity: 0.9; }
.btn--tinted { background: var(--bg-2); color: var(--label); }
.btn--tinted:hover { background: var(--fill); }
.btn--plain { background: none; color: var(--accent-text); font-weight: 400; padding: 0 8px; }
.btn--plain:hover { background: var(--accent-soft); }
.btn--destructive { background: none; color: var(--red-text); font-weight: 400; padding: 0 8px; }
.btn--destructive:hover { background: color-mix(in srgb, var(--red) 10%, transparent); }
.btn--block { width: 100%; }
.btn[disabled] { opacity: 0.4; cursor: not-allowed; pointer-events: none; }

.icon-btn {
  display: inline-flex; align-items: center; justify-content: center;
  width: 36px; height: 36px; border: 0; border-radius: var(--radius-sm); background: none;
  color: var(--label-2); cursor: pointer;
  transition: background-color var(--dur-fast) ease-out, color var(--dur-fast) ease-out;
}
.icon-btn svg { width: 18px; height: 18px; }
.icon-btn:hover { background: var(--fill-2); color: var(--label); }
.icon-btn:active { background: var(--fill); }

/* ---------- 分段控件 ---------- */
.segmented {
  display: inline-flex; padding: 2px; border-radius: 9px; background: var(--segment-track); gap: 2px;
}
.segmented button {
  position: relative; display: inline-flex; align-items: center; justify-content: center; gap: 4px;
  min-height: 30px; min-width: 44px; padding: 0 10px; border: 0; border-radius: 7px;
  background: none; color: var(--label-2); font-family: var(--font); font-size: var(--text-subhead);
  line-height: 1; font-weight: 500; cursor: pointer; white-space: nowrap;
  transition: background-color var(--dur-fast) ease-out, color var(--dur-fast) ease-out;
}
/* 把可点区域向外扩到约 44px 高,不改变视觉尺寸 */
.segmented button::before { content: ""; position: absolute; inset: -7px 0; }
.segmented button:hover { color: var(--label); }
.segmented button[aria-pressed="true"] {
  background: var(--segment-selected); color: var(--label);
  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.08), 0 2px 6px rgba(0, 0, 0, 0.04);
}
.seg-count { font-family: var(--font-mono); font-size: 11px; font-weight: 400; color: var(--label-2); }
.segmented button[aria-pressed="true"] .seg-count { color: var(--accent-text); }

/* ---------- 表单控件 ---------- */
.field { margin-bottom: 14px; }
.field-label { display: block; margin-bottom: 5px; font-size: var(--text-footnote); line-height: 17px; font-weight: 500; color: var(--label-2); }
.input, .select, .textarea {
  width: 100%; min-height: 38px; padding: 0 11px; border: 1px solid var(--border); border-radius: var(--radius-sm);
  background: var(--bg); color: var(--label); font-family: var(--font);
  font-size: var(--text-subhead); line-height: 1.3;
  transition: border-color var(--dur-fast) ease-out, background-color var(--dur-fast) ease-out;
}
.input::placeholder, .textarea::placeholder { color: var(--placeholder); opacity: 1; }
.input:hover, .select:hover, .textarea:hover { border-color: var(--border-strong); }
.input:focus, .select:focus, .textarea:focus {
  outline: none; background: var(--surface); border-color: color-mix(in srgb, var(--label) 34%, transparent);
}
.textarea { padding: 8px 11px; min-height: 84px; height: auto; resize: vertical; line-height: 20px; }
.select-wrap { position: relative; }
.select-wrap select { appearance: none; -webkit-appearance: none; width: 100%; padding-right: 36px; cursor: pointer; }
.select-wrap > svg { position: absolute; right: 10px; top: 50%; width: 16px; height: 16px; transform: translateY(-50%); color: var(--label-2); pointer-events: none; }
.row2 { display: flex; gap: var(--space-3); }
.row2 .field { flex: 1; min-width: 0; }
.pw-wrap { position: relative; min-width: 0; }
.pw-wrap .input { min-width: 0; padding-right: 96px; }
.pw-actions { position: absolute; right: 3px; top: 50%; transform: translateY(-50%); display: flex; align-items: center; gap: 2px; }
.pw-btn {
  display: inline-flex; align-items: center; justify-content: center;
  height: 32px; min-width: 32px; padding: 0 6px; border: 0; border-radius: var(--radius-sm);
  background: none; color: var(--label-2); font-family: var(--font);
  font-size: var(--text-footnote); line-height: 1; font-weight: 500; cursor: pointer; white-space: nowrap;
}
.pw-btn svg { width: 17px; height: 17px; flex: none; }
.pw-btn:hover { background: var(--fill-2); color: var(--label); }
.pw-btn:active { background: var(--fill); }
.err { color: var(--red-text); font-size: var(--text-footnote); line-height: 17px; min-height: 17px; margin-top: -4px; }

/* ---------- 无障碍偏好 ---------- */
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: 0.01ms !important; animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important; scroll-behavior: auto !important;
  }
}
@media (prefers-contrast: more) {
  :root:not([data-theme="dark"]) { --label-2: #4f4b45; --separator: rgba(38, 37, 35, 0.28); --border: rgba(38, 37, 35, 0.28); }
  :root[data-theme="dark"] { --label-2: #c9c2b8; --separator: rgba(255, 247, 240, 0.22); --border: rgba(255, 247, 240, 0.22); }
}
@media (prefers-contrast: more) and (prefers-color-scheme: dark) {
  :root:not([data-theme="light"]) { --label-2: #c9c2b8; --separator: rgba(255, 247, 240, 0.22); --border: rgba(255, 247, 240, 0.22); }
}`;

const APP_CSS = `
:root { --page-max: 1040px; }

.app { min-height: 100vh; min-height: 100dvh; }

/* ---------- 顶部工具栏 ---------- */
.toolbar {
  position: sticky; top: 0; z-index: 40;
  padding-top: env(safe-area-inset-top);
  background: var(--bg); border-bottom: 1px solid var(--border);
}
.toolbar-inner {
  max-width: calc(var(--page-max) + 32px); margin: 0 auto; min-height: 52px;
  padding: 0 max(16px, env(safe-area-inset-right)) 0 max(16px, env(safe-area-inset-left));
  display: flex; align-items: center; gap: var(--space-3);
}
.brand { display: flex; align-items: center; gap: var(--space-2); white-space: nowrap; min-width: 0; }
.brand-mark { display: grid; place-items: center; width: 26px; height: 26px; flex: none; border-radius: 7px; background: var(--accent-soft); color: var(--accent); }
.brand-mark svg { width: 15px; height: 15px; }
.brand-name { font-size: 13.5px; line-height: 20px; font-weight: 600; letter-spacing: -0.01em; color: var(--label); }

.toolbar-right { margin-left: auto; display: flex; align-items: center; gap: 14px; min-width: 0; }
.toolbar-meta { font-family: var(--font-mono); font-size: 11px; line-height: 16px; letter-spacing: 0.01em; color: var(--label-2); white-space: nowrap; }
.theme-btn { width: 32px; height: 32px; border-radius: 50%; flex: none; }
.theme-btn svg { width: 17px; height: 17px; }
.account-pill {
  display: inline-flex; align-items: center; gap: 6px; height: 32px; padding: 0 10px 0 3px;
  flex: none; border-radius: var(--radius-pill); background: var(--bg-cell);
  border: 1px solid var(--border); box-shadow: var(--shadow-sm);
}
.avatar {
  display: grid; place-items: center; width: 26px; height: 26px; flex: none; border-radius: 50%;
  background: var(--bg-2); color: var(--label-2); user-select: none;
}
.avatar svg { width: 15px; height: 15px; }
.logout-btn {
  position: relative; display: inline-flex; align-items: center; height: 30px; padding: 0 2px;
  border: 0; background: none; font-family: var(--font); font-size: var(--text-footnote); line-height: 1;
  font-weight: 500; color: var(--label-2); cursor: pointer; white-space: nowrap;
  transition: color var(--dur-fast) ease-out;
}
.logout-btn::before { content: ""; position: absolute; inset: -8px -6px; }
.logout-btn:hover { color: var(--label); }

/* ---------- 页面 ---------- */
.screen {
  max-width: calc(var(--page-max) + 32px); margin: 0 auto;
  padding: 22px max(16px, env(safe-area-inset-right)) calc(48px + env(safe-area-inset-bottom)) max(16px, env(safe-area-inset-left));
}
.content-inner { max-width: var(--page-max); margin: 0 auto; }

.title-row { display: flex; align-items: center; justify-content: space-between; gap: var(--space-4); margin: 2px 0 18px; }
.title-row h1 { font-size: var(--text-large-title); line-height: 32px; font-weight: 600; letter-spacing: -0.02em; color: var(--label); }
.title-row .btn { flex: none; }

/* ---------- 搜索与筛选 ---------- */
.controls { display: flex; align-items: center; gap: 10px; margin-bottom: 14px; flex-wrap: wrap; }
.search { position: relative; flex: 0 0 280px; width: 280px; max-width: 280px; min-width: 0; }
.search > svg { position: absolute; left: 11px; top: 50%; width: 16px; height: 16px; transform: translateY(-50%); color: var(--label-2); pointer-events: none; }
.search input {
  width: 100%; height: 38px; padding: 0 38px 0 34px; border: 1px solid var(--border); border-radius: var(--radius-md);
  background: var(--bg-cell); color: var(--label); font-family: var(--font); font-size: var(--text-subhead); line-height: 1.2;
  box-shadow: var(--shadow-sm); appearance: none; -webkit-appearance: none;
  transition: border-color var(--dur-fast) ease-out, box-shadow var(--dur-fast) ease-out;
}
.search input::-webkit-search-cancel-button, .search input::-webkit-search-decoration { -webkit-appearance: none; display: none; }
.search input::placeholder { color: var(--placeholder); opacity: 1; }
.search input:hover { border-color: var(--border-strong); }
.search:focus-within input { outline: none; border-color: color-mix(in srgb, var(--label) 34%, transparent); }
.search-clear {
  position: absolute; right: 9px; top: 50%; transform: translateY(-50%);
  display: grid; place-items: center; width: 20px; height: 20px; padding: 0; border: 0; border-radius: 50%;
  background: var(--bg-2); color: var(--label-2); cursor: pointer;
  transition: background-color var(--dur-fast) ease-out, color var(--dur-fast) ease-out;
}
.search-clear::before { content: ""; position: absolute; inset: -12px; }
.search-clear:hover { background: var(--fill); color: var(--label); }
.search-clear svg { width: 11px; height: 11px; }
.search-clear[hidden] { display: none; }
.controls-left { display: flex; align-items: center; }
.controls-right { margin-left: auto; display: flex; align-items: center; gap: 8px; flex-wrap: wrap; flex: none; }
.sort-wrap { position: relative; flex: none; }
.sort-btn {
  display: inline-flex; align-items: center; gap: 5px; height: 34px; padding: 0 9px;
  border: 1px solid var(--border); border-radius: var(--radius-md); background: var(--bg-cell);
  color: var(--label); font-family: var(--font); font-size: var(--text-footnote); line-height: 1;
  box-shadow: var(--shadow-sm); cursor: pointer; white-space: nowrap;
  transition: border-color var(--dur-fast) ease-out, background-color var(--dur-fast) ease-out;
}
.sort-btn:hover { border-color: var(--border-strong); }
.sort-btn[aria-expanded="true"] { border-color: color-mix(in srgb, var(--label) 34%, transparent); }
.sort-btn > svg:first-child { width: 14px; height: 14px; color: var(--label-2); flex: none; }
.sort-btn > svg:last-child { width: 14px; height: 14px; color: var(--label-2); flex: none; transition: transform var(--dur-fast) ease-out; }
.sort-wrap.open .sort-btn > svg:last-child { transform: rotate(180deg); }
.sort-menu {
  position: absolute; right: 0; top: calc(100% + 6px); z-index: 30; min-width: 190px; padding: 4px;
  background: var(--bg-cell); border: 1px solid var(--border); border-radius: 12px;
  box-shadow: var(--shadow-pop); transform-origin: 100% 0;
  animation: sort-menu-in 0.18s var(--ease-sheet);
}
.sort-menu[hidden] { display: none; }
@keyframes sort-menu-in { from { opacity: 0; transform: translateY(-4px) scale(0.97); } }
.sort-option {
  display: flex; align-items: center; justify-content: space-between; gap: 12px; width: 100%;
  min-height: 34px; padding: 0 9px; border: 0; border-radius: 8px; background: none;
  color: var(--label); font-family: var(--font); font-size: var(--text-footnote); text-align: left; cursor: pointer;
  transition: background-color var(--dur-fast) ease-out;
}
.sort-option:hover { background: var(--fill-2); }
.sort-option[aria-selected="true"] { background: var(--accent-soft); color: var(--accent-text); font-weight: 500; }
.sort-option .sort-check { display: inline-flex; width: 14px; height: 14px; color: var(--accent-text); visibility: hidden; }
.sort-option[aria-selected="true"] .sort-check { visibility: visible; }
.sort-check svg { width: 14px; height: 14px; }
.view-toggle { display: inline-flex; align-items: center; gap: 2px; padding: 2px; border-radius: 9px; background: var(--segment-track); flex: none; }
.view-toggle button {
  position: relative; display: grid; place-items: center; width: 28px; height: 28px;
  border: 0; border-radius: 7px; background: none; color: var(--label-2); cursor: pointer;
  transition: background-color var(--dur-fast) ease-out, color var(--dur-fast) ease-out;
}
.view-toggle button::before { content: ""; position: absolute; inset: -4px 0; }
.view-toggle button:hover { color: var(--label); }
.view-toggle button[aria-pressed="true"] {
  background: var(--segment-selected); color: var(--label);
  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.08), 0 2px 6px rgba(0, 0, 0, 0.04);
}
.view-toggle svg { width: 16px; height: 16px; }

/* ---------- 分组列表 ---------- */
.list { background: var(--bg-cell); border: 1px solid var(--border); border-radius: var(--radius-lg); box-shadow: var(--shadow-card); overflow: hidden; }
.list-row {
  position: relative; display: flex; flex-wrap: wrap; align-items: center;
  gap: 2px 14px; min-height: 60px; padding: 10px 16px;
}
.list-row + .list-row::before {
  content: ""; position: absolute; top: 0; left: 16px; right: 0; height: 1px; background: var(--border);
}
.row-main { flex: 1 1 300px; min-width: 0; }
.row-title { display: flex; align-items: baseline; flex-wrap: wrap; gap: 0 8px; min-width: 0; }
.domain-name { font-size: 13.5px; line-height: 20px; font-weight: 600; color: var(--label); overflow-wrap: anywhere; }
.notes { font-size: var(--text-footnote); line-height: 17px; color: var(--label-2); overflow: hidden; text-overflow: ellipsis; white-space: nowrap; max-width: 100%; }
.row-meta { display: flex; flex-wrap: wrap; align-items: baseline; gap: 0 6px; margin-top: 2px; font-family: var(--font-mono); font-size: 11px; line-height: 17px; color: var(--label-2); font-variant-numeric: tabular-nums; }
.row-meta .meta-dot { color: var(--label-3); }

.row-side { display: flex; align-items: center; gap: 4px; margin-left: auto; flex: none; }
.status { display: inline-flex; align-items: center; gap: 6px; margin-right: 8px; font-family: var(--font-mono); font-size: 12px; line-height: 18px; font-weight: 500; color: var(--label); white-space: nowrap; font-variant-numeric: tabular-nums; }
.status-dot { width: 6px; height: 6px; border-radius: 50%; background: var(--gray); flex: none; }
.status.ok .status-dot { background: var(--green); }
.status.warn .status-dot { background: var(--orange); }
.status.expired .status-dot { background: var(--red); }
.row-actions { display: inline-flex; align-items: center; gap: 0; }
.row-actions .btn { min-height: 32px; padding: 0 8px; font-size: var(--text-footnote); }
.row-actions .btn svg { width: 12px; height: 12px; }

.list-empty { padding: 48px var(--space-6); text-align: center; }
.list-empty-icon { width: 48px; height: 48px; margin: 0 auto 12px; display: grid; place-items: center; border-radius: 50%; background: var(--bg-2); color: var(--label-2); }
.list-empty-icon svg { width: 22px; height: 22px; }
.list-empty h2 { font-size: var(--text-headline); line-height: 20px; font-weight: 600; color: var(--label); }
.list-empty p { margin-top: 4px; font-size: var(--text-subhead); line-height: 19px; color: var(--label-2); }

/* ---------- 卡片布局 ---------- */
.cards { display: grid; grid-template-columns: repeat(auto-fill, minmax(min(100%, 300px), 1fr)); gap: 12px; }
.domain-card {
  display: flex; flex-direction: column; gap: 10px; min-width: 0; padding: 14px 16px 8px;
  background: var(--bg-cell); border: 1px solid var(--border); border-radius: var(--radius-lg);
  box-shadow: var(--shadow-card); transition: border-color var(--dur-fast) ease-out;
}
.domain-card:hover { border-color: var(--border-strong); }
.card-top { display: flex; align-items: flex-start; justify-content: space-between; gap: 10px; }
.card-title { display: flex; flex-direction: column; gap: 2px; min-width: 0; }
.card-title .domain-name { font-size: 13.5px; line-height: 20px; font-weight: 600; color: var(--label); overflow-wrap: anywhere; }
.card-title .notes { font-size: var(--text-footnote); line-height: 17px; color: var(--label-2); overflow: hidden; text-overflow: ellipsis; white-space: nowrap; max-width: 100%; }
.domain-card .status { margin-right: 0; flex: none; }
.card-meta { display: grid; gap: 4px; padding: 10px 0; border-top: 1px solid var(--border); }
.card-meta-row { display: flex; align-items: baseline; justify-content: space-between; gap: 12px; font-size: 11px; line-height: 17px; }
.card-meta-row > span:first-child { color: var(--label-2); white-space: nowrap; }
.card-meta-row > span:last-child { color: var(--label); text-align: right; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.card-meta-row .mono { font-family: var(--font-mono); font-variant-numeric: tabular-nums; }
.card-actions { display: flex; align-items: center; justify-content: flex-end; margin: 0 -4px 0 0; padding-top: 2px; border-top: 1px solid var(--border); }

/* ---------- 表单 Sheet(窄屏底部弹出,宽屏居中面板) ---------- */
.overlay {
  position: fixed; inset: 0; z-index: 80; display: none; align-items: center; justify-content: center;
  padding: var(--space-6); background: rgba(20, 18, 16, 0.38);
  -webkit-backdrop-filter: blur(2px); backdrop-filter: blur(2px);
}
.overlay.show { display: flex; animation: overlay-in 0.25s ease; }
@keyframes overlay-in { from { opacity: 0; } }
.sheet {
  display: flex; flex-direction: column; overflow: hidden;
  width: 100%; max-width: 480px; max-height: min(90vh, 760px); max-height: min(90dvh, 760px);
  padding: 20px 24px 24px; background: var(--bg-cell); border: 1px solid var(--border);
  border-radius: 16px; box-shadow: var(--shadow-pop);
  animation: sheet-in var(--dur-base) var(--ease-sheet);
}
@keyframes sheet-in { from { opacity: 0; transform: translateY(14px) scale(0.98); } }
.sheet-grabber { display: none; width: 34px; height: 4px; margin: 0 auto 12px; border-radius: var(--radius-pill); background: var(--label-3); flex: none; }
.sheet-head { display: flex; align-items: center; justify-content: space-between; gap: var(--space-3); margin-bottom: 16px; flex: none; }
.sheet-head h2 { font-size: var(--text-title-3); line-height: 24px; font-weight: 600; letter-spacing: -0.01em; color: var(--label); }
.sheet-body { flex: 1 1 auto; min-height: 0; overflow-y: auto; margin: 0 -24px; padding: 0 24px; }
.sheet-foot { display: flex; justify-content: flex-end; gap: 8px; margin-top: 14px; padding-top: 14px; border-top: 1px solid var(--border); flex: none; }

/* ---------- 响应式:按宽度适配,不按设备 ---------- */
@media (max-width: 520px) {
  .toolbar-meta { display: none; }
}
@media (max-width: 760px) {
  .toolbar-inner { gap: var(--space-2); }
  .theme-btn { width: 36px; height: 36px; }
  .screen { padding-top: 16px; }
  .title-row { margin-bottom: 14px; }
  .title-row h1 { font-size: 1.25rem; line-height: 28px; }
  .controls { flex-direction: column; align-items: stretch; gap: 10px; }
  .controls-left { width: 100%; }
  .controls-right { width: 100%; margin-left: 0; flex-wrap: wrap; gap: 8px; }
  .search { flex: 1 1 100%; width: 100%; max-width: none; min-width: 0; }
  /* iOS 输入框字号小于 16px 会自动放大页面 */
  .search input, .input, .select, .textarea { font-size: 16px; }
  .controls .segmented { flex: 1 1 100%; display: flex; margin-left: 0; }
  .controls .segmented button { flex: 1; }
  .sort-wrap { flex: 1; min-width: 0; }
  .sort-btn { width: 100%; justify-content: flex-start; }
  .view-toggle { flex: none; }
  .row-side { width: 100%; margin-left: 0; padding-top: 2px; justify-content: space-between; flex-wrap: wrap; }
  .row-actions { margin-right: -8px; }
  .row-actions .btn { min-height: 40px; padding: 0 10px; }
  .status { margin-right: 0; }
}
@media (max-width: 640px) {
  .overlay { align-items: flex-end; padding: 0; }
  .sheet {
    max-width: none; max-height: 92vh; max-height: 92dvh;
    border-radius: 16px 16px 0 0; border-bottom: 0;
    padding: 8px 16px calc(20px + env(safe-area-inset-bottom));
    animation-name: sheet-up;
  }
  @keyframes sheet-up { from { transform: translateY(100%); } }
  .sheet-grabber { display: block; }
  .sheet-body { margin: 0 -16px; padding: 0 16px; }
  .sheet-foot { flex-direction: column-reverse; gap: 8px; }
  .sheet-foot .btn { width: 100%; min-height: 44px; }
}
@media (max-width: 520px) {
  .row2 { flex-direction: column; gap: 0; }
  .brand-name { font-size: var(--text-subhead); }
  .title-row { align-items: flex-start; }
  .title-row .btn { padding: 0 12px; }
}`;

export function renderApp(cfg) {
  return `<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<meta name="color-scheme" content="light dark">
<script>try{var t=localStorage.getItem('dt.theme');if(t==='light'||t==='dark')document.documentElement.dataset.theme=t;}catch(e){}</script>
<title>域名 · Domain Tracker</title>
<style>${BASE_CSS}${APP_CSS}</style>
</head>
<body>
  <div id="app"></div>
  <script>window.ICONS = ${JSON.stringify(ICONS)};</script>
  <script>window.BRAND = ${JSON.stringify(BRAND_HTML)};</script>
  <script>window.CUSTOM = ${JSON.stringify(CUSTOM_REGISTRAR)};</script>
  <script>window.CFG = ${JSON.stringify({ username: cfg.username, registrars: cfg.registrars, warnDays: cfg.warnDays, timezone: cfg.timezone })};</script>
  <script>
    const CFG = window.CFG;
    const ICONS = window.ICONS;
    const CUSTOM = window.CUSTOM;
    const app = document.getElementById('app');
    let domains = [];
    let editing = null;
    let view = 'all';   // 筛选:all / warn / expired
    let query = '';     // 搜索关键词
    let sort = 'expiry-asc'; // 排序:expiry-asc / expiry-desc / domain-asc / registered-desc
    let layout = 'list';     // 布局:list / card
    const SORT_OPTIONS = [
      ['expiry-asc', '到期时间 近→远'],
      ['expiry-desc', '到期时间 远→近'],
      ['domain-asc', '域名 A→Z'],
      ['registered-desc', '注册时间 新→旧'],
    ];
    const SORT_LABELS = Object.fromEntries(SORT_OPTIONS);
    try {
      const savedSort = window.localStorage.getItem('dt.sort');
      if (SORT_OPTIONS.some(([v]) => v === savedSort)) sort = savedSort;
      const savedLayout = window.localStorage.getItem('dt.view');
      if (savedLayout === 'list' || savedLayout === 'card') layout = savedLayout;
    } catch (e) {}

    const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

    function todayStr() {
      return new Intl.DateTimeFormat('sv-SE', { timeZone: CFG.timezone, year: 'numeric', month: '2-digit', day: '2-digit' }).format(new Date());
    }
    function daysLeft(expiresAt) {
      return Math.round((new Date(expiresAt + 'T00:00:00Z') - new Date(todayStr() + 'T00:00:00Z')) / 86400000);
    }
    // 状态:已过期 / 即将到期(按单独提醒天数,未设置则跟随全局)/ 正常
    function statusOf(d) {
      const n = daysLeft(d.expiresAt);
      const limit = d.warnDays > 0 ? d.warnDays : CFG.warnDays;
      if (n < 0) return { n, cls: 'expired', label: '已过期 ' + (-n) + ' 天' };
      if (n <= limit) return { n, cls: 'warn', label: n === 0 ? '今天到期' : n + ' 天后到期' };
      return { n, cls: 'ok', label: '剩 ' + n + ' 天' };
    }
    // 兼容旧记录里的带括号注册商名与已移出下拉的历史注册商
    const REGISTRAR_ALIASES = { '阿里云(万网)': '阿里云', '腾讯云(DNSPod)': '腾讯云' };
    const LEGACY_REGISTRARS = {
      'GoDaddy': 'https://account.godaddy.com/products',
      'Namecheap': 'https://ap.www.namecheap.com/domains/domaincontrolpanel',
      'Porkbun': 'https://porkbun.com/client/domains',
    };
    function renewalUrl(d) {
      if (d.registrarUrl) return d.registrarUrl;
      if (CFG.registrars[d.registrar]) return CFG.registrars[d.registrar];
      const name = REGISTRAR_ALIASES[d.registrar];
      if (name && CFG.registrars[name]) return CFG.registrars[name];
      if (LEGACY_REGISTRARS[d.registrar]) return LEGACY_REGISTRARS[d.registrar];
      return 'https://www.bing.com/search?q=' + encodeURIComponent((d.registrar || '') + ' 域名续期 ' + d.domain);
    }

    // 会话失效时回到登录页
    async function api(path, opts) {
      const res = await fetch(path, opts);
      if (res.status === 401) { location.href = '/login'; throw new Error('未登录'); }
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.error || ('HTTP ' + res.status));
      return data;
    }

    // ---------- 筛选联动 ----------
    function setView(v) {
      view = v;
      document.querySelectorAll('.segmented[data-view-group] button').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.view === v)));
      renderTable();
    }

    // ---------- 主框架 ----------
    function render() {
      const meta = 'KV 存储 · 提前 ' + CFG.warnDays + ' 天提醒 · ' + esc(CFG.timezone);
      const filterSeg = [['all', '全部'], ['warn', '即将到期'], ['expired', '已过期']]
        .map(([v, label]) => \`<button type="button" data-view="\${v}" aria-pressed="\${view === v}">\${label}<span class="seg-count num" data-count="\${v}">0</span></button>\`).join('');
      const sortMenuHtml = SORT_OPTIONS
        .map(([v, label]) => \`<button type="button" class="sort-option" role="option" data-sort="\${v}" aria-selected="\${sort === v}"><span>\${label}</span><span class="sort-check">\${ICONS.check}</span></button>\`).join('');
      app.innerHTML = \`
        <div class="app">
          <header class="toolbar">
            <div class="toolbar-inner">
              <div class="brand">\${window.BRAND}</div>
              <button class="icon-btn theme-btn" type="button" id="themeToggle" aria-label="切换深色/浅色模式" title="切换深色/浅色模式">\${ICONS.moon}</button>
              <div class="toolbar-right">
                <span class="toolbar-meta">\${meta}</span>
                <div class="account-pill">
                  <span class="avatar" role="img" title="\${esc(CFG.username)}" aria-label="当前账号：\${esc(CFG.username)}">\${ICONS.user}</span>
                  <button class="logout-btn" type="button" id="logout" title="退出登录">退出</button>
                </div>
              </div>
            </div>
          </header>
          <main class="screen">
            <div class="content-inner">
              <div class="title-row">
                <h1>域名</h1>
                <button class="btn btn--prominent" type="button" onclick="openForm(null)" title="新增域名">\${ICONS.plus}新增</button>
              </div>
              <div class="controls">
                <div class="controls-left">
                  <div class="segmented" data-view-group role="group" aria-label="按状态筛选">\${filterSeg}</div>
                </div>
                <div class="controls-right">
                  <div class="search">\${ICONS.search}<input id="search" type="search" placeholder="搜索域名、注册商或备注" aria-label="搜索域名、注册商或备注" value="\${esc(query)}"><button class="search-clear" id="searchClear" type="button" aria-label="清除搜索"\${query ? '' : ' hidden'}>\${ICONS.x}</button></div>
                  <div class="sort-wrap" id="sortWrap">
                    <button class="sort-btn" type="button" id="sortBtn" aria-haspopup="listbox" aria-expanded="false" aria-controls="sortMenu" aria-label="排序方式">\${ICONS.sort}<span id="sortLabel">\${SORT_LABELS[sort]}</span>\${ICONS.chevronDown}</button>
                    <div class="sort-menu" id="sortMenu" role="listbox" aria-label="排序方式" hidden>\${sortMenuHtml}</div>
                  </div>
                  <div class="view-toggle" role="group" aria-label="布局方式">
                    <button type="button" data-view-mode="list" aria-pressed="\${layout === 'list'}" aria-label="列表视图" title="列表视图">\${ICONS.listView}</button>
                    <button type="button" data-view-mode="card" aria-pressed="\${layout === 'card'}" aria-label="卡片视图" title="卡片视图">\${ICONS.gridView}</button>
                  </div>
                </div>
              </div>
              <div class="list" id="list"></div>
            </div>
          </main>
          <div class="overlay" id="overlay" role="presentation"><div class="sheet" id="sheet" role="dialog" aria-modal="true" aria-labelledby="sheetTitle"></div></div>
        </div>\`;

      document.getElementById('logout').onclick = async () => {
        await fetch('/api/logout', { method: 'POST' });
        location.href = '/login';
      };
      document.querySelector('.segmented[data-view-group]').addEventListener('click', (e) => {
        const btn = e.target.closest('button[data-view]');
        if (btn) setView(btn.dataset.view);
      });
      const searchInput = document.getElementById('search');
      const clearBtn = document.getElementById('searchClear');
      searchInput.addEventListener('input', (e) => {
        query = e.target.value.trim();
        clearBtn.hidden = !e.target.value;
        renderTable();
      });
      clearBtn.onclick = () => {
        searchInput.value = '';
        query = '';
        clearBtn.hidden = true;
        searchInput.focus();
        renderTable();
      };
      const sortWrap = document.getElementById('sortWrap');
      const sortBtn = document.getElementById('sortBtn');
      const sortMenu = document.getElementById('sortMenu');
      const sortLabel = document.getElementById('sortLabel');
      const setSortOpen = (open) => {
        sortMenu.hidden = !open;
        sortWrap.classList.toggle('open', open);
        sortBtn.setAttribute('aria-expanded', String(open));
      };
      sortBtn.onclick = (e) => {
        e.stopPropagation();
        setSortOpen(sortMenu.hidden);
      };
      sortMenu.addEventListener('click', (e) => {
        const opt = e.target.closest('button[data-sort]');
        if (!opt) return;
        sort = opt.dataset.sort;
        try { window.localStorage.setItem('dt.sort', sort); } catch (err) {}
        sortLabel.textContent = SORT_LABELS[sort];
        sortMenu.querySelectorAll('button[data-sort]').forEach(b => b.setAttribute('aria-selected', String(b === opt)));
        setSortOpen(false);
        sortBtn.focus();
        renderTable();
      });
      document.querySelector('.view-toggle').addEventListener('click', (e) => {
        const btn = e.target.closest('button[data-view-mode]');
        if (!btn || btn.dataset.viewMode === layout) return;
        layout = btn.dataset.viewMode;
        try { window.localStorage.setItem('dt.view', layout); } catch (err) {}
        document.querySelectorAll('.view-toggle button').forEach(b => b.setAttribute('aria-pressed', String(b === btn)));
        renderTable();
      });
      const themeBtn = document.getElementById('themeToggle');
      themeBtn.onclick = () => {
        const next = effectiveTheme() === 'dark' ? 'light' : 'dark';
        document.documentElement.dataset.theme = next;
        try { window.localStorage.setItem('dt.theme', next); } catch (e) {}
        syncThemeButton();
      };
      syncThemeButton();
      renderTable();
    }

    // ---------- 深浅色主题 ----------
    function effectiveTheme() {
      const t = document.documentElement.dataset.theme;
      if (t === 'light' || t === 'dark') return t;
      return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
    }
    function syncThemeButton() {
      const btn = document.getElementById('themeToggle');
      if (!btn) return;
      const dark = effectiveTheme() === 'dark';
      btn.innerHTML = dark ? ICONS.sun : ICONS.moon;
      const label = dark ? '切换到浅色模式' : '切换到深色模式';
      btn.setAttribute('aria-label', label);
      btn.setAttribute('title', label);
    }
    function closeSortMenu() {
      const wrap = document.getElementById('sortWrap');
      const menu = document.getElementById('sortMenu');
      const btn = document.getElementById('sortBtn');
      if (menu && !menu.hidden) {
        menu.hidden = true;
        if (wrap) wrap.classList.remove('open');
        if (btn) btn.setAttribute('aria-expanded', 'false');
      }
    }

    // 只重绘列表与计数,搜索框、筛选与页头保持不动
    function renderTable() {
      const stats = domains.map(statusOf);
      const count = { all: domains.length, ok: 0, warn: 0, expired: 0 };
      stats.forEach(s => { count[s.cls]++; });
      document.querySelectorAll('.seg-count').forEach(el => { el.textContent = count[el.dataset.count]; });

      const q = query.toLowerCase();
      const list = domains
        .map((d, i) => ({ d, st: stats[i] }))
        .filter(({ d, st }) => {
          if (view !== 'all' && st.cls !== view) return false;
          return !q || (d.domain + ' ' + d.registrar + ' ' + (d.notes || '') + ' ' + (d.account || '')).toLowerCase().includes(q);
        })
        .sort((a, b) => {
          if (sort === 'expiry-desc') return b.d.expiresAt.localeCompare(a.d.expiresAt) || a.d.domain.localeCompare(b.d.domain);
          if (sort === 'domain-asc') return a.d.domain.localeCompare(b.d.domain);
          if (sort === 'registered-desc') return b.d.registeredAt.localeCompare(a.d.registeredAt) || a.d.domain.localeCompare(b.d.domain);
          return a.d.expiresAt.localeCompare(b.d.expiresAt) || a.d.domain.localeCompare(b.d.domain);
        });

      const listEl = document.getElementById('list');
      if (!list.length) {
        listEl.className = 'list';
        const hasAny = domains.length > 0;
        listEl.innerHTML = \`<div class="list-empty">
          <div class="list-empty-icon" aria-hidden="true">\${hasAny ? ICONS.search : ICONS.globe}</div>
          <h2>\${hasAny ? '没有匹配的记录' : '暂无域名'}</h2>
          <p>\${hasAny ? '试试更换关键词或切换筛选条件' : '点击右上角「新增」记录第一个域名'}</p>
        </div>\`;
      } else if (layout === 'card') {
        listEl.className = 'cards';
        listEl.innerHTML = list.map(({ d, st }) => \`<div class="domain-card">
            <div class="card-top">
              <div class="card-title"><span class="domain-name">\${esc(d.domain)}</span>\${d.notes ? \`<span class="notes" title="\${esc(d.notes)}">\${esc(d.notes)}</span>\` : ''}</div>
              <span class="status \${st.cls}"><i class="status-dot" aria-hidden="true"></i>\${st.label}</span>
            </div>
            <div class="card-meta">
              <div class="card-meta-row"><span>注册商</span><span>\${esc(d.registrar || '—')}</span></div>
              <div class="card-meta-row"><span>注册时间</span><span class="mono">\${esc(d.registeredAt)}</span></div>
              <div class="card-meta-row"><span>到期时间</span><span class="mono">\${esc(d.expiresAt)}</span></div>
              \${d.account ? \`<div class="card-meta-row"><span>账号</span><span>\${esc(d.account)}</span></div>\` : ''}
            </div>
            <div class="card-actions row-actions">
              \${d.manageUrl ? \`<a class="btn btn--plain" href="\${esc(d.manageUrl)}" target="_blank" rel="noopener" aria-label="管理 \${esc(d.domain)}">管理\${ICONS.arrowUpRight}</a>\` : ''}
              <a class="btn btn--plain" href="\${esc(renewalUrl(d))}" target="_blank" rel="noopener" aria-label="续期 \${esc(d.domain)}">续期\${ICONS.arrowUpRight}</a>
              <button class="btn btn--plain" type="button" onclick="openForm('\${d.id}')">编辑</button>
              <button class="btn btn--destructive" type="button" onclick="remove('\${d.id}')">删除</button>
            </div>
          </div>\`).join('');
      } else {
        listEl.className = 'list';
        listEl.innerHTML = list.map(({ d, st }) => {
          const parts = [];
          if (d.registrar) parts.push(esc(d.registrar));
          if (d.account) parts.push(esc(d.account));
          parts.push('注册 ' + esc(d.registeredAt));
          parts.push('到期 ' + esc(d.expiresAt));
          const metaHtml = parts.map(p => '<span>' + p + '</span>').join('<span class="meta-dot" aria-hidden="true">·</span>');
          return \`<div class="list-row">
            <div class="row-main">
              <div class="row-title"><span class="domain-name">\${esc(d.domain)}</span>\${d.notes ? \`<span class="notes" title="\${esc(d.notes)}">\${esc(d.notes)}</span>\` : ''}</div>
              <div class="row-meta">\${metaHtml}</div>
            </div>
            <div class="row-side">
              <span class="status \${st.cls}"><i class="status-dot" aria-hidden="true"></i>\${st.label}</span>
              <div class="row-actions">
                \${d.manageUrl ? \`<a class="btn btn--plain" href="\${esc(d.manageUrl)}" target="_blank" rel="noopener" aria-label="管理 \${esc(d.domain)}">管理\${ICONS.arrowUpRight}</a>\` : ''}
                <a class="btn btn--plain" href="\${esc(renewalUrl(d))}" target="_blank" rel="noopener" aria-label="续期 \${esc(d.domain)}">续期\${ICONS.arrowUpRight}</a>
                <button class="btn btn--plain" type="button" onclick="openForm('\${d.id}')">编辑</button>
                <button class="btn btn--destructive" type="button" onclick="remove('\${d.id}')">删除</button>
              </div>
            </div>
          </div>\`;
        }).join('');
      }
    }

    // ---------- 新增/编辑 Sheet ----------
    window.openForm = function(id) {
      editing = id;
      const d = id ? domains.find(x => x.id === id) : { domain:'', registrar:'', registrarUrl:'', registeredAt:'', expiresAt:'', warnDays:0, notes:'', manageUrl:'', account:'', password:'' };
      const isCustom = d.registrar && !CFG.registrars[d.registrar];
      const options = Object.keys(CFG.registrars).map(n => \`<option value="\${esc(n)}" \${!isCustom && d.registrar === n ? 'selected' : ''}>\${esc(n)}</option>\`).join('');
      document.getElementById('sheet').innerHTML = \`
        <div class="sheet-grabber" aria-hidden="true"></div>
        <div class="sheet-head"><h2 id="sheetTitle">\${id ? '编辑域名' : '新增域名'}</h2><button class="icon-btn" type="button" onclick="closeForm()" aria-label="关闭">\${ICONS.x}</button></div>
        <div class="sheet-body">
        <div class="field"><label class="field-label" for="f-domain">域名</label><input class="input" id="f-domain" placeholder="example.com" value="\${esc(d.domain)}" autocomplete="off" spellcheck="false"></div>
        <div class="field"><label class="field-label" for="f-registrar">注册商</label>
          <div class="select-wrap"><select class="select" id="f-registrar">
            <option value="">未选择</option>
            \${options}
            <option value="\${CUSTOM}" \${isCustom ? 'selected' : ''}>自定义…</option>
          </select>\${ICONS.chevronDown}</div>
        </div>
        <div class="field" id="f-custom-wrap" style="display:\${isCustom ? 'block' : 'none'}"><label class="field-label" for="f-custom">注册商名称</label><input class="input" id="f-custom" value="\${isCustom ? esc(d.registrar) : ''}"></div>
        <div class="field"><label class="field-label" for="f-url">续期地址（选填）</label><input class="input" id="f-url" placeholder="https://" value="\${esc(d.registrarUrl)}"></div>
        <div class="field"><label class="field-label" for="f-manage-url">管理地址（选填）</label><input class="input" id="f-manage-url" placeholder="https://" value="\${esc(d.manageUrl)}" autocomplete="off" spellcheck="false"></div>
        <div class="row2">
          <div class="field"><label class="field-label" for="f-account">账号（选填）</label><input class="input" id="f-account" value="\${esc(d.account)}" autocomplete="off" spellcheck="false"></div>
          <div class="field"><label class="field-label" for="f-password">密码（选填）</label><div class="pw-wrap"><input class="input" id="f-password" type="password" value="\${esc(d.password)}" autocomplete="off" spellcheck="false"><div class="pw-actions"><button class="pw-btn" type="button" id="pwToggle" onclick="togglePassword()" aria-label="显示密码" aria-pressed="false" title="显示密码">\${ICONS.eye}</button><button class="pw-btn" type="button" id="pwCopy" onclick="copyPassword()">复制</button></div></div></div>
        </div>
        <div class="row2">
          <div class="field"><label class="field-label" for="f-reg">注册时间</label><input class="input" id="f-reg" type="date" value="\${esc(d.registeredAt)}"></div>
          <div class="field"><label class="field-label" for="f-exp">到期时间</label><input class="input" id="f-exp" type="date" value="\${esc(d.expiresAt)}"></div>
        </div>
        <div class="field"><label class="field-label" for="f-warn">提醒天数</label>
          <div class="select-wrap"><select class="select" id="f-warn">
            <option value="">默认（\${CFG.warnDays} 天）</option>
            \${[[30, '30 天'], [60, '60 天'], [90, '90 天'], [180, '180 天'], [365, '365 天'], [730, '2 年'], [1825, '5 年'], [3650, '10 年']].map(([n, label]) => \`<option value="\${n}" \${d.warnDays === n ? 'selected' : ''}>\${label}</option>\`).join('')}
          </select>\${ICONS.chevronDown}</div>
        </div>
        <div class="field"><label class="field-label" for="f-notes">备注（选填）</label><textarea class="textarea" id="f-notes">\${esc(d.notes)}</textarea></div>
        <div class="err" id="formErr" role="alert"></div>
        </div>
        <div class="sheet-foot">
          <button class="btn btn--tinted" type="button" onclick="closeForm()">取消</button>
          <button class="btn btn--prominent" type="button" id="saveBtn" onclick="save()">\${id ? '保存' : '添加'}</button>
        </div>\`;
      document.getElementById('overlay').classList.add('show');
      document.getElementById('f-domain').focus();
      document.getElementById('f-registrar').addEventListener('change', (e) => {
        const on = e.target.value === CUSTOM;
        document.getElementById('f-custom-wrap').style.display = on ? 'block' : 'none';
        if (on) document.getElementById('f-custom').focus();
      });
    };
    window.togglePassword = function() {
      const input = document.getElementById('f-password');
      const btn = document.getElementById('pwToggle');
      if (!input || !btn) return;
      const show = input.type === 'password';
      input.type = show ? 'text' : 'password';
      btn.innerHTML = show ? ICONS.eyeOff : ICONS.eye;
      btn.setAttribute('aria-label', show ? '隐藏密码' : '显示密码');
      btn.setAttribute('aria-pressed', String(show));
      btn.title = show ? '隐藏密码' : '显示密码';
      input.focus();
    };
    window.copyPassword = async function() {
      const input = document.getElementById('f-password');
      const btn = document.getElementById('pwCopy');
      if (!input || !btn || !input.value) return;
      let ok = false;
      try {
        await navigator.clipboard.writeText(input.value);
        ok = true;
      } catch (e) {
        const type = input.type;
        input.type = 'text';
        input.focus();
        input.select();
        input.setSelectionRange(0, input.value.length);
        try { ok = document.execCommand('copy'); } catch (e2) { ok = false; }
        input.type = type;
      }
      btn.textContent = ok ? '已复制' : '复制失败';
      clearTimeout(btn._copyTimer);
      btn._copyTimer = setTimeout(() => { btn.textContent = '复制'; }, 1500);
    };
    window.closeForm = function() {
      document.getElementById('overlay').classList.remove('show');
      const errEl = document.getElementById('formErr');
      if (errEl) errEl.textContent = '';
    };

    window.save = async function() {
      const btn = document.getElementById('saveBtn');
      const sel = document.getElementById('f-registrar').value;
      const body = {
        domain: document.getElementById('f-domain').value.trim(),
        registrar: sel === CUSTOM ? document.getElementById('f-custom').value.trim() : sel,
        registrarUrl: document.getElementById('f-url').value.trim(),
        registeredAt: document.getElementById('f-reg').value,
        expiresAt: document.getElementById('f-exp').value,
        warnDays: Number(document.getElementById('f-warn').value || 0),
        notes: document.getElementById('f-notes').value.trim(),
        manageUrl: document.getElementById('f-manage-url').value.trim(),
        account: document.getElementById('f-account').value.trim(),
        password: document.getElementById('f-password').value,
      };
      const errEl = document.getElementById('formErr');
      btn.disabled = true;
      try {
        if (editing) await api('/api/domains/' + editing, { method: 'PUT', headers: {'Content-Type':'application/json'}, body: JSON.stringify(body) });
        else await api('/api/domains', { method: 'POST', headers: {'Content-Type':'application/json'}, body: JSON.stringify(body) });
        closeForm();
        await load();
      } catch (e) {
        errEl.textContent = e.message;
        errEl.scrollIntoView({ block: 'nearest' });
        btn.disabled = false;
      }
    };
    window.remove = async function(id) {
      if (!confirm('确定删除这个域名记录吗？')) return;
      try { await api('/api/domains/' + id, { method: 'DELETE' }); await load(); }
      catch (e) { alert(e.message); }
    };

    async function load() {
      domains = (await api('/api/domains')).domains;
      render();
    }

    // 统一的点击分发:关闭弹窗遮罩、关闭排序菜单
    document.addEventListener('click', (e) => {
      if (e.target.id === 'overlay') closeForm();
      if (!e.target.closest('#sortWrap')) closeSortMenu();
    });
    document.addEventListener('keydown', (e) => {
      if (e.key !== 'Escape') return;
      const overlay = document.getElementById('overlay');
      if (overlay && overlay.classList.contains('show')) closeForm();
      closeSortMenu();
    });
    // 未手动指定主题时,跟随系统外观变化同步图标
    const themeMedia = window.matchMedia('(prefers-color-scheme: dark)');
    if (themeMedia.addEventListener) {
      themeMedia.addEventListener('change', () => {
        if (!document.documentElement.dataset.theme) syncThemeButton();
      });
    }
    load().catch(e => {
      app.innerHTML = '<div class="screen"><div class="content-inner"><div class="list"><div class="list-empty"><div class="list-empty-icon" aria-hidden="true">' + ICONS.globe + '</div><h2>加载失败</h2><p>' + esc(e.message) + '</p></div></div></div></div>';
    });
  </script>
</body>
</html>`;
}
