import { mkdirSync, writeFileSync, cpSync } from 'node:fs'
import { languages } from './src/data.js'
import { components, file } from './src/ui.js'
import { appointment, contact } from './src/forms.js'
import { render } from './src/pages.js'

const folder = 'dist/'
mkdirSync(folder, { recursive: true })
cpSync('assets', folder + 'assets', { recursive: true })
const write = (path, data) => writeFileSync(folder + path, data)
const host = process.env.VERCEL_PROJECT_PRODUCTION_URL || process.env.VERCEL_URL
const base =
  process.env.SITE_URL?.replace(/\/$/, '') ||
  (host ? 'https://' + host : 'http://127.0.0.1:4173')
const canonical = (id, lang) =>
  base + '/' + (id === 'index' && lang === 'tr' ? '' : file(id, lang))
const urls = [],
  info = [
    '# Duru Klinik',
    '',
    '> Kurgusal akıllı klinik arayüzü. Gerçek bir sağlık hizmeti sunmaz.',
    '',
  ]
for (const lang of languages) {
  for (const page of Object.keys(components('index', lang).pages)) {
    const c = components(page, lang)
    const { pages, header, footer, t } = c
    const [name, desc] = pages[page]
    const title =
      (page === 'index' ? t('Akıllı Klinik', 'Smart Clinic') : name) +
      ' | Duru Klinik'
    const url = canonical(page, lang)
    const missing = page === '404'
    if (!missing) {
      urls.push(url)
      info.push(`- [${name}](${url}) — ${desc}`)
    }
    const schema = {
      '@context': 'https://schema.org',
      '@type': 'WebPage',
      name: title,
      description: desc,
      url,
      inLanguage: lang,
      isPartOf: { '@type': 'WebSite', name: 'Duru Klinik', url: base },
    }
    write(
      file(page, lang),
      `<!doctype html>
<html lang="${lang}" id="top"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
${missing ? '<meta name="robots" content="noindex"><script>if(location.protocol!=="file:")document.write(\'<base href="/">\')</script>' : ''}
<title>${title}</title><meta name="description" content="${desc}">
<link rel="canonical" href="${url}">
${languages.map((l) => `<link rel="alternate" hreflang="${l}" href="${canonical(page, l)}">`).join('\n')}
<meta property="og:type" content="website"><meta property="og:title" content="${title}"><meta property="og:url" content="${url}">
<meta property="og:description" content="${desc}"><meta property="og:image" content="${base}/assets/share.jpg">
<meta name="theme-color" content="#007e75"><link rel="icon" href="assets/mark.svg">
<link rel="preload" href="assets/latin.woff2" as="font" type="font/woff2" crossorigin>
<link href="assets/style.css" rel="stylesheet"><script src="assets/main.js" defer></script>
<script type="application/ld+json">${JSON.stringify(schema)}</script>
</head><body>${header}<main id="main">${render(c, contact)}</main>${footer}${appointment(c)}</body></html>`,
    )
  }
}
write(
  'sitemap.xml',
  `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls.map((url) => '<url><loc>' + url + '</loc></url>').join('\n')}</urlset>`,
)
write(
  'robots.txt',
  'User-agent: *\nAllow: /\nSitemap: ' + base + '/sitemap.xml\n',
)
write('llms.txt', info.join('\n'))
console.log(urls.length + ' pages and two 404 views built.')
