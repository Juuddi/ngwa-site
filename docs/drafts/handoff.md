# No Girl Walks Alone: Site Redesign Handoff

**For:** the engineer implementing the redesign in the Next.js + shadcn/ui codebase behind https://ngwa-site.vercel.app
**From:** Maddie Scales (founder), with draft previews built in Claude
**Date:** December 2, 2026

---

## How to read this document

Each page below was prototyped as a **visual draft**: a saved copy of the live page plus a CSS file and a JS file that rewrite the page in the browser. The drafts are a spec, not code to ship. Rebuild each change as proper React/TSX components in the codebase.

Every route has a draft folder in `~/Downloads/`. Hand these folders over with this doc:

| Route | Draft folder | Files that matter |
|---|---|---|
| `/` | `ngwa-home-draft/` | `edits.js`, `extra.css`, `img/` |
| `/about` | `ngwa-about-draft/` | `edits.js`, `extra.css`, `img/` |
| `/walk-with-us` | `ngwa-walk-draft/` | `edits.js`, `extra.css`, `img/` |
| `/local-partnerships` | `ngwa-local-draft/` | `edits.js`, `extra.css`, `img/` |
| `/local-guide` (**new route**) | `ngwa-guide-draft/` | `edits.js`, `extra.css`, `img/` |
| `/donate` | `ngwa-donate-draft/` | `edits.js`, `extra.css`, `img/` |
| `/brand-partnerships` | `ngwa-brand-draft/` | `edits.js`, `extra.css`, `img/` |

Notes on the draft files:

- **`extra.css` is append-only.** Later blocks override earlier ones. Where a rule appears more than once, **the last one wins**. Each section below gives the final values, so you don't have to work through the overrides.
- **Some draft code is dead.** The guide page went through many illustration rounds. The F1 car, cowgirl boots, cowboy hat, horseshoe, "phone frame", blurred-backdrop hero and `.shout` section were all **removed**. Ignore any `.il-car`, `.il-boots`, `.il-f1`, `.acl-row`, `.acl-top`, `.acl-mid`, `.acl-edge`, `.acl-gap`, `.hero-split`, `.hero-frame`, `.shout*` or `.hero-phone-notch` rules. Only `.acl-plant` (final flag placement) is live.
- **Drop all draft-only UI:** the yellow `.draft-banner` bar and `mark.ph` yellow highlights. Yellow highlights mark copy that still needs confirming (see [Open items](#open-items--decisions-needed)).
- Preview server (Maddie's machine): `http://localhost:4321/<page>/<page>-draft.html`

---

## Intended direction (all pages)

**The big idea:** the site should feel like the walks feel. It should be warm, personal and specific to Austin, and it should come across as confident. NGWA is a growing 501(c)(3) with real momentum, not a side project asking for help.

1. **Show real people.** Swap stock and placeholder imagery for real walk photos everywhere. Every section that was a text block now has a photo, a video or a real artifact, such as an Instagram post, a DM or a handwritten note.
2. **Personal, handmade touches.** Taped notes, handwritten journal pages (Caveat), scrapbook collages, sketched line art and Instagram-style UI mocks. They should feel like a friend made them, not a corporation.
3. **Austin, specifically.** Moontowers, the Capitol, bats, the Texas outline, drone footage of Lady Bird Lake, ACL flags, Trail of Lights and a local guide full of real businesses.
4. **Confident donor tone.** Use "founding opportunity" framing, not desperation. **Never fake or inflate engagement numbers.** Mocks such as the IG post on Local Partnerships intentionally show **no** like or view counts.
5. **Keep people on the page.** Walk With Us is the Instagram link-in-bio. It is condensed, it answers questions in place, and we removed buttons that sent people away before they read.
6. **Clear paths, fewer asks.** Each audience gets a clear lane: walkers, volunteers, local businesses, brands and donors. Local businesses get "a few clear ways" instead of "email us anything."

---

## Global design tokens and shared patterns

### Colors (add to `tailwind.config` / CSS variables if missing)

| Token | Hex | Used for |
|---|---|---|
| `pink` (accent) | `#E8478F` | Buttons, links, numbers, accents. Note: the live theme also has `--color-pink` ≈ `#ef6fae`. Pick one and standardize. |
| `berry` | `#9b2c5a` | Eyebrows, headings accents, signatures |
| `charcoal` | `#2b2520` | Body text, dark sections |
| `cream` | `#f6efe6` | Light backgrounds, text on dark |
| `blush` | `#fff4f8` | Soft pink cards/sections |
| `paper` | `#fffdf7` / `#fffdf8` | Notes, journal cards, letter cards |
| `muted-text` | `#6b5f55` | Secondary copy |
| `ig-red` | `#ff3040` | Instagram-style hearts only |
| `aston-green` | `#00594f` | (Reserved; was used on the removed F1 car) |
| `highlight` | `#FFF1A8` | Draft markers only, **do not ship** |

### Fonts

- **Headings:** the existing `font-heading` (hawkins) stays as-is.
- **New:** `Caveat` (500, 700) for handwritten journal, letter and scrapbook text, and `Great Vibes` for the "xoxo," flourish on About. Load both with `next/font/google`.

### Recommended shared components

Build these once and reuse them across pages:

| Component | shadcn base | Where it's used |
|---|---|---|
| `<Eyebrow>` | n/a (text) | Every section. Small caps label: `.72rem`, `700`, `letter-spacing:.14em`, uppercase, berry or pink. |
| `<PhotoCard>` / `<AspectRatio>` | `AspectRatio`, `Card` | Rounded image tiles (`rounded-[1.25rem]`–`[2rem]`, soft shadow `0 24px 60px -34px rgba(43,37,32,.6)`). |
| `<Marquee>` | n/a | About alumni strip, Local Partnerships partner photos. Pure CSS `translateX(-50%)` loop over a duplicated list, `pause on hover`. |
| `<HScrollRow>` | `ScrollArea` (horizontal) or `Carousel` | Guide "Best spot for…" rows. |
| `<Carousel>` | shadcn `Carousel` (Embla) | Walk rain photos, Brand Aston Martin gallery. |
| `<InstagramPostMock>` | `Card` | About (first-walk post), Local Partnerships (feature graphic). |
| `<PhoneFrame>` | n/a | Brand Partnerships (IG/TikTok screenshots). |
| `<CountUp>` | n/a | Home stats (scroll-linked), Brand Pepsi views badge. |
| `<Globe>` | n/a (canvas) | About (mini) and Donate (large). Spec under [Globe component](#globe-component-about--donate). |
| `<IgHeart>` SVG | n/a | Guide floating likes, Local Partnerships IG mock, About IG mock. |
| `<TapedNote>` | `Card` | Local Partnerships quick note, About scrapbook. |

### Instagram glyphs (shared SVGs)

**Heart** (24×24, filled `#ff3040` for "likes", stroked for UI icon rows):
```svg
<svg viewBox="0 0 24 24"><path d="M12 21s-7.5-4.6-9.6-9.3C.9 8.3 3 4.5 6.7 4.5c2.1 0 3.6 1.2 4.3 2.4h2c.7-1.2 2.2-2.4 4.3-2.4 3.7 0 5.8 3.8 4.3 7.2C19.5 16.4 12 21 12 21z"/></svg>
```
**Comment / Share / Save** icons (stroke `#111`, width 1.8, round caps/joins, 20px):
```svg
<path d="M20.5 12a8.5 8.5 0 1 1-3.4-6.8A8.5 8.5 0 0 1 20.5 12zm0 0v8.5l-3.2-2.4"/>  <!-- comment -->
<path d="M22 3 9.2 10.1M22 3l-7 18-3.8-8.8L2 8.9z"/>                              <!-- share -->
<path d="M6 3h12v18l-6-4.5L6 21z"/>                                                  <!-- save (margin-left:auto) -->
```
**Instagram logo, full color** (used on the `@kda.tx` card, guide page): rounded square with a linear gradient `#feda75 → #fa7e1e (.35) → #d62976 (.6) → #4f5bd5`, bottom-left to top-right, with a white stroked camera. Exact SVG: `ngwa-guide-draft/edits.js:72`.
**Instagram glyph, single color** (guide "Best spot" IG tiles): `ngwa-guide-draft/edits.js:158`.

### Motion rules

- Every animation needs a `@media (prefers-reduced-motion: reduce)` fallback (static state). The drafts do this for most of them. Keep that.
- Keep animations subtle: slow floats (6–7s), gentle bounces, twinkles. **No spinning logos** (see Home).
- Autoplaying video must be **muted, looping and `playsInline`**, with a `poster`. Safari needs the real attributes, so set `muted` in JSX, not only through a ref. Also call `video.play()` on `loadeddata` and on the first user scroll or tap, as a fallback.

### Images

All new images live in each draft's `img/` folder. Suggested home: `public/images/<route>/<filename>`, served through `next/image`. Images were exported as compressed JPG at about 1600px wide or less. A few avatars are PNG.

---

## Route: `/` (Home)

**Draft:** `ngwa-home-draft/` · **Images:** `ngwa-home-draft/img/`

### Why
The home page needed to show scale (stats), explain what NGWA *is* in one glance, make the mission feel urgent and human (loneliness), and point newcomers to the new Local Guide.

### Changes

**1. Hero logo: no full spin.**
The logo had a `spin` animation. Replace it with a gentle float that always stays upright:
```css
@keyframes logoFloat{0%,100%{transform:translateY(0) rotate(-4deg)}50%{transform:translateY(-14px) rotate(4deg)}}
/* 6s ease-in-out infinite */
```

**2. Stats band: new numbers, with a count-up on scroll.**

| Stat | Label |
|---|---|
| `4+` | Years of weekly walks |
| `225+` | Walks hosted |
| `10,000+` | Attendees |
| `145k` | Monthly online reach |

- **Count-up is scroll-linked, not time-based.** Progress `p = clamp((viewportH - gridTop) / (viewportH * 0.45), 0, 1)`, with easing `1 - (1-p)^3`.
- The numbers **never count back down.** Track the max `p` reached.
- Formatting: `n+`, `n.toLocaleString()+`, `nk`.

**3. "You are not alone." shooting-star band** (top of the stats section, 150px tall).
- An SVG path across the full width: `viewBox 0 0 1440 140`, `preserveAspectRatio="none"`, path `M-40 110 C 300 20, 620 130, 900 60 S 1300 20, 1480 70`.
- White stroke, 2.5px, with a gradient trail from transparent to white and `drop-shadow(0 0 4px #fff)`.
- On scroll, the stroke draws in (`strokeDashoffset`) and a glowing white dot (`r=6`, double drop-shadow) rides the path (`getPointAtLength`).
- The text "You are not alone." (font-heading, `clamp(2.2rem,5.5vw,4.6rem)`, white, `text-shadow 0 2px 18px rgba(155,44,90,.35)`) slides in from `translateX(60vw)` to 0 and fades in.
- Progress: `(vh - top) / (vh * .75)`.

**4. "More than a walk." replaces the old single card.**
- Eyebrow "An Austin, TX based 501(c)(3) nonprofit". H2 "More than a walk." (`text-6xl md:text-8xl`).
- Two side-by-side link cards, stacked below 900px. Each has `rounded-[2rem]`, an image (16:10) on top and lifts `-6px` on hover.

| Card | Image | Eyebrow | Title | Body | CTA → link |
|---|---|---|---|---|---|
| Cream | `card-walks.jpg` | Free weekly walks · Downtown Austin | Every Wednesday. Always free. | Come solo, leave with friends. Our walks are open to every woman and will always be free: a chance to put your phone down, get outside and meet your people. | Walk with us → `/walk-with-us` (pink pill) |
| Charcoal | `card-movement.jpg` | A community on a mission | A movement. | We believe in a world where no woman walks alone through life. We’re on a mission to make sure no woman is navigating life alone, and to keep this community free, welcoming and here for years to come. | Support our mission → `/donate` (cream pill) |

**5. Feature 01: Our mission.**
- Image: `mission-walk.jpg` (`object-position: 50% 60%`).
- H2 "Safety, well-being & community".
- Mission statement paragraph (see `ngwa-home-draft/edits.js:110`).
- **Stat callout** (left border 4px pink): **"1 in 2"** (font-heading, `clamp(3rem,6vw,4.5rem)`, berry), "U.S. adults report experiencing loneliness." Source line: *U.S. Surgeon General’s Advisory on Loneliness and Isolation, 2023*.
- Then the "public health epidemic" paragraph and the link "Read our story" → `/about`.

**6. Feature 02: Connect offline** (merges "phones away" and "who walks with us").
- H2 "Phones away. Everyone welcome." Sub-heading "Come as you are."
- A three-item ✦ list (all ages/backgrounds, locals/newcomers/solo, first-timers/regulars).
- Link "Join us this Wednesday" → `/walk-with-us`.

**7. Feature 03: Local Austin community.**
- Image: `austin-trail.jpg`. H2 "Helping Austin feel like home."
- **One-line quote, kept small:** “I just moved here yesterday.” Font-heading, `clamp(1.3rem,1.9vw,1.75rem)`, `white-space:nowrap`, berry, with a 4px pink left border. Caption (italic, 65% opacity): "Words we hear from our walkers almost every week."
- Two paragraphs (landing place for newcomers, and the Trail Conservancy).
- **Local Guide CTA (`.guide-cta`). This is the only entry point to the new guide, so it must be prominent:**
  - Full card link → `/local-guide`. Blush background, 2px pink border, `rounded-[1.5rem]`, pink glow shadow, max-width 34rem.
  - 📍 pin emoji (2.3rem) with a `pinBounce` keyframe (1.8s; squash at 55%).
  - Kicker "New to Austin? Or just curious?". Title "Check out our Austin Local Guide". Sub "Our walkers’ favorite spots to eat, move, explore and meet people."
  - Round pink arrow button on the right that nudges right on hover.
  - A **shine sweep**: a `::after` gradient band moves across every 3.6s.
  - Disable the bounce and shine under reduced motion.
- **Deliberately de-emphasized below it:** small muted line "Local nonprofit or business? [Partner with us](/local-partnerships)".

**8. "Start your journey" cards: photo on each.**
- Images in order: `j-walks.jpg`, `j-volunteers.jpg`, `j-local.jpg`, `j-brands.jpg`.
- Each photo covers the top 64% of the card, with a bottom fade mask (`linear-gradient(#000 86%, transparent)`).
- Card 2 subtitle becomes **"Give your time, grow the community"** (was "sweep"; nobody knew what that meant).
- Card 4 subtitle becomes **"Connect with our audience"** (was a "45k" number).

---

## Route: `/about`

**Draft:** `ngwa-about-draft/` · **Images:** `ngwa-about-draft/img/`

### Why
Make the founding story feel like a story (a timeline and a journal) and not a bio. Give the volunteers real visibility (leads, new members, alumni), and make volunteering the single clear ask.

### Changes

**1. "Our story" becomes a staggered timeline.**
- Section background: `polaroids.jpg` at 16% opacity, under a cream gradient overlay.
- Header: eyebrow "Our story", H2 "Strangers become *friends*.", plus an intro paragraph.
- **5 milestones** in a 5-column grid (`1.35fr 1fr 1fr 1.35fr 1fr`). Odd items sit high, even items low (`margin 7rem`), with a dotted pink wavy SVG line behind them:
  `viewBox 0 0 1000 200`, `stroke-dasharray 2 10`, path `M0 100 C 100 20, 150 20, 200 60 S 300 180, 400 140 S 500 20, 600 60 S 700 180, 800 140 S 920 40, 1000 70`.

| Year | Image | Title | Text |
|---|---|---|---|
| 2022 | `t1-first-walk.jpg` (as an **IG post mock**, see below) | The first walk | Our founder, Maddie, created an Instagram page and invited women to come walk. A group of brave strangers showed up. |
| **2023** ⚠ confirm | `t2-sweatpals.jpg` | Partners join the journey | Using SweatPals’ platform to track our RSVPs helped elevate our mission and get more women on the trail. |
| **2024** ⚠ confirm | `t3-growth.jpg` | A community grows | Week after week… from a handful of women to hundreds every Wednesday. |
| 2025 | `t4-nonprofit.jpg` | Officially a nonprofit | We became an official 501(c)(3) nonprofit… |
| 2026 | `t5-mission.jpg` | All in | Four years and 10,000+ women later… |

- Photos use polaroid frames: white border `8px 8px 26px`, rotated ±2°.
- **First-walk IG post mock:**
  - White card rotated 2°, with the image at 4:3.
  - Icon row: heart, comment, share, and save on the right.
  - Caption clamped to 4 lines: "**First walk** 👏🏼👟💗⚡ what a great night!! such an incredible group of brave beautiful women showed up tonight + two puppers…"
  - Date "AUGUST 10, 2022".
- On mobile (under 900px), the timeline becomes a 2-column grid with no wave line.

**2. Closing row: scrapbook + text + globe** (`grid 360px 1fr 220px`).
- **Scrapbook** (left, 360px wide, rotated -3°): a brown binding `#6b4a3c` around two dotted-paper pages `#fbf6ec`.
  - Left page:
    - A B&W photo-booth strip (`al-6`, `al-2`, `al-10`).
    - An "in / out" handwritten list. In: "being kind to strangers", "making new friends". Out, struck through: "running", "overthinking".
    - A yellow sticky note: "note to self: walk next wednesday ♡".
  - Right page:
    - Two taped polaroids: `t1-first-walk.jpg` "the first walk ♡" and `al-5.jpg` "new friends!".
    - A torn-edge affirmation card: "you deserve quality friends. / you are capable. / you belong here ♡".
  - Small gold, rose and sage ★ ✦ stickers on both pages.
  - Text is Caveat. Exact positions: `ngwa-about-draft/extra.css` "scrapbook journal" block.
- **Center:** "You’re part of our story." (font-heading `clamp(2.2rem,3.4vw,3.1rem)`, 800 weight) and a thank-you paragraph.
- **Right:** the **mini rotating globe**, 220px (see [Globe component](#globe-component-about--donate)).

**3. Meet the founder: drone video + handwritten journal.**
- The existing founder quote stays, **centered and italic** (max-width 46rem).
- Two-column grid:
  - **Left:** `drone.mp4` (poster `drone-poster.jpg`). Autoplay, muted, loop. `min-height:620px`, `rounded-[1.5rem]`, `object-fit:cover`.
  - **Right:** a **journal card**. Paper `#fffdf8` rotated -0.6°, Caveat 1.45rem, with a pink margin rule at 2.2rem (a 2px `rgba(232,71,143,.25)` line from a background gradient).
- Journal copy:
  - Date line "July 2022 · Austin, Texas".
  - Seven paragraphs (Oxford, MS → Austin; public health / fitness / yoga background). The highlighted question has a marker-style pink underline: *"what if making friends could be as simple as going on a walk?"*
  - Sign-off: "xoxo," in **Great Vibes** 3.1rem, then "M" in Caveat bold, berry.
  - Full copy: `ngwa-about-draft/edits.js:78-86`.

**4. Team.**
- **Board:**
  - Maddie gets a larger founder card. Grid `1.7fr 1fr 1fr`; dark gradient `#2b2520 → #4a2338`; photo at 42% width (4:5).
  - Pink pill "FOUNDER & EXECUTIVE DIRECTOR", name, "Hometown — Franklin, TN" and the link "Connect with Maddie →".
- **Walk Leader Team** (renamed). Sub: "The friendly faces who welcome you every Wednesday."
  - **Lead cards** (3 across): blush background, 2px pink border, 112px avatars, names in font-heading 1.6rem, small berry badge.
    - Maria Bascou: *Walk Leader Lead*
    - Chloe Britton: *Walk Leader Lead*
    - Martee Hathorn: *Admin Lead*. Links to `instagram.com/marteerenee_/` with "Connect with me".
  - **Remove** the "Open position" card.
  - **Add** Jordan Brown (photo `team-jordan-brown.jpg`, links to `instagram.com/jo_brown23/`).
  - **Add** Salwa Awan (initials "SA"; IG link to be confirmed).
- **Marketing & Storytelling Team** (renamed). Sub: "The creatives and coordinators who share our story, move our mission forward and explore new opportunities for our community."
  - Lead cards: Riana Bodine (*Coordinator*) and Tori Serna (*Social Media Coordinator*).
  - Other cards get a soft white-to-blush gradient.

**5. New section: "Our alumni volunteers"** (after Team).
- Eyebrow "With gratitude". Gratitude copy at `ngwa-about-draft/edits.js:160-163`.
- **Marquee:** `al-1, al-9, al-2, al-3, al-10, al-4, al-5, al-11, al-6, al-7, al-8`, 300px tall, natural width, 45s loop, pause on hover, faded edges.

**6. Volunteer section.**
- Remove the donate paragraph and button. This section has a single ask.
- New CTA box (white, 2px pink border): "Interested in volunteering?" with a primary button **"Submit your interest application →"** (`/volunteer#apply`) and a ghost button "Learn about volunteering" (`/volunteer`).
- Swap the big image for `vol-team.jpg` (`object-position: center 40%`).

---

## Route: `/walk-with-us`

**Draft:** `ngwa-walk-draft/` · **Images:** `ngwa-walk-draft/img/`

### Why
This page is the **Instagram link-in-bio**. Most visitors are first-timers on a phone. The priority is to answer "who, what, when, where", get them to RSVP **on this page**, and calm first-timer nerves ("most come alone").

### Changes

**1. Rename "Mañana Coffee" to "Mattina Coffee" everywhere** (route steps, FAQ, cards). Remove the "There are multiple Mañana Coffee locations…" warnings.

**2. Hero.**
- **Remove the RSVP button.** It sent people off-page before they read anything. Tighten the bottom padding (`2.5rem`, `3rem` at md and up).
- Sub-line becomes: **"Come as you are. Most come alone."**

**3. Pink facts block: Who / What / When / Where.** Each item has a 2px top border, an eyebrow, a big heading and a small line:

| | Big | Small |
|---|---|---|
| Who | You! | Women in Austin looking to connect and move their bodies |
| What | ~2 mile walk | Conversation pace around Lady Bird Lake |
| When | Wednesdays | Gather 6:30 pm, walk 6:45 pm |
| Where | Mattina Coffee | 111 Sandra Muraida Way, downtown |

**4. RSVP header: two columns** (`.85fr 1.15fr` at 1024px and up).
- **Left:** the existing heading, then "We ask that everyone please RSVP so we can plan accordingly and create the best experience possible!" (1.25rem, 600).
- **Right:** **three tiles** (blush, pink-tint border, `rounded-[1.25rem]`; a round pink icon at top):
  - ✓ **RSVP required.** "Grab your spot below so we know you’re coming."
  - ♡ **Always free.** "Our walks are free and always will be."
  - ✦ **Donations optional.** "Want to support our mission? Add a donation when you RSVP."
- The tiles stack to one column under 640px.
- **Keep the existing SweatPals embed** below the header. In the draft it is re-injected via the script URL in `ngwa-walk-draft/sp-src.txt`, so it should match what's live.

**5. Meeting spot.**
- **Replace the static map image with a live Google Maps embed** (iframe, `aspect-ratio 4/3`, `rounded-[2rem]`):
  `https://www.google.com/maps?q=111+Sandra+Muraida+Way+%23101,+Austin,+TX+78703&z=16&output=embed`
- A **Get Directions** pill overlays the bottom-left of the map. It is charcoal and turns berry on hover, with a small pink "GET DIRECTIONS" label above the address:
  `https://www.google.com/maps/dir/?api=1&destination=111+Sandra+Muraida+Way+%23101+Austin+TX+78703`
- Heading "Mattina Coffee, downtown Austin". Address line with a link to `https://mattinaatx.com/`.
- Gathering note: right side of the building facing the front doors, walk starts ~6:45, **arrive early**.
- **Rebrand note** (blush, pink left border): "☕ **Same spot, new name.** Mañana Coffee is now Mattina, a coffee + wine bar open daily 7 am–7 pm. Grab a drink before or after the walk!"

**6. Parking: two notes side by side** (stacked under 768px):
- 🅿️ **Seaholm Garage validation** can be found inside the surrounding businesses. Trader Joe’s is easy to reach through the sliding glass doors inside the garage.
- ⚡ **Please don’t park in the EV charging spots** along Electric Drive. Text centered in its card.

**7. Remove** the pink "Planning to join us? Please RSVP." block. It repeated the RSVP section.

**8. New section: "When you join us / What to expect"** (blush background, placed right before the FAQ).
- 6 steps in a 6-column row, with **alternating vertical offset** (even steps `margin-top:2rem`).
- A dotted pink wavy line runs behind the number badges: `viewBox 0 0 1000 40`, `stroke-dasharray 2 10`.
- Each step:
  - A numbered pink circle badge (2.6rem) with a blush ring.
  - A photo (4:5, `rounded-[1.25rem]`).
  - A berry uppercase tag, a title and a short line.
- Under 900px the row becomes a horizontal snap-scroll (each step 68% wide).

| # | Image | Tag | Title | Text |
|---|---|---|---|---|
| 1 | `x1-checkin.jpg` | 6:30 pm | Check in | Check in with a walk leader first, then mingle and hang. Most everyone comes alone! |
| 2 | `x-announce.jpg` (**still image**) | 6:45 pm | Opening announcements | Our walk lead covers the route, safety and any updates. |
| 3 | `x-circle.jpg` | Icebreaker | “I am” circles | A quick circle to share introductions and positive affirmations. |
| 4 | `x-bridge.jpg` | On the bridge | Group photo & walk | We snap our group photo on the bridge, then keep walking the loop. |
| 5 | `x4-finish.jpg` | ~2 miles later | Post-walk gather | We finish where we began for wrap-up announcements. |
| 6 | `x5-connect.jpg` | After | Stay connected | Swap Instagrams with someone you met and make plans to hang out again! |

(`x-announce.mp4` and `x-announce-poster.jpg` exist, but Maddie chose the still image.)

**9. FAQ left column: "The question we get most."**
- **Static Instagram DM image** (white card, no "Instagram DM" header):
  - "Replied to your story", with a small story thumbnail `dm-story.jpg`.
  - Incoming grey bubble: "Is it still happening with the potential rain?"
  - Outgoing blue (`#3d5afe`) bubble: "Yes !!"
  - The draft includes a typing animation, but **ship it static**.
- **Rain carousel** below it (square, `rounded-[1.5rem]`): `rain-47.jpg`, `rain-48.jpg`, `rain-49.jpg`. Auto-advances every 3.5s. A dark pill tag "☔ Rain or shine, we walk"; dot pagination where the active dot is a 1.5rem pink pill. Use shadcn `Carousel` with the autoplay plugin.

**10. Move "The route" below the FAQ.** It's the least essential info. Tighten the gap between FAQ and route (FAQ bottom padding and route top padding both `2.5rem`).

---

## Route: `/local-partnerships`

**Draft:** `ngwa-local-draft/` · **Images:** `ngwa-local-draft/img/`

### Why
The Local Guide content moves to its own page (`/local-guide`). This page is now **only** about how local businesses and orgs can work with NGWA. Its job is to set expectations kindly ("we can’t say yes to every individual request") and then offer a few clear ways to get involved.

### Changes

**1. Remove all Local Guide sections** (everything from `#guide` to the end of main), and the "#guide" hero button.

**2. Hero background:** `hero-skyline.jpg` (`object-position: 50% 55%`). Add extra bottom padding (`6.5rem`) for the note that overlaps it.

**3. "A quick note from us": a taped note overlapping the hero.**
- The section uses `margin-top:-4.5rem` so the note sits over the hero's bottom edge. It aligns right (`margin-right:8%`) at 1024px and up.
- Note: paper `#fffdf7`, max-width 34rem, `rounded 4px`, rotated -1.4°, layered paper shadow.
- **Two tape strips:** 86×26px, `rgba(255,241,168,.78)`, a jagged `clip-path`, at the top-left (-32°) and top-right (30°).
- Copy: "We hear from **dozens of local businesses each month**, and we love it! Supporting the local Austin community is a part of who we are. Since we’re a small, mostly volunteer team, we can’t say yes to every individual request. Instead, we’ve put real thought into **a few clear ways your business can get involved.**"
- Signature (font-heading, berry): "xoxo,<br>the No Girl Walks Alone team ♡"

**4. Partner section: label and photo marquee.**
- Eyebrow: **"Local small businesses & organizations we’ve partnered with"**.
- **Remove the scrolling text marquee** of names.
- **Photo marquee:**
  - Order: `pc-1, pc-8, pc-2, pc-5, pc-4, pc-6, pc-3, pc-15, pc-10, pc-7, pc-12, pc-11, pc-9, pc-14, pc-13` (.jpg).
  - Tiles are **250px tall, natural width (uncropped)**, `rounded-[.9rem]`, gap .75rem.
  - 70s loop, pause on hover, faded edges.
  - Several photos were hand-cropped to show both the people and the logo. Use the files as-is.

**5. "Ways to plug in": first card, Local Guide Feature.**
- The card becomes a two-column grid (`1fr 380px`) at 1024px and up. The right side has a **floating 3-card graphic** (hidden under 1024px; each card bobs with `lgfFloat` 7s at staggered delays):
  - **Featured guide card** (front, z-4):
    - 265px wide, rotated -4°, positioned `top:-175px; left:-45px` so it **rises up into the "Ways to plug in" heading area**. The `li` needs `overflow:visible`.
    - Content: kicker "AUSTIN LOCAL GUIDE", photo `pc-12.jpg`, "📍 Your business", "Best spot for lattes".
    - A dashed divider, then "MUST-TRY" (pink) and **"Birthday cake latte 🎂"**.
    - A pink "Featured" badge rotated 8° at the top-right.
  - **Newsletter card** (behind, z-1): blush, 235px, rotated 5°, `top:-20px; right:-40px`, left padding `4.4rem` so it shows from behind. "✉ MONTHLY NEWSLETTER", "This month we’re loving…", two grey skeleton lines, "♡ Your business" in pink.
  - **Instagram post mock** (z-3): 240px, rotated 2.5°, bottom-left.
    - Header: avatar ring, "nogirlwalksalone / Austin, Texas", •••.
    - Photo `lg-ig.jpg` (`object-position 50% 70%`).
    - Icon row with a **filled red heart**.
    - Caption: "**nogirlwalksalone** This week’s walk presented by <span style='color:#00376b'>@yourbusiness</span> ♡"
    - **No like count, on purpose.**
- The "Trade" card eyebrow becomes **"Trade services"**.

**6. Product section: "Have a product to share?"**
- Two-column header:
  - Copy: H2 **"Your hard work, in our community’s hands."** Lead: "If your small business is product-based, here are three ways to share it with the women who walk with us every week."
  - Image: `product-slickbabe.jpg` (square, `object-position 50% 62%`).
- **Three numbered option cards** (dark section; translucent cream cards; the third is pink-tinted):
  1. *Our favorite way to start*: **Gift our volunteer team.** Donate product to walk leaders and volunteers, so word spreads organically. Link "Offer a gift →" `#inquiry`.
  2. *Events*: **Stay in the loop for events.** Goodie bags at community events. Link "Get notified about events →" `#inquiry`.
  3. *Activations at our walks*: **Brand partnerships.** Sampling, tabling and activations go through the brand program. Link "Explore Brand Partnerships →" `/brand-partnerships`.

**7. Network section: "Here to grow your network?"** (`1.1fr .9fr` grid).
- H2 "Photographer, realtor, coach or small business owner? <pink, own line>Come walk with us!</pink>". Copy: `edits.js:67-68`.
- **"One ask" rule box** (blush, pink left border, ✦): "to keep our regular weekly walks a welcoming space for everyone, please don’t hand out flyers, business cards, promotional materials or event invitations…"
- Photo `network-walk2.jpg` (4:5, `rounded-[2rem]`) with a cream chip: "Just walk, talk & connect ♡".

**8. Inquiry form.**
- **New interest option:** "Gifting product to the volunteer team" (`value="volunteer-gift"`), placed right after "Event Partner".
- **New checkbox above Submit, checked by default.** Use the shadcn `Checkbox` in a blush card with `accent #E8478F`:
  > **Keep me in the loop** about all opportunities to work with No Girl Walks Alone, beyond what I’m submitting today (events, gifting, features and more).
  > ⚠ **Backend:** `stayInLoop=yes` must add the submitter to the email list or CRM segment. This is not wired up in the draft.
- **Left column photo** (under the heading; hidden under 1024px): `form-friends.jpg` (4:5, `object-position 50% 35%`) with the chip "We can’t wait to hear from you ♡".

---

## Route: `/local-guide` (NEW)

**Draft:** `ngwa-guide-draft/` · **Images:** `ngwa-guide-draft/img/`
**Page title:** "Austin Local Guide — No Girl Walks Alone"

### Why
This content used to be buried on Local Partnerships. As its own page it becomes a **gift to the community**: a newcomer’s welcome to Austin, picked by walkers. It's also a reason for businesses to want to be featured. The only inbound link is the Home "Check out our Austin Local Guide" CTA. Add it to the nav or footer if you want.

### Page order
1. Hero (light pink, drone video)
2. Trail of Lights (seasonal dark band, with ACL flags planted in its top edge)
3. Austin Essentials (sketched skyline backdrop, 4 photo cards)
4. A perfect day in Austin (3 itineraries)
5. The best spot for… (5 horizontal-scroll rows)
6. Share a spot (nomination form + SoCo photo)
7. Closing banner

### 1. Hero (`.hero-light`)

**Background and nav**
- The **light** hero replaces the old dark photo hero: `radial-gradient(120% 90% at 15% 10%, #fdf1f5 0%, #f8dbe6 45%, #eecbdc 75%, #e6c2d6 100%)`.
- Hide the old dark overlay divs. The decorative wave SVG stays at 35% opacity.
- **Nav on this page:** frosted pink `rgba(251,233,240,.82)` with `backdrop-blur(10px)`, charcoal links and a hairline bottom shadow. Apply it with a page-level variant prop on the header.
- At 1024px and up the hero is `min-height:100vh`. Text uses `padding-top:8.5rem` and `padding-bottom:5rem`, and is capped at `max-width:min(42%,34rem)`.

**Copy** (charcoal text, berry eyebrow):
- Eyebrow: "Our Austin Local Guide"
- H1: "Welcome to Austin. <pink>We’re so glad you’re here.</pink>" (`clamp(2.8rem,4.4vw,4.4rem)`, line-height 1)
- Lead: "Our love for this city runs deep, and we want you to feel connected to it. Whether you moved here yesterday or you’ve called Austin home for years, these are **the places we love and can wholeheartedly recommend**, picked by our walk leaders and the women who know this city best."
- Kicker (font-heading, 1.2rem): "Meet your people on a Wednesday walk, then take your new friends out to explore everything Austin has to offer. ♡"
- Buttons: **Start exploring ↓** → `#essentials`. **Walk with us** (outline, charcoal) → `/walk-with-us`.
- The old "Why we made this guide" section was folded into this copy. **Delete it.**

**Drone video panel** (`.hero-phone`; the name is historical, it is **not** phone-shaped)
- File: `hero-drone.mp4`, poster `hero-drone-poster.jpg`. It's 720px wide, ~28s, cut from 0:18 to the end of Kevin’s "4 ngwa.mov", and it's **9.1 MB**. See [Open items](#open-items--decisions-needed) about hosting.
- Desktop: absolutely positioned on the right, `width:min(40vw,42rem)`, `top:5.75rem`, `height:calc(100vh - 7.25rem)` (max 60rem), `right:max(1.5rem, (100vw-80rem)/2 + 1.5rem)`.
- Video: `rounded-[1.75rem]`, `object-fit:cover`, **`object-position:50% 58%`**, shadow `0 40px 90px -40px rgba(80,30,55,.6)`.
- Mobile (under 1024px): full width, `aspect-ratio 4/5`, below the copy.
- Attributes: `autoPlay muted loop playsInline preload="auto"`, plus the `play()` fallbacks from [Motion rules](#motion-rules). Maddie hit a Safari still-frame bug in the draft. This is the fix.

**`@kda.tx` credit card** (`.kda`)
- A link to `https://www.instagram.com/kda.tx/` (new tab). It hangs off the video's bottom-left: `left:-3rem; bottom:-1.4rem`, max-width 18rem.
- Style:
  - Glass: `rgba(43,37,32,.55)` with `backdrop-blur(8px)`, a 1px cream/18% border and `rounded-[1.1rem]`.
  - Cream text. On hover the background turns pink `rgba(214,41,118,.55)` and the card lifts 2px.
- Content:
  - Full-color IG logo (2.2–2.6rem).
  - "DRONE FOOTAGE BY" (0.62rem, pink `#ff9ccc`).
  - **@kda.tx**.
  - "Our friend Kevin, Austin’s best drone photographer. Follow him →"
- Mobile: centered at the bottom of the video, 88% width.

**Floating Instagram likes** (`.il-likes`)
- Six red hearts (`#ff3040`, the IG heart SVG above, 22px, every third one 16px) float up from the **top-right corner of the kda card**.
- They alternate between two wobble keyframes (`likeUp` and `likeUp2`): 3.6s ease-out, staggered `0.6s × i`, rising about 160px and fading out. Drop shadow `0 2px 4px rgba(255,48,64,.35)`.
- Hidden under reduced motion.

**Texas outline backdrop** (`.il-texas`)
- A big, very faint Texas shape that sits **behind** the left edge of the video (`z-index:-1`; 560px wide; `left:-470px`, `top:4%` relative to the video panel).
- Fill `rgba(255,255,255,.28)`, stroke `#9b2c5a` at 18% opacity, 1.6px, round joins. Hidden under 1024px.
- SVG `viewBox="0 0 300 290"`:
```svg
<path d="M62 4H124V88C140 92 150 86 166 94 182 98 196 92 212 98 226 100 240 96 252 104L256 140 258 170 264 198C252 212 236 220 222 232 208 244 196 258 190 276L192 292C178 288 166 284 158 276 150 262 142 248 132 232 122 220 110 208 96 204 84 202 76 210 68 218 58 210 50 198 42 184 30 170 16 160 2 138H62Z"/>
```

### 2. ACL flags (bridge between the hero and Trail of Lights)

Four static ACL-style banner flags. Their **poles are planted into the top edge of the brown Trail of Lights section**, and they stand up into the hero. They read as being stuck in the ground.

**Placement (final, approved)**
- **Horizontal:** centered in the gap between the **right edge of the "Walk with us" button** and the **left edge of the `@kda.tx` card**.
- **Vertical:** the pole bottoms sit **22px below the top edge** of the Trail of Lights section. The flags are as tall as the space from the button's top down to that edge (+22px), clamped to **150–230px**.
- **Desktop only.** Hidden under 1024px.
- **Stacking:** the Trail of Lights section needs `position:relative; z-index:3; overflow:visible`. The flag container sits at `z-index:4`, `pointer-events:none`.
- The draft measures this with `getBoundingClientRect` on resize (`edits.js:465-495`). In React, either use the same `useLayoutEffect` + `ResizeObserver` approach, or position the flags in CSS from a shared grid. Either is fine, as long as the result matches the placement above.

**Layout:** flex row, `align-items:flex-end`, gap `.5rem`. Each flag is **36px wide**. Relative heights are `[.82, 1, .9, .86]` × the container height. Each flag tilts slightly from its base (`rotate: var(--lean)`, `transform-origin: bottom`).

| # | Palette, top → bottom band | Lean |
|---|---|---|
| 1 Orange/gold | `#e86a2e #f39a3a #f7c84a #f6dc77 #f2e6a6` | -2° |
| 2 Pink | `#e2336f #ec5f8f #f28fb0 #f6b9cf #f8d9e5` | 1° |
| 3 Black/green/cream | `#2f2b27 #1f6e3c #3f9a57 #7cc27a #e6dfa2` | -1° |
| 4 Blue (newest) | `#2f7fc4 #4e9ad6 #79b7e5 #a8d2f0 #d5e9f7` | 2° |

**Flag SVG geometry** (`viewBox="0 0 62 300"`, `preserveAspectRatio="xMinYMin meet"`, `overflow:visible`). Banner heights are 150, 185, 165 and 165 (the blue one is cloned from #3):
```js
// bannerH = 150 | 185 | 165 ; cols = 5 colors ; w = 48 ; bh = bannerH / 5
<line x1="4" y1="4" x2="4" y2="300" stroke="#c9bfb4" stroke-width="2.4" stroke-linecap="round"/>
<circle cx="4" cy="3" r="3" fill="#c9bfb4"/>
cols.map((c, i) => {
  const y = 6 + i*bh, y2 = y + bh, dir = i % 2 ? -1 : 1;
  return <path fill={c} d={`M5 ${y}L${5+w} ${y+1.5}Q${5+w+5*dir} ${y+bh/2} ${5+w} ${y2+1.5}L5 ${y2}Z`}/>;
})
```
Each band is a horizontal stripe whose right edge bulges in and out alternately, which gives a soft "wavy fabric" look without animation. **They do not wave or animate.** Maddie asked for static.

### 3. Trail of Lights (`.tol`): seasonal band

- Charcoal `#2b2520` band with cream text. Two columns at 1024px and up (`1.25fr .9fr`), padding about 3.25–3.5rem.
- **Twinkle lights:** 22 dots of 6px scattered across the band, in warm gold `#ffd98a`, with every 3rd one pink and every 4th one ice-blue `#9fe3ff` near the bottom. Each has a glow box-shadow and a `twinkle` opacity loop (2.4s, staggered). Static at 60% under reduced motion.
- **Copy:**
  - Eyebrow (pink): "This season in Austin"
  - H2: **"The Trail of Lights ✨ 🎄"**
  - "Every December, Zilker Park lights up with millions of lights, local food vendors and plenty of holiday cheer. Grab your walking crew, bundle up (Austin style, so a light jacket) and make a night of it."
  - Link: "Dates & tickets at austintrailoflights.org ↗" → `https://austintrailoflights.org/`
- **Walk card** (paper `#fffdf7`, 2px **dashed** pink border, `rounded-[1.4rem]`):
  - "WALK IT WITH US", then **Trail of Lights Walk**.
  - 📅 Wednesday, Dec 16 · 6:30 pm · 📍 Meet at our usual spot, Mattina Coffee · 🎟️ Free-entry night, no tickets needed.
  - Pink pill button "RSVP on SweatPals →" → `https://sweatpals.com/event/trail-of-lights-walk`
- ⚠ **This section is date-specific.** Drive it from CMS or config with a show/hide date. See Open items.

### 4. Austin Essentials (`#essentials`)

**Background:** a dusk gradient `linear-gradient(180deg, #fbe3ec 0%, #f7e9e4 38%, #f5efe6 62%)`.

**Sketched Austin skyline**, top-right behind the heading. Container `.ess-sky`: `top:1.5rem`, right-aligned to the content edge, `width:min(44%,540px)`, `height:250px` (70% wide, 170px and 55% opacity on mobile).
- SVG `viewBox 0 0 600 300`, `preserveAspectRatio="xMaxYMax meet"`. Line style: `fill:none; stroke:#9b2c5a; stroke-opacity:.36; stroke-width:1.5; round caps/joins`.
- **Texas Capitol:**
  - Wings, a central pediment and a colonnaded base. Columns are drawn with a thinner 0.9px stroke.
  - A drum with a second colonnade, a ribbed dome, the lantern, and the Goddess of Liberty on top. Drawn after reference photos.
  - Path data: `edits.js:99-107`.
- **Moontower:**
  - A slender lattice mast: 10 X-braced segments, 14px wide, generated in a loop.
  - A crown platform with **6 bell-shaped lamps** filled warm `#ffe7a8` at 80%, and 4 guy wires at 60% opacity.
  - A soft yellow **glow** circle behind the crown (`#ffe3a3`, 45% opacity, `blur(8px)`).
  - Path data and generators: `edits.js:92-114`.
- **Bats:** 4 small filled bat silhouettes (`#2b2520` at 45%). Each drifts gently on its own delay (`batFloat`, 6s). Static under reduced motion.
  - Bat path: `M0 0c3-5 7-6 9-3 1-3 3-4 4-2 1-2 3-1 4 2 2-3 6-2 9 3-3-1-6 0-8 3-1-2-3-2-5 0-2-2-4-2-5 0-2-3-5-4-8-3z`

**Cards:** a 4-up grid (2-up at 700px and up, 4-up at 1200px and up). Each card has a photo (4:3, zooms 1.05 on hover) with a small credit chip at the bottom-right, and a **"Learn more ↗"** link (berry, underlined).

| Card | Image | Credit chip | Learn more → |
|---|---|---|---|
| Zilker Park | `ess-zilker.jpg` | Photo: City of Austin | austintexas.gov/parks/locations/zilker-metropolitan-park |
| Barton Springs Pool | `ess-barton.jpg` | Photo: City of Austin | austintexas.gov/parks/locations/about-barton-springs-pool |
| Hike-and-Bike Trail | `ess-trail.jpg` | **Photo: Visit Austin ↗** (linked to austintexas.org/austin-insider-blog/blog/post/austins-hike-bike-trail/) | thetrailconservancy.org/visit/ |
| Barton Creek Greenbelt | `ess-greenbelt.jpg` | Photo: City of Austin | austintexas.gov/parks/locations/barton-creek-greenbelt |

- **Remove the Central Library card.**
- **Add a Google Maps link to Barton Springs** in the same style as the other cards' map links: `https://www.google.com/maps/search/?api=1&query=Barton%20Springs%20Pool%2C%20Austin%2C%20TX`

### 5. A perfect day in Austin (`#perfect-day`)

- Blush `#fff4f8` section. Eyebrow "Plan your day", H2 "A perfect day in Austin", sub "Three of our favorite ways to spend a day here, stop by stop. Bring the friends you met on Wednesday."
- **Time-of-day label row, shown once** (not animated). Subtle berry uppercase text (`.72rem`, `letter-spacing .18em`) above a hairline rule: "Morning · Afternoon · Evening". It uses the same grid as the rows (`220px repeat(3,1fr)`). Hidden under 640px.
- **Three stacked rows**, each a white card: `220px` row-head + 3 stops, with large 4:3 photos.
  - A pink "→" sits between stops.
  - Each stop is a link (new tab). The name is font-heading with ↗ and turns pink on hover. The photo zooms on hover.
  - Under 960px the row-head spans full width. Under 640px the stops stack.

| Row | Morning | Afternoon | Evening / Sunset |
|---|---|---|---|
| ☀️ *An Austin tradition*: **Pool day, the old-school way** | Deep Eddy Pool `pl-deepeddy.jpg` → austintexas.gov/parks/locations/deep-eddy-pool | Pool Burger `pl-poolburger.jpg` → poolburger.com | Deep Eddy Cabaret `pl-cabaret.jpg` → deepeddycabaret.com |
| 📚 *A slow Saturday*: **Coffee, books & a good stretch** | Merit Coffee `pl-merit.jpg` → meritcoffee.com | BookPeople `pl-bookpeople.jpg` → bookpeople.com | Sukha Yoga `pl-sukha.jpg` → sukhayogaaustin.com |
| 🌅 *Golden hour*: **Brunch, thrift & a sunset view** | Swedish Hill `pl-swedish.jpg` (`object-position 50% 40%`) → swedishhillaustin.com | Austin Pets Alive! Thrift `pl-apa.jpg` → austinpetsalive.org/shop/thrift | 360 Bridge Overlook `pl-bridge360.jpg` → austintexas.org/…/360-bridge/ |

Stop descriptions: `edits.js:146-156`. Small credit line under the rows: "Photos from each business’s website or Instagram."

### 6. The best spot for… (`#best-spot`)

- Eyebrow "Our walkers’ picks", H2 "The best spot for…".
- **Five rows.** Each has a category label (emoji + font-heading 1.45rem) on the left (220px at 960px and up) and a **horizontal snap-scroll** of 220px cards on the right. Rows are divided by hairlines. Use shadcn `ScrollArea` (horizontal) or a plain overflow row.
- Cards have a 130px image (`rounded-[1rem]`), a bold name with ↗, and a short description. All open in a new tab.
- **IG-avatar cards** (for accounts that are Instagram-only): instead of a photo, show the IG gradient tile (`45deg #feda75, #fa7e1e 30%, #d62976 60%, #4f5bd5`) with a **92px round profile picture** (4px white ring) and a small white IG glyph at the bottom-right.

| Row | Cards (image → link) |
|---|---|
| 🥕 Local produce | SFC Farmers’ Market Downtown `pl-sfc.jpg` → sustainablefoodcenter.org/…/sfc-farmers-markets/ · Barton Creek Farmers Market `pl-bartoncreek.jpg` → instagram.com/bartoncreekfarmersmarket · Mueller Farmers Market `pl-mueller.jpg` → texasfarmersmarket.org/mueller · Lone Star Farmers Market `pl-lonestar.jpg` (**`object-position 50% 14%`** so her face shows) → lonestarfarmersmarket.com |
| 🎸 Live music | Antone’s `pl-antones.jpg` → antonesnightclub.com · The Saxon Pub `pl-saxon.jpg` → instagram.com/thesaxonpub · The Continental Club `pl-continental.jpg` → continentalclub.com |
| 🥊 Social & fitness | Austin Women’s Boxing Club `pl-awbc.jpg` → austinwomensboxingclub.com · Good Grief Running Club `pl-goodgrief.jpg` (`50% 30%`) → goodgriefrunning.com · ATX Girl Hangouts **IG avatar** `av-girlhangouts.png` → instagram.com/atxgirlhangouts |
| 💻 Working remotely | Mozart’s `pl-mozarts.jpg` → instagram.com/mozartscoffee · Brew & Brew `pl-brewbrew.jpg` → instagram.com/thebrewandbrew · The Carpenter Hotel `pl-carpenter.jpg` → instagram.com/carpenterhotel |
| 📣 Staying in the loop | SweatPals **IG avatar** `av-sweatpals.png` → instagram.com/sweatpalsapp · When Where What Austin **IG avatar** `av-www.png` → instagram.com/whenwherewhataustin · ATX with Eleanor **IG avatar** `av-eleanor.png` → instagram.com/atxwitheleanor |

- The "South Austin" farmers market was **removed**.
- `pl-sweatpals.jpg` and `kda-still.jpg` exist in `img/` but are unused. Don't ship them.
- Card descriptions: `edits.js:160-180`.

### 7. Share a spot (`#share-a-spot`)

- H2 **"Have a place you love?"**
- Copy: "Nominate them here to apply to be featured in our Local Guide. **This guide is built by our community.**"
- Below the copy (left column): photo `share-spot.jpg` (South Congress storefronts; 16:10, `object-position 30% 60%`, `rounded-[1.5rem]`) with the credit chip **"Photo: Visit Austin ↗"** → `https://www.austintexas.org/listings/south-congress-avenue-%28soco%29/4359/`
- The existing nomination form on the right is unchanged. Section padding is tightened (~2.25rem top, 3.5rem bottom).

### 8. Closing banner
- Copy: "Join us **any Wednesday**. It’s free and everyone is welcome. Just RSVP and come as you are."
- Fix the partner link: `#ways` → `/local-partnerships`.

### Spacing
Maddie asked several times for tighter gaps between sections:
- Essentials bottom padding: 2.5rem
- Perfect Day: 2.75rem top / 1.5rem bottom
- Best Spot: 2.5rem top / 1.5rem bottom
- Section headers: 1rem bottom margin

---

## Route: `/donate`

**Draft:** `ngwa-donate-draft/` · **Images:** `ngwa-donate-draft/img/`

### Why
This reframes the page as a **2027 campaign with founding opportunities**: confident and forward-looking, and specific about what the money builds. It also adds proof (real quotes and photos) and the global vision.

### Section order (new)
Hero → Stats → Where we are → **Founding opportunities** (moved up) → Where your gift goes → Free to walk → Gift amounts → Founder note → A world where no girl walks alone → Give form → Closing.

### Changes

**1. Hero.**
- Eyebrow "The Next Mile · Our 2027 Campaign".
- H1 "Thousands of women found their people here. We’re just getting started." (`clamp(2.6rem,6vw,5.5rem)`).
- Body: "Since 2022, No Girl Walks Alone has brought **more than 10,000 women** together, every single Wednesday, led entirely by volunteers. In 2027, we’re raising **$100,000** to build the team and support that will carry this community into its next chapter."
- Buttons: **"Walk the next mile with us →"** (`#give`) and the ghost button "Become a Founding Partner" (`#founding-circle`).

**2. Stats:** `4+ years` of weekly walks · `200+` Wednesday walks · `10,000+` women reached · `∞` connections made (the ∞ is set at 1.45em).
⚠ Home says **225+** walks. Reconcile.

**3. "Where we are"** (replaces "Behind the curtain").
- H2 "Built by volunteers. Ready for more." Three paragraphs: volunteer-run → 501(c)(3) in 2025 → growth needs support.
- Closer line (font-heading): "Your gift helps a **movement** built by volunteers become an organization <u>built to last</u>." The underline is pink, 4px thick, with a 6px offset.
- Photo pair (4:5 each): `volunteers-bridge.jpg`, `volunteers-night.jpg`, captioned "Some of the volunteers who make every walk happen."

**4. "Founding opportunities"** (`#founding-circle`).
- H2 "Be the reason we *take off.*" Intro about being part of the story from the beginning.
- Photo `walk-bridge.jpg` (4:3, max 520px).
- **Two tiers** (outlined cards on the dark section, amounts in pink font-heading at 2.6rem):
  - **$100,000: Founding Partner.** "One partner. One year. One shared mission." Benefits:
    - Founding Partner recognition all of 2027
    - A co-created 2027 initiative
    - ⚠ *[Recognition at our walks, on our website and in our communications]*, a placeholder to confirm
    - A direct line to the founder
  - **$10,000+: Founding Circle.** Invite-only. Benefits:
    - Annual Founding Circle celebration
    - Yearly roundtable
    - First look at new walks, cities and initiatives
    - Optional recognition
- "Interested in a founding gift, a corporate partnership, stock, or giving through a Donor-Advised Fund?" followed by the existing "Let’s talk" button.

**5. "Where your gift goes".**
- Centered **$100,000** (font-heading `clamp(4rem,10vw,8rem)`, berry), with "Our 2027 goal. Here’s what it makes possible:".
- **Three columns, no dollar line items.** Muted cards with a 4px berry top border:
  - *A Team to Grow With*: walk leader stipends, first paid roles, safety and first-aid training
  - *Walks Done Right*: legal/accounting/compliance, city permits, liability insurance, equipment
  - *Room to Grow*: first office/workspace, technology and website, community outreach
- CTA "Walk the next mile with us".

**6. "Free to walk. Always."**
- Wide photo `group-skyline.jpg` (21:9) at the top of the card.
- New intro paragraph. The third list item becomes "**Legal and accounting fees** to stay a compliant nonprofit".
- Closer: "Your gift keeps our walks free for every woman who needs them."

**7. Founder note.**
- Photo `founder.jpg` (`object-position 66% 72%`).
- The quote is replaced by a **handwritten letter card**: paper `#fffdf8`, rotated -1°, Caveat 1.85rem.
  - Three short paragraphs, signed "xo, Maddie" (berry, 2.4rem). Copy: `ngwa-donate-draft/edits.js:92-100`.
  - Under it: "Maddie Scales, Founder & Executive Director".

**8. "A world where no girl walks alone."** (replaces "launchpad")
- Left column: the H2 and the **large globe** (380px), captioned "Women from all over the world, finding their people in Austin." See the [Globe component](#globe-component-about--donate).
- Right column:
  - Copy about connection and belonging.
  - **Three quote cards** (translucent white, italic quote, small uppercase name and age):
    - Jackie, 25: “I didn’t have any friends when I moved to Austin… I even met my roommate through the walks.”
    - Ams, 24: “I’m very shy when it comes to making friends… Honestly, now I don’t.”
    - Maddie, 23: “I went alone, and it was so fun to just start chatting…”
  - Vision paragraphs: beyond Austin → cities across the country → around the world.
  - A dark button "Walk the next mile with us".

**9. Give form:** add photo `walker-laughing.jpg` (4:5, max 380px) under the heading.

**10. Gift amounts:** the "$10K+ Founding Circle" line links to `#founding-circle`.

---

## Route: `/brand-partnerships`

**Draft:** `ngwa-brand-draft/` · **Images:** `ngwa-brand-draft/img/`

### Why
Position NGWA as an **in-person-first community with real digital reach**, not an influencer account. Make the audience concrete, and let real case studies (photos, video, real numbers) do the selling.

### Changes

**1. Hero.**
- H1 "Authentic in‑person connection. Activations with intention." (`clamp(2.6rem,5.6vw,5rem)`; use a **non-breaking hyphen** in "in‑person").
- Body: "No Girl Walks Alone brings **hundreds of women together every week** to walk, talk and put their phones down. For brands, that means something rare: **real, face-to-face moments with a community that genuinely shows up**, and the digital reach to carry those moments even further."
- Remove any influencer-comparison copy.

**2. Logo marquee:** NOBULL · San Antonio Spurs · The Farmer’s Dog · Pepsi · Aston Martin F1.

**3. "Why brands love working with us."**
- H2 "More than a product handout."
- Copy: different objectives → show up authentically "**both in real life and online.**"
- Image `pillar-irl.jpg` (4:3, `object-position 50% 35%`).

**4. "Who you’ll reach".**
- H2 "Women who show up." Image `reach-table.jpg`.
- **Four audience tiles:** **25–35** · **New to Austin** · **Wellness-minded** · **Craving connection** (copy: `ngwa-brand-draft/edits.js:50-53`).
- Closer: "10,000+ women have walked with us, and they’re exactly the kind of women who try something new and tell their friends about it."

**5. New: "Social media reach"** (charcoal section).
- H2 "A highly engaged community online."
- Stats: **12.9K** Instagram followers · **33.7K** TikTok followers · **150K+** monthly reach.
  - ⚠ Home says **145k**. Reconcile, and confirm these are current.
- Copy: "social media is a tool, not the destination… **That’s the real magic.**"
- **Two phone frames** showing `ig-profile.jpg` and `tiktok-profile.jpg`. The second phone is offset down 2.5rem.
- `<PhoneFrame>` spec:
  - Max width 220px, `aspect-ratio 9/19`, `#111` body, `rounded 2.2rem`, 9px padding.
  - A pill notch (34% wide, 18px) and a `rounded 1.7rem` screen.

**6. "Ways to partner".**
- Rename "Fully custom" to **"Custom"**.
- Main tiers get a top photo:
  - Product Sampling `way-sampling.jpg`
  - Brand Presence `way-presence.jpg`
  - Brand-Hosted Walk `way-hosted.jpg`
  - Custom Event `grace-stella-custom.jpg`
- Add-ons get a 140px rounded thumbnail: Content & Social `way-content.jpg`, Multi-Walk `way-multi.jpg`.

**7. "Past partnerships": five case studies.**
- Each has an eyebrow (type), a title, a lede, a media row (`height 420px`, flex), body copy and outline pill tags.

| Case | Media | Notable elements |
|---|---|---|
| **Aston Martin Aramco F1** (Custom event) | `aston-event.jpg` (wide) + phone `aston-brand.jpg` | Stat **250+** women. **Photo carousel** `aston-c1…c9.jpg`, auto-advancing every 3.5s and pausing on hover, with ‹ › arrows. **IG embed** `instagram.com/p/DevcviSBArL/` |
| **Pepsi** (Product launch + content) | `pepsi-walk.jpg`, phone `pepsi-content.jpg`, `pepsi-cooler.jpg` | **Views badge** over the cooler photo: a circular SVG ring (r=52, ring fills to 96%) counting **0 → 12,369** "Views" over 2.2s once 50% in view (IntersectionObserver), then a bump. Red ♥ hearts (`#ff3040`) pop and float up (`floatup`, 1.8s). This is a **real** number from Pepsi's Story insights. |
| **Chewy Vet Care** (Multi-month) | Logo `chewy-logo-clean.png` (44px tall) | Three IG embeds: `p/DUjBUzOgXyJ`, `p/DX7oB2wB7FX`, `reel/DGMGianBaAK` |
| **K18** (Product launch + social) | `k18-bag.jpg`, video `k18-clip.mp4` (poster `-poster.jpg`), phone `k18-tiktok.jpg` | Copy about AirWash dry shampoo |
| **Grace & Stella** (Brand-hosted walk) | Grid: `gs-crowd.jpg` (tall), `gs-patches.jpg`, video `gs-drinks.mp4`, `gs-totes.jpg`, video `gs-table.mp4` | “Make Mornings Brighter” totes |

- IG embeds use the standard `blockquote.instagram-media` + `https://www.instagram.com/embed.js`. Load it with `next/script` (`strategy="lazyOnload"`) and call `window.instgrm.Embeds.process()` after mount.
- Unused files in `img/`: `gs-walk.mp4`, `pepsi-metrics.png`, `pepsi-views.png`, `views-sticker.png`, `chewy-logo.png`, `aston-group.jpg`.

---

## Globe component (About + Donate)

Both globes are the same canvas renderer with different options. Build **one `<Globe>` client component** (`"use client"`).

**Dependencies:** install from npm (the draft loads them from a CDN):
- `d3-geo`
- `topojson-client`
- `world-atlas` (`land-110m.json`, import as JSON)

**Rendering** (each frame, `requestAnimationFrame`):
- `d3.geoOrthographic()`, `clipAngle(90)`, radius `R = size/2 - 10` (About) or `size/2 - 14` (Donate). Scale the canvas for `devicePixelRatio`.
- Layer order:
  1. **Outer glow:** a radial gradient ring from `R*.9` to `R+10/14`. Pink `rgba(232,71,143,.25)` on About, white `rgba(255,255,255,.5)` on Donate.
  2. **Ocean:** a radial gradient lit from the top-left, `#5DB7E8 → #1F5FA8`.
  3. **Graticule:** `d3.geoGraticule10()`, white at 12%, 0.6px.
  4. **Land:** fill `#5FA85B`, stroke `#3E7F3C`, 0.6–0.7px.
  5. Markers (below).
- Visibility test for points: `geoDistance(point, [-rot[0], -rot[1]]) < π/2 - 0.02`.
- **Austin:** `[-97.74, 30.27]`.

**About: mini globe** (`size 220`, canvas 240):
- Rotation `[(t/1000 * 12) % 360 - 180, -18]`, a steady spin of about 12°/s.
- 16 world cities as **twinkling cream dots** (`rgba(255,246,200, .55–1)`, r 2.4).
- Austin: a pulsing pink halo (r 7±3) around a 4.5px pink dot with a 2px white stroke.

**Donate: large globe** (`size 380`):
- Rotation `[52 + 10*sin(t/7s), -18]`, a gentle sway that keeps the Americas, Europe and Africa in view.
- 24 origin cities. Each has:
  - A **faint white great-circle arc to Austin** (`rgba(255,255,255,.28)`).
  - A white origin dot.
  - A **"traveler" star** moving along the arc (`d3.geoInterpolate`) with a 6-step fading trail, at speed 0.06–0.11/s with staggered offsets. It fades out over the last 8% before Austin.
- Austin: a pulsing pink halo plus a **map-pin shape** (pink `#E8478F`, white stroke, white center dot) and an "AUSTIN" label (700 11px, white with a dark outline).
- City list: `ngwa-donate-draft/edits.js:155`.

**Performance and accessibility:**
- Pause the loop when off-screen (IntersectionObserver).
- Render one static frame under `prefers-reduced-motion`.
- Give it an `aria-label` (draft: "Globe showing women from around the world coming together in Austin").
- Lazy-load it with `next/dynamic({ ssr:false })`.

---

## Open items / decisions needed

| # | Item | Owner |
|---|---|---|
| 1 | **Stat consistency:** walks hosted are 225+ (Home) vs 200+ (Donate); monthly reach is 145k (Home) vs 150K+ (Brand). Pick one source of truth. Ideally use shared constants in one `site-stats.ts`. | Maddie |
| 2 | **About timeline years** for "Partners join the journey" (2023?) and "A community grows" (2024?) are unconfirmed. | Maddie |
| 3 | **Donate Founding Partner benefit** placeholder: "[Recognition at our walks, on our website and in our communications]". | Maddie |
| 4 | **Salwa Awan**: Instagram link for her walk leader card. | Maddie |
| 5 | **"Keep me in the loop" checkbox** (Local Partnerships form): wire `stayInLoop` to the email list or CRM. | Engineer |
| 6 | **Hero drone video** (`hero-drone.mp4`, 9.1 MB): host on Vercel Blob or Mux (or similar), make a ~2–3 MB 720p H.264 version plus an optional WebM, and keep the poster for first paint. About `drone.mp4` is 3 MB. | Engineer |
| 7 | **Trail of Lights section** is dated (Wed Dec 16). Add a show/hide window, or make it a CMS-driven "This season" slot. | Engineer + Maddie |
| 8 | **Image permissions:** Essentials photos (City of Austin, Visit Austin), Perfect Day and Best Spot business photos (pulled from each business's site or IG), and the SoCo photo. Confirm usage rights or swap in NGWA photos. Credits are shown where applicable. | Maddie |
| 9 | **Mobile QA:** the drafts were tuned mainly on desktop. Check every new section at 375px and 768px, especially the guide hero, the What-to-Expect row, the Local Partnerships floating cards (hidden under 1024px) and the About scrapbook. | Engineer |
| 10 | **Nav:** decide whether `/local-guide` gets a nav or footer link. Today the only entry is the Home CTA. | Maddie |
| 11 | **Instagram embeds** on Brand depend on Instagram's script. Have a fallback link if they fail to render. | Engineer |
