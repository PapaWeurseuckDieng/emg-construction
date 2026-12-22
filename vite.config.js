import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { projects } from './src/data/projects.js'

/* ---------------------------------------------------------------------
   SEO : génère robots.txt et sitemap.xml à chaque build, à partir de
   l'adresse du site (VITE_SITE_URL dans .env) et de la liste des projets.
   --------------------------------------------------------------------- */
function seoFiles(siteUrl) {
  const base = siteUrl.replace(/\/$/, '')
  const today = new Date().toISOString().slice(0, 10)
  const pages = [
    { path: '/', priority: '1.0' },
    { path: '/realisations', priority: '0.9' },
    { path: '/expertises', priority: '0.9' },
    { path: '/a-propos', priority: '0.8' },
    { path: '/contact', priority: '0.8' },
    ...projects.map((p) => ({ path: `/realisations/${p.slug}`, priority: '0.6' })),
  ]
  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${pages.map((p) => `  <url><loc>${base}${p.path}</loc><lastmod>${today}</lastmod><priority>${p.priority}</priority></url>`).join('\n')}
</urlset>
`
  const robots = `User-agent: *\nAllow: /\n\nSitemap: ${base}/sitemap.xml\n`

  return {
    name: 'seo-files',
    apply: 'build',
    generateBundle() {
      this.emitFile({ type: 'asset', fileName: 'sitemap.xml', source: sitemap })
      this.emitFile({ type: 'asset', fileName: 'robots.txt', source: robots })
    },
  }
}

// Configuration Vite : React + Tailwind CSS v4 (plugin officiel) + fichiers SEO.
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '')
  return {
    plugins: [react(), tailwindcss(), seoFiles(env.VITE_SITE_URL || 'https://emg-construction.vercel.app')],
    build: { chunkSizeWarningLimit: 1000 },
  }
})
