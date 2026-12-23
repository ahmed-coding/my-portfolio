import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { createServer } from 'vite'
import { createElement } from 'react'
import { renderToString } from 'react-dom/server'
import { description, email, github, instagram, linkedin, name, role, site, telegram } from '../src/data/profile.js'
import { projects, repoUrl } from '../src/data/projects.js'
import { getPage, route } from '../src/routes.js'
import { writeDiscovery } from './discovery.mjs'

const escape = value => value.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('"', '&quot;')
const languages = ['en', 'ar']
const pages = languages.flatMap(lang => [null, ...projects].map(item => getPage(route(lang, item))))
const imageURL = project => site + (project ? `work/${project.slug}.webp` : 'og-image.png')

function structuredData({ lang, project, path, t }) {
  const url = site + path
  const title = project ? `${t(project.name)} | ${t(name)}` : `${t(name)} | ${t(role)}`
  const summary = t(project?.summary ?? description)
  const image = imageURL(project)
  const person = {
    '@type': 'Person', '@id': `${site}#ahmed`, url: site, name: 'Ahmed Moheb Hamzah',
    alternateName: [...name, 'Ahmed Hamzah', 'أحمد محب حمزة'], jobTitle: role[0],
    sameAs: [github, linkedin, instagram, telegram], email,
    address: { '@type': 'PostalAddress', addressLocality: 'Sana’a', addressCountry: 'YE' },
    worksFor: {
      '@type': 'Organization', '@id': `${site}#hamzawi-soft`, name: 'Hamzawi Soft', alternateName: 'حمزاوي سوفت',
      founder: { '@id': `${site}#ahmed` },
    },
    alumniOf: { '@type': 'CollegeOrUniversity', name: 'UAE International University' },
    knowsAbout: ['ERP systems', 'Business software', 'Python', 'Django', 'FastAPI', 'ASP.NET Core', 'C#', 'AI agents', 'MCP', 'RAG', 'Machine learning', 'Microservices', 'REST APIs', 'PostgreSQL', 'MySQL', 'Frappe', 'POS', 'Inventory systems'],
    knowsLanguage: ['ar', 'en'],
  }
  const entity = project ? {
    '@type': project.repos ? 'SoftwareSourceCode' : 'CreativeWork',
    '@id': `${url}#project`, name: t(project.name), description: summary,
    [project.collaboration ? 'contributor' : 'author']: person, url, image, keywords: project.stack,
    codeRepository: project.repos?.map(repoUrl),
  } : person
  return {
    '@context': 'https://schema.org',
    '@type': project ? 'WebPage' : 'ProfilePage',
    '@id': `${url}#page`, name: title, description: summary, url, inLanguage: lang, mainEntity: entity,
    isPartOf: { '@type': 'WebSite', '@id': `${site}#website`, name: name[0], url: site, inLanguage: languages },
    breadcrumb: project ? {
      '@type': 'BreadcrumbList', itemListElement: [
        { '@type': 'ListItem', position: 1, name: t(name), item: site + route(lang) },
        { '@type': 'ListItem', position: 2, name: t(project.name), item: url },
      ],
    } : undefined,
  }
}

function metadata(page) {
  const { ar, project, base } = page
  const schema = structuredData(page)
  const { name: title, description: summary, url } = schema
  const image = imageURL(project)
  const alternates = [...languages, 'x-default'].map(language =>
    `<link rel="alternate" hreflang="${language}" href="${site + route(language, project)}" />`)
  return `<title>${escape(title)}</title>
    <meta name="description" content="${escape(summary)}" />
    <link rel="canonical" href="${url}" />
    <link rel="alternate" type="text/markdown" href="${url}index.md" />
    <link rel="describedby" href="${base}llms.txt" />
    <link rel="ard" href="${base}.well-known/ard.json" />
    ${ar ? `<link rel="preload" href="${base}fonts/alexandria.woff2" as="font" type="font/woff2" crossorigin />\n    ` : ''}${alternates.join('\n    ')}
    <meta property="og:type" content="${project ? 'article' : 'profile'}" />
    <meta property="og:site_name" content="Ahmed M. Hamzah" />
    <meta property="og:locale" content="${ar ? 'ar_YE' : 'en_US'}" />
    <meta property="og:locale:alternate" content="${ar ? 'en_US' : 'ar_YE'}" />
    <meta property="og:url" content="${url}" />
    <meta property="og:title" content="${escape(title)}" />
    <meta property="og:description" content="${escape(summary)}" />
    <meta property="og:image" content="${image}" />
    <meta property="og:image:width" content="${project ? 1080 : 1200}" />
    <meta property="og:image:height" content="${project ? 720 : 630}" />
    <meta property="og:image:alt" content="${escape(title)}" />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="${escape(title)}" />
    <meta name="twitter:description" content="${escape(summary)}" />
    <meta name="twitter:image" content="${image}" />
    <meta name="twitter:image:alt" content="${escape(title)}" />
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
  for (const page of pages) {
    const { path } = page
    const html = template
      .replace('<html lang="en" dir="ltr">', `<html lang="${page.lang}" dir="${page.ar ? 'rtl' : 'ltr'}">`)
      .replaceAll('="./', `="${page.base}`)
      .replace(/<title>.*?<\/title>/, () => metadata(page))
      .replace('<div id="root"></div>', () => `<div id="root" data-path="${path}">${renderToString(createElement(App, { path }))}</div>`)
    await mkdir(`dist/${path}`, { recursive: true })
    await writeFile(`dist/${path}index.html`, html)
  }
  await writeDiscovery(pages)
  await writeFile('dist/portfolio.jsonld', JSON.stringify({
    '@context': 'https://schema.org',
    '@graph': pages.filter(page => page.project || !page.ar).map(page => {
      const { mainEntity, inLanguage } = structuredData(page)
      if (!page.project) return mainEntity
      const credit = page.project.collaboration ? 'contributor' : 'author'
      return { ...mainEntity, inLanguage, [credit]: { '@id': `${site}#ahmed` } }
    }),
  }, null, 2) + '\n')
  await writeFile('dist/sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
${pages.map(({ path, project }) => `  <url><loc>${site}${path}</loc><image:image><image:loc>${imageURL(project)}</image:loc></image:image></url>`).join('\n')}
</urlset>\n`)
  await writeFile('dist/robots.txt', `User-agent: *
Content-Signal: search=yes, ai-input=yes, ai-train=no
Allow: /

Sitemap: ${site}sitemap.xml
`)
  console.log(`Rendered ${pages.length} HTML pages, Markdown, discovery files and sitemap for ${site}`)
} finally {
  await vite.close()
}
