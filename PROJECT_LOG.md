# Project log (context for handoff)

Use this file to stay aligned across chats and sessions. Append a new entry when behavior or content changes in a meaningful way.

---

## 2026-03-21

### Portfolio images (`PortfolioImage`)

- **Current behavior:** Click or keyboard (Enter/Space) opens a **full-screen lightbox in the same tab** (not a new browser tab). The image **animates** from slightly below with a spring scale (pops into the center). Dark blurred backdrop; click backdrop, **X** button, or **Escape** to close. Body scroll is locked while open.
- **Removed:** Opening the raw image URL in a new tab (that was reverted per product request).
- **Repo:** `.cursor/rules/git-workflow.mdc` instructs agents to commit/push and append this log after substantive changes. Added root `.eslintrc.json` (`next/core-web-vitals`) and `eslint.ignoreDuringBuilds: true` in `next.config.js` to reduce Vercel failures blocked by lint alone.

### Data / content

- **ML flow-boiling** project uses seven figures under `public/images/ml-flow-boiling-01.png` … `-07.png`; **hero/thumbnail** is `-07.png` (last figure in the user’s ordered set).
- **Polyurethane composites** gallery now uses Team 6 report figures (`pu-films-01` … `pu-films-06`); older `polyurethane-tensile-*.png` removed.
- **Projects list order** in `src/data/projects.ts`: ongoing / newest first (EV BTMS, ML flow-boiling, scooter, pool boiling, polyurethane oldest last).
- **Copy:** Em/en dashes in site copy were normalized to commas, colons, or ASCII hyphens where appropriate.

### Infra / repo

- Remote: `Varun-Patil-Portfolio` on GitHub (`varunpatil271vp-ship-it`).
- `.gitignore` includes `terminals/` and `assets/`.
- **Vercel:** If a deployment fails, use the dashboard or `npx vercel inspect <deployment-id> --logs` for the exact error (build logs are not stored in this file).
- **`next.config.js`:** `eslint.ignoreDuringBuilds: true` was added so production builds are not blocked by ESLint alone (common on Vercel). Fix any `npm run lint` issues locally and consider removing this flag once clean.

### Cursor rules

- See `.cursor/rules/git-workflow.mdc` for git commit/push and log-update expectations.

### Home hero background (`HeroVisual`)

- The cyan-bordered rounded rectangle that overlapped the right-hand **Explore** links was a decorative “topology” `motion.div` (`right-[10%]`, `border-accent-cyan/20`). It was **removed** so Resume/Contact no longer sit on top of that box.

### Favicon

- **`src/app/icon.svg`:** Minimal “VP” monogram on slate-950 (`#0a0e17`) with cyan text (`#22d3ee`), rounded square. Next.js App Router serves it as the site icon automatically.

---

## 2026-03-28

### Resume PDF

- **`public/resume/VarunNarendraPatil_Resume.pdf`:** Added for visitor download; the Resume page button still links to `/resume/VarunNarendraPatil_Resume.pdf`.
- **Resume page:** Removed the placeholder line about placing the file under `public/resume/`; footer copy no longer says “once the PDF is in place.”
- **Update (same day):** Replaced the PDF with a newly uploaded resume file; path and download URL unchanged.

### Published paper (ML flow boiling)

- **`src/data/publications.ts`:** Flow-boiling HTC paper listed with DOI [10.1016/j.ijft.2026.101630](https://doi.org/10.1016/j.ijft.2026.101630) (*International Journal of Thermofluids*, 2026).
- **Research page:** “Published” section with ScienceDirect link and project cross-link.
- **Projects:** `ml-flow-boiling` updated to “Published 2026” with `publicationUrl`; project detail shows “Read published paper.”

### Research lab visuals

- **`public/images/lab-pcmf-figure.png`:** Phase Change and Multi-Phase Flow Laboratory composite (replaces scooter placeholders on Research → Lab & Project Visuals).

### EV BTMS project visuals

- **`ev-btms-01` … `ev-btms-06`:** Passive EV BTMS project card and detail gallery — prototype loop, bench setups, wall-temperature plot, PureTemp 37X PCM, and TMC-7000 refrigerant (replaces `ev-btms-thermosyphon.png` placeholder).

### Sitewide content sync (2026-12) — branch `content/sitewide-sync-2026-12`

- Email → `varunpatil271.vp@gmail.com` (Contact, Footer, mailto via `src/data/site.ts`).
- Résumé PDF + ASME thesis PDF replaced under `public/resume` and `public/thesis`.
- Experience: single **Research Assistant** card (Mar 2025–Present) with volunteer→graduate progression; mentor Mar 2025–Oct 2026; Aryan boiler/turbine bullets from final résumé.
- Three battery labels centralized in `site.ts` and used on Home, About, Résumé, EV BTMS project.
- Publications marked coauthor; collaborative thesis contribution note updated; see `CONTENT_FLAGS.md` for confirmation items.
- **Not pushed to main** (feature branch for review).
- Flag follow-up: AFBC “played a key role”; turbine as projected gain from recommendation; restored led-5 / 30% / 10× on RA card; restored scooter fork-leg 69%; mentor GPU/honours bullets restored.

### Resume sync (2026-11)

- Replaced `public/resume/VarunNarendraPatil_Resume.pdf` with latest upload.
- **Experience:** GRA / volunteer bullets rewritten from resume; added Research Mentor; Aryan role titled **Thermal Engineer - Boiler Operations** (Jul 2023 - Jun 2024) with boiler/steam bullets.
- **Skills:** categories aligned to resume (instrumentation, data analysis, fabrication, thermal systems, ANSYS).
- **About / Resume highlights / layout meta** updated for thermal focus; EV BTMS project period **Aug 2025 - Oct 2026**.
- Restored leadership/cost claims: led 5 undergrads; 30% build time / 10× cost (GRA Experience, Resume highlights, EV BTMS project role).

### Hero specialization line (2026-11)

- Home hero under “M.S. Mechanical Engineering”: **Thermal, Design and Manufacturing** (was Design & Manufacturing).
- Footer and About (bio + education line) matched to the same phrasing.

### MAE 524 Team 6 tensile / PU films (2026-11)

- Updated **`polyurethane-composites`** from Team 6 Final Report: title *3D-Printed Stretchable Substrates for Thermoelectric Devices*; DOE/RSM tear-resistance content; team roster; hosted report at `public/reports/MAE524-Team6-Final-Report.pdf`.
- Project detail CTA uses “Download project report” for local PDF links vs “Read published paper” for http DOIs.
- **Gallery refresh:** figures from report — Hyrel 30M, extrusion print close-up, BiSlide side/top tear test, main-effects plot, 5:1 contour; replaced `polyurethane-tensile-*.png`.

### Resume PDF refresh (2026-11)

- Replaced `public/resume/VarunNarendraPatil_Resume.pdf` with latest Thermal Engineering / Thermal Management resume; download URL unchanged (`/resume/VarunNarendraPatil_Resume.pdf`).

### Thesis + second publication (2026-11)

- **Completed M.S. thesis:** `public/thesis/Varun_Narendra_Patil_Thesis.pdf`; Research page marked **Completed** (Dec 2026); EV BTMS project period/outcome updated.
- **Publications:** IJFT `10.1016/j.ijft.2026.101630` (OA PDF hosted) + new IJHMT dryout-aware correlation `10.1016/j.ijheatmasstransfer.2026.129798` (DOI link only).
- **Collaborative thesis:** Rayan Quddus moderate-pressure pool boiling thesis listed under Research (contributor; PDF not hosted pending confirmation).
- **About / Resume:** education end date Dec 2026; highlights updated for thesis + two papers.

---

## Earlier (summary)

- Next.js 14 app: Projects, Research, Experience, About, Home, etc.
- Framer Motion page transitions; Tailwind styling.
- Project cards use gradient overlays with `pointer-events-none` so image interactions work.
