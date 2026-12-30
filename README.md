# Bivio BIM

*Bivio* is Italian for a fork in the road: the site helps you choose what to learn next in BIM.

A sourced radar, reviewed every month, of BIM and AEC technology topics for the Italian market, by Mahsa Moradian.

Live site: https://biviobim.com/

## What it does

Visitors choose their role (BIM modeler ARC/STR/MEP, BIM specialist, coordinator, manager, CDE manager, BIM data manager), their level and their goal. The page then shows:

- the radar of all topics, scored for the target role;
- an overview with the five top topics, grouped when they have equal priority;
- a roadmap in three phases with two skills each, mostly in score order (with the radar and the videos under “More detail” in My plan);
- one course to start with for each skill of the plan, with the others behind a button;
- every topic with its verified status, next step and sources;
- the saved plan: the same page as My plan, with a tick per skill, a small progress ring per phase (`ring`; it moves once on a tick, not with “reduce motion”), “Copy link” and “I already know this”, which updates the plan;
- the latest review's changes and the full change history.

The plan is calculated in the visitor's browser: role, level, goal, saved plan and saved items stay there. Visits are counted with GoatCounter on every page (the guide pages get the script from `shell()` in `scripts/build-pages.js`), which records the page or tab opened (and a few actions, such as changing the language or starting a road), not the visitor's choices. The feedback form is a Google Form.

The newsletter sign-up is a button to a page hosted by Brevo, one per language (`NEWSLETTER` in `app.js`), so the site itself loads nothing from Brevo. While a link is empty, the section and its privacy text stay hidden in that language.

## My plan, before and after saving

My plan has four tabs for the chosen profile: Plan (`renderPlan` and `renderRoad`), Radar, Courses (`renderCourses`, `ctype`, `renderVideos`: always the skills of the plan in order, 1 to 6; then the visitor can choose free, paid or YouTube; a skill without that type says so in its place) and Saved (“Saved courses and skills”). Certificates (`renderCerts`; UNI fees come from `certFees` in `radar.json`, also used by the certificate page) are under Guides, and the tools (`renderTools`, `toolGroups`; every tool needs `kind`: `plugin`, `builtin` or `app`) under At work, both for the chosen role. Old addresses still work (`OLD`). On phones `drawRadar` shows only the six steps with numbers, the other skills as small dots, in four wide slices.

A direct link to a plan or another tab shows only a short “Loading…” line until `radar.json` has arrived (class `ld`, set in the head of `index.html`, removed by `shown()` in `app.js`), so nothing jumps. Under the button of the first page, `#newTo` leads to the beginner page (`scripts/beginner-page.js`), where three buttons at the top open the plan of a junior modeler. Above the steps, `#planCert` shows the experience an UNI 11337-7 exam asks for (`CERT_REQ`, junior and mid level only) and `#planCost` how many main courses are paid.

My plan (`#plan/road`; `#mine` and `#plan/roadmap` open the same page) is one page with two states. From top to bottom: how many skills and months, with a progress bar; the box “Do this now” (`#roadNext`: skill, software, main course, one button), which follows the next skill without a tick; “Save my plan”, or after saving “Saved in this browser” and “Copy link” (`#planEnd`); one folded line “Which of these do you already know?”; the six skills in three phases (`#topList`), each with software, course and price in one line and the rest under “How to do it” (`howTo`: why, what to make, test, other courses, guides and video, job adverts); “About this plan” (hours a week, cost, how skills are scored), certificates and tools, “Where next?” and, once saved, the job search block (`renderSide`). In this page a plan has skills, not “steps”. The software of each skill is in `USES`; a skill without one shows only the course. A main item that is a guide says “Guide” and “Open the guide”. The notes beside a main course are in `STEP_NOTE`, for junior and mid level only; a note with a follow-up course is also in the box. A saved plan is kept as it was saved, also when the form changes (`asRoad`). “Delete my plan” asks first.

The radar (`drawRadar`): the ring says when to learn a skill, the direction what it is about; the distance inside one ring means nothing. A computer shows the ten categories and a number on every dot; a phone joins them into four groups (`GROUP`) and numbers only the six steps. The six steps have larger dots, and the names of the slices follow the rim. The tabs inside a page (`.sub`) have one look everywhere; where the full names do not fit in one row on a phone, the tab has a short name (`.lg` and `.sm`).

The saved plan is kept in the visitor’s browser (`aecRoad` in localStorage): profile, six skills, and 3 for each finished skill (lists from before 26 Dec 2026 can also hold 1 or 2, shown as “started” on the first page). “I already know this” (`setKnown`) is not the same as done: the skill leaves the list, the others move up and the next skill of the plan comes in; “Put it back” undoes it. Apart from that the list never changes by itself: when a review changes the plan for that profile, the visitor sees what changed and chooses to update or keep it. The private link (`#plan/road?r=…&s=…`, unchanged so that old links work) holds the same data and the saved items, and nothing about the person; it is after the `#`, so it is not sent to the server, and it opens the list. “Save / open on another device” (`renderSend`, at the top of My plan and of the saved plan) offers this link in three ways: Share (only where the browser has a share window), Copy link, and an email to yourself (`mailto:`, nothing goes to a server). It also works before the plan is saved, and does not save it. Devices do not update each other: when a tick changes after the last link (`linkState`), a line under the button asks for a new link. Inside the LinkedIn, Instagram and Facebook apps (`IN_APP`) the list has its own storage, so a note there asks the visitor to copy the link. If a topic id in `radar.json` is renamed or removed, that skill leaves existing lists.

A finished skill gives a CV line, a piece of work to show and a question to practise: `RESULT` in `app.js` (plus `CV_SENIOR` and `CV_REVIT`), English and Italian, one entry for every topic. A CV line may claim only what “How to do it” asks for, and never says “your”: a result that does has a third and a fourth text for the CV (`ownText`). The questions are written for this site; never present them as questions that employers asked. The line about job adverts uses `jobs.json` (`JOB_ID` in `app.js`).

Until the visitor chooses a profile, presses “See my plan” or saves a plan, the plan is labelled as an example (`isExample` in `app.js`). A saved plan shows one newsletter offer until the visitor answers it (`aecNews` in localStorage); the click is counted as `newsletter-road-en` or `newsletter-road-it`.

Every course and guide shows the same facts in the same order, on the plan and on the All courses tab: level, language, cost, length, account (`factsOf` in `app.js`). A fact that the official page does not state is not shown; a cost or account that we could not check says “Not verified”. Never fill one with a guess. The All courses tab shows all of them, with the skills of the plan first; “Show them by skill of my plan” groups them (`cfilter`).

“I’ve already watched this” is on every course card and in every step of the plan and of the saved plan (`aecWatched` in localStorage, `w` in the private link). The course folds to one line with “Undo”, and `nextCourse` in `app.js` shows the next one: `nextCourses` in `radar.json` gives the order for each skill (by level; a pair is the same step in English and in Italian). When you add a course, decide if it belongs there. When nothing is left, the site says so and points to the practice task. The skill stays in the plan, with its test and “I already know this”.

The course to start with (`startCourse` in `app.js`) is the item with the skill's id in `"startFor"` in `radar.json` (a course, or a free guide), otherwise the first free one in the course order, otherwise the first of the list. A course with `"examPrep": true` is first only for the UNI 11337 goal at mid and senior level; juniors never start with it, and junior coordinators, BIM managers and CDE managers, who cannot take that exam yet, do not see it; without that goal it is not suggested in the plan. `"startForRole": {"cde": ["qaqc"]}` makes a course the first one for that role and skill only, also when the skill is not among its topics; `gap` says in English and Italian what it does not cover. Set `"notFirst": true` on a course in `radar.json` that needs another skill first, such as Python: it stays in the list, but it is not the first choice when there is another course. A guide has no card with details, so its weak point goes in `"limit"` (one sentence in English, one in Italian), shown beside the link. In the Courses tab each course has its full card once per plan, in the step that starts with it; other steps show one line that points to it, and `parts` in `radar.json` (skill id: [English, Italian]) names the part to do there. Use `parts` only for what the course page states. `"itOnly": true` shows an Italian course only in the Italian version: use it for a course that is older than three years and stays only until a newer Italian course is found.

The first page is white, with navy text and thin lines; light blue is only for small things a visitor can tap. All pages have a light theme only (`color-scheme:only light` in `fonts/fonts.css`). The styles of the first page are in one block at the end of the styles in `index.html`. From top to bottom: the form and the building, one line for a returning visitor (`.glance`), Certificates / Courses / Software and tools (`#topics`), "In focus", the author, newsletter and game, feedback, footer. The form always shows role, level and goal; discipline (BIM specialist) or main system (MEP modeler) stands next to the level. The four lists of the form are drawn by `ddMake` in `app.js` over the native selects, which keep the values (and work alone without JavaScript). The building (`#heroPic`, `layBuilding` and `bldPlay` in `app.js`) opens into three layers with their names; then the camera (`bldCam`, `bldFly`) goes to one steel beam, a line draws upwards from it and a small drawer (`.bdw`) opens with its data, read from the IFC file; the camera goes back and the names stay. It plays once per visit, about 7 seconds. Then a small see-through button "Tap a beam" (`.tapw`) appears in the empty space right of the model, with a line to that beam, which is orange (`.obm`, and recoloured in the close view); it may not cover a layer or a layer name. The drawer may not hide the beam, and nothing else covers the model. The close view is `pictures/clinic-beam.webp`, which lies exactly on the layer pictures: when those are rendered again, this one must be made again too. With "reduce motion" the close view stands still with the open drawer. A tap anywhere on the panel (`.b3d`) or on the line "Open the 3D model" opens the model page with one steel beam selected (`model/#` and its GlobalId). The mini game card is one scene (`walk` in `game.js`): its snake walks from the Play button to the pizza each time the card comes into view. Without JavaScript `.glance` shows the example plan and the topics are open.

For structure and MEP (modeler or BIM specialist) the form has a tick, "I already model in Revit in another discipline", at every level. With the tick the plan starts with the basics of the new discipline (`SWITCH_BASE` in `app.js`), taught as for a beginner, then goes on with the usual plan of the level. A junior in MEP skips general Revit. The tick is saved with the other choices and goes with the private link (`.from` at the end of `r=`). `check-plans.js` tests all these plans.

Names of sources: `sources` in `radar.json` has the English name; `sourceIt` (at the end of the file) has the Italian one, used in the Italian page. Leave out titles of articles and product names, which stay as they are. The validator warns when an English name has no Italian one. Page titles have at most 65 characters: when a heading is longer, write the short title in `TITLES` in `scripts/build-pages.js`; the build stops otherwise. Text on a phone is at least 14 px, labels at least 13 px.

Long reading texts (About, How we score) sit in a panel with the class `prose`: 16/24 px text, 14/20 px notes, lines of about 60 to 75 characters, left-aligned. Keep each paragraph to five lines on a phone (about 220 characters), and use `h3` headings and lists. English is in `index.html`, Italian in `IT_STATIC`.

Font: Source Sans 3 for all text, headings in weight 700 with normal letter spacing, SIL OFL 1.1, served from `fonts/`. "Source" is a reserved name, so that file must stay as it is. It has two pictures and the portrait; source, licence and changes of each are in `pictures/LICENSE.txt`, and the required credit is in the footer (`.credit`): change both when a picture changes. `#startFirst` links straight to the first course. The example plan is also written in `index.html` and `app.js` for visitors without JavaScript; when `visitor.js` says that it is old, run `node scripts/quality/example.js .` and rebuild. Movement (“motion” in the styles, and the block before `Static page texts` in `app.js`): the building fades in, a section fades in the first time it is seen, the line of the phases is drawn once, cards lift a little; each under half a second, no loops, only opacity and transform, nothing with “reduce motion”.

The example plan, My plan and the saved plan take the first course from the same place: skill number 1 of the plan and its `bestCourse`. For seniors, entry-level courses (`juniorStart`, or a `level` that begins with Entry, Basics or Level 1) are not first when there is another one, and `"startForSenior"` marks a better start (also a `notFirst` course: seniors usually know the skill it needs). `"startForEn"` marks a start in English for the English site when the usual one is in Italian, and `"startForSwitch"` the first course of the basics for a senior who comes from another discipline; both leave the other plans as they are. Above a senior’s plan, `renderStandards` shows the `nextCheck` texts of ISO 19650, UNI 11337 and art. 43: keep them up to date.

The buttons of the beginner and consultant pages link to `#plan/road?p=mod-arc.junior` and open that plan directly. The choice is saved, but never over an earlier one (`presetForm` in `app.js`). The older links `#start?r=…` still fill in the form. The goal “Start working in BIM” is offered to juniors in the modeler and specialist roles; it gives the same plan as “current role”.

## What changed since the last visit

A returning visitor sees on My plan (or on the saved plan, once the plan is saved), and in one line on the first page, the news added since the visit before: entries of `changes`, items of `italyNow`, tools and a new job-advert count. `aecVisit` in localStorage keeps the time of the last load and short codes of the news that was on the site then; nothing is sent. Loads within 8 hours are one visit. First come the skills of the road or plan, then other skills worth learning in the role, then news for the role.

Every new entry in `changes` needs `topics`: the ids of the skills it affects, or an empty list. If it changes whole plans, add `roles` (`"all"` or a list such as `["coord","mgr"]`). An entry without skills is a note about the site itself: it appears only in the latest review, never in the visitor's news. The news is one folded line after the plan or the list; the link on the first page opens it.

## Videos

`videos` in `radar.json`: fewer and good is better than one for every step. Add a video only when its page (description, chapters, date) or its publisher's page was read and it covers the step. `length`, `published`, `teaches` (with `it.teaches`) and `stats` (`[views, likes]` on the `checked` date) come from there; leave out what was not read. `disc` limits a video to disciplines (`arc`, `str`, `mep`); roles without a discipline get the `arc` ones. Never write that a video was watched. A step without a good video shows a YouTube search (`ytSearch`).

## At work: problems and tools

“Problems at work” (`problems` in `radar.json`, `renderProblems` in `app.js`) starts from a problem that people meet in their role: why it matters, steps that need no purchase, the Italian rule when there is a source for it, and what can help. `disc` is empty for every discipline; `sys` (`hvac`, `plumb`, `elec`) narrows an MEP problem. `roles` (`spec`, `coord`, `mgr`, `cde`, `dm`) names the roles that are not tied to one discipline; tools use it too. The visitor’s own role comes first, and the validator asks for at least two problems per role. The menu name is “At work”; the addresses stay `#new/…`. Write problems as general ones, never about a person or a company.

The tools are a compact list (`toolRows` in `app.js`): picture, name, price, the work it saves, official page and “Details”, which opens the full card (`toolCard`). Six are visible, the others follow after one tap; `TOP` names the first ones of each discipline. The first entry of `sources` is the link on the row and must be an official page of the maker; if there is none, add `community: true`, and the link says “Community page”. `pic` names the picture in `tool-pictures/`: add a small scene to `scripts/tool-pictures.py` and run it for that name. The drawings of the page “New to BIM?” are in `drawings/`, made by `scripts/drawings.js`.

Tools (`tools`) come from makers anywhere in the world and from open projects. Each needs `price` (`free`, `paid`, `inc` for included in the software, `unknown`; add `notStated: true` when the official pages were read and give no price) and, unless Autodesk makes it, `basis`: what the choice rests on, such as the maker, reviews or regular versions. Nobody installs or tests the tools for this site, so never write that one was tested. Before adding one, check the supported versions, the licence and the date of the last version; leave out projects without recent versions or a clear licence. `repo` is the address on GitHub. Review both lists every two weeks and remove what is no longer maintained.

## Scoring

Score = 3 × Role value + Job demand + Legal weight + Settled − Time + Level. It ranks the skills outside the plan; it does not choose the plan (see “Plans” below).

- Role value (1–5): how much the topic matters for the target role (author's judgment, one weight per role). For the data goal: two thirds BIM data manager, one third current role.
- Job demand (1–5): only Italian job ads count, checked by `scripts/validate-radar.js` through the field `demandBasis`. 5: half or more of the sampled ads. 4: a quarter to half. 3: 10–25%, or two ads for a single-discipline skill (`disc`). 2: fewer ads, or not counted in the sample (`unmeasured`). 1: no ads or no evidence.
- Legal weight (`legal`): `law` +2 when Italian public-works law requires or names it, `docs` +1 for official documents or adopted standards, `none` 0.
- Settled: Standard or Established +3, Emerging +2, Experimental 0.
- Time: Low 0, Medium −1, High −2.
- Level: points by category and level (`LEVEL_ADJ`, `LEVEL_ADJ_ID` in `app.js`).
- Plans: `PATHS` in `app.js` has one path of six skills per role, level and goal, in study order. The profession decides it (UNI 11337-7 tasks for four roles, the author's judgement for the rest); job adverts do not. The first four steps are “Learn now”, the other two “Learn later”. A known skill is replaced by the other steps of the same role and level, then AutoCAD (modelers), then the best scores. `REASON` holds the reason shown for each step. `OPTIONAL` names one skill outside the six steps (today Dynamo, for junior and mid-level BIM coordinators with the goal “current role”): `renderOptional` shows it closed under the steps, without a number, a tick or study time in the plan.
- “Check what changed” (`Check`): ISO 19650, UNI 11337 and art. 43 for senior coordinators, BIM managers and CDE managers, except for the UNI 11337 goal. They stay out of the roadmap.
- BIM manager and BIM data manager: the goal “next role” is not offered; BIM data manager: the goal “BIM data” is not offered either.
- Mid-level exercises with goal, files and software: fields `g`, `f`, `s` of an entry in `MID_TEXT` (`app.js`), shown by `exFold` in the closed line “The exercise in detail”. `{words|address}` in these texts becomes a link. Every mid exercise must differ from the junior one, except `SAME_MID` in `scripts/check-plans.js`.
- One-line definitions: `DEF` in `app.js` (English and Italian), one for every topic, and the same in a few words in `DEF_SHORT` (62 characters at most), shown under the skill’s name. First steps for seniors: `nextSenior` in `radar.json`. Skills that are already the daily work of a senior have their own exercise, result and test in `SENIOR_TEXT` in `app.js`, and the mid level in `MID_TEXT`; `npm run check` fails if one repeats a lower level. `startForMid` in `radar.json` marks a better first course for the mid level, as `startForSenior` does for seniors.
- `scripts/check-plans.js` (part of `npm run check`) builds every plan and stops if a “Learn now” skill is missing from its roadmap or comes before one it needs.
- Prerequisites: `needs` (moves in front in the roadmap) and `helps` (text only) in `radar.json`; the author's judgement.
- `KNOW` in `app.js`: one practical test per skill (English and Italian), shown on the cards and before “I already know this”; `SENIOR_TEST` has the tests of senior steps whose exercise is not the junior one; `MEP_SYS`: the exercises for each MEP system. Both are the author's judgement.
- Verdict outside the plan: Learn later ≥ 13, Watch 7–12, Ignore ≤ 6.
- Equal scores: stronger evidence, shorter time, higher role value, then alphabetical order (English name).
- `only` in a topic or a course limits it to some roles. `DISC_TEXT` in `app.js` gives a shared skill its own exercise, result, test, question and reason for architecture, structures and MEP, and `ROLE_TEXT` does it for coordinator, manager, CDE manager and data manager; `npm run check` fails when two disciplines share a result for Revit, QA/QC, clash, IFC or Dynamo. A BIM specialist can choose a discipline (`SPEC_PATHS`). Junior modelers of architecture and structures have their own Revit exercise (`REVIT_DISC`), MEP modelers one per system (`MEP_SYS`); MEP juniors can tick that they already model in Revit.

The full method, with every rule for goals and levels, is on the site under Guides → How we score.

## Files

| File | What it is |
|---|---|
| `index.html` | Page layout and design |
| `app.js` | Scoring, roadmap and rendering logic |
| `motion.js` | Motion of all pages: tabs, views and ticks fade in, parts open and close by their height. Its times (`--tap` 180 ms, `--open` 240 ms) and the ease are in `fonts/fonts.css`; none with “reduce motion” |
| `radar.json` | The data: topics, facts, sources, role weights and change history |
| `game.js` | The optional game “Promoted!”: four levels (`LEVELS`), each a little harder, and the cup (`cupArt`, `celebrate`) |
| `scripts/build-pages.js` | Builds the static guide pages (English and Italian) and `sitemap.xml` from `radar.json` |
| `scripts/consulting-page.js` | Text and layout of the page about the BIM consultant (`bim-consultant-italy/`, `it/consulente-bim/`), English and Italian. If the law part of the `infoplans` or `bimorg` status in `radar.json` changes, the build stops until its texts are read again (`LAW_CHECKED`) |
| `scripts/infodocs-page.js` | Text of “Capitolato informativo, oGI and pGI” (`capitolato-informativo/`, `it/capitolato-informativo/`), English and Italian. If the law part of the `infoplans` status in `radar.json` changes, the build stops until its texts are read again (`LAW_CHECKED`) |
| `scripts/certificate-page.js` | Text and the three questions of “Which BIM certificate is right for you?” (`which-bim-certificate/`, `it/quale-certificazione-bim/`), English and Italian. Read the fees, languages and experience rules again at each review (`CHECKED`) |
| `scripts/ai-topic-page.js` | Text of “AI in Revit and Dynamo” (`ai-revit-dynamo/`, `it/ai-revit-dynamo/`), English and Italian: the first topic of “In focus” (`inFocus` in `radar.json`). The part “I tried it” holds only what the author said. `FIRMS` holds the cases of large organisations: only their own pages or peer-reviewed articles, with a status (in use, in-house tool, pilot); a seller’s figure is marked as a claim. `CASES` (Experiments) need a named person and a public source; `STORY_FORM` is empty until the form exists, and the invitation to visitors stays hidden until then. Read the sources again at each review (`CHECKED`). A new topic gets its own page with the same parts, and the older one stays in the guides |
| `scripts/beginner-page.js` | Text and layout of the page for people who do not know BIM yet (`what-is-bim/`, `it/cos-e-il-bim/`), English and Italian. If the art. 43 status in `radar.json` changes, the build stops until its law texts are read again (`LAW_CHECKED`) |
| `scripts/quality/` | Checks to run by hand before publishing (they need Playwright, so they are not part of `npm run check`): `pages.js` (errors, links, layout, accessibility), `visitor.js` (uses the site as a visitor), `functions.js` (one line for each function of the site, in both languages, on a phone and on a computer), `content.js` (English against Italian, the content rules, what is out of date), `pictures.js` (sheets of pictures to look at) |
| `model/` | The 3D model page (`/model/`, `/it/model/`): `index.html`, `model.css`, `model.js` (both languages), `three.js` (0.188.0, not changed) and two compressed data files per discipline (`.bin`), made from the five IFC files. `it/model/index.html` is made by `build-pages.js`. After a change to `model.js` or `model.css`, raise `?v=` in `model/index.html`; after a change to the `.bin` files, raise `V` in `model.js`. Sources and licences: `model/LICENSE.txt` |
| `404.html` | The page for an address that does not exist, English and Italian |
| `scripts/italian-home.js` | Builds the Italian home page `it/index.html` from `index.html` and the Italian texts in `app.js` (used by `build-pages.js`) |
| `scripts/pages-it.json` | Short “what it is” intros (English and Italian) and Italian text for the guide pages |
| `scripts/pages-dates.json` | Generated: the date each guide page's content last changed, used for the sitemap |
| `jobs.json` | Generated by `scripts/build-jobs.py`: the counts behind “What Italian BIM employers ask for”, with a history of earlier updates |
| `scripts/build-jobs.py` | Turns the job-advert register (Excel, not in this repository) into `jobs.json`; the counting rules are at the top of the file |
| `og-image.png`, `og-image-it.png` | Preview images for links shared on LinkedIn and other sites, English and Italian. LinkedIn cuts about 120 px off the right side (Featured, phone), so keep logo and text between 100 and 1030 px. No plan length in them: it depends on the hours a week. When one changes, raise its `?v=` in `index.html`, `scripts/build-pages.js` and `scripts/italian-home.js` |
| `it/index.html`, `iso-19650/`, `it/…` and the other guide folders, `sitemap.xml` | Generated by `scripts/build-pages.js`; do not edit by hand |

## Change the “In focus” topic

1. Open `radar.json`; `inFocus` is near the top, with an `en` part and an `it` part.
2. In both, write `title` (70 characters at most), `text` (one sentence, 110 at most) and `link` (`ai-revit-dynamo/` for a page of the site, `it/ai-revit-dynamo/` in Italian, or an https address).
3. Save: the strip on the first page shows it (`renderFocus` in `app.js`); no rebuild is needed. The check stops if a text or a language is missing, or a page does not exist. Without `inFocus` it disappears.

## Update (once a month)

1. Research the past month by area: standards and regulation, openBIM, data and automation, cloud data and AI, Italian job market.
2. For each topic, change the row only if something changed that a BIM data manager should act on (new version, standard stage, law change, real adoption evidence, clear change in demand).
3. Update `status`, `sources`, `sourceDate` and `reviewed` for that topic, and add an entry to `changes`.
4. A fix to an older fact is a correction, logged with kind `Correction`.
5. Set `lastReview` to the review date, and write the news of the month in `updated`: `month` (YYYY-MM) and one to three `items` with `en`, `it`, `source` (an official page where there is one) and, for something that ends, `until`. The first page shows them as “Updated <month>” (`renderUpdated` in `app.js`).
6. Every new or changed English text in `radar.json` (tools, Italy now, changes, skill `status`, course `notes`, video `note`, `jobSample`) needs its Italian text in the item's `it` object. `node scripts/validate-radar.js` stops if one is missing or out of date, and prints the new `it.src` value.
   Then run `node scripts/build-pages.js` to rebuild the guide pages, the Italian home page and `sitemap.xml`. Run it also after any change to `index.html` or `app.js`. If it stops because an English status or next step changed, update that topic's Italian text and `srcHash` in `scripts/pages-it.json`, then run it again.
7. Upload `radar.json` and the rebuilt pages together.

### Job-advert page (once a month)

1. `python3 scripts/build-jobs.py REGISTER.xlsx --date YYYY-MM-DD` (needs `openpyxl`). It stops on a value it does not understand: correct the register, do not guess. The columns `English`, `Italian` and `Advert written in` give the sentence on languages; without them, or when fewer than 75% of the adverts were checked, the page leaves it out.
2. `node scripts/build-pages.js`, then `npm run check`.

The scores use a dated copy of these counts: `jobSample` in `radar.json` (`date`, `n`, `counts`, `of` for skills not checked in every advert, `jobIds` for the names in `jobs.json`). A new `jobs.json` does not change the scores. To move the scores to a new count, copy it into `jobSample`, correct `demand` where the check asks for it, compare all plans before and after, and get approval first. Always show the number of adverts and the dates, and do not call a difference between two updates a trend.

Rules: never invent news, dates, versions or figures; write "not verified" when a fact cannot be checked. Facts and judgments stay separate.

## Data check

`scripts/validate-radar.js` checks `radar.json` before it goes live: required fields, allowed values, role weights from 1 to 5, https sources, dates, course topics and tool fields. It warns about topics with only one source or weak evidence. GitHub Actions runs it on every commit (`.github/workflows/check.yml`) and publishes `main` only if every check passes. This needs Settings → Pages → Source set to “GitHub Actions”; with “Deploy from a branch”, GitHub publishes without waiting for the checks. `npm run check` also fails if the guide pages are out of date. Locally: `npm run check` (Node.js 20 or newer).

## Italy now: articles

Items of `italyNow` with `kind: "article"` are a few good articles or interviews, from any country, on where BIM and information management are going. Each needs a named author, something new to say and one sentence on what the reader learns (`why`). Say in `text` when the author's company sells something, and in `note` when a forecast is only an opinion. The summary is in our own words, with no copied paragraphs or pictures; the source link gives the exact title, the author and the publisher (Italian copyright law 633/1941, art. 70), and it never goes around a paywall. Read the whole page before adding it. Keep at most five: a better one replaces an older one.
