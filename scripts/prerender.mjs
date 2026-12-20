import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { createServer } from 'vite'
import { createElement } from 'react'
import { renderToString } from 'react-dom/server'
import { description, github, linkedin, name, role, site } from '../src/data/profile.js'
import { projects, repoUrl } from '../src/data/projects.js'
import { getPage, route } from '../src/routes.js'

const escape = value => value.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('"', '&quot;')
const languages = ['en', 'ar']
const routes = languages.flatMap(lang => [null, ...projects].map(item => route(lang, item)))

function metadata({ ar, lang, project, path, t }) {
  const url = site + path
  const title = project ? `${t(project.name)} | ${t(name)}` : `${t(name)} | ${t(role)}`
  const summary = t(project?.summary ?? description)
  const image = site + (project ? `work/${project.slug}.webp` : 'og-image.png')
  const person = {
    '@type': 'Person', '@id': `${site}#ahmed`, url: site, name: 'Ahmed Moheb Hamzah',
    alternateName: [...name, 'Ahmed Hamzah', 'أحمد محب حمزة'], jobTitle: role[0],
    sameAs: [github, linkedin],
    worksFor: { '@type': 'Organization', name: 'Hamzawi Soft', alternateName: 'حمزاوي سوفت' },
    alumniOf: { '@type': 'CollegeOrUniversity', name: 'UAE International University' },
    knowsAbout: ['Python', 'Django', 'FastAPI', 'AI agents', 'Machine learning', 'REST APIs', 'PostgreSQL', 'Frappe'],
    knowsLanguage: ['ar', 'en'],
  }
  const entity = project ? {
    '@type': project.repos ? 'SoftwareSourceCode' : 'CreativeWork',
    name: t(project.name), description: summary,
    [project.collaboration ? 'contributor' : 'author']: person, url, image, keywords: project.stack,
    codeRepository: project.repos?.map(repoUrl),
  } : person
  const schema = {
    '@context': 'https://schema.org',
    '@type': project ? 'WebPage' : 'ProfilePage',
    name: title, description: summary, url, inLanguage: lang, mainEntity: entity,
  }
  const alternates = [...languages, 'x-default'].map(language =>
    `<link rel="alternate" hreflang="${language}" href="${site + route(language, project)}" />`)
  return `<title>${escape(title)}</title>
    <meta name="description" content="${escape(summary)}" />
    <link rel="canonical" href="${url}" />
    ${alternates.join('\n    ')}
    <meta property="og:type" content="${project ? 'article' : 'profile'}" />
    <meta property="og:site_name" content="Ahmed Hamzah" />
    <meta property="og:locale" content="${ar ? 'ar_YE' : 'en_US'}" />
    <meta property="og:url" content="${url}" />
    <meta property="og:title" content="${escape(title)}" />
    <meta property="og:description" content="${escape(summary)}" />
    <meta property="og:image" content="${image}" />
    <meta property="og:image:alt" content="${escape(title)}" />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="${escape(title)}" />
    <meta name="twitter:description" content="${escape(summary)}" />
    <meta name="twitter:image" content="${image}" />
    <script type="application/ld+json">${JSON.stringify(schema).replaceAll('<', '\\u003c')}</script>
    <noscript><style>#gallery .additional{display:block}body :is(.more,.menu,.filters){display:none}</style></noscript>`
}

const template = await readFile('dist/index.html', 'utf8')
const vite = await createServer({
  server: { middlewareMode: true, hmr: false, watch: null },
  configFile: false,
  esbuild: { jsx: 'automatic' },
  appType: 'custom', optimizeDeps: { noDiscovery: true, include: [] },
})
try {
  const { default: App } = await vite.ssrLoadModule('/src/App.jsx')
  for (const path of routes) {
    const page = getPage(path)
    const html = template
      .replace('<html lang="en" dir="ltr">', `<html lang="${page.lang}" dir="${page.ar ? 'rtl' : 'ltr'}">`)
      .replaceAll('="./', `="${page.base}`)
      .replace(/<title>.*?<\/title>/, () => metadata(page))
      .replace('<div id="root"></div>', () => `<div id="root" data-path="${path}">${renderToString(createElement(App, { path }))}</div>`)
    await mkdir(`dist/${path}`, { recursive: true })
    await writeFile(`dist/${path}index.html`, html)
  }
  await writeFile('dist/sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${routes.map(path => `  <url><loc>${site}${path}</loc></url>`).join('\n')}
</urlset>\n`)
  await writeFile('dist/robots.txt', `User-agent: *\nAllow: /\nSitemap: ${site}sitemap.xml\n`)
  console.log(`Rendered ${routes.length} pages and sitemap for ${site}`)
} finally {
  await vite.close()
}
