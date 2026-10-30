# Thuwala Co. website

Static site. No database, no Flask, no paid services.

**Live files:** everything in [`site/`](site/).

## Run locally

```powershell
cd site
python -m http.server 4173
```

Open `http://localhost:4173`.

## Deploy for free

Point the host at the `site` folder:

- [Cloudflare Pages](https://pages.cloudflare.com/) — connect the GitHub repo, output directory `site`
- [Netlify](https://www.netlify.com/) — same, publish directory `site`
- [GitHub Pages](https://pages.github.com/) — set the source to `/site` on `main`, or copy `site` into `/docs`
- Vercel — `vercel.json` already rewrites to `/site`

Contact form opens WhatsApp (`265887873006`) with the brief filled in. Email remains `info@thuwalaco.com`.
