# No Girl Walks Alone (nogirlwalksalone.com) - Live Site Audit

Audited 2026-11-14. Desktop 1440 and mobile 390 screenshots in `screenshots/`. Full verbatim text dumps of every page (header/footer stripped of scripts, links shown as `[->href]`) are in `copy/*.txt`; the key copy is also inlined below. Where FAQ copy is long, the inline version is complete for the page and `copy/` is the machine-friendly version.

## 1. Overview

- Austin, TX 501(c)(3) nonprofit that hosts free weekly Wednesday-evening community walks for women (founded 2022 by Maddie Scales).
- Platform: WordPress.com (Atomic), block theme "difm-express-28a" (child of "assembler"), Jetpack (forms, stats, subscribe, comments, carousel, sitemaps, memberships for donations). Site is mostly one-off block pages, i.e. a marketing site with a small blog.
- Tone: warm, casual, inclusive ("Come as you are"). Brand look: hot pink (#fe64c2) + white + warm cream/grey, a chunky retro serif ("Hawkins") for headings, Helvetica for body, pill buttons, 24px-rounded photos with soft drop shadows, wavy divider above the pink footer.
- Primary conversion paths: RSVP for the walk (external: Sweatpals), Donate (Jetpack/WordPress.com recurring-payments), Volunteer (Google Form), Sponsor inquiry (Jetpack form).
- Site `<title>` / meta description: `No Girl Walks Alone – Bringing women of all walks of life together.` / `Bringing women of all walks of life together.` No og:image / og:description / twitter tags are set anywhere (SEO gap). Favicon/site icon: `/wp-content/uploads/2023/08/logos-1.png`.
- Page templates are consistent: fixed transparent header over a hero (cover) -> content sections -> pink footer block. Exceptions: `/upcoming-walks/` (link-in-bio style, pink page, solid white header) and plain posts (no hero).
- Many pages are **orphaned** (reachable only by URL/sitemap, not from nav/footer): see Sitemap.

## 2. Sitemap

Source: `/sitemap.xml` (Jetpack) -> `sitemap-1.xml`, `image-sitemap-1.xml`, `video-sitemap-1.xml`. `/wp-sitemap.xml` and `/page-sitemap.xml` return 404 pages. `/team/` and `/testimonial/` archives are not in the sitemap (individual posts only). 30 URLs total.

```
/                                   Home                       (nav: logo)
|-- /about-us/                      About Us                   (nav, footer)
|-- /walk-with-us/                  Walk With Us               (nav, footer)  [contains Walk FAQ accordion]
|     `-- /walk-faq/                Walk FAQ (older duplicate; ORPHAN)
|-- Get Involved (dropdown, no href)
|     |-- /volunteer/               Volunteer                  (nav, footer)
|     `-- /sponsors/                Sponsor                    (nav, footer)  [contains inquiry form + FAQ]
|           `-- /sponsoring-faq/    Sponsoring FAQ (placeholder "(insert answer here)"; ORPHAN)
|-- /donate/                        Donate (CTA button in header + footer)
|-- /upcoming-walks/                Upcoming Walks (link-in-bio page; ORPHAN, likely linked from Instagram bio)
|-- /walking-education-series/      Upcoming Events / 2026 Guest Speaker Walks (ORPHAN)
|-- /community-guide/               Community Guide (ORPHAN, placeholder example.com links)
|-- /testimonials/                  Testimonials index (ORPHAN)
|     `-- /testimonial/<slug>/ x10  Testimonial posts (CPT)
|-- /blog/                          Blog index + subscribe form (ORPHAN)
|     |-- /2025/09/18/why-we-walk-rain-or-shine/
|     |-- /2025/09/25/three-years-of-walking-what-weve-learned/
|     `-- /2025/10/02/wednesday-magic-a-walk-recap-from-lady-bird-lake/
`-- /team/name-title/ ... name-title-5/   5 PLACEHOLDER team posts ("[Name], [Title]"; should NOT be migrated)
```

Testimonial post slugs: made-me-feel-at-home-sam-south-congress, fun-safe-and-empowering-latoya-westlake, perfect-for-introverts-mei-barton-hills, a-village-in-sneakers-cassidy-downtown, more-than-exercise-rosa-zilker, confidence-booster-jordan-mueller, real-kindness-ana-north-loop, my-weekly-reset-taylor-east-austin, safe-joyful-priya-south-austin, found-my-people-emma-austin.

Broken/odd links found:

- Home "Read our story ->" points to `/about/` (real page is `/about-us/`; probably redirects/404). Header "About Us" href is `https://nogirlwalksalone.com/about-us` (no trailing slash).
- Header Donate button `/donate` (no slash).
- About page: 4 volunteer bios ("Chelsea Pendleton", "Mukta Valluru", "Yarely Ortiz", "Srividya Prakhya") link "Connect With Me" to the homepage; "Martee Hathorn" links to `#`.
- `/upcoming-walks/` mail link is `mailto:nogirlwalksalone.com` (invalid, missing local part).
- `/community-guide/` all "Visit website" links are `https://example.com`.
- `/walk-faq/` "contact us" link is `#contact` (anchor does not exist).
- `/walking-education-series/` FAQ answer to "Do I need to register or have prior knowledge to attend?" starts with "Yes." but then says "all walks focus on community..." (copy is confusing).
- Footer says "©2025" in Nov 2026.

## 3. Global layout

### Header (all pages except where noted)

- `position: fixed; top: 0; height ~88px` (inner padding 14px top/bottom, `alignwide` 1200px container, flex space-between).
- Left: round pink-outlined logo badge image (60x60, file `/wp-content/themes/difm-express-28a/assets/images/ngwa-logo-fill.png`, alt "No Girl Walks Alone — home") linking to `/`. The logo is a circular badge reading "NO GIRL WALKS ALONE / AUSTIN, TEXAS" around a pink sneaker.
- Right: nav (font Poppins 18px/400, no transform) + Donate pill. Items in order:
  1. About Us -> `/about-us`
  2. Walk With Us -> `/walk-with-us/`
  3. Get Involved (caret, submenu opens on hover/click, white panel 200px wide, below item) -> Volunteer `/volunteer/`, Sponsor `/sponsors/`
  4. **Donate** button -> `/donate` (pill, bg #fe64c2, white text, 13px/600 Helvetica, padding 8px 25px, radius 9999px, soft drop shadow)
- Behavior: class `is-over-hero` on pages with a hero: header is **transparent with white nav text** over the hero. After scrolling it switches to **white at ~82% opacity (rgba(255,255,255,.82)) with dark text #2B2520** (frosted look; stays fixed). On pages with no hero (e.g. `/upcoming-walks/`, posts) it is solid white from the start. Active/current nav item has an animated pink underline; nav hover color is pink #fe64c2 (animated-underline grows to 100% width).
- Mobile (<~782px): hamburger button (aria-label "Open menu") opens a full-screen white overlay (WordPress core navigation overlay, fade-in) listing: About Us, Walk With Us, Get Involved, Volunteer, Sponsor (submenu expanded). **The Donate button is not in the mobile menu** (see ![](screenshots/mobile-menu-open.png)). Logo remains top-left.
- No announcement bar, cookie banner, newsletter popup, or modal on any page. (The "ANNOUNCEMENT" text on `/upcoming-walks/` is page content, not a global bar.)

### Footer (all pages)

Full-width pink (#fe64c2) section with an SVG wavy top edge, containing a large rounded box (3px white border, 24px radius, rgba(255,255,255,.05) fill) divided by a thin white line:

- Top row: big serif white heading "Walk With Us!" (left) and right a 3-line small text: "Every week." / "Every Wednesday." / "We can't wait to meet you!"
- Bottom row: left, large circular logo badge in white (same badge, white-on-pink); center column "Connect" (small caps label) with links: Tiktok -> https://www.tiktok.com/@nogirlwalksalone ; Instagram -> https://www.instagram.com/nogirlwalksalone/ ; Email -> mailto:nogirlwalksalone@gmail.com ; right column "Site": About Us `/about-us/`, Walk With Us `/walk-with-us/`, Volunteer `/volunteer/`, Sponsor `/sponsors/`, Donate `/donate/`.
- Below the box: left "©2025 No Girl Walks Alone", right "All Rights Reserved". No newsletter signup, no privacy/terms links, no address/EIN, no tax-ID text in footer. Link text is white 14px.
- Footer is the same on every page except `/upcoming-walks/`, which uses a social icon row (Instagram, TikTok, mail icons, white on pink) instead.

## 4. Page-by-page breakdown

Common wrapper for every page below: header (3) at top, footer (3) at bottom; pages have a `<title>` of `<Page name> – No Girl Walks Alone`.

### 4.1 Home `/`

![](screenshots/home-desktop.png) ![](screenshots/home-mobile.png)

Title: `No Girl Walks Alone – Bringing women of all walks of life together.` Meta description: `Bringing women of all walks of life together.`

1. **Hero** (full-bleed cover, 915px tall at 1440x900, text bottom-center). Background: autoplaying muted looping **video** (aerial drone footage of downtown Austin / Lady Bird Lake / train bridge; file `/wp-content/uploads/2025/10/dji_fly_20250813_195702_0321_1755133841022_video.mp4`, no poster). Dark gradient scrim at bottom. Content: small label (h5, capitalized) "No Girl Walks Alone"; h2 (Hawkins serif, 48px, white, with the word "walks" in pink): "Bringing women together from all walks of life". Two pill buttons: **"Join our next walk!"** (pink filled, 20px/600, padding 16px 50px) -> `/walk-with-us/`; **"Volunteer with us →"** (white fill, pink text and 1.5px pink border) -> `/volunteer/`. Large circular logo badge sits left of the text.
2. **Stats band** (pink bg, top scrim from video). Four stats in a row, number in Hawkins 72px white, caption small caps beneath:
   - "4 years" / "Of Weekly Walks"
   - "200+" / "Walks Hosted"
   - "10,000+" / "Cumulative Attendees"
   - "45k+" / "Social Media Community"
3. **Mission/intro card** (pink bg; centered box, 3px white border, 24px radius, translucent white fill). h4 "An Austin, TX based 501(c)(3) nonprofit." ; h1 (60px/600) "More than a walk." ; body: "We believe meaningful connection should be accessible to everyone. What started as a simple weekly walk has grown into a community where women find friendship, belonging, and a place to show up exactly as they are." / "As a nonprofit, we're committed to keeping these opportunities free, welcoming, and available for years to come." / "Our weekly walks will remain free 🤍" (all white).
4. **Three alternating image/text rows** on light-grey (#ECECEC) background; each has a tall portrait photo (24px radius, shadow `6px 6px 9px rgba(0,0,0,.2)`) and text, alternating sides:
   - Photo: large group of women in pink walking toward downtown on a trail. h3 "Our Mission"; "The mission of **No Girl Walks Alone** is to promote women's safety, well-being, & community building through consistent, accessible walks that foster connection and belonging."; outline pill button "Read our story →" -> `/about/` (broken, should be `/about-us/`).
   - Photo (right): two smiling women with pink tote bags mid-stride on a bridge. h3 "Connect Offline"; "Our walks are a chance to tuck your phone away, get outside, and connect without the noise of the digital world. Show up exactly as you are."; button "Find a walk →" -> `/walk-with-us/`.
   - Photo (left): four women posing with pink tote bags outside a venue. h3 "Who Walks With Us"; bullets: "Women of all ages, races, body types, and backgrounds" / "Locals, newcomers, solo attendees, & friend groups" / "First time walkers & weekly regulars".
5. **"Start Your Journey"** (white bg). h2 centered "Start Your Journey"; "There are many ways you can get involved and support our mission:". Four square-ish cards (`wp-block-cover is-style-soft journey-card`, rounded), each with the same background image (`NGWA-18.jpg`, a maroon/pink tiled NGWA sticker pattern) darkened by overlay, centered white label that is a link: "Walks" -> `/walk-with-us/`; "Volunteers" -> `/volunteer/`; "Sponsors" -> `/sponsors/`; "Brands & Partnerships" -> `/sponsors/`.
6. Wavy divider + footer.

### 4.2 About Us `/about-us/`

![](screenshots/about-us-desktop.png) ![](screenshots/about-us-mobile.png)

Meta description: first paragraph truncated ("About Us Our Story No Girl Walks Alone is an Austin-based nonprofit…") - auto-generated.

1. **Hero** (cover with photo, left-aligned bottom): h2 "About Us" (small pink underline accent).
2. **Our Story** (h2) - copy:
   - "No Girl Walks Alone is an Austin-based nonprofit bringing women together through free, welcoming weekly walks. What started in 2022 as a simple invitation to get outside and meet new people has grown into something much bigger: a place where strangers become friends, connections happen naturally, and women find a sense of belonging in their city."
   - "We believe making friends as an adult doesn't have to be complicated. Sometimes all it takes is showing up, stepping outside your comfort zone, and saying hello."
   - "Our walks aren't about exercise, keeping pace, or showing up a certain way. They're about good conversations, familiar faces, fresh air, and the little moments that remind us how meaningful human connection can be."
   - "Every week, we create space for women from all walks of life to come together, exactly as they are. Whether you're new to Austin, navigating a new chapter, looking to make friends, or simply wanting to get outside, there's a place for you here."
   - "Four years later, our mission remains simple: to make meaningful connection more accessible and remind women that no one has to navigate life alone."
   - "Come as you are. We can't wait to meet you."
3. **Meet The Team** (h2) with three groups (h3):
   - **Board Of Directors**:
     - Founder & Executive Director - **Maddie Scales** (h4) - "Hometown — Franklin, TN" - pull quote "a feeling in my gut that I wasn't the only one needing community." - bio: "In July 2022, I packed up my life in Oxford, Mississippi, and moved to Austin, ready for a fresh start. While I was excited for a new chapter, I quickly realized how much I missed the sense of belonging I'd left behind." / "Back in Oxford, I had experienced the magic of a community built around something simple: showing up. I found friendship, support, and a place where everyone was welcomed exactly as they were. I wanted to recreate that feeling in Austin." / "With a background in public health and a passion for bringing people together, I started No Girl Walks Alone with a simple idea: What if making friends could be as easy as going on a walk?" / "I created an Instagram page, invited women to join me, and hoped someone would show up. They did. And they kept showing up." / "Four years later, No Girl Walks Alone has grown into a nonprofit bringing women together every week through free, welcoming walks. What started as my own search for connection has become something much bigger: a reminder that no matter where you are in life, you don't have to navigate it alone.." (sic, double period) - link "Connect With Me →" https://www.instagram.com/maddie.scales/
     - Board Member / Fundraising Committee - **Megan Mooney** - Hometown — Seattle, WA - https://www.instagram.com/meganpartymooney/
     - Board Member / Fundraising Committee - **Katie McKie** - Hometown — Austin, TX - https://www.instagram.com/katie_mckie34/
   - **Volunteer Walk Leaders** (h3, name cards with "Connect With Me →" Instagram link each): Maria Bascou (merii_bascou), Chloe Britton (chloebrittt), Keanna Scott (keanna.marie), Yumi Doung (du._.my), Chelliece Connor (chelliece.art), Jess Licha (jjlicha), Martee Hathorn (link `#`), Kierra Brie (kierrabrie), Apoorva Pillutla (apillutla), Chelsea Pendleton (-> homepage), Mukta Valluru (-> homepage), Yarely Ortiz (-> homepage), Srividya Prakhya (-> homepage), "Open Position" -> "Apply Here →" `/volunteer/`. All Instagram links are `https://www.instagram.com/<handle>/`.
   - **Marketing Volunteer Committee** (h3): Riana Bodine (thisisriana), Tori Serna (toriserna_), Miranda Garza (mirandagarzal), Samhita Miriyala (samhitamiriyala), Caitlin Hunt (caitlin.hunt06), Mackenzie Munnerlyn (mackenzie.skyyy).
   - Team members are shown as portrait cards (headshot photo + name + link); photos not downloaded.
4. **Get involved / Volunteer with us** (h2): "No Girl Walks Alone wouldn't be what it is without the people who show up week after week, behind the scenes and beside one another. Our volunteers are the heartbeat of this community, turning ideas into action and helping every walk, event, and initiative come to life. We're endlessly grateful for the time, care, and energy they pour into making this mission real." / "If you're inspired to get involved, visit our Volunteer page [-> /volunteer/] to learn more about volunteer opportunities. Or, if you'd like to support our work in another way, head to the Donate page [-> /donate/] to help us keep building spaces where women never have to walk alone."
5. **Photo carousel** (CoBlocks gallery carousel, 9 images, dot pagination, swipeable): group/walk photos (NGWAGROUP.jpg, img_1491, img_1469, NGWA-70-1, NGWAGROUP-94/99/111/140/186).

### 4.3 Walk With Us `/walk-with-us/`

![](screenshots/walk-with-us-desktop.png) ![](screenshots/walk-with-us-mobile.png)

Meta: `Rain or Shine We walk every Wednesday at 6:30 pm. Come as you are. Most people come alone — we can't wait to meet you. RSVP on Sweatpals → …` (auto).

1. **Hero** (cover with photo of a huge group of women cheering in a park; title bottom-left): h2 "Walk With Us" with pink underline bar.
2. **Intro** (white, centered): eyebrow "Rain or Shine"; h2 "We walk every **Wednesday** at 6:30 pm." (word "Wednesday" in pink); "Come as you are. Most people come alone — we can't wait to meet you."; pink pill button "RSVP on Sweatpals →" -> https://www.sweatpals.com/host/nogirlwalksalone
3. **Meeting spot** (grey bg; image area on left appears empty/blank in screenshot - probable map/photo that does not render; text on right): eyebrow "Meeting spot"; h3 "Mañana Coffee, downtown Austin"; "111 Sandra Muraida Way · mananaaustin.com [-> https://mananaaustin.com/downtown-austin]"; "We gather on the right side of the building (facing the front doors) and start walking around 6:45 pm. Try to arrive early — 6:30 is peak traffic. There are multiple Mañana Coffee locations in Austin — be careful not to go to the wrong one." ("Try to arrive early" is highlighted pink.)
4. **Getting there / Where to park** (white): eyebrow "Getting there"; h2 "Where to park"; three cards with photo (24px radius), title, text, pink link:
   - Seaholm Garage - "2 hours free with validation · 2-minute walk to the meeting spot." - "211 Walter Seaholm Dr →" https://maps.app.goo.gl/q2mq1oRr6PAzoXT96
   - Whole Foods Garage - "Free customer parking · 10-minute walk to the meeting spot." - "525 N Lamar Blvd →" https://maps.app.goo.gl/kYCuZHweFv746LWt8
   - Metered street parking - "Rates vary along nearby streets. Check signage for time limits." - "Electric Drive →" https://maps.app.goo.gl/tHMpoqnnqv7bLL6K8
   - Note beneath: "Please don't park in the EV charging spots along Electric Drive."
5. **RSVP CTA band** (pink, boxed card like the home mission card): eyebrow "Planning to join us?"; h2 "Please RSVP."; "Your RSVP helps us plan for the right size group and keep every walk flowing smoothly. All of our upcoming walks and special events are listed on our Sweatpals page."; white pill "RSVP on Sweatpals →" -> same Sweatpals URL.
6. **Walk FAQ accordion** (white, 700px column; `<details>` style, chevron right, one-line questions, only one need be open):
   - When & where do you walk? - "We walk every single week in downtown Austin on Wednesday at 6:30pm. Our meeting spot is Mañana Coffee at 111 Sandra Muraida Way — we gather outside on the right side of the building (facing the front doors)." / "Try to arrive early; 6:30 is peak traffic. Note there are multiple Mañana Coffee locations in town — make sure you're at the downtown one."
   - Who can come to these walks? - "Our walks are a celebration of femininity — a safe place to connect with others and move your body. If that sounds aligned for you, you're invited. All ages 18-80+ welcome." / "We strongly encourage the older & wiser to attend. Mingling across ages creates space for mentorship and the powerful sharing of intergenerational wisdom."
   - Where do I park? - "See the Where to park section above for full details. In short: Seaholm Garage (free with validation, 2-minute walk), Whole Foods Garage (free customer parking, 10-minute walk), or metered street parking. Please don't park in the EV charging spots along Electric Drive."
   - What if I am late? - "We gather at 6:30pm but don't start walking until 6:45-6:50 — so you probably won't miss us if you're a few minutes behind. If you arrive after we've left, you can usually catch up: we take our group photo on the pedestrian bridge, then start walking up the bridge. You'll find us."
   - Do I need to RSVP? What do I need to bring? - "Yes — RSVP is required [-> Sweatpals]." / "Bring yourself just as you are, wear good walking shoes, water, and an open mind. ♥️"
   - Can I come alone? - "Yes — most people come alone, and leave with new connections. Bringing a friend is also totally welcome."
   - Can I bring my dog? What about a stroller? - "Dogs and strollers are both welcome." / "Dogs — please use your best judgement during hotter months; the pavement gets very hot. FYI, we pass an off-leash dog area that isn't fenced in." / "Strollers — the trail is stroller-friendly. Stairways and bridges have access ramps. Remind a walk leader when you arrive so we can point out the ramps for you."
   - Do you cancel for rain? - "Nope — we walk rain or shine. You're always responsible for your own safety, so make your decision to attend accordingly." / "We continue to walk in rain, snow, wind, and heat. We don't walk in tornadoes, active lightning, or ice. Watch Instagram for updates on questionable days — but in general, count on us walking despite rain in the forecast."
   - How long is the walk? - "The walk is ~2 miles at conversation pace. Our meeting spot stays the same year-round; the route shifts slightly with the seasons." / "March-November: up the pedestrian bridge, along the trail, across 1st Street bridge, back along the water. Up the stairs/ramps under the pedestrian bridge and back to our meeting spot." / "November-March: up the pedestrian bridge, along the well-lit sidewalk on W Riverside Rd, across 1st Street bridge. Cross Cesar Chavez into downtown, walk along 2nd Street, behind the library, through Seaholm, and back to our meeting spot."
   - How fast do you walk? - "Conversation pace. We always have faster walkers and slower walkers — when gaps form, we pause the front of the group to let the rest catch up."
   - Where can I learn more about the trail? - "We walk on the Ann & Roy Butler Hike-and-Bike Trail, maintained by The Trail Conservancy. Learn more at thetrailconservancy.org. [-> https://thetrailconservancy.org/visit-the-trail/maps-parking/]"
   - Can kids come? - "Our walks are organized for adults (18+), since the conversations and pacing are geared toward that age group. That said, it's a public trail, so we can't restrict anyone from joining — but it's not common for kids to attend."
   - Looking to volunteer? - "Check out our Volunteer page [-> /volunteer/] for details on how to get involved."
   - Didn't see your question answered? - "Please contact us [-> mailto:nogirlwalksalone@gmail.com] with your question!"

### 4.4 Walk FAQ `/walk-faq/` (orphan, older duplicate)

![](screenshots/walk-faq-desktop.png)
Title "Walk FAQ"; h3 "Frequently Asked Questions"; same questions as the accordion above but older, longer wording (e.g. Seaholm garage kiosk validation near sliding doors to Trader Joe's; Whole Foods walking route "Bowie Street, 3rd Street, Water Seaholm Drive, then Electric Drive"). Ends with h4 "Can't wait to meet you!". Recommend dropping this page and redirecting to `/walk-with-us/#faq`; any unique details worth keeping are in `copy/walk-faq.txt`.

### 4.5 Testimonials `/testimonials/` and single testimonial

![](screenshots/testimonials-desktop.png) ![](screenshots/made-me-feel-at-home-sam-south-congress-desktop.png)

Index: h2 "Testimonials"; h3 "We wouldn't be here without you. Stories from our community…"; a query-loop grid of 10 cards. Each card = title link h2 `"<Headline>" — <Name>, <Neighborhood>`, quote text, "Keep reading" link to the single post. Full quotes:

1. “Found my people.” — Emma, Austin: “I used to dread evenings alone — now I look forward to Wednesdays. The walk is equal parts silly, supportive, and surprisingly healing. Maddie holds such a warm space; I've made friends I actually call on weekends.”
2. “Safe + joyful.” — Priya, South Austin: “As someone who's new to the city, NGWA made Austin feel like home fast. The route along Lady Bird Lake is gorgeous and I always feel seen and safe. The community energy is unmatched.”
3. “My weekly reset.” — Taylor, East Austin: “This group helped me leave work at work. A brisk walk, laughing with strangers-turned-friends, and a little heart-to-heart afterward — it's become my favorite self-care ritual.”
4. “Real kindness.” — Ana, North Loop: “I brought my rescued dog once and everyone welcomed us. The leaders are thoughtful, the playlists are fun, and the small rituals (hello sign-in stickers!) make it feel special every time.”
5. “Confidence booster.” — Jordan, Mueller: “Walking with this crew helped me rebuild my confidence after a tough breakup. No judgment, just steady encouragement. I've started leading a few walks — didn't think I could, but here I am.”
6. “More than exercise.” — Rosa, Zilker: “It's movement with meaning. We talk about safety, mental health, and random joy. I left one walk inspired to start journaling again. Maddie creates space for real conversations.”
7. “A village in sneakers.” — Cassidy, Downtown: “Whether I show up early or late, someone always notices. I've gotten career advice, plant swaps, and a weekend coffee buddy out of this group. Community in action.”
8. “Perfect for introverts.” — Mei, Barton Hills: “I'm shy, but NGWA's gentle vibe made it easy to connect. The walk gives plenty of room for quiet reflection while also offering small, meaningful interactions.”
9. “Fun, safe, and empowering.” — Latoya, Westlake: “From guided grounding exercises to silly icebreakers, every walk feels intentional. I leave feeling lighter, braver, and more connected to my city.”
10. “Made me feel at home.” — Sam, South Congress: “I moved to Austin for a job and didn't know anyone. The walk club filled my social calendar with kind, grounded people. It's low-pressure, high-vibes — exactly what I needed.”

Single testimonial template: plain post (no hero). h2 title, meta line "Posted October 3, 2025 in [category] by [author] Tags:", quote, Jetpack share links (Bluesky, Facebook, LinkedIn, Tumblr, Email), comment form (spam-prone default). All testimonials dated October 3, 2025 and appear to be generic/placeholder-quality ("Maddie" mentioned); verify they are real before reuse.

### 4.6 Sponsors `/sponsors/`

![](screenshots/sponsors-desktop.png)

Title `Sponsor – No Girl Walks Alone`.

1. **Hero** (cover photo): eyebrow "Sponsor a walk"; h2 "We love working with mission-aligned brands."; "Partner with a community built around wellness, connection, and empowering women."; button "See sponsorship options ↓" -> `#sponsor-interest`.
2. **Why partner**: eyebrow "Why partner"; h3 "Wellness, community, empowerment."; "No Girl Walks Alone isn't your average walking club. At our core, we're focused on wellness, community, and most importantly empowering women." / "If your brand aligns with our core ideas and mission — or you just make something our community would love — we'd love to connect and explore sponsorship opportunities."
3. **How we work with brands** (eyebrow "Partnership"; h2 "How we work with brands"; "Different ways your brand can get involved:"): six tiles (h4): Product handouts; Social media partnership; In-person activations; Sampling stations; Featured guest walks; & more.
4. **Let's connect / inquiry form** (anchor `#sponsor-interest`): eyebrow h4 "Let's connect"; h2 "Interested in Sponsoring a Walk?"; "Reach out for more information on how to sponsor a walk." Form (Jetpack Forms): fields **Name (required)**, **Email (required)**, **Message** (textarea), submit **"Submit"** (3px border pill). Posts via AJAX to WP `admin-ajax.php`/`grunion-contact-form` (form-id 197) with Akismet honeypot. Success state: h4 "Thank you for your response. ✨" / "Thanks for your interest in sponsoring No Girl Walks Alone!" and a "← Back" link to `/sponsors/`.
5. **Sponsorship FAQ** (h2 "Sponsorship FAQ", accordion):
   - What type of sponsors do you accept? - "We are open to creative partnerships with brands that align with our mission. Reach out with your ideas or let's brainstorm together!"
   - I want to give product to be handed out. How can I do that? - "Thanks for thinking of us! We welcome product donations through our sponsorship program. If you think your brand is a fit for our community, reach out and we'll share our sponsorship options."
   - Do we have to be present? - "Nope! We're happy to collaborate even if your team can't attend in person."
   - Is this tax deductible? - "Yes! No Girl Walks Alone is a non-profit, tax-exempt charitable organization under Section 501(c)(3) of the Internal Revenue Code."
   - I own my own business & want to promote my services at your walks. Can I do that? - "We love supporting women-owned businesses, and we occasionally welcome aligned partnerships with brands from time to time. That said, our weekly walks aren't a space for ongoing self-promotion — they're built for connection, presence, and community. The best way to get involved is simply to show up, walk with us, and meet people naturally."
   - We want to invite your community to our upcoming event. - "Thanks for thinking of us! At this time, we're focused on our weekly walks and typically don't take on outside events. We'd still be happy to connect and stay in touch for future possibilities."

### 4.7 Sponsoring FAQ `/sponsoring-faq/` (orphan, unfinished)

![](screenshots/sponsoring-faq-desktop.png)
h3 "Frequently Asked Questions About Sponsoring A Walk"; six questions all with answer "(insert answer here)": What type of sponsors do you accept? / How big are your walks? / Can we just donate product? / Do we have to be present? / Is this tax deductible? / Can we join your waitlist? Then h4 "Looking to move forward?": "For more information on donation tiers & sponsorship options please email us at nogirlwalksalone@gmail.com with the following information:" - "Tell about your brand & how you see your mission aligning with ours" / "Tell us about your ideas for activation" / "What is your favorite color?". Superseded by the FAQ on `/sponsors/`; do not rebuild.

### 4.8 Donate `/donate/`

![](screenshots/donate-desktop.png) ![](screenshots/donate-mobile.png)

Meta: `Make a gift. Every gift keeps our walks free for every woman who needs them. …`

1. **Hero** (cover: aerial photo of Lady Bird Lake/train bridge): eyebrow h5 "Help us keep walking"; h1 "Donate".
2. **Make a gift** (pink bg, centered): h2 "Make a gift."; "Every gift keeps our walks free for every woman who needs them." Donation widget in a bordered rounded card with 3 tabs **One-Time / Monthly / Yearly** (default displayed tab in screenshot is Monthly; underline on active tab). Each tab: h4 "Make a one-time donation" / "Make a monthly donation" / "Make a yearly donation"; "Choose an amount" with pill preset buttons (one-time: $50, $25, $10 order in DOM; monthly: $10, $25, $100; yearly: $25, $50, $100); "Or enter a custom amount" input with "$" prefix (placeholder 50.00); "Your contribution is greatly appreciated."; button "Donate" / "Donate monthly" / "Donate yearly". This is the WordPress.com/Jetpack **Donations block**; buttons link to `https://subscribe.wordpress.com/memberships/?blog=222743744&plan=979|980|981&lang=en_US&pid=199&redirect=https%3A%2F%2Fnogirlwalksalone.com%2Fdonate` (plans: 979 one-time, 980 monthly, 981 yearly), which hands off to a WordPress.com-hosted checkout (Stripe). Below: "Can't give right now? Volunteer with us [-> /volunteer/] or share our story with a friend — every act of support helps keep this community going."
3. **Story** (white, two columns, text left / portrait photo right of three women walking): h2 "Your Support Keeps **Women Walking** Together." ("Women Walking" pink); sub "Help Keep Our Walks Free for Every Woman."; "For the past four years, No Girl Walks Alone has been powered by passion….built from countless volunteer hours, late-night planning, and a shared belief that movement and connection should be accessible to everyone. As our community has grown, so has the responsibility of keeping it alive – both in time and in cost." / "Becoming a 501(c)(3) nonprofit was a natural next step. A way to create a sustainable foundation that protects what makes this community special while keeping our walks free for every woman who needs them. Your support helps us continue showing up, week after week, in the same spirit that started it all."
4. **Impact** (grey bg; eyebrow "Impact"; h2 "What your **donation** makes possible." "donation" pink): three columns (h4 + text): "Keeping walks safe" - "Insurance, permits, signage, and the logistics that make every walk feel effortless."; "Supporting our leaders" - "Software and tools our volunteer leaders use to coordinate weekly walks across Austin."; "Growing the movement" - "Paid roles over time and new free programs focused on connection, safety, and mental health."
5. **Donation FAQ** (h3, accordion): "Why does No Girl Walks Alone need donations if the walks are free?" - "Even though our walks don't cost participants anything, they take time, coordination, and resources to host safely. Your support helps remove financial barriers so we can continue offering this experience to anyone who needs it." ; "Is my donation tax-deductible?" - "Yes! No Girl Walks Alone is a non-profit, tax-exempt charitable organization under Section 501(c)(3) of the Internal Revenue Code." ; "Can I set up a recurring donation?" - "Yes — monthly giving helps us plan ahead and sustain our mission year-round, ensuring walks remain free and consistent for the community." ; "How else can I support if I can't give financially?" - "Show up, share our story, or volunteer with us [-> /volunteer/]. Every act of support helps keep the spirit of No Girl Walks Alone alive."

### 4.9 Volunteer `/volunteer/`

![](screenshots/volunteer-desktop.png)

1. **Hero** (cover photo): eyebrow "Volunteer"; h2 "Want to be part of something bigger?"
2. **Intro**: h2 "Join the movement. Volunteer with us."; "Are you someone who?" followed by checklist: "Is organized, reliable, and follows through" / "Cares deeply about building community" / "Brings positive energy and creative ideas to the table" / "Can commit time and show up consistently". "No Girl Walks Alone thrives because of the people who give their time, energy, and ideas to make it happen. If you're someone who follows through, brings creative energy, and believes in the power of showing up, you'll fit right in here." / "We welcome people from all backgrounds and skill sets to apply. Whether you're drawn to event planning, marketing, or leading walks, there's a place for you on one of our committees." Button **"Apply Here!"** -> https://docs.google.com/forms/d/e/1FAIpQLSdW67YHbQvnY5mY-HMB539H_nwXPFPBoCSdCBuKpnByRRauFA/viewform (external Google Form).
3. **Our Non-Profit Structure** (h2): "No Girl Walks Alone is a 501(c)(3) nonprofit organization built entirely by volunteers. Every walk, event, and initiative is made possible by people who give their time and heart to the mission. While we're still in our early stages of fundraising and growth, our focus remains on building a strong foundation for the future." / "At this time, our organization is completely volunteer-run. We ask that all volunteers commit a minimum of five hours each month, though many choose to be more involved as they grow with the community."
4. h4 "How We're Organized": "No Girl Walks Alone is organized to be simple and collaborative. At the top is our Board of Directors. The board provides leadership, oversight, and guidance for the organization. Our committees work alongside the board to bring the No Girl Walks Alone mission to life with hands-on work, creativity, direct community interaction." h4 "Committees": "Together, these three committees form the backbone of No Girl Walks Alone, each playing a key role in creating spaces where women feel seen, connected, and never alone. Each committee focuses on different needs within our organization." Three cards (h3): **Walk Operations** - "This committee leads our weekly walks, supports on-site coordination, and ensures every woman feels welcomed and supported from start to finish."; **Fundraising & Events** - "This committee builds partnerships, plans community events, and develops creative ways to sustain and grow our mission."; **Marketing** - "This committee shares our story, manages communications, and helps our community stay informed, inspired, and connected."
5. **Interested in joining a committee?** (h2): "We are specifically looking for volunteers in the following areas:" Walk Leaders / Social Media / Event Planning / Operations / Email Marketing / And more… ; button "Apply Here!" (same Google Form).
6. **Photo carousel** (10 images, dots).

### 4.10 Upcoming Walks `/upcoming-walks/` (link-in-bio style; orphan)

![](screenshots/upcoming-walks-desktop.png) ![](screenshots/upcoming-walks-mobile.png)

Standalone page, different template: solid white header (same logo/nav/Donate), pink (#fe64c2) page background, single 520px column; **no footer block**, but a "Skip to content" link. Content in order: rounded (24px) photo of women walking on a tree-lined trail at golden hour; small label "ANNOUNCEMENT 📣"; h2 "Interested in becoming a walk leader? Attend our walk on Nov 11th ☀️"; wide white pill button "Visit Our Website 🔗" -> https://nogirlwalksalone.com ; divider; h4 "Upcoming Walks 👟 🩷"; "We ask that everyone please RSVP so we can plan accordingly and create the best experience possible!"; three white rounded event cards, each with mono label, serif date and a pink "RSVP" pill: "Morning Walk / Wed Nov 18th" -> https://events.sweatpals.com/d734181e ; "Evening Walk / Wed Nov 25th" -> https://events.sweatpals.com/81152225 ; "Evening Walk / Wed Dec 2nd" -> https://events.sweatpals.com/6238c135 ; divider; icon row: Instagram https://www.instagram.com/nogirlwalksalone/ , TikTok https://tiktok.com/@nogirlwalksalone , Mail (broken `mailto:nogirlwalksalone.com`). Mono font = DM Mono / Space Mono-like for the card labels. Content is hand-edited weekly (dates/links change) - the rebuild should make this data-driven.

### 4.11 Walking Education Series `/walking-education-series/`

![](screenshots/walking-education-series-desktop.png)

Title `Upcoming Events – No Girl Walks Alone`. Hero cover with h2 "Upcoming Events"; h1 "2026 Guest Speaker Walks"; "No Girl Walks Alone hosts monthly Education Walks that combine movement, community, and expert-led conversations on topics that impact women's safety, health, and wellbeing." Label "2026 Walk Calendar". Featured: h2 "Join Us on April 8th for a Women's Health Education Walk" - "This walk will feature an local Austin OBGYN guest speaker, who will speak on the importance of community in women's health and how connection impacts physical, hormonal, and emotional wellbeing. We'll walk together, learn, and create space for meaningful conversation around women supporting women in real, practical ways." (sic "an local") / "Same walking day & time! Wednesday Evening at Manana Coffee". h4 "Mark your calendar for our future education walks!" / "2026 Guest Speaker Education Walks":

- "Wednesday April 8th - Women's Health & Community Walk - A guided walk featuring a women's health professional discussing how community and connection impact women's physical and emotional health."
- "Wednesday April 22nd - Women's Safety Education Walk - A safety-focused walk with education from local safety professionals, covering awareness, prevention, and resources for women in Austin."
- "Wednesday May 20th - Mental Health Promotion Walk - A community walk centered on mental health education, stress management, and the role of movement and connection in supporting mental wellbeing."
  CTA h2 "Have a topic or speaker suggestion?" - "Education is a core part of our walks. Share ideas for guest speakers or topics you'd like to learn more about at future No Girl Walks Alone walks." button "Submit a suggestion!" -> mailto:nogirlwalksalone@gmail.com. FAQ (h2 "FAQ", accordion): "What are Education Walks?" - "Education Walks are guided community walks that include learning opportunities led by guest speakers. Each walk focuses on topics related to women's health, safety, mental wellbeing, or community support." ; "Who are the guest speakers?" - "Guest speakers vary by walk and may include healthcare professionals, mental health experts, safety professionals, or other educators with experience in topics that impact women's wellbeing." ; "Do I need to register or have prior knowledge to attend?" - "Yes. While all walks focus on community and movement, Education Walks include a dedicated educational component led by a guest speaker or facilitator." Content is stale-ish (2026 dates; today is Nov 2026).

### 4.12 Community Guide `/community-guide/`

![](screenshots/community-guide-desktop.png)
Hero cover: eyebrow "Community Guide"; h2 "For our community". h2 "More than just walks": "You can always count on No Girl Walks Alone for movement, connection, and new friendships. But we also know that navigating a city, especially one as fast moving as Austin, can feel overwhelming sometimes." / "Whether you just moved here last week or have lived here for years, this guide was created to help you feel more connected to the city around you." h3 "Our favorite places in Austin": "This is our intentionally curated collection of local recommendations, experiences, and businesses that make Austin feel a little softer, safer, more inspiring, and more welcoming. From coffee shops and wellness spaces to walk friendly spots, creative events, hidden gems, and women owned businesses, these are the places our community genuinely loves." / "We are not trying to show you everything in Austin. Just the places that actually feel good to be in." h3 "Built by community": "Many of these recommendations come directly from women within the NGWA community and reflect the places we return to again and again. Some featured businesses are community partners who help support the mission of No Girl Walks Alone." / "Every feature is thoughtfully selected to align with our values of connection, wellbeing, inclusivity, creativity, and community." Eyebrow "Featured spots"; h2 "A few places to start"; six place cards (photo + name + blurb + "Visit website →", all linking to https://example.com placeholder):

- Suhka Yoga - "Donation-based yoga in a sunlit studio. Welcoming to every level, with classes designed for stillness and recovery."
- Merit Coffee - "A neighborhood spot for slow mornings and good light. Excellent espresso and pastries from local bakers."
- Breeze Dental - "A women-owned practice that actually feels calming. Modern, gentle, and easy to book."
- Swedish Hill - "Classic European bakery with cardamom buns, sandwiches, and an outdoor patio worth lingering on."
- Pool Burger - "Backyard tiki energy with a cult-favorite burger menu. Best on a warm Wednesday after a walk."
- Clark's Oyster Bar - "Crisp white cottage in Clarksville with oysters, martinis, and the prettiest sidewalk patio in town."
  (Template looks like a prototype; real URLs/photos needed.)

### 4.13 Blog index `/blog/`

![](screenshots/blog-desktop.png)
Meta description is literally `Subscribe for email updates:`. Plain header, h2 "Blog", query-loop list (newest first) of post cards: optional featured image link, h2 title link, excerpt, "Keep reading" link, date line. 3 posts:

1. Wednesday Magic: A Walk Recap from Lady Bird Lake - excerpt "Last night's walk reminded us why we do this every single week. Forty-three women showed up, some seasoned regulars and several first-timers. The energy was electric as strangers exchanged names, shared stories, and walked side-by-side under the downtown lights. By the end, phone numbers were swapped and weekend plans made. One walker told us she…" - October 2, 2025 (modified November 4, 2025)
2. Three Years of Walking: What We've Learned - "When we started No Girl Walks Alone in 2022, we had no idea it would grow into this. What began as a small group of women seeking connection has become a movement. We've hosted over one hundred fifty walks, welcomed thousands of participants, and watched genuine friendships bloom every single Wednesday evening. The biggest lesson?…" - September 25, 2025
3. Why We Walk Rain or Shine - "People often ask why we don't cancel walks when the weather turns. The truth is, some of our most memorable walks happened in unexpected downpours. There's something beautifully unifying about choosing connection over comfort, showing up despite the elements, and laughing together as rain-soaked strangers who refuse to let a little weather stop them. Walking…" - September 18, 2025
   Bottom: h3 "Subscribe for email updates:" + Jetpack Subscribe form (email input, placeholder "Type your email…", button "Subscribe", posts to WordPress.com `subscribe` action, blog_id 222743744).

### 4.14 Blog post template (3 samples)

![](screenshots/why-we-walk-rain-or-shine-desktop.png) ![](screenshots/three-years-of-walking-what-weve-learned-desktop.png) ![](screenshots/wednesday-magic-a-walk-recap-from-lady-bird-lake-desktop.png)

Plain template, no hero image: h2 title; meta "Posted <Month D, YYYY> in <category: Uncategorized> by nogirlwalksalone Tags:"; body paragraphs (no images in the 3 posts); Jetpack sharing row (Bluesky, Facebook, LinkedIn, Tumblr, Email); "Leave a Reply" comment form (Name, Email, Website, Comment; Jetpack comments + Akismet). Full text:

- **Why We Walk Rain or Shine** (Sep 18, 2025): "People often ask why we don't cancel walks when the weather turns. The truth is, some of our most memorable walks happened in unexpected downpours. There's something beautifully unifying about choosing connection over comfort, showing up despite the elements, and laughing together as rain-soaked strangers who refuse to let a little weather stop them." / "Walking in less-than-perfect conditions becomes a metaphor for life itself. Not everything will be sunny and convenient, but we show up anyway. We walk through it together. That commitment to consistency, regardless of circumstances, builds trust and deepens community in ways that fair-weather friendships never could. So bring an umbrella and join us."
- **Three Years of Walking: What We've Learned** (Sep 25, 2025): "When we started No Girl Walks Alone in 2022, we had no idea it would grow into this. What began as a small group of women seeking connection has become a movement. We've hosted over one hundred fifty walks, welcomed thousands of participants, and watched genuine friendships bloom every single Wednesday evening." / "The biggest lesson? Community isn't built overnight. It's built through consistency, showing up even when it's hard, and creating space where women feel safe being themselves. Every walk teaches us that loneliness is solvable and that belonging doesn't require perfection. It just requires presence, vulnerability, and a willingness to walk together."
- **Wednesday Magic: A Walk Recap from Lady Bird Lake** (Oct 2, 2025): "Last night's walk reminded us why we do this every single week. Forty-three women showed up, some seasoned regulars and several first-timers. The energy was electric as strangers exchanged names, shared stories, and walked side-by-side under the downtown lights. By the end, phone numbers were swapped and weekend plans made." / "One walker told us she almost didn't come because she felt anxious about attending alone. But within minutes, she was laughing with a group discussing everything from career pivots to favorite taco spots. That's the beauty of No Girl Walks Alone: you arrive as one person and leave as part of something bigger."
  Note inconsistencies: blog says "three years"/"over one hundred fifty walks"; site elsewhere says "4 years"/"200+".

### 4.15 Placeholder team post `/team/name-title/` (x5)

![](screenshots/name-title-desktop.png)
Title "[Name], [Title]"; body "[Name] joined the No Girl Walks Alone board in [year] with a passion for building community and empowering women. With a background in [field], [they/she] brings valuable expertise in [skill area] and a deep commitment to creating safe, inclusive spaces where women can connect, grow, and genuinely support one another." Template boilerplate; indexed by Google. Drop on rebuild.

## 5. Design tokens

Theme CSS variables (from `:root`):

| Token                        | Value                                                                                                              | Use                                                                           |
| ---------------------------- | ------------------------------------------------------------------------------------------------------------------ | ----------------------------------------------------------------------------- |
| custom-primary               | `#fe64c2`                                                                                                          | brand pink: buttons, page/section bg, footer, accent words, link hover on nav |
| custom-secondary             | `#B8338F`                                                                                                          | darker magenta: general link hover                                            |
| custom-tertiary              | `#E8C9A8`                                                                                                          | warm tan (barely used)                                                        |
| custom-surface / grey        | `#ECECEC`                                                                                                          | alternating light-grey section bg                                             |
| theme-1                      | `#FFFFFF`                                                                                                          | white                                                                         |
| theme-2                      | `#D4C9A8`                                                                                                          | sand (unused in visible UI)                                                   |
| theme-3                      | `#F5EFE6`                                                                                                          | cream (unused in visible UI)                                                  |
| theme-4/5, soft-black, muted | `#2B2520`                                                                                                          | body text, dark headings                                                      |
| button hover                 | `color-mix(in srgb, #2B2520 85%, #000)` default WP rule; pink buttons effectively darken slightly; transition 0.3s |

Observed: body bg #fff; body text rgb(43,37,32); on-pink text white; outline buttons = white bg + pink text + 1.5px pink border.

Typography:

- Headings (h1-h5, stat numerals, hero, card titles): **"Hawkins"** (custom-uploaded chunky display serif, only weight 400 loaded; fallback Georgia, serif). h1 60px/66px weight 600 (faux bold), h2 48px/55px, h3 32px/38px, h4 25.6px/30.7px, h5 20px/24px with `text-transform: capitalize`. Stat numbers 72px. Letter-spacing normal. Hero h2 has one word in pink.
- Body: `"Helvetica Neue", Helvetica, Arial, sans-serif`, 17.6px (1.1rem)/29px (1.65 line-height), weight 400, color #2B2520.
- Nav links: **Poppins** 18px/400 (only place Poppins appears). Header Donate button: Helvetica 13px/600.
- Buttons: Helvetica 20px/600 (hero/CTA), radius 9999px, padding 16px 50px (filled) / 15px 50px–75px (outline), shadow `~6px 6px 9px rgba(0,0,0,.2)` on pills (Upcoming Walks page shows soft drop shadow).
- Eyebrows/labels: small uppercase letter-spaced Helvetica (~12-13px); event-card labels in a monospace (DM Mono/Space Mono family; DM Mono referenced in CSS).
- Font size presets: small 13, medium clamp(14px→20px), large clamp(22→36px), x-large clamp(25→42px), meta 14.
- Footer link size 14px.

Layout: content width 700px (narrow reading column, FAQs), wide width 1200px (header, sections). Section vertical padding large (~80-120px). Border radii: pills 9999px; photos/cards/boxes 24px; footer/CTA box 24px with 3px white border and `rgba(255,255,255,.05)` fill. Image shadow `6px 6px 9px 0 rgba(0,0,0,.2)`. Dividers: 1px white/grey lines; wavy SVG edge above footer and a "scrim-top" gradient from hero into the stats band.

Motion/interaction: hero looping video (muted autoplay); header transparent->frosted-white on scroll; nav animated underline; buttons `transition: .3s`; submenu hover dropdown; FAQ accordions (core Details block, chevron); CoBlocks gallery carousels with dots and swipe on About and Volunteer; Jetpack lightbox/carousel for images; entrance animation classes exist (fadeIn, zoomIn, slideInLeft/Right/Bottom, clipHorizontal) but no obvious scroll-triggered effects were visible; WordPress "prefetch on hover" speculation rules. Photo rows use `is-style-soft` cover cards for the journey tiles.

Responsive: header collapses to hamburger/overlay at tablet widths; two-column image/text rows stack to single column on mobile with the photo first; stats become 2x2 (see `home-mobile.png`); hero video remains.

## 6. Forms & integrations

| Item                  | Where                                                | Details                                                                                                                                                                                                                                                                                                                                                             |
| --------------------- | ---------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Sponsor inquiry form  | `/sponsors/#sponsor-interest`                        | Jetpack Form (id 197): Name*, Email*, Message; submit "Submit"; AJAX post to WordPress (`grunion-contact-form`), Akismet honeypot; success message "Thank you for your response. ✨ / Thanks for your interest in sponsoring No Girl Walks Alone!". Recipient email is not visible (likely the site admin).                                                         |
| Email subscribe       | `/blog/` only                                        | Jetpack Subscribe block: email input (placeholder "Type your email…"), "Subscribe"; posts to WordPress.com subscriptions (`action=subscribe`, blog_id 222743744). Not in footer/home.                                                                                                                                                                               |
| Donation              | `/donate/`                                           | Jetpack Donations block (One-Time / Monthly / Yearly tabs, presets, custom amount) -> `subscribe.wordpress.com/memberships/?blog=222743744&plan=979/980/981&pid=199`; checkout hosted by WordPress.com (Stripe). Presets: one-time 50/25/10, monthly 10/25/100, yearly 25/50/100. Rebuild option: Stripe Checkout / Donorbox / Givebutter + keep recurring options. |
| Volunteer application | `/volunteer/`, About                                 | External Google Form: https://docs.google.com/forms/d/e/1FAIpQLSdW67YHbQvnY5mY-HMB539H_nwXPFPBoCSdCBuKpnByRRauFA/viewform (link only, not embedded).                                                                                                                                                                                                                |
| RSVP                  | Walk With Us, Upcoming Walks                         | External **Sweatpals**: host page https://www.sweatpals.com/host/nogirlwalksalone ; per-event pages https://events.sweatpals.com/<id>. Links only, no embed.                                                                                                                                                                                                        |
| Comments              | blog posts, testimonials, team posts                 | Jetpack/WordPress comment form (Name, Email, Website, Comment) + Akismet. Not worth carrying over.                                                                                                                                                                                                                                                                  |
| Social share          | posts                                                | Jetpack Sharing: Bluesky, Facebook, LinkedIn, Tumblr, Email.                                                                                                                                                                                                                                                                                                        |
| Maps                  | Walk With Us                                         | Only Google Maps short links (maps.app.goo.gl) for 3 parking spots; no embedded map.                                                                                                                                                                                                                                                                                |
| Video                 | Home hero (+ video sitemap, last updated 2025-11-10) | self-hosted mp4 in WP uploads.                                                                                                                                                                                                                                                                                                                                      |
| Image gallery         | About (9), Volunteer (10)                            | CoBlocks carousel, Jetpack image lightbox/carousel.                                                                                                                                                                                                                                                                                                                 |
| Analytics             | all pages                                            | Only WordPress.com/Jetpack Stats (`stats.wp.com/e-*.js`, `s0.wp.com/wp-content/js/bilmur.min.js`) - no GA4, GTM, Meta Pixel, Hotjar, or Mailchimp detected. No cookie banner.                                                                                                                                                                                       |
| Other                 |                                                      | Jetpack Search state is loaded but there is no search UI; RSS feeds at `/feed/`; `jetpack` image/video sitemaps.                                                                                                                                                                                                                                                    |

## 7. Organization facts (exactly as shown)

- Name: No Girl Walks Alone (abbrev. NGWA)
- Tagline: "Bringing women of all walks of life together." / hero "Bringing women together from all walks of life"
- Descriptor: "An Austin, TX based 501(c)(3) nonprofit." (EIN not published)
- Mission: "The mission of No Girl Walks Alone is to promote women's safety, well-being, & community building through consistent, accessible walks that foster connection and belonging."
- Founded: 2022 (July 2022 by Maddie Scales, Founder & Executive Director). Board: Maddie Scales; Megan Mooney (Board Member, Fundraising Committee, Seattle WA); Katie McKie (Board Member, Fundraising Committee, Austin TX).
- Impact numbers (home): 4 years of weekly walks; 200+ walks hosted; 10,000+ cumulative attendees; 45k+ social media community. (Blog says ~150 walks after "three years"; Oct 2025 recap says 43 women attended one walk.)
- Programs: free weekly Wednesday walk (6:30 pm, ~2 miles, conversation pace, rain or shine, adults 18-80+); monthly 2026 Education / Guest Speaker walks (Apr 8 women's health, Apr 22 safety, May 20 mental health); Volunteer committees (Walk Operations, Fundraising & Events, Marketing; 5 hrs/month minimum; fully volunteer-run); brand sponsorships; Community Guide (curated Austin places); some "morning walk" events appear on upcoming-walks.
- Meeting place: Mañana Coffee, 111 Sandra Muraida Way, downtown Austin (outside, right side of building facing front doors); route along Ann & Roy Butler Hike-and-Bike Trail (Lady Bird Lake), pedestrian bridge, 1st Street bridge. Parking: Seaholm Garage (211 Walter Seaholm Dr), Whole Foods Garage (525 N Lamar Blvd), metered street / Electric Drive.
- Contact: email nogirlwalksalone@gmail.com. No phone, no mailing address on site.
- Social: Instagram https://www.instagram.com/nogirlwalksalone/ ; TikTok https://www.tiktok.com/@nogirlwalksalone (also https://tiktok.com/@nogirlwalksalone on upcoming-walks). Founder IG: https://www.instagram.com/maddie.scales/ . No Facebook/YouTube/X links.
- Footer legal: "©2025 No Girl Walks Alone" / "All Rights Reserved".
- Tax statement: "No Girl Walks Alone is a non-profit, tax-exempt charitable organization under Section 501(c)(3) of the Internal Revenue Code."
- Key donor message: "Every gift keeps our walks free for every woman who needs them." Donations fund: keeping walks safe (insurance, permits, signage, logistics), supporting leaders (software/tools), growing the movement (paid roles over time, new free programs on connection, safety, mental health). "Our weekly walks will remain free 🤍".

## 8. Observations (UX weaknesses / opportunities)

Content / IA

1. Nav omits the most-used pages: Upcoming Walks, Testimonials, Blog, Walk FAQ, Education Walks, Community Guide are all orphaned. Opportunity: a real "Walks" hub (schedule + FAQ + parking), a "Community" menu (Stories, Blog, Guide).
2. Schedule data is hand-maintained on `/upcoming-walks/` and links out to Sweatpals. Build a data-driven "Next walk" component (date/time/meeting spot/RSVP link, countdown) reusable on home, header and walk page; consider Sweatpals API/ICS or a simple CMS/JSON file.
3. Duplicate/stale pages (`/walk-faq/`, `/sponsoring-faq/`, 5 `/team/name-title*` posts, example.com guide links) should be dropped or redirected (301s needed: /walk-faq/ -> /walk-with-us/#faq, /sponsoring-faq/ -> /sponsors/#faq, /about/ -> /about-us/, trailing-slash variants).
4. Inconsistent numbers/claims ("3 years"/150 walks vs "4 years"/200+; "©2025"). Centralize stats in one config and compute year/ages.
5. No impact/story depth on the home page above the fold other than the stats; no testimonials, no photos strip, no next-walk card, no email signup, no press/sponsor logos. Testimonials page is generic/placeholder-like and unlinked.
6. The donate page is the only monetization path and lives off-site checkout (WordPress.com) - a branded checkout (Stripe/Givebutter) with preset impact framing ("$25 covers ...") could lift conversion. Add EIN, receipts info, and "Donate" in the mobile menu (currently missing on mobile).
7. SEO/social: no og:image, twitter cards, canonical-per-page descriptions are auto-truncated body text, blog meta description is "Subscribe for email updates:", all images have empty alt text, no structured data (Organization, Event, NGO). Add LocalBusiness/Event JSON-LD for the weekly walk.
8. Accessibility: white nav text over video (needs contrast scrim), image alts missing, emoji-only labels, FAQ accordions fine; keep reduced-motion handling for the hero video.
9. Footer lacks newsletter signup, address/EIN, privacy/terms, and Facebook/YouTube; no sitemap/robots beyond Jetpack.
10. Walk With Us "Meeting spot" block renders a blank left half (probably an unrendered map/photo) - replace with a real map/photo and "Get directions" button.
11. Team bios link to homepage/`#` for 5 members; headshots are the main visual on About - make cards consistent and add roles.

Rebuild ideas for a "cooler" Next.js site (keep brand: pink #fe64c2, Hawkins-like display serif, rounded 24px photos)

- Hero: keep the aerial video but add poster image + reduced-motion fallback, kinetic headline (word "walks" highlighted), live "Next walk: Wed 6:30 pm - X RSVPs" chip, sticky mobile RSVP bar.
- Scroll-driven stats count-up, marquee/photo mosaic of the community (images in uploads), testimonial carousel, route map (Mapbox/Leaflet) with seasonal route toggle (Mar-Nov / Nov-Mar), parking cards with map pins.
- Event system (JSON/MDX/CMS) powering `/walks`, the education series, schedule page and Event JSON-LD; ICS "add to calendar".
- Donation: Stripe Checkout with one-time/monthly/yearly toggle (same presets), impact tiles; sponsorship inquiry via server action + email (Resend) and spam protection; newsletter in footer (Mailchimp/Buttondown) replacing Jetpack subscribe; blog in MDX with proper OG images; drop comments.
- Preserve content: copy in `copy/*.txt`; images are in WordPress `/wp-content/uploads/` (e.g. 2025/10/NGWAGROUP-_.jpg, NGWA-_.jpg, 2024/11/img__.jpg, 2025/09/_) - export separately from the media library (not downloaded here).
- Analytics: add privacy-friendly analytics (Plausible/GA4) since only Jetpack Stats exists today.
