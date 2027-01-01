import { defineConfig, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// Set by the GitHub Pages workflow; both stay at "/" for local work.
const base = `${process.env.BASE_PATH ?? ''}/`
const siteUrl = process.env.SITE_URL?.replace(/\/$/, '')

/** WhatsApp only shows a link preview when the image address is complete. */
function absolutePreviewImage(): Plugin {
  return {
    name: 'absolute-preview-image',
    transformIndexHtml: {
      order: 'post',
      handler: (html) =>
        siteUrl ? html.replace(/content="[^"]*\/og\/invitation\.jpg"/g, `content="${siteUrl}/og/invitation.jpg"`) : html,
    },
  }
}

export default defineConfig({
  base,
  plugins: [react(), tailwindcss(), absolutePreviewImage()],
})
