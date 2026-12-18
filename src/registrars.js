// 常用域名商预设:名称 → 续期入口
// 未列出的注册商可选"自定义"填写名称,续期链接走搜索兜底
export const REGISTRARS = {
  'Cloudflare': 'https://dash.cloudflare.com/?to=/:account/domains',
  'Spaceship': 'https://www.spaceship.com/',
  '阿里云': 'https://dc.console.aliyun.com/next/index#/domain-list/all',
  '腾讯云': 'https://console.cloud.tencent.com/domain',
};

export const CUSTOM_REGISTRAR = '__custom__';
