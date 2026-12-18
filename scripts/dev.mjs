// 开发模式:监听 src/ 变化实时打包 _worker.js,同时启动 wrangler dev。
// 用法: npm run dev [-- --port 8787]
import { context } from 'esbuild';
import { spawn } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const ctx = await context({
  entryPoints: ['src/index.js'],
  bundle: true,
  format: 'esm',
  target: 'es2022',
  legalComments: 'inline',
  outfile: '_worker.js',
});
await ctx.watch();

const wranglerBin = fileURLToPath(new URL('../node_modules/wrangler/bin/wrangler.js', import.meta.url));
const child = spawn(process.execPath, [wranglerBin, 'dev', ...process.argv.slice(2)], {
  stdio: 'inherit',
});

async function shutdown(code = 0) {
  child.kill();
  await ctx.dispose().catch(() => {});
  process.exit(code);
}
process.on('SIGINT', () => shutdown(0));
process.on('SIGTERM', () => shutdown(0));
child.on('exit', (code) => shutdown(code ?? 0));
