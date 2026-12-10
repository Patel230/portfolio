/// <reference types="vite/client" />

// Build-time globals injected by vite.config.js (`define`).
declare const __APP_VERSION__: string
declare const __BUILD_DATE__: string

declare module '*.vue' {
  import type { DefineComponent } from 'vue'
  const component: DefineComponent<{}, {}, any>
  export default component
}
