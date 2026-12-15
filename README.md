# ian-flores.github.io

Personal site for Ian Flores Siaca. Built with [Astro](https://astro.build),
deployed to GitHub Pages.

## Stack

- Astro 6 (TypeScript, strict)
- Content collections via the Content Layer API: `projects`, `posts`, `talks`
- Vanilla CSS with custom properties — light (warm sand) + dark (dusk canyon)
- MDX for posts, RSS feed at `/rss.xml`, sitemap at `/sitemap-index.xml`
- Deployed via [`withastro/action@v6`](https://github.com/withastro/action)

## Local development

```sh
npm install
npm run dev      # http://localhost:4321
npm run build    # build to dist/
npm run preview  # serve the built dist/
```

## Adding content

- **Projects** — add a markdown file under `src/content/projects/` with the
  schema in `src/content.config.ts`. Set `featured: true` to put it on the home
  page.
- **Posts** — add `.md` or `.mdx` under `src/content/posts/` with `pubDate`,
  `title`, and optional `description`/`tags`. Set `draft: true` to hide.
- **Talks** — add `.md` under `src/content/talks/` with `event`, `date`, and
  optional `slidesUrl`/`videoUrl`.

## Deploy

Push to `main`. The GitHub Action in `.github/workflows/deploy.yml` builds and
publishes to GitHub Pages.
