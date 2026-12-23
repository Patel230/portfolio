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
      // Measured 2026-12-23: stmts 39.85 / branch 37.98 / funcs 50.66 / lines 41.59.
      // (Removing the unused, fully-tested useTypingEffect and vTilt dropped
      // the aggregate; thresholds sit just below measured values as a
      // regression gate — raise them as useLightbox/useScrollReveal/registerSW
      // gain tests.)
      thresholds: { statements: 38, branches: 36, functions: 49, lines: 40 }
    }
  },
  resolve: {
    alias: {
      '@': resolve(import.meta.dirname, 'src')
    }
  }
})
