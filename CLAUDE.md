# Bivio BIM: read this first

Free site (https://biviobim.com, English and Italian) that helps people choose what to learn next in BIM in Italy, by role, level and goal. Static HTML, CSS and JavaScript, no framework, nothing to install.

This page is the short version. `README.md` is the long guide: read its section on a part before you change that part. This file is public, so keep private notes out of it.

## Where things live

| Content | Place |
|---|---|
| Home page and its five sections (Start, My plan, At work, Reference, About) | `index.html` (layout, design), `app.js` (logic, and texts as `tr('English', 'Italian')`) |
| Skills, scores per role, courses, videos, tools, work problems, Italy now, changes | `radar.json` |
| Plans and role texts | `app.js`: `ROLES`, `PATHS` (the six steps of each plan), `DISC_TEXT`, `ROLE_TEXT`, `MID_TEXT`, `SENIOR_TEXT`, `RESULT`, `KNOW` |
| Guide pages: builder and shared layout | `scripts/build-pages.js` (`shell()`), with `scripts/pages-it.json` |
| Guide pages with their own text | `scripts/beginner-page.js`, `consulting-page.js`, `certificate-page.js`, `infodocs-page.js`, `ai-topic-page.js`; answer cards in `question-cards.js` |
| Job-advert counts | `jobs.json`, made by `scripts/build-jobs.py` |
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

## Publishing

- A merge to `main` publishes the site (`.github/workflows/check.yml`). Never merge without Mahsa's yes for that update; a yes covers that update only.
- Work on a branch and open a pull request. For a visible change, show Mahsa before and after pictures first: phone and computer, English and Italian. The site has a light theme only.

## Standing rules

**Languages.** English and Italian always change together, in the same pull request.

**Fit.** Decide where something belongs before building it: Start = choose a role, My plan = learn, At work = problems, tools and Italy now, Reference = skills, certificates, guides and method. Visitors must see at once which of their needs a page meets. Do not add bits that do not fit the site's format and purpose.

**Way back.** Every page has the site menu and a link back to its place. New guide pages get this from `shell()`. On phones and tablets outside links open in the same tab, so the back button works (`SAME_TAB` in `app.js`): keep it that way.

**Plans.** The logical progression of the profession decides the steps; job adverts only contribute. Plans and exercises are specific to the role and discipline, not general.

**Prices.** No exact prices for Udemy, LinkedIn Learning and similar courses: only free or paid, plus the link. Exact prices only for ISO 19650 and UNI 11337 courses and for certificates.

**Courses.** Few and good. A course is listed for its quality, never because of a contact.

**Facts.** Never invent facts, dates, versions, prices or clauses. Each fact has a source; write "not verified" when it cannot be checked. Never write that a tool was tested or a video watched. Keep facts and the author's judgement apart.

**First page.** Do not use the word BIM before it is explained. "See my plan" stays visible on a phone without scrolling. The game stays.
