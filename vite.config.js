import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import { resolve } from 'path'
import { createHash } from 'node:crypto'
import { readFileSync, writeFileSync } from 'node:fs'
import { getPageMetadata, notFoundMetadata, pageMetadata } from './src/data/pageMetadata.js'

const now = new Date()
const { version: appVersion } = JSON.parse(
  readFileSync(new URL('./package.json', import.meta.url), 'utf-8')
)

const htmlEntities = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }
const escapeHtml = value => value.replace(/[&<>"']/g, char => htmlEntities[char])

function renderMetadata(html, path, page = pageMetadata[path]) {
  const { title, description, url, image, imageAlt, robots } = getPageMetadata(path, page)
  const values = {
    TITLE: title,
    DESCRIPTION: description,
    URL: url,
    IMAGE: image,
    IMAGE_ALT: imageAlt,
    ROBOTS: robots
  }
  return html.replace(/__PAGE_(TITLE|DESCRIPTION|URL|IMAGE|IMAGE_ALT|ROBOTS)__/g, (_, field) =>
    escapeHtml(values[field])
  )
}

function publishStaticPages() {
  let config

  return {
    name: 'portfolio-static-pages',
    configResolved(resolvedConfig) {
      config = resolvedConfig
    },
    transformIndexHtml(html, context) {
      if (config.command === 'build') return html
      const path = (context.originalUrl ?? '/').split('?')[0].replace(/\/$/, '') || '/'
      return renderMetadata(html, Object.hasOwn(pageMetadata, path) ? path : '/')
    },
    writeBundle: {
      order: 'post',
      handler(output, bundle) {
        const directory = resolve(config.root, output.dir ?? config.build.outDir)
        const shell = readFileSync(resolve(directory, 'index.html'), 'utf-8')
        const hash = createHash('sha256')
        const precache = Object.keys(pageMetadata)

        for (const path of Object.keys(pageMetadata)) {
          const html = renderMetadata(shell, path)
          const file = path === '/' ? 'index.html' : `${path.slice(1)}.html`
          writeFileSync(resolve(directory, file), html)
          hash.update(html)
        }
        // Without this file, Cloudflare answers for anything missing with the homepage and a 200,
        // and may keep that answer for a day.
        writeFileSync(
          resolve(directory, '404.html'),
          renderMetadata(shell, '/404', notFoundMetadata)
        )

        for (const [file, entry] of Object.entries(bundle).sort(([a], [b]) => a.localeCompare(b))) {
          if (entry.type === 'chunk') {
            // Leave the optional WebGL renderer out of offline downloads.
            if (entry.moduleIds.some(id => id.includes('/node_modules/three/'))) continue
          } else if (!file.endsWith('.css')) {
            continue
          }
          precache.push(`/${file}`)
          hash.update(file)
        }

        for (const file of [
          'theme-init.js',
          'fonts/geist-latin-v5.3.1.woff2',
          'fonts/geist-mono-latin-v5.3.1.woff2',
          'lakshman-patel-resume.pdf',
          'images/fresh/reflect-thumb.webp',
          'images/fresh/trace-thumb.webp',
          'images/gallery/graphdone/01-thumb.webp',
          'icons/favicon.svg',
          'lakshman.jpg'
        ]) {
          precache.push(`/${file}`)
          hash.update(readFileSync(resolve(directory, file)))
        }

        const workerPath = resolve(directory, 'sw.js')
        const worker = readFileSync(workerPath, 'utf-8')
        const manifestPath = resolve(directory, 'manifest.json')
        const manifest = JSON.parse(readFileSync(manifestPath, 'utf-8'))

        hash.update(worker)
        hash.update(JSON.stringify(manifest))
        const buildId = hash.digest('hex').slice(0, 16)
        writeFileSync(
          workerPath,
          worker
            .replace('__BUILD_ID__', buildId)
            .replace("'__PRECACHE_URLS__'", JSON.stringify(precache))
        )
        writeFileSync(
          manifestPath,
          JSON.stringify({ ...manifest, version: appVersion }, null, 2) + '\n'
        )
      }
    }
  }
}

// Human date/time
const timeFmt = now.toLocaleTimeString('en-US', {
  hour: 'numeric',
  minute: '2-digit',
  hour12: true
})
const dateFmt = now.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })
const buildLabel = `${dateFmt} ${timeFmt}`

export default defineConfig({
  plugins: [vue(), publishStaticPages()],
  define: {
    __APP_VERSION__: JSON.stringify(appVersion),
    __BUILD_DATE__: JSON.stringify(buildLabel)
  },
  resolve: {
    alias: {
      '@': resolve(import.meta.dirname, 'src')
    }
  },
  server: {
    port: 3686,
    host: true,
    open: false
  },
  build: {
    target: 'esnext',
    minify: 'terser',
    terserOptions: {
      compress: {
        // Drop noisy logs in production but keep console.error/warn so
        // real failures (e.g. ErrorBoundary) remain visible in prod.
        drop_console: ['log', 'debug', 'info']
      }
    },
    cssMinify: true,
    rollupOptions: {
      output: {
        // Function form required by Vite 8 (Rolldown); the object form is rejected.
        manualChunks(id) {
          // Fetch Three's scene primitives and WebGL backend in parallel only
          // after the background has found a usable context.
          if (id.endsWith('/node_modules/three/build/three.core.js')) return 'three-core'
          if (id.includes('node_modules/vue/') || id.includes('node_modules/vue-router/')) {
            return 'vendor'
          }
        },
        chunkFileNames: 'assets/js/[name]-[hash].js',
        entryFileNames: 'assets/js/[name]-[hash].js',
        assetFileNames: assetInfo => {
          if (/\.(png|jpe?g|gif|svg|webp|ico)$/i.test(assetInfo.name)) {
            return 'assets/img/[name]-[hash][extname]'
          }
          if (/\.css$/i.test(assetInfo.name)) {
            return 'assets/css/[name]-[hash][extname]'
          }
          return 'assets/[name]-[hash][extname]'
        }
      }
    },
    sourcemap: false,
    reportCompressedSize: true
  },
  preview: {
    port: 4173,
    host: true
  },
  dev: {
    sourcemap: { css: true }
  }
})
