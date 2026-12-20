# Portfolio search implementation

`npm run build` produces HTML for each page in `dist/`. The English home page is `/`, and its Arabic counterpart is `/ar/`. Each project has its own page at `/projects/{slug}/` and `/ar/projects/{slug}/`. With 12 projects, this gives 26 pages.

- `scripts/prerender.mjs` renders React content, titles, descriptions, canonical URLs, `en`, `ar` and `x-default` alternates, social preview metadata and JSON-LD. It also writes `sitemap.xml` and `robots.txt`.
- The home pages describe Ahmed Moheb Hamzah using `ProfilePage` and `Person`. Project pages describe the work and link to public repositories where available. Team contributions use `contributor`.
- Each language has a distinct URL and document direction. All project links are in the original HTML. With JavaScript disabled, the full gallery is visible.
- The production build uses local fonts, responsive hero images and WebP project covers. The covers are illustrations. Repository activity dates describe GitHub history.
- Each project includes a breadcrumb in JSON-LD, a link to the next project and a relevant case study. The home pages include bilingual questions and answers linked to examples.
- `scripts/discovery.mjs` generates `llms.txt`, `llms-full.txt`, an `index.md` for each URL and `/.well-known/ard.json`. The manifest points to `portfolio.jsonld`, a read-only catalog of the profile and projects. The data comes from the same sources as the HTML. Vercel sends `noindex` on the full-text and Markdown copies to keep search results focused on the HTML.
- The [llms.txt proposal](https://llmstxt.org/) supports clients that read these files. [Google's search guidance](https://developers.google.com/search/docs/appearance/ai-features) explains how indexable pages, clear structure and original content help with discovery. Google does not use `llms.txt` as a ranking signal.

When adding a project, supply the 1080 × 720 illustration at `public/work/{slug}.webp` and a 540 × 360 thumbnail at `public/work/thumbs/{slug}.webp`. Publish only public source links and attribute team contributions with `collaboration: true`.

## Agent discovery checks

The `Link` response header advertises the ARD manifest and `llms.txt`. Vercel routes an explicit `Accept: text/markdown` request to the corresponding static document and sends `Vary: Accept`. Browsers get the HTML page by default. The `Content-Signal` policy requests that crawlers allow search and AI input and exclude the content from training. Compliance depends on the crawler.

With a fresh build and preview server running, use `node scripts/check-discovery.mjs http://127.0.0.1:4173/`. After deployment, run `node scripts/check-discovery.mjs` to check the public host. This also checks that ordinary HTML still works after requesting Markdown.

DNS-AID requires a domain with DNS control. The portfolio advertises a read-only catalog over HTTPS. It does not host an A2A agent or an MCP server.

Run `npm run build` before `npm test`. The tests check generated pages, structured data, internal links, local files, PDF consistency and sitemap coverage. Use `npm run preview` to inspect the build. See [search engine setup](SEARCH_ENGINE_SETUP.md) for checks that require a public deployment and access to the relevant accounts.
