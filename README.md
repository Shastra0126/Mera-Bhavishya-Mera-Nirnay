# मेरा भविष्य, मेरा निर्णय — Mera Bhavishya, Mera Nirnay

A polished, bilingual, static career-guidance portal for Haryana students in Classes 10 and 12. It uses the Government of Haryana emblem and a white, deep-maroon and orange palette aligned with the Haryana school-education site, with corresponding Hindi and English content.

## Open the portal

- Open `index.html` in a modern browser, **or**
- Open `index-standalone.html` for the single-file offline edition with fonts, approved imagery, CSS and JavaScript embedded, **or**
- Open `tree-and-card-front-preview.html` for a focused offline preview of the front page, Career Growth Tree and A4 career card, **or**
- From this folder run `python3 -m http.server 8000 --bind 0.0.0.0` and open `http://localhost:8000/`.

The portal has no build-time dependency, backend, database, login, API request or external font/CDN dependency. Rebuild the offline file after an edit with `python3 build_standalone.py`.

## Included features

- Hindi-first, with a complete English/Hindi interface and adjustable text size, keyboard navigation, and responsive layouts down to 320 px.
- The preserved 30-question assessment: 18 RIASEC interest items, 8 aptitude items and 4 learning-style items, plus personal-situation fields.
- Transparent, device-local scoring and separate dream/practical recommendations for Class 10 and Class 12 profiles.
- Detailed result cards with eligibility, entrance/selection route, typical cost, duration and roadmap.
- **Career Growth Tree** (`#/detailed-tree/10` and `#/detailed-tree/12`): six domain-based pathways per class, 18 illustrated featured routes per class, a search, list view, classroom mode, class-sheet print and accessible detail panels. Every item opens bilingual details (subjects, eligibility, admission route, next steps, reflection questions, AI-era relevance). Old `#/tree`, `#/branch` and `#/streams` links redirect into the new tree.
- **Career Pathway Cards** (`#/career-card/<id>`): one-page A4 cards with eligibility, duration, entrance, cost level, skills, roadmap, Haryana guidance, official sources and a disclaimer. Personal fields are for the local preview only and are not stored.
- Searchable static directory of 39 Haryana and national institutes; no live school database.
- Printable two-page A4 participation/career-profile certificate and printable/downloadable career roadmap cards.
- An explicitly AI-labelled, people-free work-poster slideshow. The five posters are illustrative AI-generated artwork, not official government photographs.
- Anonymous feedback summary containing only the aggregate total of **129 responses**.

## Reference data and assessment algorithm

The algorithm and information structure are based on the supplied `preview.html` reference, with the user-vetted Render portal used for layout/content reference. The static data includes 33 careers, 39 institutes, 10 scholarships, 28 official links, 26 branch-detail entries, 18 interest items, 8 aptitude items and 4 learning-style items.

Interest scores are normalized to 0–100. Career RIASEC weights are 3/2/1. Aptitude is screened in numerical, logical, verbal and spatial areas. The practical score also considers budget/loan comfort, time before earning, relocation and internet access.

- **Dream score:** 70% interest fit + 30% aptitude fit.
- **Practical score:** 45% interest fit + 15% aptitude fit + 40% feasibility.
- Class 10 results use careers marked for entry after Class 10; Class 12 results use the selected stream.

This is an indicative guidance aid, not a psychometric diagnosis, examination result, admission decision or employment guarantee. Students should discuss results with parents and a school career-guidance teacher and verify current rules on official websites.

## Typography, imagery and printing

- Local Roboto (400/500/700) is used for Latin text, with bundled Noto Sans Devanagari as the Hindi fallback. No external font request is made.
- New career-tree, college and scholarship visuals are people-free AI-generated illustrations and are explicitly labelled in the interface. They are not official government photographs.
- The certificate is designed as two A4 portrait pages: a bilingual participation certificate followed by a bilingual personal career profile. Use A4, 100% scale, background graphics, and double-sided/long-edge printing when available. Front-only and back-only controls are included for single-sided printers.
- Career cards print as one A4 page and can be downloaded as a self-contained HTML file.

## Privacy and image controls

- Assessment answers are stored only in the current browser/device. The static portal has no backend and does not transmit them.
- Certificate name/school fields are used only to draw the local preview; they are not sent to a server or stored by the portal.
- Student and event photographs, the sensitive login screenshot and the rejected emblem are not included.
- The public feedback artifacts contain only the aggregate total **129**. No student names, individual responses, school names, school-level identifiers or row-level feedback are included.
- `feedback-summary.csv` and the in-page download contain only that anonymous aggregate and a privacy note.

## Files

- `index.html` — deployment entry point.
- `index-standalone.html` — self-contained offline preview.
- `css/styles.css` — responsive bilingual design, detailed-tree layout and A4 print styles.
- `js/ui.js` — proofread English/Hindi interface text.
- `js/data.js` — constant reference career, institute, scholarship, calendar, assessment and branch data.
- `css/tree-studio.css` — Career Growth Tree, pathway, card and print styles.
- `js/career-tree.js` — tree, pathway pages, classroom mode, legacy-route bridge and card studio.
- `js/tree-studio-data.js`, `js/tree-studio-class12.js`, `js/tree-career-extras.js` — bilingual tree content and per-career details.
- `js/tree-visuals.js` — people-free local SVG icon and badge registry.
- `js/preview-shell.js` — chrome for the focused standalone preview.
- `build_preview.py` — builds `tree-and-card-front-preview.html`.
- `js/app.js` — hash router, safe local storage, language controls and shared chrome.
- `js/assessment.js` — questionnaire, scoring and result layout.
- `js/views.js` — portal pages, branch guidance and the two-page certificate.
- `js/directory.js` — static institute search and filters.
- `js/career-tree.js` — interactive SVG tree, detail drawer and career-card generation.
- `js/gallery.js` — labelled AI poster slideshow.
- `js/feedback.js` — total-only anonymous summary and download.
- `assets/` — approved Haryana emblem, people-free AI illustrations, approved work posters and local Roboto/Noto fonts.
- `feedback-summary.csv` — anonymous aggregate spreadsheet import.

## Deployment and verification

No custom domain was supplied, so no domain is hard-coded. Before using government branding or an official-looking certificate on a live government domain, obtain the required department/NIC approval and verify all examination dates, eligibility rules, fees, scholarship details and links against current official notifications.

The source and standalone files were checked in Chromium at desktop, mobile and 320 px widths, in English and Hindi. Checks covered assessment validation, Class 10 and Class 12 scoring, tree-node keyboard selection, branch/career detail drawer, bilingual tree search, poster controls, career-card download, failed requests, two-page certificate printing and one-page career-card printing.
