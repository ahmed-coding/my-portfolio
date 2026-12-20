import test from 'node:test'
import assert from 'node:assert/strict'
import { existsSync, readFileSync } from 'node:fs'
import { projects, repoUrl } from '../src/data/projects.js'
import { site, resume, questions, networks } from '../src/data/profile.js'

const read = path => readFileSync(`dist/${path}`, 'utf8')
const vercel = JSON.parse(readFileSync('vercel.json', 'utf8'))
const languages = ['en', 'ar']
const pages = new Map()
for (const lang of languages) {
  for (const project of [null, ...projects]) {
    const suffix = project ? `projects/${project.slug}/` : ''
    const path = (lang === 'ar' ? 'ar/' : '') + suffix
    pages.set(site + path, { lang, project, suffix, html: read(path + 'index.html') })
  }
}

test('robots and sitemap list exactly the canonical pages', () => {
  assert.equal(pages.size, (projects.length + 1) * languages.length)
  const urls = [...read('sitemap.xml').matchAll(/<loc>(.*?)<\/loc>/g)].map(match => match[1])
  assert.deepEqual(urls.sort(), [...pages.keys()].sort())
  assert.ok(read('robots.txt').includes(`Sitemap: ${site}sitemap.xml`))
  assert.match(read('robots.txt'), /User-agent: \*\s+Content-Signal: search=yes, ai-input=yes, ai-train=no\s+Allow: \//)
})

test('the downloadable PDF is identical to the source résumé', () => {
  const pdf = readFileSync(`dist/${resume}`)
  assert.equal(pdf.subarray(0, 5).toString(), '%PDF-')
  assert.deepEqual(pdf, readFileSync(`public/${resume}`))
})

test('Google Search Console verification is served unchanged at the site root', () => {
  const file = 'googlec4596c0a1de0ac4e.html'
  assert.equal(read(file), `google-site-verification: ${file}`)
  assert.deepEqual(readFileSync(`dist/${file}`), readFileSync(`public/${file}`))
})

test('each language and project appears in the AI index and full text', () => {
  const index = read('llms.txt')
  const full = read('llms-full.txt')
  assert.match(index, /^# Ahmed Moheb Hamzah/)
  for (const [url, { html, lang, project }] of pages) {
    const doc = read(url.slice(site.length) + 'index.md')
    assert.ok(index.includes(`(${url}index.md)`))
    assert.ok(html.includes(`type="text/markdown" href="${url}index.md"`))
    assert.ok(full.includes(doc))
    assert.ok(doc.includes(`(${url})`))
    if (project) assert.ok(doc.includes(project.summary[lang === 'ar' ? 1 : 0]))
    else for (const { question, answer } of questions) {
      for (const text of [question, answer].map(pair => pair[lang === 'ar' ? 1 : 0])) {
        assert.ok(doc.includes(text) && html.includes(text))
      }
    }
  }
})

test('ARD advertises a real JSON-LD catalog with consistent project attribution', () => {
  const { entries } = JSON.parse(read('.well-known/ard.json'))
  assert.equal(entries[0].url, `${site}portfolio.jsonld`)
  const graph = JSON.parse(read('portfolio.jsonld'))['@graph']
  assert.equal(graph.length, pages.size - 1)
  const [person, ...work] = graph
  for (const item of work) {
    const { project } = pages.get(item.url)
    assert.equal(item[project.collaboration ? 'contributor' : 'author']['@id'], person['@id'])
    assert.deepEqual(item.codeRepository, project.repos?.map(repoUrl))
  }
})

test('social links have the confirmed destinations on every page', () => {
  const links = ['https://wa.me/967783772110', 'https://t.me/ahmed_hamza123', 'https://www.instagram.com/ahmed_coding/']
  for (const href of links) assert.ok(networks.some(network => network.href === href))
  for (const { html } of pages.values()) {
    for (const { label, href } of networks) assert.ok(html.includes(`href="${href}" aria-label="${label}"`))
  }
})

test('Markdown requests resolve to the matching document and exclude assets', () => {
  const [route] = vercel.routes
  assert.deepEqual(route.methods, ['GET', 'HEAD'])
  const accept = new RegExp(`^(?:${route.has[0].value})$`)
  assert.ok(accept.test('text/markdown'))
  assert.ok(accept.test('text/markdown, text/html;q=0.8'))
  for (const type of ['*/*', 'text/html', 'text/markdown;q=0', 'text/markdown;q=0.00, */*']) {
    assert.ok(!accept.test(type), type)
  }
  const source = new RegExp(route.src)
  for (const url of pages.keys()) {
    const { pathname } = new URL(url)
    assert.equal(pathname.replace(source, route.dest), `${pathname}index.md`)
  }
  for (const path of ['/robots.txt', '/index.md', '/googlec4596c0a1de0ac4e.html', '/assets/app.js', '/other/']) {
    assert.ok(!source.test(path))
  }
  assert.equal(route.headers.Vary, 'Accept')
  assert.equal(route.headers['Content-Type'], 'text/markdown; charset=utf-8')
  const home = vercel.headers.find(rule => rule.source === '/')
  assert.ok(home.headers.some(h => h.key === 'Vary' && h.value === 'Accept'))
  assert.ok(home.headers.some(h => h.key === 'Link' && h.value.includes('</.well-known/ard.json>; rel="ard"')))
})

for (const [url, { html, lang, project, suffix }] of pages) {
  test(`prerendered content and links: ${url}`, () => {
    assert.ok(html.includes(`<html lang="${lang}" dir="${lang === 'ar' ? 'rtl' : 'ltr'}">`))
    assert.equal(html.match(/<h1\b/g)?.length, 1)
    assert.ok(html.includes(`<link rel="canonical" href="${url}"`))
    for (const other of [...languages, 'x-default']) {
      const target = site + (other === 'ar' ? 'ar/' : '') + suffix
      assert.ok(html.includes(`hreflang="${other}" href="${target}"`))
    }
    const schema = JSON.parse(html.match(/<script type="application\/ld\+json">(.*?)<\/script>/s)[1])
    assert.equal(schema.url, url)
    assert.equal(schema.inLanguage, lang)
    assert.equal(schema['@type'], project ? 'WebPage' : 'ProfilePage')
    const entity = schema.mainEntity
    if (project) {
      assert.equal(schema.breadcrumb.itemListElement.at(-1).item, url)
      assert.equal(entity.name, project.name[lang === 'ar' ? 1 : 0])
      assert.deepEqual(entity.codeRepository, project.repos?.map(repoUrl))
      assert.equal(entity[project.collaboration ? 'contributor' : 'author'].name, 'Ahmed Moheb Hamzah')
    } else {
      assert.equal(entity.name, 'Ahmed Moheb Hamzah')
      assert.equal(html.match(/class="card /g)?.length, projects.length)
    }
    assert.ok(html.includes(`property="og:url" content="${url}"`))
    assert.ok(html.includes(resume))
    const image = html.match(/property="og:image" content="([^"]+)"/)[1]
    assert.ok(read('sitemap.xml').includes(`<image:loc>${image}</image:loc>`))
    const links = [...html.matchAll(/\b(?:src|href)="([^"]+)"/g)].map(m => m[1])
    for (const link of [image, ...links]) {
      const target = new URL(link, url)
      if (target.origin !== new URL(site).origin) continue
      const { hash } = target
      target.hash = ''
      if (target.pathname.endsWith('/')) {
        assert.ok(pages.has(target.href), link)
        if (hash) assert.ok(pages.get(target.href).html.includes(`id="${hash.slice(1)}"`), link)
      } else {
        assert.ok(existsSync(`dist${target.pathname}`), link)
      }
    }
  })
}
