# Design drafts

Visual drafts of the site redesign, built as previews in Claude. They are a spec to rebuild in the app, not code to
ship. `handoff.md` explains each page's changes in full.

Each draft is a saved copy of the live page with the draft's CSS and JS pasted in. Open the `.html` file in a browser
(it loads the live site's styling from ngwa-site.vercel.app, so you need to be online). `index.html` shows every page
stacked on one screen.

| Page                    | Latest draft                | Earlier version            | Updated |
| ----------------------- | --------------------------- | -------------------------- | ------- |
| Home (`/`)              | `home/home-draft.html`      |                            | Dec 3   |
| About                   | `about/about-v3.html`       | `about/about-draft.html`   | Dec 2   |
| Walk with us            | `walk/walk-draft.html`      |                            | Dec 1   |
| Local partnerships      | `local/local-draft.html`    |                            | Dec 1   |
| Austin local guide (new) | `guide/guide-draft.html`    |                            | Dec 1   |
| Support Us (was Donate) | `donate/support-draft.html` | `donate/donate-draft.html` | Dec 2   |
| Brand partnerships      | `brand/brand-draft.html`    |                            | Nov 30  |

Notes:

- `handoff.md` refers to the folders by their old names (`ngwa-home-draft/` = `home/`, and so on). It predates About
  v3, Support Us and the Dec 3 Home stats band changes, which are in the draft files only.
- Each folder's `edits.js` and `extra.css` hold the changes (About v3 adds `roles.js` / `roles.css`; Support Us adds
  `support.js` / `support.css`). Later CSS blocks override earlier ones. `img/` holds the new photos and video.
- Yellow highlights in a draft mark copy still waiting on Maddie's confirmation.
- `screenshots/` has full-page images of About, Support Us and Brand.
- This folder is excluded from ESLint, Prettier and cspell.
