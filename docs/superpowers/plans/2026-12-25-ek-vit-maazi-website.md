# Ek Vit Maazi Website Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** One-page Marathi-first donation-circle site for एक वीट माझी, published on GitHub Pages.

**Architecture:** Static `index.html` + `css/style.css` + `js/data.js` (all editable content) + `js/format.js` (pure helpers, unit-tested with `node --test`) + `js/app.js` (renders data into the page). No build step.

**Tech Stack:** HTML, CSS, vanilla JS (ES modules), Google Fonts (Yatra One, Mukta), Node's built-in test runner.

**Spec:** `docs/superpowers/specs/2026-12-25-ek-vit-maazi-website-design.md`

## Global Constraints
- Marathi first, short English line under every heading. Name spelled **एक वीट माझी**.
- Minimum contribution copy: "महिना फक्त ₹१०० पासून" / "Starts at just ₹100 a month".
- No member names or individual amounts anywhere in the repo.
- No ledger PDF, no videos in the repo.
- Join = Google Form link from `data.js` (placeholder until owner provides).
- Palette: brick #B4442B, clay #D9774B, marigold #F2A93B, cream #FBF4E9, brown #3B2418.

## Review Focus
1. Phone width 360px — Devanagari headings must not overflow or clip matras.
2. Form URL still placeholder — button must still work (shows "लवकरच" notice), not a dead `#`.
3. `currentOrg` missing in data — section hides instead of showing "undefined".
4. Amounts with Marathi digits/Indian grouping (₹४३,१०१) — helper tested.
5. Reduced-motion users — brick animation disabled.

---

### Task 1: Formatting helpers (TDD)
**Files:** Create `js/format.js`, `tests/format.test.mjs`
**Produces:** `toMarathiDigits(str|number): string`, `formatINR(n:number, {marathi?:boolean}): string` (Indian grouping, ₹ prefix), `totalDonated(entries:{amount:number}[]): number`.
- [ ] Tests: `toMarathiDigits(43101)==='४३१०१'`; `formatINR(43101)==='₹43,101'`; `formatINR(143101,{marathi:true})==='₹१,४३,१०१'`; `totalDonated([{amount:100},{amount:250}])===350`; `totalDonated([])===0`.
- [ ] Run `node --test tests/` → FAIL, implement, → PASS.

### Task 2: Data + page + styles
**Files:** Create `js/data.js`, `index.html`, `css/style.css`, `js/app.js`
**Consumes:** Task 1 helpers. `data.js` exports `site = { formUrl, whatsapp, members, monthlyAvg, currentOrg|null, donations:[{month, org, orgEn, type, amount, place}] }` seeded from the spec's facts.
- [ ] Sections per spec (hero, how, impact, current org, wall, letters, who we help, join+FAQ, footer).
- [ ] Wall renders one brick per donation, newest on top, IntersectionObserver reveal, `prefers-reduced-motion` respected.
- [ ] Placeholder form URL → button shows toast "फॉर्म लवकरच उपलब्ध".

### Task 3: Assets
**Files:** `assets/letters/*.jpg` (first page of each thank-you PDF, ≤1400px), `assets/og.png`, `favicon.svg`.
- [ ] Convert with `sips`; confirm each < 400KB.

### Task 4: Verify
- [ ] Serve locally, check 360px and desktop, console clean, tests pass.

### Task 5: Publish
- [ ] `git init`, commit, `gh repo create ek-vit-maazi --public --source . --push`, enable Pages (main, /), confirm URL responds 200.
