# CLAUDE.md: working on isaacmaltzer.com

Claude Code loads this file at the start of every session in this repo. It is the
standing brief: who the site is for, how changes flow, what the design is, and what
has already been tried and rejected. Full history: `docs/DESIGN-LOG.md`.
Operations (deploy, DNS, form, favicon): `README.md`.

**Public repo.** Never commit personal details (email addresses, account or billing
info, private links). The contact email lives only where the form needs it.

## Who and how

- Owner: Isaac Maltzer, professional creative director / motion designer, learning
  to code. Explain the *why* behind engineering choices like an instructor, in
  design/animation terms where it helps (easing curves, layers, match cuts). Be
  direct; no flattery.
- Isaac reviews every change visually in a private preview before it goes live.

## Change workflow (follow every time)

1. Edit on the working branch (the session's assigned `claude/...` branch).
2. `npm run build` and verify (see Testing). For motion changes, verify frame by
   frame, not by eye.
3. `npm run build:preview` → publish `.preview/` to the private preview artifact
   (Portfolio Preview). Republish only changed files; remove old hashed
   `assets/Base.*` files.
4. Isaac approves → commit and push to the working branch.
5. Isaac opens a PR from GitHub's compare page (`main...<branch>`) and merges it.
   The GitHub Actions workflow deploys to isaacmaltzer.com in about a minute.
   Don't open PRs yourself unless asked.
- **Experiments** ("just preview this") go on a local-only branch, are never
  pushed, and are published to the preview only. If rejected: rebuild the preview
  from the working branch and delete the local branch.
- In this cloud environment, npm/astro need:
  `export NO_PROXY=localhost,127.0.0.1 no_proxy=localhost,127.0.0.1 npm_config_noproxy=localhost,127.0.0.1`

## Stack

- Astro 7 static site, content collection in `src/content/projects/*.md`
  (schema in `src/content.config.ts`), deployed by `.github/workflows/deploy.yml`.
- `<ClientRouter />` (client-side page transitions) in production only; the
  preview build (`PUBLIC_PREVIEW`) omits it and uses cross-document view
  transitions instead, so both paths must keep working.
- Fonts via Astro Fonts from Fontshare: Clash Grotesk (display, `--font-display`),
  Satoshi (body, `--font-body`).
- Contact form posts to FormSubmit (activated and tested Dec 2026). No email
  address is shown on the site; it remains only in the form endpoint.

## Design system (current, approved)

- White, minimal. "Restraint is the style; the work supplies the colour."
- Tokens in `src/styles/global.css`: `--mint #42ffc4` (fill only, never text on
  white), `--mint-ink #04241a`, `--text #111`, `--muted #6e6e6b`,
  `--radius 24px` (tiles), `--pill 999px`, `--ease-out cubic-bezier(0.16,1,0.3,1)`.
- Menu pills in the sidebar (nav + Say hello!) use the display face (Clash
  Grotesk 500, -0.025em), matching the About headline.
- Layout: fixed 300px sidebar on desktop (≥1024px); on phones the name is a sticky
  top bar with solid white plus a long eased white fade below it.
- **Frosted glass** pills (`.pill.glass`): fill on `::after` (fadeable layer),
  bevel and lift via box-shadows, cursor-following sheen on `::before` driven by
  `--glass-x/--glass-y` from JS. Mint-tinted glass for selected/accent items
  (`[aria-current]`, `.glass-mint`, `.glass-indicator`, `.glass-word`).
- **Nav pill flow**: only the selected item has a pill; clicking another stretches
  one mint shape across to it (keyframes: start → span both → end, 520ms). The
  page load starts at the click; the flow's start time is saved in
  `sessionStorage` and the new page resumes it mid-motion (`window.__navFlow`,
  inline script after `</nav>` in `Base.astro`).
  **Liquid glass**: while flowing, the indicator is a lens above the menu text:
  it carries an inert copy of the `<ul>` bent by an SVG displacement filter
  (`#liquid-glass`). The map is four edge strips: each pushes weakly in from
  its edge (PUSH 0.35) and curves pixels along the edge (CURVE 0.9 top/bottom,
  SIDE_CURVE 0.45 sides) so text bows around the rim instead of being crushed.
  Side bands BAND 24px; top/bottom capped at 30% of height so the middle stays
  clean. STRENGTH 36. Edges move with overlapping action (leading edge over the
  first 68%, trailing follows); bend strength tracks edge speed (Screen-blended
  humps), 0 at rest. Driven per frame by rAF.
  **Scale in / out**: when there is no pill to flow from (desktop Say hello page →
  menu) the indicator grows from the clicked pill's centre (ease-out 0.22,1,0.36,1);
  going to Say hello (`a[data-flow-out]`, outside the track) it shrinks into the old
  pill's centre. Both keep the lens copy (text never covered), bend strength follows
  edge speed and is capped at 0.6 x the pill's current height.
  **Touch devices get no warp** (`(max-width: 1023px), (hover: none)`, NO_WARP in
  Base.astro + matching media query in global.css): iOS WebKit rendered the SVG
  filter badly ("busted on iPhone"), so there the indicator sits under the real text
  and just slides. Desktop Safari not yet verified.
- **Playful sidebar letters**: "Creative Director" letters flash mint/teal/blue/
  indigo/violet/purple and fade back; "Motion Designer" letters dodge the cursor
  (34px radius, max 6px, 700ms overshoot ease).
- **Page transitions**: content cross-dissolve: old out 440ms ease-out, new in
  960ms ease-out after 80ms. Sidebar is excluded (`transition:animate="none"`).
  Card → work page: the whole video box (`.media` / `.player`, incl. border and
  rounded corners) morphs; play button fades in 650ms later.
- About and Contact headlines: cap tops aligned with the sidebar name on desktop.
- About headline: "I'm Isaac." always on line 1; "creative director" and
  "motion designer" in mint glass bubbles.
- Video play buttons: hidden until hover (or keyboard focus) on mouse devices;
  always visible on touch screens (`@media (hover: hover)` in VideoPlayer).
- Thumbnails are local files in `src/assets/thumbs/`, NOT pulled live from
  Vimeo/YouTube. When a thumbnail changes on Vimeo, re-download it (Vimeo
  oEmbed `thumbnail_url`, swap the size suffix for `d_1920x1080`) over the file.
- Work pages: mint glass X (top right, desktop fixed); Escape also closes.
- Mobile menu: Work / About / Say hello! always in one row, scrubbed out
  (fade + shrink) over the first 90px of scroll; no hamburger. LinkedIn sits at the
  page's bottom-left.
- Favicon: "IM" outlined from Clash Grotesk Medium, #111 on a white rounded square.
  Links carry `?v=N`; bump N whenever the icon changes (browsers cache favicons hard).

## Rejected directions (don't re-propose without being asked)

- Unicorn Studio / WebGL animated backdrops, as a hero (twice) and site-wide
  with a mint scene. All reverted.
- Serif / "editorial" typography (read as a wedding videographer site).
- Orange accent (replaced by mint).
- Copyright line in the footer.
- White (non-mint) glass everywhere + glass name card + white panel behind the
  work grid on a coloured backdrop (Dec 2026 experiment, "looks bad"). If mint
  ever needs to be toggleable, gate the mint rules behind
  `[data-glass="mint"]` on `<html>`.

## Testing and gotchas

- Motion: record with Playwright video and sample frames with ffmpeg; test with
  the cursor *resting on the clicked item* (hover styles caused a past regression).
- Never put `transition:animate` on `<html>`: it names the root and makes the
  sidebar vanish mid-transition.
- `[aria-current]:hover` out-specifies `.is-flowing` rules; keep the explicit
  overrides in `global.css`.
- Named view-transition elements are painted as their own layer: whatever is
  outside the named element (borders, overlays) pops in at the end. Name the
  container, not the image.
- iOS Safari clips the `box-shadow` of an animating element to a square while
  it's on its own GPU layer. Don't animate elements that carry a box-shadow; the
  play button draws its shadow as a radial gradient on `.disc::before` instead.
- Inline-block glass bubbles inside headings use `line-height: 1` and negative
  block margins so they don't push lines apart.
- The preview sandbox blocks fetches to other hosts and remote images; the live
  site has no such limit.
