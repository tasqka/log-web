# log — marketing site

The public website for **log**, the type-what-you-ate AI food tracker: home page, blog with full essay articles, about, and legal pages.

## Stack

- [Vue 3](https://vuejs.org/) (Composition API, `<script setup>`) + [Vite](https://vite.dev/) + TypeScript
- No router library — lightweight path-based routing in `src/App.vue` (`history.pushState`)
- Styling: scoped CSS, dark theme with design tokens in `src/App.vue`

## Project structure

```
src/
  App.vue              # routes, home page, global styles/tokens
  blog/                # blog content layer
    types.ts           # post/block model + Unsplash img() helper
    postsA.ts          # featured post + first essays
    postsB.ts          # remaining essays
    index.ts           # allPosts / posts / getPost(slug)
  components/
    BlogPage.vue       # blog index (filters, featured, card grid)
    BlogArticle.vue    # single essay page (/blog/<slug>)
    AboutPage.vue, LegalPage.vue, SiteFooter.vue, FloatingNav.vue
public/
  favicon.svg, favicon.ico, apple-touch-icon.png
  404.html             # deep-link fallback for static hosts (see below)
```

## Setup

```sh
npm install
npm run dev        # dev server
npm run build      # type-check + production build to dist/
npm run preview    # serve the production build locally
```

## Routes

| Path             | Page                         |
| ---------------- | ---------------------------- |
| `/`              | Home                         |
| `/blog`          | Blog index                   |
| `/blog/<slug>`   | Single article               |
| `/about`         | About                        |
| `/legal`         | Legal                        |

Unknown `/blog/…` slugs render an in-app 404.

## Adding a blog post

1. Add a `BlogPost` object to `src/blog/postsA.ts` or `postsB.ts` (slug, category, title, excerpt, date, readTime, cover, blocks).
2. Blocks are `p` / `h` / `ul` / `quote` / `img` — see `src/blog/types.ts`.
3. Images: use `img('<unsplash-photo-id>')` so the URL stays consistent. All current photos are Unsplash License (royalty-free, commercial use allowed) and verified to resolve.

The featured post is the one exported as `featuredPost`; everything in `postsA`/`postsB` shows in the grid.

## Deployment

The build (`npm run build` → `dist/`) is fully static and deploys to **any static host at the domain root** (custom domain, `username.github.io`, Vercel, Netlify, Cloudflare Pages, …).

- **Vercel / Netlify / Cloudflare Pages** — no config needed; they rewrite unknown paths to `index.html`.
- **GitHub Pages** — enable Pages (deploy from `main`, root of `dist/` is produced by CI or a build action). Deep links work through `public/404.html`, which stashes the requested URL and bounces to the app shell; `index.html` restores it before Vue boots. ⚠️ This assumes the site is served at the **domain root** (user/organization site, or a custom domain). For a project subpath (`username.github.io/log-web/`) you would additionally need a Vite `base` option and a `404.html` that redirects to `/log-web/` instead of `/`.
- **SPA caveat** — the site uses the History API, so the host must either have an SPA fallback (Vercel/Netlify) or serve `404.html` for unknown paths (GitHub Pages).

### After you have a domain

Add absolute URLs for sharing previews (the crawler-relevant tags), e.g. in `index.html`:

```html
<link rel="canonical" href="https://your-domain.com/" />
<meta property="og:url" content="https://your-domain.com/" />
<meta property="og:image" content="https://your-domain.com/phone-mockup.png" />
```

`og:title` / `og:description` / `og:type` / `twitter:card` are already in place.

## Favicon

Square app-icon set generated from the brand rainbow:

- `/favicon.svg` — primary (all modern browsers)
- `/favicon.ico` — 16/32/48 fallback
- `/apple-touch-icon.png` — 180×180 for iOS "Add to Home Screen"
