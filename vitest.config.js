import { defineConfig } from 'vitest/config'
import vue from '@vitejs/plugin-vue'
import { resolve } from 'path'

export default defineConfig({
  plugins: [vue()],
  test: {
    environment: 'jsdom',
    globals: true,
    include: ['src/**/*.{test,spec}.{js,mjs,cjs,ts,mts,cts,jsx,tsx}'],
    coverage: {
      provider: 'v8',
      // Gate the logic modules (utils/composables/Icon). Views/sections are
      // presentational and covered indirectly via build + manual checks;
      // widen this as component tests grow.
      include: ['src/utils/**/*.js', 'src/composables/**/*.js', 'src/components/Icon.vue'],
      // Measured 2026-12-10: stmts 39.7 / branch 42.3 / funcs 35.3 / lines 43.1.
      // Thresholds sit just below measured values as a regression gate —
      // raise them as useLightbox/useScrollReveal/registerSW gain tests.
      thresholds: { statements: 35, branches: 38, functions: 30, lines: 38 }
    }
  },
  resolve: {
    alias: {
      '@': resolve(import.meta.dirname, 'src')
    }
  }
})
