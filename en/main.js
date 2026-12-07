const jobs = [
  { co: 'Chengshi Seeds', role: 'Brand Manager — Supply Chain & Commercial Operations', date: '2025.03 — 2026.06', items: [
    ['Sourcing & Suppliers', 'On-site visits to raw-material origins; verified quality, capacity and cost structure. Benchmarked competitor factories in person and ran supply and cost-risk assessments before committing to a product.'],
    ['Production & SOP', 'Owned the factory-side chain: packaging specification, sampling, trial runs, mass production supervision, and the production / QC SOPs that made the line repeatable. 4 products, 6+ SKUs to shelf.'],
    ['Logistics & Inventory', 'Inspected and set up warehousing, negotiated logistics partners, and built the inventory flow from production line to sales channel, including replenishment and delivery planning.'],
    ['Commercial Chain', 'Built pricing and revenue-forecast models from Python-crawled category and competitor data (SQL); defined sales strategy and issued requirements to the external sales and operations team.'],
    ['PR & Partnerships', 'Led partner meetings and press interviews, negotiated the film co-branding deal, and handled venue BD, film-crew liaison and public-facing communication risk control.'],
    ['Roadshow Operations', 'Floor director and host for a 10+ city co-branded roadshow: stock, materials, crew and venue sign-off across cities. 3000+ on-site audience, 5+ brand partners, offline-to-online traffic conversion.']
  ]},
  { co: 'ByteDance · Chongqing', role: 'Content Evaluation & Strategy (Douyin)', date: '2023.10 — 2024.12', items: [
    ['Platform Rules & Risk', 'Stress-tested platform rules, built PR-risk review and communication SOPs, and migrated 10+ rules into new standards — governance work that shaped how content reached the public.'],
    ['Strategy & Metrics', 'Co-built content evaluation models with algorithm teams across 50+ core categories: user interaction +27%, target-audience watch time +13%.'],
    ['Audience & Distribution', 'Segmented knowledge-service audiences from platform data and tuned content production and distribution by cohort preference.']
  ]},
  { co: 'Hualong News Group', role: 'Reporter / Intern', date: '2023.01 — 2023.03', items: [
    ['Field Reporting', 'On-site documentary reporting: 15+ pieces delivered from interview to publishable story, with facts checked at the source.'],
    ['Editorial Delivery', 'Full cycle from pitch to publication under daily deadlines, with multi-round editing and verification.']
  ]}
];
const chips = ['Sourcing','Supplier Audit','Cost & Risk','Production SOP','Quality Control','Packaging Dev','Warehousing','Logistics Setup','Inventory Flow','Pricing Model','Revenue Forecast','Channel Ops','Partner BD','PR & Media','Event Logistics','Roadshow Ops','Risk Control','Python / SQL','AI Workflow','Photography'];

// render jobs
const jw = document.getElementById('jobs');
jobs.forEach((j, i) => {
  const el = document.createElement('div');
  el.className = 'job rv' + (i === 0 ? ' open' : '');
  el.innerHTML = `<div class="job-head"><span class="idx mono">#0${i + 1}/03</span><h3>${j.co}</h3>
    <span class="role">${j.role}</span><span class="date mono">${j.date}</span><span class="plus">+</span></div>
    <div class="job-body"><div><ul>${j.items.map(([t, d]) => `<li><strong>${t}</strong>${d}</li>`).join('')}</ul></div></div>`;
  el.querySelector('.job-head').addEventListener('click', () => el.classList.toggle('open'));
  jw.appendChild(el);
});
document.getElementById('chips').innerHTML = chips.map((c, i) => `<span class="chip${i % 3 === 1 ? ' dark' : ''}">${c}</span>`).join('');

// marquee
const words = ['Supply Chain', 'Sourcing', 'Production SOP', 'Logistics & Inventory', 'PR & Partnerships', 'Go-to-Market', 'China Operations', 'Roadshow Ops'];
const unit = words.map((w, i) => `<span>${i % 2 ? `<i>${w}</i>` : w} ✦</span>`).join('');
document.getElementById('mq').innerHTML = unit + unit;

// binary line
const bin = document.getElementById('binary');
const rnd = () => Array.from({ length: 160 }, () => (Math.random() > .5 ? 1 : 0)).join(' ');
bin.textContent = rnd();
setInterval(() => { bin.textContent = rnd(); }, 1800);

// loader
const cnt = document.getElementById('count');
let n = 0;
const t = setInterval(() => {
  n += Math.ceil(Math.random() * 9);
  if (n >= 100) { n = 100; clearInterval(t);
    setTimeout(() => { document.getElementById('loader').classList.add('done'); document.body.classList.add('ready'); }, 250); }
  cnt.textContent = String(n).padStart(2, '0');
}, 45);

// reveal + counters
const countUp = el => {
  const to = +el.dataset.to, suf = el.dataset.suf || '', s = performance.now();
  const step = now => { const p = Math.min((now - s) / 1400, 1), e = 1 - Math.pow(1 - p, 3);
    el.textContent = Math.round(to * e) + suf; if (p < 1) requestAnimationFrame(step); };
  requestAnimationFrame(step);
};
const io = new IntersectionObserver(es => es.forEach(e => {
  if (!e.isIntersecting) return;
  e.target.classList.add('in');
  e.target.querySelectorAll('[data-to]').forEach(countUp);
  io.unobserve(e.target);
}), { threshold: .15 });
document.querySelectorAll('.rv').forEach(el => io.observe(el));

// cursor
const cur = document.getElementById('cursor');
let mx = 0, my = 0, cx = 0, cy = 0;
addEventListener('mousemove', e => { mx = e.clientX; my = e.clientY; });
(function loop() { cx += (mx - cx) * .18; cy += (my - cy) * .18;
  cur.style.left = cx + 'px'; cur.style.top = cy + 'px'; requestAnimationFrame(loop); })();
document.addEventListener('mouseover', e => cur.classList.toggle('big', !!e.target.closest('a,.job-head,.chip,.case-card')));

// tilt card
const card = document.getElementById('tilt');
card.addEventListener('mousemove', e => { const r = card.getBoundingClientRect();
  const x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
  card.style.transform = `perspective(900px) rotateY(${x * 12}deg) rotateX(${-y * 12}deg)`; });
card.addEventListener('mouseleave', () => { card.style.transform = ''; });
