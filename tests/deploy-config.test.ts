import { readFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { describe, expect, it } from 'vitest';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const read = (relative: string): string => readFileSync(path.join(root, relative), 'utf8');

describe('GitHub Pages 部署基础配置', () => {
  it('vite.config.ts 设置 base 为 /GrapeDemo/，并保留 React 插件与 Vitest 配置', () => {
    const viteConfig = read('vite.config.ts');
    expect(viteConfig).toContain("base: '/GrapeDemo/'");
    expect(viteConfig).toContain('plugins: [react()]');
    expect(viteConfig).toContain("environment: 'jsdom'");
  });

  it('nginx.conf 兼容 /GrapeDemo/ 子路径，并保留原有 SPA 回退与静态资源缓存', () => {
    const nginxConfig = read('nginx.conf');
    expect(nginxConfig).toContain('location /GrapeDemo/ {');
    expect(nginxConfig).toContain('rewrite ^/GrapeDemo/(.*)$ /$1 break;');
    expect(nginxConfig).toContain('location /assets/ {');
    expect(nginxConfig).toContain('try_files $uri $uri/ /index.html;');
  });
});