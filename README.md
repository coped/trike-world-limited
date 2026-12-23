# Trike World Limited
### About
This is the application behind the Trike World Limited website.

Built with [Next.js 16](https://nextjs.org/) (App Router) and the [Bulma CSS Framework](https://bulma.io/).

### Development
Needs Node.js 20.9 or later.

```sh
npm ci          # install dependencies
npm run dev     # start the dev server at http://localhost:3000
npm run lint    # ESLint
npm test        # Vitest
npm run build   # lint, then a production build
```

In `next dev` the site also has a mock blog at `/posts`, with log in, posts and
account settings. It keeps its users and posts in memory, so every change is lost
when the dev server restarts. Log in as `example@user.com` or `another@user.com`,
both with the password `foobar`. Production builds leave the blog out: its pages
return 404 and the navbar has no Blog link.

### Deployment
The site is hosted on [Vercel](https://vercel.com/), which detects Next.js and runs
`npm run build`. There is no database and no environment variable to set. Images
are served from the existing S3 bucket.

The site lives at https://www.trike-world-limited.com. That address is set once, as
`SITE_URL` in `src/lib/site.ts`; the canonical links, `sitemap.xml`, `robots.txt` and
structured data all use it. Add new public pages to `PUBLIC_PATHS` in the same file.

### Author
Dennis Cope, https://coped.dev
