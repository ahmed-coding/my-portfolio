# Portfolio search implementation

`npm run build` produces HTML for each page in `dist/`. The English home page is `/`, and its Arabic counterpart is `/ar/`. Each project has its own page at `/projects/{slug}/` and `/ar/projects/{slug}/`. With 12 projects, this gives 26 pages.

- `scripts/prerender.mjs` renders React content, titles, descriptions, canonical URLs, `en`, `ar` and `x-default` alternates, social preview metadata and JSON-LD. It also writes `sitemap.xml` and `robots.txt`.
- The home pages describe Ahmed Moheb Hamzah using `ProfilePage` and `Person`. Project pages describe the work and link to public repositories where available. Team contributions use `contributor`.
- Each language has a distinct URL and document direction. All project links are in the original HTML. With JavaScript disabled, the full gallery is visible.
- The production build uses local fonts, responsive hero images and WebP project covers. The covers are illustrations. Repository activity dates describe GitHub history.

Run `npm run build` before `npm test`. The tests check generated pages, structured data, internal links, local files, PDF consistency and sitemap coverage. Use `npm run preview` to inspect the build. See [search engine setup](SEARCH_ENGINE_SETUP.md) for checks that require a public deployment and access to the relevant accounts.
