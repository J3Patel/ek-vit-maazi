# एक वीट माझी — Ek Vit Maazi

*One brick by me.* A monthly giving circle: members give from ₹100 a month,
and each month the whole pool goes to one organisation — orphanages, old-age
homes, special-needs homes, schools.

Live site: https://j3patel.github.io/ek-vit-maazi/

## Monthly update (2 minutes)
Edit **`js/data.js`** only:
1. Add the month's donation to the end of `donations`
   (`month: 'YYYY-MM'`, Marathi `name`, English `nameEn`, `place`, `type`, `amount`).
2. Set `currentOrg` to the next organisation (or `null` to hide that section).
3. Drop a new thank-you letter image in `assets/letters/` and add it to `letters`.

Commit and push to `main` — GitHub Pages republishes in about a minute.

## Settings in `js/data.js`
- `formUrl` — Google Form link for new members (Join button).
- `whatsapp` — contact number with country code, digits only (shows a WhatsApp button).

## Privacy
Never commit member names or individual amounts, and keep donation receipts
(they carry PAN and phone numbers) out of this repo.

## Develop
Open with any static server, e.g. `python3 -m http.server 8765`.
Tests: `npm test`.
