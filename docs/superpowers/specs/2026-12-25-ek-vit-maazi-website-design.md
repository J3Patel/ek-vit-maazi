# एक वीट माझी (Ek Vit Maazi) — website design

Date: 2026-12-25

## Intent
"Ek Vit Maazi" = "one brick by me". A giving circle: each member contributes
from ₹100/month (more if they wish). Every month the whole pool goes to one
chosen organisation — orphanage, old-age home, divyang/special-needs home,
tribal school, education trust. The site exists to make people trust the
group and join it. Success = visitors understand the idea in 10 seconds and
fill the join form.

## Audience & language
Marathi-speaking friends/family/colleagues (mostly Maharashtra), on phones,
arriving from a WhatsApp link. Marathi leads everywhere; a short English line
under each heading so non-Marathi readers follow.

## Goals
- Explain the idea + "starts at just ₹100/month" instantly.
- Show proof: real totals and real organisations helped, with their thank-you letters.
- One clear action: Join → Google Form.

## Non-goals
- No online payment on the site (collection happens after the form).
- No login, no member dashboard, no backend.

## Anti-goals
- Publishing member names or individual amounts from the ledger (privacy).
- A generic grey "NGO template" look, or English-first.
- Claiming tax benefits (80G) that belong to recipient organisations, not the group.

## Approaches considered
1. **Static HTML/CSS/JS on GitHub Pages (chosen).** Free, fast on phones, no
   build step, anyone can edit text in one data file. Fits a site that changes
   once a month.
2. Static site generator (Astro/Jekyll) — nicer templating, but adds a build
   toolchain for a one-page site; not worth it now.
3. Hosted builder (Wix/Google Sites) — easy edits but weak Marathi typography,
   branding limits, and it isn't the GitHub Pages they asked for.

## Design
- **Theme:** brick & clay. Terracotta/brick red (#B4442B family), warm cream
  background, deep brown text, marigold accent (festive, Maharashtrian). Subtle
  brick-pattern textures.
- **Type:** Devanagari display font for Marathi headings (e.g. "Yatra One" or
  "Kalam" for warmth), "Mukta" for Marathi body, matching Latin for English.
- **Signature element:** a "wall" that builds brick by brick — each brick is a
  month's donation (organisation + amount), bricks animate in on scroll.
- **Sections (single page):**
  1. Hero — एक वीट माझी big, "One brick by me" subtitle, "महिना फक्त ₹१०० पासून",
     Join button.
  2. संकल्पना / How it works — 3 steps: give ₹100+ → pool together → one
     organisation each month.
  3. आकडे / Impact numbers — members (150+), ~₹40,000/month, organisations helped.
  4. या महिन्याची संस्था / This month's organisation (from data file).
  5. आपली भिंत / Our wall — past donations as bricks.
  6. कृतज्ञता / Thank-you letters — gallery from the PDFs (as images).
  7. कोणासाठी / Who we help — orphanages, old-age homes, divyang, education, tribal food.
  8. सामील व्हा / Join — Google Form button + WhatsApp contact; FAQ.
- **Data:** one `data.js` with members count, monthly entries, current org,
  form URL, contact — edited monthly without touching layout.

## Facts from documents (used as seed data)
Sahwas Bahuddeshiya Sanstha, Jalgaon — ₹39,501 (Jul 2023);
Kokan Kala va Shikshan Vikas Sanstha (ShriLochan, Pune) — ₹32,501 (Aug 2023);
Ajit Foundation, Barshi — ₹34,101 (2023-24); Vardhishnu Anandghar, Chopda — ₹43,101 (Jul 2024);
Grammangal Annadata Yojana (2022);
Sawali Old Age Home ₹40,851 (Jan 24), Divyang Balgruha ₹39,310 (Feb 24),
Manohar Patil Education ₹42,808 (Mar 24), Samajbandh ₹42,477 (Apr 24).

## Left to the builder / owner
- Google Form URL and WhatsApp number (placeholders until provided).
- Current month's organisation and months after Jul 2024.
- Which photos are OK to publish (faces of children/elders need consent).
- Repo: new public repo `ek-vit-maazi` under J3Patel, served at
  j3patel.github.io/ek-vit-maazi. Only the `website/` folder is published —
  ledger PDF and raw videos stay out.
