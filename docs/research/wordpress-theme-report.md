# WordPress theme audit — `nogirlwalksalone-theme`

**Source:** `~/Desktop/nogirlwalksalone-theme` (git: `Juuddi/nogirlwalksalone-theme`, latest `06099a3`)
**Theme:** "DIFM Express 28A", a WordPress.com block (FSE) child theme of Automattic's _Assembler_.
**Deploys to:** nogirlwalksalone.com via WP.com GitHub Deployments.
**Audited:** 2026-11-14

Companion to [`live-site-report.md`](./live-site-report.md), which covers what the public site actually renders.

---

## 1. What's in the repo

| Path                                                                | Purpose                                                                                                      |
| ------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------ |
| `theme.json`                                                        | Palette, font families, type scale, layout widths, and a ~33 KB inline `css` block holding most real styling |
| `templates/home.html`, `donate-page.html`                           | One-liners that pull in `patterns/home.php` and `patterns/donate-page.php`                                   |
| `templates/page.html`, `single.html`, `archive.html`, `lander.html` | Generic templates; interior pages use `parts/title-image.html` (featured-image cover with pink accent bar)   |
| `parts/header.html`                                                 | Logo image + core Navigation block + pink "Donate" button                                                    |
| `parts/footer.html` → `patterns/footer.php`                         | Footer card ("Walk With Us!"), link columns, copyright                                                       |
| `patterns/home.php`                                                 | Entire home page as one locked pattern (hero video, stats, announcement, mission rows, journey cards)        |
| `patterns/donate-page.php`                                          | Video hero + Jetpack Donations block (Stripe)                                                                |
| `assets/fonts/hawkins-regular.woff2`                                | **Licensed** Hawkins webfont (Fontspring), commit `9841450`                                                  |
| `assets/fonts/dm-mono-500.woff2`                                    | DM Mono 500 for eyebrows                                                                                     |
| `assets/images/ngwa-logo-fill.png`                                  | 1000×1000 circular badge logo (pink)                                                                         |
| `assets/js/site-header.js`                                          | Toggles `.is-over-hero` on the header while it overlaps a tall hero                                          |
| `DESIGN.md`                                                         | Full design direction brief (palette, type, imagery, phased roadmap)                                         |

Content (page copy for About, Walk With Us, Volunteer, Sponsors, etc.) lives in the **WordPress DB**, not the theme, so only the home, donate, header and footer copy is recoverable from this repo. The live-site report fills in the rest.

## 2. Design tokens (as implemented)

### Palette (`theme.json` → `settings.color.palette`)

| Role                                                  | Hex       | Theme slug                                                |
| ----------------------------------------------------- | --------- | --------------------------------------------------------- |
| **Brand hot pink** (primary accent)                   | `#fe64c2` | `custom-primary`                                          |
| Berry / plum (hover, deep accent)                     | `#B8338F` | `custom-secondary`                                        |
| Warm cream (page canvas)                              | `#F5EFE6` | `theme-3`                                                 |
| Warm charcoal (text, dark sections; never pure black) | `#2B2520` | `theme-4`, `theme-5`, `custom-muted`, `custom-soft-black` |
| Soft clay (accent card fill)                          | `#E8C9A8` | `custom-tertiary`                                         |
| Limestone (dividers, borders)                         | `#D4C9A8` | `theme-2`                                                 |
| Surface (team cards, hover fills)                     | `#ECECEC` | `custom-surface`                                          |
| White                                                 | `#FFFFFF` | `theme-1`                                                 |

### Typography

> Note: `DESIGN.md` §3 still describes Poppins + DM Serif Display. That's stale. The theme moved to **Hawkins + Helvetica + DM Mono** in commits `9372999` and `9841450`. The table below is what ships.

| Role                  | Family                                                            | Details                                                                             |
| --------------------- | ----------------------------------------------------------------- | ----------------------------------------------------------------------------------- |
| Headings (all levels) | **Hawkins** (licensed, 400 only) → Georgia fallback               | h1 3rem, h2 2.4rem, h3 2rem, h4 1.6rem, h5/h6 1.2rem uppercase; line-height 1.2–1.4 |
| Body / UI / buttons   | Helvetica Neue → Helvetica → Arial                                | 1.1rem base, buttons weight 600                                                     |
| Eyebrows / meta       | DM Mono 500                                                       | All-caps, wide tracking (`is-style-eyebrow`)                                        |
| Signature emphasis    | `em` inside headings/paragraphs → italic display face in hot pink | Suppressed on pink/charcoal backgrounds                                             |

### Layout

- `contentSize` 700px, `wideSize` 1200px.
- Sections are deliberately roomy (brief asks for 120–160px vertical rhythm).
- Block styles registered in `functions.php`: buttons `small`, `outline-small`; headings `display`, `section-subtitle`; paragraphs `eyebrow`, `section-label`, `display`, `cta-link`; images `soft` (24px radius), `arched` (`9999px 9999px 2px 2px`).

## 3. Global chrome

### Header (`parts/header.html` + `site-header.js`)

- Circular logo badge at left, core Navigation block, pink **Donate** pill at right (`/donate/`).
- **Two-state sticky header (desktop ≥980px):** transparent with a top-down dark scrim while it overlaps the hero (`.is-over-hero`), frosted white once scrolled past. Mobile header is not fixed and always solid.
- Active nav item: 2px hot-pink underline with 6px offset.

### Footer (`patterns/footer.php`)

- Centered **footer card** on a dark/pink field: display heading **"Walk With Us!"**, then "Every week. / Every Wednesday. / We can't wait to meet you!"
- Logo image.
- Two link columns:
  - **Connect:** TikTok (`tiktok.com/@nogirlwalksalone`), Instagram (`instagram.com/nogirlwalksalone`), Email (`mailto:nogirlwalksalone@gmail.com`)
  - **Site:** About Us (`/about-us/`), Walk With Us (`/walk-with-us/`), Volunteer (`/volunteer/`), Sponsor (`/sponsors/`), Donate (`/donate/`)
- Bottom bar: "©2025 No Girl Walks Alone" · "All Rights Reserved"
- `.footer-display-text` uses `clamp(2.5rem, 1rem + 6vw, 4.4rem)`.

## 4. Home page (`patterns/home.php`), section by section

1. **Hero** (cover, 915px min-height, background **drone video** attachment 432, bottom-weighted black gradient, content bottom-center)
   - Eyebrow h5: "No Girl Walks Alone"
   - h2: "Bringing women together from all _walks_ of life" (signature italic on _walks_)
   - Buttons: **Join our next walk!** → `/walk-with-us/` · **Volunteer with us →** → `/volunteer/`
2. **Stats** (hot-pink band, 2×2 mobile / 4-up desktop, scrim-top to blend from hero)
   - **4 years** of weekly walks · **200+** walks hosted · **10,000+** cumulative attendees · **45k+** social media community
3. **Announcement** (pink field continues; white card with 2px pink border, 12px radius)
   - h4: "An Austin, TX based 501(c)(3) nonprofit."
   - h1 (display, pink): "More than a walk."
   - Body: "We believe meaningful connection should be accessible to everyone. What started as a simple weekly walk has grown into a community where women find friendship, belonging, and a place to show up exactly as they are."
   - "As a nonprofit, we're committed to keeping these opportunities free, welcoming, and available for years to come."
   - "Our weekly walks will remain free 🩷"
4. **Mission** — three alternating image/text editorial rows (soft 24px images):
   - **Our Mission:** "The mission of No Girl Walks Alone is to promote women's safety, well-being, & community building through consistent, accessible walks that foster connection and belonging." → _Read our story →_ (`/about-us/`)
   - **Connect Offline:** "Our walks are a chance to tuck your phone away, get outside, and connect without the noise of the digital world. Show up exactly as you are." → _Find a walk →_ (`/walk-with-us/`)
   - **Who Walks With Us:** list: "Women of all ages, races, body types, and backgrounds" / "Locals, newcomers, solo attendees, & friend groups" / "First time walkers & weekly regulars"
5. **Start Your Journey** — "There are many ways you can get involved and support our mission:" then four full-bleed image cards, whole card clickable, hover lifts 1.5% and dims: **Walks** (`/walk-with-us/`), **Volunteers** (`/volunteer/`), **Sponsors** (`/sponsors/`), **Brands & Partnerships** (`/sponsors/`).
6. Footer.

## 5. Donate page (`patterns/donate-page.php`)

- Video hero (VideoPress drone clip) with eyebrow "Help us keep walking".
- **Jetpack Donations** block (Stripe Connect): one-time / monthly / yearly tabs, preset amount buttons that flip to pink when selected, custom amount. Styled as an "inverted" transparent card with 2px white border, 20px radius, on a pink section.
- Blank in local dev because Stripe Connect isn't configured; fine on prod.

## 6. Interior pages

`templates/page.html` → `parts/title-image.html`: featured image as a cover with bottom-weighted scrim, page title, and a short hot-pink accent bar under it, followed by post content from the DB.

## 7. Design direction worth carrying forward (`DESIGN.md`)

- **North star:** "Editorial confident warmth": a small-press Austin magazine about walking, not a nonprofit template.
- **Pink discipline:** saturated `#fe64c2` on CTAs, the stats strip, and the logo; never pastel, never wallpaper.
- Warm neutrals only (cream, clay, limestone, charcoal); no cool grays, no pure black.
- **Signature moves:** (1) italic pink emphasis word inside headings, (2) a tiny hand-drawn Austin wildflower mark (not yet sourced).
- Pill buttons (`9999px`), berry hover; one primary CTA per section; asymmetric layouts, bottom-left hero headlines.
- All-caps mono eyebrows above major headings.
- Avoid: stock photos, script fonts, "sisterhood/empowered" copy, autoplay sliders, sage green, Texas kitsch.
- Copy register: invitational ("Walk With Us", "Join the Club", "Support the Walk").

## 8. Pain points the theme works around (rebuild opportunities)

- Styling lives in a 33 KB CSS string inside `theme.json`, fighting Assembler's parent styles and WP block markup.
- DB rows can silently shadow theme files (the "CBT" reconciliation dance) and new patterns need an object-cache flush to appear.
- Header behavior needs a hand-rolled script; the mobile header can't be fixed.
- The whole home page is one locked pattern, so editing copy means going through wp-admin, and structure changes mean PHP.
- Donations depend on Jetpack + Stripe Connect and break locally.
