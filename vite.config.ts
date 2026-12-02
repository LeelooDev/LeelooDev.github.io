import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { cloudflare } from '@cloudflare/vite-plugin'

// 客户端在 CF_BUILD=1（pnpm build:cf / deploy:cf）时启用 cloudflare() 生成 .cloudflare/output；
// 普通 pnpm build / GitHub Pages 构建输出到 dist，SSR 构建输出到 dist-ssr 供 prerender 使用。
export default defineConfig(({ isSsrBuild }) => {
  const env = (globalThis as { process?: { env?: Record<string, string | undefined> } }).process?.env
  const useCloudflare = !isSsrBuild && env?.CF_BUILD === '1'
  return {
    plugins: useCloudflare ? [react(), cloudflare()] : [react()],
    build: {
      outDir: isSsrBuild ? 'dist-ssr' : 'dist',
      emptyOutDir: true,
    },
  }
})
