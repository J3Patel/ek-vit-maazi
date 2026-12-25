import { site } from './data.js';
import { toMarathiDigits, formatINR, totalDonated } from './format.js';

const $ = (sel) => document.querySelector(sel);
const MR_MONTHS = ['जानेवारी', 'फेब्रुवारी', 'मार्च', 'एप्रिल', 'मे', 'जून', 'जुलै', 'ऑगस्ट', 'सप्टेंबर', 'ऑक्टोबर', 'नोव्हेंबर', 'डिसेंबर'];
const TYPE_LABEL = {
  children: 'बालगृह', oldage: 'वृद्धाश्रम', divyang: 'दिव्यांग', education: 'शिक्षण', tribal: 'आदिवासी', shelter: 'सामाजिक',
};
const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;

function monthLabel(ym) {
  const [y, m] = ym.split('-').map(Number);
  return `${MR_MONTHS[m - 1]} ${toMarathiDigits(y)}`;
}

function el(tag, cls, html) {
  const n = document.createElement(tag);
  if (cls) n.className = cls;
  if (html != null) n.innerHTML = html;
  return n;
}

/* ── Stats ─────────────────────────────────────────── */
function renderStats() {
  const total = totalDonated(site.donations);
  $('#statMembers').textContent = site.members;
  $('#statMonthly').textContent = '~' + formatINR(site.monthlyPool, { marathi: true });
  $('#statOrgs').textContent = toMarathiDigits(site.donations.length) + '+';
  $('#statTotal').textContent = formatINR(total, { marathi: true }) + '+';
  $('#since').textContent = site.startedYear;
}

/* ── Current organisation (hidden when not set) ────── */
function renderCurrent() {
  const c = site.currentOrg;
  if (!c || !c.name) return;
  $('#curName').textContent = c.name;
  $('#curNameEn').textContent = [c.nameEn, c.place].filter(Boolean).join(' · ');
  $('#curNote').textContent = c.note || '';
  $('#current').hidden = false;
}

/* ── The wall: running-bond rows, newest on top ────── */
function columnsFor(width) {
  if (width < 560) return 2;
  if (width < 960) return 3;
  return 4;
}

function brick(d) {
  const b = el('article', `brick t-${d.type}`);
  const amount = d.amount ? formatINR(d.amount, { marathi: true }) : 'वस्तुरूप मदत';
  b.innerHTML = `
    <span class="b-month">${monthLabel(d.month)}</span>
    <h3 class="b-name">${d.name}</h3>
    <span class="b-en">${d.nameEn}${d.place ? ' · ' + d.place : ''}</span>
    <span class="b-foot"><b>${amount}</b><i>${TYPE_LABEL[d.type] || ''}</i></span>
    ${d.note ? `<span class="b-note">${d.note}</span>` : ''}`;
  return b;
}

let lastCols = 0;
function renderWall() {
  const wall = $('#wallEl');
  const cols = columnsFor(wall.clientWidth || innerWidth);
  if (cols === lastCols) return;
  lastCols = cols;
  wall.innerHTML = '';
  const items = [...site.donations].reverse();
  for (let i = 0, row = 0; i < items.length; i += cols, row++) {
    const r = el('div', 'wall-row' + (row % 2 ? ' offset' : ''));
    if (row % 2) r.appendChild(el('div', 'brick half'));
    items.slice(i, i + cols).forEach((d) => r.appendChild(brick(d)));
    // pad last row with empty bricks so the bond stays even
    for (let k = items.slice(i, i + cols).length; k < cols; k++) r.appendChild(el('div', 'brick empty'));
    if (!(row % 2)) r.appendChild(el('div', 'brick half'));
    wall.appendChild(r);
  }
  reveal(wall.querySelectorAll('.brick'));
}

function reveal(nodes) {
  if (reduceMotion || !('IntersectionObserver' in window)) {
    nodes.forEach((n) => n.classList.add('in'));
    return;
  }
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
    });
  }, { threshold: 0.15 });
  nodes.forEach((n, i) => { n.style.setProperty('--d', (i % 5) * 70 + 'ms'); io.observe(n); });
}

/* ── Hero decorative wall ──────────────────────────── */
function renderHeroWall() {
  const hw = $('#heroWall');
  const rows = 6, per = 4;
  for (let r = 0; r < rows; r++) {
    const row = el('div', 'hw-row' + (r % 2 ? ' offset' : ''));
    for (let c = 0; c < per; c++) {
      const isSlot = r === 1 && c === 2;
      const b = el(isSlot ? 'a' : 'span', 'hw-b' + (isSlot ? ' gap' : ''));
      if (isSlot) { b.href = '#join'; b.innerHTML = '<span>+ तुमची वीट</span>'; b.setAttribute('aria-label', 'तुमची वीट जोडा — Add your brick'); }
      b.style.setProperty('--d', (rows - r) * 120 + c * 60 + 'ms');
      row.appendChild(b);
    }
    hw.appendChild(row);
  }
}

/* ── Letters + lightbox ────────────────────────────── */
function renderLetters() {
  const wrap = $('#lettersEl');
  const lb = $('#lightbox');
  site.letters.forEach((l) => {
    const btn = el('button', 'letter');
    btn.type = 'button';
    btn.innerHTML = `<img src="assets/letters/${l.file}" alt="${l.nameEn} thank-you letter" loading="lazy"><span><b>${l.name}</b><small>${l.nameEn}</small></span>`;
    btn.addEventListener('click', () => {
      $('#lbImg').src = `assets/letters/${l.file}`;
      $('#lbImg').alt = `${l.nameEn} thank-you letter`;
      $('#lbCap').textContent = `${l.name} · ${l.nameEn}`;
      lb.showModal();
    });
    wrap.appendChild(btn);
  });
  lb.addEventListener('click', (e) => { if (e.target === lb || e.target.closest('.lb-close')) lb.close(); });
}

/* ── Join: form link, WhatsApp, graceful placeholder ─ */
function setupJoin() {
  const formBtn = $('#formBtn');
  if (site.formUrl) {
    formBtn.href = site.formUrl;
    formBtn.target = '_blank';
    formBtn.rel = 'noopener';
  } else {
    formBtn.addEventListener('click', (e) => {
      e.preventDefault();
      const t = $('#toast');
      t.hidden = false;
      clearTimeout(t._h);
      t._h = setTimeout(() => (t.hidden = true), 4000);
    });
  }
  if (site.whatsapp) {
    const wa = $('#waBtn');
    const msg = encodeURIComponent('नमस्कार! मला "एक वीट माझी" मध्ये सामील व्हायचे आहे.');
    wa.href = `https://wa.me/${site.whatsapp}?text=${msg}`;
    wa.hidden = false;
  }
}

renderStats();
renderCurrent();
renderHeroWall();
renderWall();
renderLetters();
setupJoin();
addEventListener('resize', () => requestAnimationFrame(renderWall));
