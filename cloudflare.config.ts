import { defineConfig } from 'cf/config'

export default defineConfig({
  worker: {
    name: 'blog',
    compatibilityDate: '2026-12-02',
    workersDev: true,
    domains: ['blog.macoazo.top'],
    assets: {
      htmlHandling: 'auto-trailing-slash',
      notFoundHandling: '404-page',
    },
    observability: {
      enabled: true,
      traces: {
        enabled: true,
      },
    },
  },
})
