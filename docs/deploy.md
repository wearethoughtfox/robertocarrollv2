# Deploying and editing

The site is a SvelteKit Node server (`adapter-node`): every page is prerendered,
and the server exists to answer the redirects below. It is built for Coolify on
the Hetzner server, the same way Root and We Are Thought Fox are.

## Deploy

`.github/workflows/deploy.yml` runs on every push to `main`. It joins the
tailnet, asks Coolify to deploy, waits for the build, then checks the site
answers. Before its first run:

1. Create the application in Coolify (Railpack, start command `npm start`) and
   paste its UUID into `APP_UUID`.
2. Set `SITE_URL` to the address it serves.
3. Add three repository secrets: `TS_OAUTH_CLIENT_ID`, `TS_OAUTH_SECRET`,
   `COOLIFY_TOKEN`.

Until `APP_UUID` and `SITE_URL` are filled in, the run fails at its first step
with a message saying so. That is deliberate.

## Indexing

Every build carries `<meta name="robots" content="noindex">` unless it is built
with `INDEXABLE=true`. Set that environment variable on the Coolify app only
once it serves `robertocarroll.com`, available at build time, and redeploy: it
is read when the site is built, not when it runs. A preview address is then never indexed as
a copy of the real site.

## Sitemap

`/sitemap.xml` and the readable `/sitemap` page (linked from the footer) are
both made from `src/lib/server/page-list.js`: the menu, then every post. A new
post is listed by itself. A new page that isn't in the menu has to be added
there.

## Old addresses

`src/hooks.server.js` sends the old Jekyll site's addresses to the new ones
with a 301:

- `/writing/<slug>` → `/journalism/<slug>`, except the short story:
  `/writing/short-story-competition` → `/writing/odyssey`.
- Journal pages whose filename differs from the `slug:` in their front
  matter. Jekyll used the slug; this site uses the filename. The map is built
  from the front matter, so **don't remove `slug:` from an old file**.
- Six carried over from the old site's `_redirects`.
- `/work` and every project → the Thought Fox site: the same project where it has
  one, otherwise its work page (26 December 2026).
- The 29 blog posts taken off on 26 December 2026 → `/journal`. Copies are in
  `archive/`.
- `.html` and trailing-slash forms of all of the above.

Not carried over, because the content was not migrated: the scrapbook,
`/abu-dhabi/`, `/style-guide/`, and `/journal/current-status-en-vacances-2014`.

## Editing in the browser

Sveltia CMS is at `/admin/` (`static/admin/`). It signs in through the shared
Cloudflare Worker, so the site's hostname must be in the Worker's
`ALLOWED_DOMAINS`. A save commits straight to `main`, which deploys.

It edits the journal and journalism collections, and the Now, About
and Writing pages (`src/lib/content/pages/`). The home page has Svelte in it
and is edited by hand in `src/lib/content/home.md`.

Untested until the site has an address. On first use, save one old entry and
read the commit: no front matter key should disappear.
