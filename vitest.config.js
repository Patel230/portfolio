import { defineConfig } from 'vitest/config'
import vue from '@vitejs/plugin-vue'
import { resolve } from 'path'

export default defineConfig({
  plugins: [vue()],
  test: {
    environment: 'jsdom',
    globals: true,
    include: ['{src,cloudflare}/**/*.{test,spec}.{js,mjs,cjs,ts,mts,cts,jsx,tsx}'],
    coverage: {
      provider: 'v8',
      // Gate the logic modules (utils/composables/Icon). Views/sections are
      // presentational and covered indirectly via build + manual checks;
      // widen this as component tests grow.
      include: ['src/utils/**/*.js', 'src/composables/**/*.js', 'src/components/Icon.vue'],
      // Measured 2026-12-23: stmts 51.0 / branch 47.9 / funcs 55.3 / lines 53.7.
      // Thresholds sit just below measured values as a regression gate —
      // raise them as useLightbox/useScrollReveal/registerSW gain tests.
      thresholds: { statements: 48, branches: 45, functions: 52, lines: 50 }
    }
  },
  resolve: {
    alias: {
      '@': resolve(import.meta.dirname, 'src')
    }
  }
})
