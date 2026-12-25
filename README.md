# Thuwala Co.

Company website for Thuwala Co., a Lilongwe practice for administration, data, brand and operations.

## Stack

- [Astro](https://astro.build/) for a static, fast multi-page site
- TypeScript
- Tailwind CSS v4
- Self-hosted Newsreader and Schibsted Grotesk

## Run locally

```bash
npm install
npm run dev
```

Open the URL Astro prints, usually `http://localhost:4321`.

## Production build

```bash
npm run build
npm run preview
```

GitHub Pages builds with `GITHUB_PAGES=true` so asset paths resolve under `/thuwala-Co/`.

## Deploy

The live site is GitHub Pages: [https://thuwalabrian.github.io/thuwala-Co/](https://thuwalabrian.github.io/thuwala-Co/).

On push to `main`, `.github/workflows/deploy-pages.yml` builds the Astro site and publishes `dist/`.

Netlify and Vercel configs are included if you prefer those hosts. They build with the default `/` base path.

## Contact details used on the site

- Email: `thuwalabrian@gmail.com`
- Phone: `+265 887 580 622`
- WhatsApp: `+265 887 873 006`
- Location: Lilongwe, Malawi
- Hours: Monday–Friday, 08:00–17:00

The contact form opens WhatsApp with the brief filled in.

## Content notes

Placeholder case studies, named testimonials and sample metrics from the earlier Flask demo data were not carried forward. Add real client stories on the Work page when they are ready to publish.
