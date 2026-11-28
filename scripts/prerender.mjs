import { readFile, writeFile } from 'node:fs/promises'
import { profile, render } from '../.prerender/entry-static.js'

const page = new URL('../dist/index.html', import.meta.url)
const template = await readFile(page, 'utf8')
const root = '<div id="root"></div>'
if (!template.includes(root)) throw new Error('Missing HTML render target')

const siteUrl = process.env.SITE_URL?.trim()
const escapeHtml = (value) => value.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;').replaceAll('>', '&gt;')
const structuredData = {
  '@context': 'https://schema.org',
  '@type': 'ProfilePage',
  mainEntity: {
    '@type': 'Person',
    name: profile.name,
    jobTitle: 'Frontend Developer',
    sameAs: [profile.github, profile.linkedin],
  },
}

let metadata = ''
if (siteUrl) {
  const url = new URL(siteUrl)
  if (!['https:', 'http:'].includes(url.protocol) || url.search || url.hash || url.username || url.password) {
    throw new Error('SITE_URL must be an HTTP(S) page URL without credentials, a query, or a fragment')
  }
  const escapedUrl = escapeHtml(url.href)
  structuredData.url = url.href
  metadata = `<link rel="canonical" href="${escapedUrl}"><meta property="og:url" content="${escapedUrl}">`

  await writeFile(new URL('../dist/sitemap.xml', import.meta.url),
    `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"><url><loc>${escapedUrl}</loc></url></urlset>\n`)

  if (url.pathname === '/') {
    await writeFile(new URL('../dist/robots.txt', import.meta.url),
      `User-agent: *\nAllow: /\nSitemap: ${new URL('sitemap.xml', url).href}\n`)
  }
}

const jsonLd = JSON.stringify(structuredData).replaceAll('<', '\\u003c')
await writeFile(page, template
  .replace(root, () => `<div id="root">${render()}</div>`)
  .replace('</head>', () => `${metadata}<script type="application/ld+json">${jsonLd}</script></head>`))
