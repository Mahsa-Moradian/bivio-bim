# Bivio BIM: read this first

Free site (https://biviobim.com, English and Italian) that helps people choose what to learn next in BIM in Italy, by role, level and goal. Static HTML, CSS and JavaScript, no framework, nothing to install.

This page is the short version. `README.md` is the long guide: read its section on a part before you change that part. This file is public, so keep private notes out of it.

## Where things live

| Content | Place |
|---|---|
| Home page and its five sections (Start, My plan, At work, Guides, About) | `index.html` (layout, design), `app.js` (logic, and texts as `tr('English', 'Italian')`) |
| Skills, scores per role, courses, videos, tools, work problems, Italy now, changes | `radar.json` |
| Plans and role texts | `app.js`: `ROLES`, `PATHS` (the six steps of each plan), `DISC_TEXT`, `ROLE_TEXT`, `MID_TEXT`, `SENIOR_TEXT`, `RESULT`, `KNOW` |
| Guide pages: builder and shared layout | `scripts/build-pages.js` (`shell()`), with `scripts/pages-it.json` |
| Guide pages with their own text | `scripts/beginner-page.js`, `consulting-page.js`, `certificate-page.js`, `infodocs-page.js`, `ai-topic-page.js`, `openbim-page.js`, `foreigners-page.js`, `companies-page.js`; answer cards in `question-cards.js` |
| Job-advert counts | `jobs.json`, made by `scripts/build-jobs.py` |
| Pictures of the skills | `skill-pictures/`, made by `scripts/skill-pictures.py` |
| Colours and fonts | `fonts/fonts.css` |
| Game on the first page | `game.js` |
| 3D model page (`/model/`, `/it/model/`) | `model/` |

Never edit by hand, because `build-pages.js` overwrites them: everything in `it/`, the guide folders (`iso-19650/`, `what-is-bim/` and so on), `sitemap.xml`, `scripts/pages-dates.json`.
`site-text/` is a dated plain-text copy for other AI tools. No script here rebuilds it.

## Build and test

```
node scripts/build-pages.js     # after any change to index.html, app.js, radar.json, jobs.json or a page script
npm run check                   # data, all plans, generated pages up to date; must pass before a commit
```

Before publishing a visible change, also run these (they need Playwright):

```
node scripts/quality/content.js .                   # English against Italian, content rules, old dates
node scripts/quality/pages.js .                     # errors, links, layout; accessibility only with AXE=path/to/axe.min.js
node scripts/quality/visitor.js .                   # uses the site as a visitor
node scripts/quality/functions.js .                 # every function once: nothing may be lost
node scripts/quality/pictures.js . OUT_FOLDER       # pictures; for Italian add: "" IT
```

- After a change to `app.js` or `game.js`, raise its `?v=` in `index.html`, then rebuild.
- If the build stops on an Italian text or a law text, read and correct that text. Do not just update the hash or the date.

Adding a tool: follow docs/tool-pictures.md

## Publishing

- A merge to `main` publishes the site (`.github/workflows/check.yml`), without `CLAUDE.md`, `README.md`, `package.json`, `scripts/` and `docs/`: a new internal file must be added to that list. Never merge without Mahsa's yes for that update; a yes covers that update only.
- Work on a branch and open a pull request. For a visible change, show Mahsa before and after pictures first: phone and computer, English and Italian. The site has a light theme only.

## Design rules (Mahsa, 30 Dec 2026)

Follow these by default in every change, without being asked. If a new request conflicts with one, tell Mahsa before doing it.

- **Feel.** Modern, elegant, calm but alive; engineering, architecture and human. Not AI-looking, childish, office-like or boring.
- **Colour.** A balance, not a blue site and not a dark one (Mahsa, 2 Jan 2027). White page; neutral light grey `#f1f3f4` for fills, line `#d4d9dd`, footer `#f5f6f6`; navy `#0b1f2a` for text, headings, icons and buttons, and only one band: the 3D viewer. Blue `#1a56a8` has three jobs only: text links, what is chosen or done, and data (radar, chart bars). No pale blue boxes. Orange only as a small accent. No cream, teal, gradients, neon, glow or automatic dark mode. Use the names in `fonts/fonts.css` (`--ink`, `--a2`, `--line`, `--link`), not new values.
- **Alignment.** One grid with the same left and right edges (24 px margins on phone); 8 px spacing scale; equal space between sections (32 px on phone); grouped cards identical in size, padding, structure and buttons; icon rows in equal centred columns; Source Sans 3, three text sizes plus the headline; 12 px radius; few dividers and boxes.
- **Priority on the first page.** 1) headline, form, "See my plan" (visible without scrolling); 2) 3D viewer; 3) certificates, courses, tools; 4) In focus; 5) newsletter and mini game (the game stays); 6) short human line, compact footer. One solid button per section; short page.
- **Images and words.** Real, licensed models and photos with credit; no AI or stock filler, no company logos; plain first-person words, no slogans.
- **Motion.** Subtle, once, purposeful; no loops or bounce; never delays a tap; off with "reduce motion".
- **Always.** Remove no content or function unless asked; before and after pictures (phone and computer, English and Italian); publish only after Mahsa's explicit yes; 44 px touch targets, WCAG AA contrast; say what was not tested.

## Standing rules

**Languages.** English and Italian always change together, in the same pull request.

**Fit.** Decide where something belongs before building it: Start = choose a role, My plan = learn, At work = problems, tools and Italy now, Guides = skills, articles, certificates and method (addresses stay `#ref/…`). Visitors must see at once which of their needs a page meets. Do not add bits that do not fit the site's format and purpose.

**Way back.** Every page has the site menu and a link back to its place. New guide pages get this from `shell()`. On phones and tablets outside links open in the same tab, so the back button works (`SAME_TAB` in `app.js`): keep it that way.

**Plans, course choice and prices.** The only source is `docs/plan-logic.md`: read it first. It wins over anything here, in `README.md` or in the code.

**Courses.** Few and good. A course is listed for its quality, never because of a contact.

**Facts.** Never invent facts, dates, versions, prices or clauses. Each fact has a source; write "not verified" when it cannot be checked.
Before publishing, open the official page again for every fact that is new or changed, and read the whole page, not only the price: who may apply, what is required first (course, experience, other exam), what the price includes, deadlines, validity. A search result, a memory or another AI's text is not a source. A claim that the official page does not support is not published: remove it or write "not verified". If a fact appears in several places, correct all of them (`radar.json`, page scripts, `app.js`, Italian, `site-text/`). Never write that a tool was tested or a video watched. Keep facts and the author's judgement apart.

**First page.** Do not use the word BIM before it is explained. "See my plan" stays visible on a phone without scrolling. The game stays.
