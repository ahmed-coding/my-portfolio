import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import { site } from '../src/data/profile.js'
import { projects } from '../src/data/projects.js'
import { route } from '../src/routes.js'

const base = new URL(process.argv[2] || site)
const paths = ['en', 'ar'].flatMap(lang => [null, ...projects].map(p => route(lang, p)))

async function verify(path, markdown) {
  const accept = markdown ? 'text/markdown' : 'text/html'
  const res = await fetch(new URL(path, base), {
    headers: { Accept: accept }, redirect: 'error', signal: AbortSignal.timeout(20000),
  })
  const context = `${res.url} (${accept})`
  assert.equal(res.status, 200, context)
  assert.ok(res.headers.get('content-type')?.startsWith(accept), context)
  assert.match(res.headers.get('vary') || '', /\baccept\b/i, context)
  assert.match(res.headers.get('link') || '', /<\/\.well-known\/ard.json>;\s*rel="ard"/, context)
  const body = await res.text()
  if (markdown) {
    assert.match(res.headers.get('content-type'), /charset=utf-8/i, context)
    const expected = await readFile(`dist/${path}index.md`, 'utf8')
    assert.ok(body.replaceAll('\r\n', '\n') === expected.replaceAll('\r\n', '\n'), context)
  } else {
    assert.ok(body.includes(`<link rel="canonical" href="${site + path}"`), context)
    assert.doesNotMatch(res.headers.get('x-robots-tag') || '', /noindex/i)
  }
}

for (let i = 0; i < paths.length; i += 4) {
  await Promise.all(paths.slice(i, i + 4).map(async path => {
    await verify(path, true)
    await verify(path, false)
  }))
}
const robots = await fetch(new URL('robots.txt', base), { signal: AbortSignal.timeout(15000) })
assert.match(await robots.text(), /Content-Signal: search=yes, ai-input=yes, ai-train=no/)
console.log(`${base} — ${paths.length} HTML and Markdown pairs, links, Vary and Content Signals verified`)
