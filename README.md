# esteban-web

Personal website and portfolio of **Esteban Cano**, AI Engineer, built with [Astro](https://astro.build) and served from [Cloudflare Workers](https://developers.cloudflare.com/workers/static-assets/) as static assets.

- English at `/`, Spanish at `/es/`
- Zero client-side JavaScript: plain HTML and CSS
- Self-hosted fonts (Inter, Inter Tight), optimized images, sitemap, Open Graph image and security headers

## Structure

```
apps/
  web/                    Astro site
    src/
      components/         Page sections (Hero, About, Achievements, ...)
      i18n/ui.ts          All site copy in English and Spanish
      data/profile.ts     Contact details and links
      layouts/Base.astro  <head>: SEO, hreflang, Open Graph, schema.org
      pages/              / , /es/ , 404, robots.txt
      styles/             Design tokens ("Noche costera") and global CSS
    public/               Static files (_headers, icons, og-image.png)
    scripts/              Image generator for icons and the share image
    wrangler.jsonc        Cloudflare Workers config
```

An `apps/api` Worker for interactive AI demos will be added later. API keys will live only in Cloudflare secrets, never in this repository.

## Local development

Requires Node.js 22+.

```bash
npm install
npm run dev       # http://localhost:4321
npm run check     # type check
npm run build     # output in apps/web/dist
npm run preview   # build and serve with Wrangler, as in production
```

To change a text, edit `apps/web/src/i18n/ui.ts`. To regenerate the icons and the share image after changing the photo: `node apps/web/scripts/make-images.mjs`.

## Deploy

Cloudflare Workers Builds deploys every push to `main` and creates a preview URL for each pull request.

| Setting | Value |
| --- | --- |
| Root directory | `/` (repository root) |
| Build command | `npm run build` |
| Deploy command | `npx wrangler deploy -c apps/web/wrangler.jsonc` |

The public domain is set in `apps/web/astro.config.mjs` (`SITE`) or with the `SITE_URL` environment variable.

## Secrets

Never commit API keys or `.env` / `.dev.vars` files; they are ignored by git. Use `wrangler secret put NAME` for production secrets and `.dev.vars` for local ones.
