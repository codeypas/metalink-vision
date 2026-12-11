import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import tailwindcss from '@tailwindcss/vite'

// Content Security Policy, added to the production build only (the dev server needs inline
// scripts and websockets for hot reload). It only allows this site's own scripts, styles,
// fonts and images, plus the placeholder demo video host. Replace that host when the real
// video is added. Inline style attributes are allowed because the animation library uses them.
const csp = [
  "default-src 'self'",
  "script-src 'self'",
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data:",
  "font-src 'self' data:",
  "media-src 'self' https://commondatastorage.googleapis.com",
  "connect-src 'self'",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
].join('; ')

const securityMeta = {
  name: 'security-meta',
  apply: 'build',
  transformIndexHtml: () => [
    { tag: 'meta', attrs: { 'http-equiv': 'Content-Security-Policy', content: csp }, injectTo: 'head-prepend' },
  ],
}

export default defineConfig({
  plugins: [vue(), tailwindcss(), securityMeta],
})
