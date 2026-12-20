# Search engine setup

The canonical origin is `https://ahmed-coding.vercel.app/`. Update `site` in `src/data/profile.js` and the portfolio links in the résumé and GitHub profile if the primary domain changes.

1. Run `npm ci`, `npm run build` and `npm test`. Deploy `dist` using the Vercel configuration in this repository.
2. Check the public [robots file](https://ahmed-coding.vercel.app/robots.txt) and [sitemap](https://ahmed-coding.vercel.app/sitemap.xml). Confirm the sitemap includes both languages. Check that production serves the correct HTML for a deep link such as `/ar/projects/fashion/`, including on reload.
3. Add the exact HTTPS URL prefix in [Google Search Console](https://search.google.com/search-console/). Select HTML file verification. The supplied file is in `public/`. Confirm that the [verification URL](https://ahmed-coding.vercel.app/googlec4596c0a1de0ac4e.html) responds with HTTP 200 and the original verification text. Click Verify in the account that issued the file. Keep the file in place after verification.
4. Submit `sitemap.xml`. Inspect `/`, `/ar/` and a sample of project URLs. Check the selected canonical and request indexing for important pages if appropriate.
5. Import the verified property into [Bing Webmaster Tools](https://www.bing.com/webmasters/) or verify there separately and submit the same sitemap.

Track impressions, clicks and queries by page and language. Crawling, indexing and placement are controlled by each search engine.
