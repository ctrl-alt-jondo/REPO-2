# isaacmaltzer.com

Portfolio site for Isaac Maltzer. Built with [Astro](https://astro.build), deployed to GitHub Pages.
Live at https://isaacmaltzer.com.

**Docs:** `CLAUDE.md` (design system, workflow and rules; Claude Code reads it
automatically) · `docs/DESIGN-LOG.md` (every design decision, in order).

## How it works (the 60-second version)

Astro is a **static site generator**. You write pages as components; `npm run build`
turns them into plain HTML, CSS, and images in `dist/`. That folder is the whole site.
No server or database runs it: GitHub Pages just serves the files. That's why it's fast,
free to host, and can't be "hacked" the way a WordPress install can.

```
src/
├── content/projects/   ← ONE MARKDOWN FILE PER PROJECT. This is where you'll work most.
├── assets/thumbs/      ← Poster images (Astro auto-resizes them and converts them to WebP)
├── components/         ← Reusable pieces: ProjectCard, VideoPlayer
├── layouts/Base.astro  ← Shared <head>, sidebar, scroll-reveal + menu scripts
├── pages/              ← Each file = a URL
│   ├── index.astro         → /
│   ├── about.astro         → /about/
│   ├── contact.astro       → /contact/ (form)
│   ├── 404.astro           → shown for unknown URLs
│   └── work/[slug].astro   → /work/<project-file-name>/ (one page per project)
├── styles/global.css   ← Design tokens (colors, type scale, easing) + base styles
└── content.config.ts   ← The "schema": which fields every project must have
public/                 ← Copied as-is (favicon, CNAME)
.github/workflows/      ← The robot that builds + deploys on every push to main
```

## Adding a project

1. Drop a poster image in `src/assets/thumbs/`.
2. Create `src/content/projects/my-new-project.md`:

```md
---
title: "Project Title"
client: "Client Name"
roles: ["Design", "Animation"]
video:
  provider: vimeo        # vimeo | youtube | file
  id: "123456789"        # Vimeo/YouTube ID, or a full .mp4 URL for `file`
aspect: "16/9"           # 16/9, 4/5, 1/1, 9/16...
thumbnail: ../../assets/thumbs/my-poster.jpg
section: work            # reel | work
order: 15                # lower = earlier; gaps of 10 let you slot things in
---
A paragraph or three about the project. Plain Markdown: **bold**, links, lists all work.
```

The file name becomes the URL (`/work/my-new-project/`). If you mistype a field, the
build fails with a message naming the file and field.

## Running it locally

Requires Node 22+.

```bash
npm install
```

```bash
npm run dev
```

Then open http://localhost:4321. Edits hot-reload instantly.

## Private preview

`npm run build:preview` builds a copy of the site into `.preview/` that works from any
sub-folder (all links made relative). It's used to publish a private, clickable preview link
for design reviews. In that build, play buttons open the video on Vimeo/YouTube instead of
embedding it, and page changes are full page loads (the browser's cross-document view
transitions play the same fades). The real site is unaffected.

## Deploying (how an update goes live)

1. Changes are made and previewed on the working branch (`claude/...`).
2. Open a pull request from GitHub's compare page
   (`https://github.com/ctrl-alt-jondo/REPO-2/compare/main...<branch>`), then merge it.
3. Every push to `main` triggers `.github/workflows/deploy.yml`, which builds the site and
publishes it. Watch it run in the repo's **Actions** tab.

### One-time setup (done Dec 2026, kept for reference)

1. **Repo visibility.** GitHub Pages on a *private* repo needs a paid GitHub plan (Pro).
   Either make this repo public (nothing secret lives here) or upgrade.
2. **GitHub → Settings → Pages → Source:** choose **GitHub Actions**.
3. **Custom domain:** in the same Pages screen, enter `isaacmaltzer.com`, save, and
   tick **Enforce HTTPS** once the certificate is issued (can take up to ~an hour).
   (With Actions deploys the domain is stored in this Pages setting; `public/CNAME` is a harmless backup.)
4. **DNS at WordPress.com** (Upgrades → Domains → isaacmaltzer.com → DNS records):
   - Remove the existing `A` records for `@` that point at WordPress hosting.
   - Add four `A` records for `@`:
     `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`
   - Add a `CNAME` for `www` → `ctrl-alt-jondo.github.io`
   - **Leave MX/TXT records alone** if you use email on this domain.
5. (Recommended) Verify the domain under your GitHub account **Settings → Pages**, so
   nobody else can claim it for their own Pages site.

DNS changes usually show up within minutes, but can take up to 48 hours.

## Favicon

`public/favicon.svg`, `favicon.ico`, `apple-touch-icon.png`. Browsers cache favicons
very aggressively, so the `<link>` tags in `src/layouts/Base.astro` carry a version
(`?v=2`). **Bump the number whenever the icon changes.**

## Known to-dos

- `clickup-onboarding.md` streams a 115 MB MP4 from WordPress's servers. That link will
  likely break once the WordPress plan ends. Upload it to Vimeo/YouTube and swap the ID.
- The contact form (`src/pages/contact.astro`) posts to FormSubmit. It's activated and
  tested. Optional: swap the email in the form for FormSubmit's random alias so the
  address isn't readable in the page source.
- Tick **Enforce HTTPS** in Settings → Pages once the `www` certificate is issued.
- Bump the action versions in `deploy.yml` to clear GitHub's Node 20 deprecation warning.
