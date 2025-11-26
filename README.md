# EmChat (Nuxt 3)

This project has been upgraded from Gridsome to Nuxt 3.

## Scripts

- `npm run dev`: Start dev server
- `npm run build`: Build for production
- `npm run preview`: Preview production build
- `npm run generate`: Generate static site for GitHub Pages
- `npm run deploy`: Deploy `dist` to GitHub Pages

## GitHub Pages

Configured for GitHub Pages at `/emchat` via `app.baseURL` and Nitro `github_pages` preset. The static output is in `dist` after `npm run generate`.

## Notes

- Tailwind is loaded via CDN in `nuxt.config.ts`.
- Chat overlay runs client-side only (`ssr: false`).
