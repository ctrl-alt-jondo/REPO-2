# Design log: isaacmaltzer.com

A record of every design and build decision, in order. Each entry: what was asked,
what was done, and why. Newest work is at the bottom. Keep adding to it.

Built with Claude Code (cloud sessions), starting 5 Dec 2026.

---

## 1. Rebuild and content (5 Dec 2026)

- **Goal:** rebuild the portfolio that lived on WordPress.com as a site designed and
  iterated in Claude Code, deployed from GitHub to isaacmaltzer.com. Domain stays
  registered at WordPress.com.
- **Stack chosen:** Astro static site + GitHub Pages. Why: no server or database to
  maintain or get hacked, free hosting, fast. Projects are Markdown files.
- **Private preview:** `npm run build:preview` makes a link-relative copy published
  as a private Claude artifact ("Portfolio Preview"), so every change is reviewed
  visually before going live.
- **Content edits:**
  - Removed: Civilian Agency brand/mission statement, Career Education YouTube
    channel intro, Mission Hospital teen alcohol education spots (two).
  - Removed the "Fun randoms" section; its one video moved into the main grid.
  - Added **Calendly Rebrand Launch** (client Calendly, role Creative Director,
    YouTube). Copy: "Hero launch video for full rebrand of Calendly. I acted as
    Creative Director on the relaunch hero video as well as Executive Producer on
    rebrand keynote announcement."
  - Order (reel always on top, then left→right, top→bottom; set by `order:` in
    each project file): Power Digital Rebrand Announcement, Calendly Rebrand
    Launch, Declaration (Super Bowl 2022), Title Treatments (Charthouse),
    Introducing ClickUp 3.0, Spin Right into Friday, Glass & Gradients, New User
    Onboarding, LevelUp 2023 Promo, Whiteboards Launch, Summarize with ClickUp AI,
    Returning to Work, IsaacMaltzer.com Explorations, Times Square Animated
    Billboard.

## 2. Finding the look

- **WebGL backdrop prototype** (Unicorn Studio-style hero) → rejected.
- **"Exponentially more simplistic":** white background, layout modelled on a clean
  portfolio template (sidebar + grid). Kept.
- **Warping-gradient backdrop** → rejected ("looks like ass"); back to white.
- **Serif editorial type** → rejected (read as a wedding videographer site).
- **Final type:** Clash Grotesk (display) + Satoshi (body), tight geometric sans.
- **Accent:** mint `#42ffc4` (from the IM logo) instead of orange.
- **Corner rounding:** 24px on all work tiles.
- Removed the copyright line: as clean as possible.
- Spin into Friday and Returning to Work thumbnails scaled up to fill their tiles
  (no letterbox bars).

## 3. Playfulness and glass

- **"Creative Director"** letters flash colour under the cursor: mint → teal →
  blue → indigo → violet → purple, fading back slowly (snap on, 1.2s tail).
- **"Motion Designer"** letters first lifted on hover (same easing up and down,
  must finish the rise before falling), then changed to **dodge the cursor**
  within a small radius (34px, max 6px push, 700ms soft-overshoot ease).
- **Frosted glass pills** (reference: chaseohlson.com overlays): subtle 3D, mint
  tint grading to white. Applied to Work/About, Say hello, LinkedIn.
- **Flowing nav pill:** only the selected item has a pill; clicking another
  stretches the mint shape across to it like liquid, leaving the old item as plain
  text. Fixed a glitch where the pill blinked on page load, and a regression where
  a hover ring appeared on the target mid-flow (CSS specificity).
- **Cursor-following sheen** (first on the X button) applied to all mint glass:
  nav, About bubbles.

## 4. Pages

- **About:** headline "I'm Isaac. / A creative director, motion designer, and
  opinionated film debater." "I'm Isaac." always alone on line 1. The two roles get
  mint glass bubbles. Headline cap-height aligned with the sidebar name on desktop.
- **Work pages:** mint glass **X** top-right returns to the homepage; Escape too.
  (Artifact comment: the video-area gradient made longer and subtler.)
- **Mobile:** Say hello! joins Work/About in one row with the same pill flow;
  LinkedIn moves to the page's bottom-left. No hamburger: the row is always there
  and shrinks/fades away over the first 90px of scroll, returning at the top.
  Solid white behind the name with a long, eased fade to clear below.

## 5. Going live

- Repo made public (needed for free GitHub Pages; nothing secret in it), default
  branch set to `main`, `github-pages` environment allowed to deploy from `main`.
- DNS at WordPress.com: four `A` records to GitHub Pages + `www` CNAME to
  `ctrl-alt-jondo.github.io`. HTTPS certificate issued by GitHub.
- WordPress plan: keep the domain registration renewing; the hosting plan is no
  longer needed once the switch is settled (turn off auto-renew, export any old
  content first).

## 6. Polish after launch

- **Favicon:** "IM" outlined from Clash Grotesk Medium, black on a white rounded
  square (SVG + ICO + Apple touch icon). Browsers showed the cached old WordPress
  icon, so the links got a version tag (`?v=2`). Bump it on any future icon change.
- **Page transitions, round 1:** content dips out and eases back in instead of
  cutting.
- **Round 2:** fades doubled (old 440ms, new 960ms) and the new page starts at the
  click instead of after the 520ms pill flow: the flow now continues on the new
  page from where it was (match-cut). Measured: content starts ~0ms after the click,
  was 560ms.
- **Work page open:** the tile border, rounded corners and play button were popping
  in after the image morph. Fixed by morphing the whole video box; play button
  fades in a beat later (650ms delay, 700ms).
- **Contact form** (FormSubmit) activated and tested end to end.

## 7. Experiment: white glass + backdrop (rejected)

- Tried: glass name card in the sidebar, mint removed from all glass (white glass,
  with mint kept toggleable via `data-glass="mint"`), white panel behind the work
  grid flush to the bottom-right, mint Unicorn Studio WebGL backdrop.
- Verdict: "This looks bad." Reverted completely; it never reached GitHub.
- Takeaway: the white, minimal base with mint as the only accent is the identity.
  Animated colour fields fight the work.

## 8. Copy updates and liquid glass

- "Declaration — Super Bowl 2022" retitled **"ClickUp Super Bowl Spot"** (URL kept).
- About: "Selected clients" → **"Brands"**; Contact line → "Questions? Concerns?
  Movie recommendations? Send me a note!" linking to the form.
- Contact page: public email address and mailto links removed (LinkedIn stays).
- **Liquid glass nav pill** (Apple-style): while it travels, its edges refract the
  menu text it passes over: leading edge squeezes, trailing edge stretches,
  centre magnifies slightly. Warp peaks mid-flow and is zero at rest.

## 9. Type and copy

- Menu (Work / About / Say hello!) switched to Clash Grotesk to match the About
  headline.
- About contact line: "Shoot me a message here!" with the link on "here!".
- Liquid glass tuned: edge-only band, overlapping edge motion, curved rim warp
  (no crushing in the middle).

## 10. Thumbnails and smooth menu entries

- Thumbnails re-sourced at 1920px from Vimeo (and the Onboarding master file);
  YouTube ones (capped at 1280px by YouTube) AI-upscaled to 1920x1080.
- Play button shows only on hover (mouse devices).
- Leaving Say hello: the menu text used to vanish under the mint shape and pop
  back. Now the liquid-glass pill scales in from the clicked item's centre, bending
  the text at its edges as it grows; going to Say hello it scales out the same way.

---

## Open to-dos

- Optional: replace the contact email in the form with FormSubmit's random alias
  so the address isn't in the public page source.
- Confirm the `www` HTTPS certificate and tick **Enforce HTTPS** in Settings → Pages.
- Update the workflow's action versions to clear GitHub's Node 20 deprecation
  warning.
- Move the ClickUp Onboarding video off WordPress's servers (see README) before the
  WordPress plan ends.
