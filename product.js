// Product page: renders everything into #app. Loaded by energy.html, sleep.html, health.html, beauty.html and product.html.
// each product has its own page (energy.html etc.) that sets window.PRODUCT; product.html#key still works for old links
const q = window.PRODUCT || location.hash.slice(1);
if (!window.PRODUCT) addEventListener('hashchange', () => location.reload());
const key = P[q] ? q : 'energy';
const p = P[key];
document.title = `${p.name} Strips | Daily Strips`;
document.body.style.cssText = `--c:${p.bg};--soft:${p.page};--top:${p.top}`;

function heroFloats() {
  return [[-4, 30, 120, -12], [80, 26, 110, 14], [-2, 72, 100, 10], [82, 70, 120, -8]].map(([x, y, sz, r], j) => {
    let n = 41 + j * 13; const rnd = () => (n = (n * 9301 + 49297) % 233280) / 233280, id = 'hf' + j;
    return '<div class="hfl" style="left:' + x + '%;top:' + y + '%;width:' + sz + 'px;height:' + sz + 'px;transform:rotate(' + r + 'deg)"><svg viewBox="-20 -20 40 40">' + stickerDefs(id, INK) + stickerItem(key, 0, 0, rnd, id) + '</svg></div>';
  }).join('');
}
const COPY = {
  energy: { head:'Fast energy.<br>Zero cans.', tag:'Skip the coffee run.', lede:'Energy, minus the can.', how:'Easier than a can.', chips:['⚡ Fast-acting','✦ No jitters','◎ Zero sugar','✕ No water needed'],
    bul:['Get through the 3pm slump without another coffee','Smooth focus, no crash or jitters','Caffeine + L-Theanine, a classic smooth-energy pair','Melts on your tongue in seconds, no water'],
    who:['Early starts and long shifts','Students and late study nights','Pre-workout without the sugar','Anyone over chugging cans'] },
  sleep:  { head:'Deep sleep.<br>Zero pills.', tag:'Lights out, faster.', lede:'Sleep support, minus the pills.', chips:['☾ Fall asleep easier','✦ Wake up fresh','◎ Non-habit forming','✕ No water needed'],
    bul:['Fall asleep easier, without lying there scrolling','Wake up feeling fresh, not groggy','Melatonin + L-theanine for your natural wind-down','Melts in seconds, no glass of water at 11pm'],
    who:['Racing minds at bedtime','Travel and jet lag','Shift workers','Anyone who hates swallowing pills'] },
  health: { head:'Daily vitamins.<br>Zero pills.', tag:'Your multi, simplified.', lede:'Your daily multivitamin, minus the big pills.', chips:['✚ Daily essentials','✦ Immune support','◎ No big pills','✕ No water needed'],
    bul:['Cover your daily basics in 3 seconds','Support your immune system all year','D3, B12, C and zinc in one strip','No horse pills, no aftertaste, no water'],
    who:['Busy people who forget vitamins','Anyone who gags on big pills','Desk, gym and travel bags','Building a simple daily habit'] },
  beauty: { head:'Glow up.<br>Zero gummies.', tag:'Beauty from within.', lede:'Beauty support, minus the sugar.', chips:['✦ Hair, skin, nails','◎ Daily ritual','❀ Vegan friendly','✕ No water needed'],
    bul:['Support hair, skin and nails from within','A 3-second glow ritual you will actually keep','Biotin, zinc and vitamin C in one strip','Zero sugar, unlike most beauty gummies'],
    who:['Hair, skin and nail goals','Swapping sugary gummies','Simple morning routines','Anyone who forgets capsules'] }
}[key];

// Subscribe & Save: the subscribed price stays exactly what the page showed before;
// the crossed-out "before" price is that price + 20% back on (price / 0.8). One-time = SUP price.
const SUB = [31.49, 59.38, 84.99];
const before = (t) => Math.round(t / 0.8 * 100) / 100;
// supply options: boxes, price, compare-at
const SUP = [
  // CAD one-time totals; with Subscribe & Save (on by default) 3 boxes shows ~$85.
  // 2 boxes per-box sits close to 3 boxes per-box, so the bigger bundle wins
  { n:1, price:34.99, was:null, badge:'' },
  { n:2, price:65.98, was:69.98, badge:'' },
  { n:3, price:94.43, was:104.97, badge:'BEST VALUE', gift:true }
];
const deco = (x, y, s, c, d) => `<svg class="deco" style="left:${x}%;top:${y}%;width:${s}px;animation-delay:${d}s" viewBox="0 0 20 20" aria-hidden="true"><path d="M10 0 L12.5 7.5 L20 10 L12.5 12.5 L10 20 L7.5 12.5 L0 10 L7.5 7.5 Z" fill="${c}"/></svg>`;
const bub = (x, y, s, c, d) => `<div class="deco" style="left:${x}%;top:${y}%;width:${s}px;height:${s}px;border-radius:50%;background:${c};animation-delay:${d}s"></div>`;

document.getElementById('app').innerHTML = `
<div class="wrap pp">
  <div class="gal">
    <div class="slide-wrap">
      <button class="arrow l" aria-label="Previous image" data-go="-1">‹</button>
      <button class="arrow r" aria-label="Next image" data-go="1">›</button>
      <div class="slides" id="slides">
        <div class="slide art hero-shot" style="--pg:${p.page};--pc:${p.bg};--pt:${p.top}">
          <div class="hs-rays" aria-hidden="true"></div>${heroFloats()}
          <div class="hs-logo" aria-hidden="true">${logoSVG(key, p.bg, p.name.toUpperCase())}</div>
          <div class="hs-stage">
            <div class="hs-packs" aria-hidden="true">${[-1, 0, 1].map(o => `<div class="hs-pk" style="--o:${o}">${packet(key)}</div>`).join('')}</div>
            <div class="shadowed" id="heroBox">${box3d(key, 190)}</div>
          </div>
          <span class="hs-call c2"><b>30</b><br>strips</span>
          <span class="hs-call c3"><b>0g</b><br>sugar</span>
          <div class="hs-rate"><span class="stars">★★★★★</span> 4.8/5</div>
        </div>
        <div class="slide" style="background:${p.page}">
          <span class="pill">What's inside</span>
          <h2>Simple ingredients.<br>Nothing weird.</h2>
          <div class="ing-grid">${p.ingr.map(([n, d]) => `<div><b>${n}</b>${d}</div>`).join('')}</div>
        </div>
        <div class="slide" style="background:${p.top}">
          <span class="pill">How to use</span>
          <h2>Three seconds.<br>Zero water.</h2>
          <div class="step-list"><div><span>1</span>Peel one strip from the pack</div><div><span>2</span>Place it on your tongue</div><div><span>3</span>Let it melt. That's it.</div></div>
        </div>
        <div class="slide" style="background:#fff">
          <span class="pill">Strip vs pill</span>
          <h2>Less waiting.<br>Less hassle.</h2>
          <div class="step-list"><div><span>✓</span>Melts in under 30 seconds</div><div><span>✓</span>No water, no swallowing</div><div><span>✓</span>Starts absorbing in your mouth*</div></div>
        </div>
        <div class="slide" style="background:${p.page}">
          <div class="label-back">
            <b class="lb-name">Daily Strips ${p.name}</b>
            <div class="lb-h"><span>Medicinal ingredients</span><span>Per strip</span></div>
            ${p.ingr.map(([n, , d]) => `<div class="lb-row"><span>${n}</span><span>${d}</span></div>`).join('')}
            <p><b>Non-medicinal ingredients:</b> pullulan (plant-based film), natural flavour, plant-based sweetener.</p>
            <p><b>Directions:</b> ${p.dir}</p>
            <p class="lb-foot">30 strips · 0g sugar · Vegan</p>
          </div>
          <small class="lb-note">Formula in final testing. Doses may change before launch.</small>
        </div>
      </div>
    </div>
    <div class="thumbs" id="dots">${['The box', 'Ingredients', 'How to use', 'Vs pills', 'Label'].map((t, i) => `<button type="button" data-i="${i}">${t}</button>`).join('')}</div>
  </div>

  <form class="buy" id="buy">
    <div class="buy-tags" style="display:flex;gap:8px;flex-wrap:wrap"><span class="pill">Sugar-free</span><span class="pill dark"><b>Free gift</b> with 3 boxes</span></div>
    <div class="plogo">${logoSVG(key, p.bg, p.name.toUpperCase())}</div>
    <h1>${COPY.head}</h1>
    <a class="rating" href="index.html#reviews"><span class="stars" aria-hidden="true">★★★★★</span><b>4.8/5</b><span>Rated by happy customers</span></a>
    <p class="lede"><b>${p.name} strips.</b> ${COPY.lede}</p>
    <ul class="bul">${COPY.bul.map(b => `<li>${b}</li>`).join('')}</ul>

    <div class="lbl">Choose your supply: <small style="font-weight:600;opacity:.6">(prices in CAD)</small></div>
    <div class="supply" id="supply"></div>

    <div class="giftbar"><div class="g tin">${tinArt()}</div><div><strong>Free gift included</strong> with 3 boxes: ${GIFT}.</div></div>

    <label class="subsave"><input type="checkbox" id="sub" checked><span class="ck"></span><span><b>Subscribe &amp; Save 20%</b><small>Delivered when your supply runs out | Cancel anytime</small></span></label>

    <button class="btn cart-btn" type="submit" id="mainBtn">Add to cart →</button>
    <p class="shiptoday" id="shiptoday"></p>
    <div class="risk"><b>🛡️ 60-day money-back guarantee</b>Try it for 60 days. Not loving it? Full refund on your first order, even if the box is opened.</div>
    <div class="trust"><span>🚚 Free and fast shipping</span><span>🛡️ 60-day money back</span><span>📦 Ships within 24 hrs</span><span>😊 Free returns</span></div>
    <div class="faq pfaq">
    <details><summary>When should I take ${p.name} strips?</summary><p>${key === 'sleep' ? 'About 30 minutes before bed.' : key === 'health' ? 'Once a day, ideally in the morning.' : key === 'beauty' ? 'Once a day, any time. Consistency matters most.' : 'Whenever you need it, up to the daily limit on the box.'}</p></details>
    <details><summary>How many can I take per day?</summary><p>Follow the directions on the box. [Confirm daily limit with your manufacturer.]</p></details>
    <details><summary>Can I combine with other Daily Strips?</summary><p>Many people pair Energy in the morning with Sleep at night. Check with your doctor if you take other supplements or medications.</p></details>
    <details><summary>What if I don't love it?</summary><p>You're covered by our 60-day money-back guarantee.</p></details>
    </div>
  </form>
</div>

<section id="reviews" style="padding-top:20px">
  <div class="wrap">
    <span class="pill">Reviews</span>
    <h2>Real people. Real routines.</h2>
    <p class="sub">Placeholder reviews. Swap in real customer reviews after launch.</p>
    <div class="grid">${['Does it actually work?', 'What does it taste like?', 'Is it worth the price?'].map(o => `
      <div class="review prev"><div class="av" aria-hidden="true"></div><div class="stars">★★★★★</div><p>"[Real customer review that answers: ${o}]"</p><p><b>Customer name</b> · Verified buyer</p></div>`).join('')}</div>
  </div>
</section>

<section style="padding-top:0">
  <div class="wrap edu">
    <span class="pill">How it works</span>
    <h2>${COPY.how || 'Easier than a pill.'}</h2>
    <p class="sub">A thin film that dissolves on your tongue, so you skip the pill and the water.</p>
    <div class="step-list edu-steps"><div><span>1</span><p><b>Peel</b>One strip from the wallet-sized pack.</p></div><div><span>2</span><p><b>Place</b>On your tongue. No water, no chewing.</p></div><div><span>3</span><p><b>Melt</b>Gone in under 30 seconds. Ingredients start absorbing in your mouth.*</p></div></div>

    <h3 class="edu-h">What's inside</h3>
    <div class="ing-grid">${p.ingr.map(([n, d]) => `<div><b>${n}</b><span>${d}</span></div>`).join('')}</div>

    <div class="edu-two">
      <div><h3 class="edu-h">Made for</h3><ul class="bul">${COPY.who.map(w => `<li>${w}</li>`).join('')}</ul></div>
      <div><h3 class="edu-h">Strips vs the rest</h3>
        <table class="compare" style="margin:0">
          <tr><th></th><th>Strips</th><th>Pills</th><th>Gummies</th></tr>
          <tr><td>No water needed</td><td class="yes">✔</td><td class="no">✘</td><td class="yes">✔</td></tr>
          <tr><td>Sugar-free</td><td class="yes">✔</td><td class="yes">✔</td><td class="no">✘</td></tr>
          <tr><td>Fits in a wallet</td><td class="yes">✔</td><td class="no">✘</td><td class="no">✘</td></tr>
          <tr><td>Starts in your mouth*</td><td class="yes">✔</td><td class="no">✘</td><td class="no">✘</td></tr>
        </table></div>
    </div>

    <div class="faq" style="margin-top:20px">
      <h3 class="edu-h">More questions</h3>
      <details><summary>How fast does a strip melt?</summary><p>Usually in under 30 seconds on your tongue.</p></details>
      <details><summary>What does it taste like?</summary><p>Each formula is flavoured and sweetened to cover the natural bitterness of its active ingredients. [Name the flavour of ${p.name} strips.]</p></details>
      <details><summary>Is it vegan and sugar-free?</summary><p>Every strip is sugar-free. [Confirm vegan status of each formula with your manufacturer.]</p></details>
      <details><summary>How long does a box last?</summary><p>Each box has 30 strips, about a month at one a day.</p></details>
    </div>
    <p class="ben-note">*Based on published reviews of oral thin-film delivery in general, not studies of Daily Strips. Results vary by ingredient and person.</p>
  </div>
</section>

<section style="padding-top:0">
  <div class="wrap">
    <h2>Complete the lineup</h2>
    <p class="sub">Bundle all 4 and save 20%.</p>
    <div class="grid">${Object.keys(P).filter(k => k !== key).map(k => `
      <a class="pcard" href="${k}.html" style="--pg:${P[k].page};--tc:${P[k].bg}">
        <div class="shadowed">${box3d(k, 100)}</div><h3>${P[k].name}</h3><p>${P[k].short}</p>
        <span class="btn">Shop ${P[k].name} →</span></a>`).join('')}</div>
  </div>
</section>`;

// carousel
let cur = 0;
const show = (i) => {
  const n = document.getElementById('slides').children.length;
  cur = (i + n) % n;
  document.getElementById('slides').style.transform = `translateX(-${cur * 100}%)`;
  document.querySelectorAll('#dots button').forEach((b, j) => b.classList.toggle('on', j === cur));
};
document.querySelectorAll('[data-go]').forEach(b => b.onclick = () => show(cur + +b.dataset.go));
document.querySelectorAll('#dots button').forEach(b => b.onclick = () => show(+b.dataset.i));
show(0);

// supply cards, re-priced when Subscribe & Save is toggled
const money = (n) => '$' + n.toFixed(2);
const thumb = (n) => `<div class="thumb">${Array(n).fill(boxFront(key)).join('')}</div>`;
let picked = 2;
function renderSupply() {
  document.getElementById('supply').innerHTML = SUP.map((s, i) => {
    const sub = document.getElementById('sub').checked;
    const price = sub ? SUB[i] : s.price;
    const was = sub ? before(SUB[i]) : s.was;
    return `<label class="sup" style="--g1:#fff;--g2:${p.page}">${s.badge ? `<span class="badge ${s.gift ? 'dark' : ''}">${s.badge}</span>` : ''}
      <input type="radio" name="supply" value="${i}" ${i === picked ? 'checked' : ''}>
      ${thumb(s.n)}<b>${s.n} month${s.n > 1 ? 's' : ''}</b><small>${s.n} box${s.n > 1 ? 'es' : ''} · ${s.n * 30} strips</small>
      <div class="price">${money(price / s.n)}<small>/box</small></div><s>${was ? money(was / s.n) : ''}</s>
      <div class="perday">${money(price)} total${sub ? '<em>20% off</em>' : ''}</div>${s.gift ? '<span class="gift">+ Free gift</span>' : ''}</label>`;
  }).join('');
  document.querySelectorAll('[name=supply]').forEach(r => r.onchange = () => picked = +r.value);
}
document.getElementById('sub').onchange = renderSupply;
renderSupply();

// sticky bar summary
const stickyInfo = () => {
  const s = SUP[picked], t = document.getElementById('sub').checked ? SUB[picked] : s.price;
  document.getElementById('stickyImg').innerHTML = boxFront(key) + `<div><b>${p.name} strips</b><small style="display:block">${s.n} box${s.n > 1 ? 'es' : ''} · $${t.toFixed(2)}</small></div>`;
};
document.getElementById('supply').addEventListener('change', stickyInfo);
document.getElementById('sub').addEventListener('change', stickyInfo);
stickyInfo();

document.getElementById('buy').onsubmit = (e) => {
  e.preventDefault();
  const s = SUP[picked], sub = document.getElementById('sub').checked;
  Cart.add({ id: [key, s.n, sub].join('-'), key, boxes: s.n, sub, price: sub ? SUB[picked] : s.price });
};

// sticky add-to-cart bar once the main button scrolls away
new IntersectionObserver(([en]) => {
  const st = document.getElementById('sticky');
  st.classList.toggle('show', !en.isIntersecting && en.boundingClientRect.top < 0);
  st.setAttribute('aria-hidden', !st.classList.contains('show'));
}).observe(document.getElementById('mainBtn'));

// shortcut: assumes a 2pm local cutoff Mon-Fri, set this to your warehouse's real cutoff and timezone
function shipToday() {
  const now = new Date(), cut = new Date(now); cut.setHours(14, 0, 0, 0);
  const day = now.getDay(), el = document.getElementById('shiptoday');
  if (day === 0 || day === 6 || now >= cut && day === 5) { el.innerHTML = '📦 Order now, ships <b>Monday</b>'; return; }
  if (now >= cut) { el.innerHTML = '📦 Order now, ships <b>tomorrow</b>'; return; }
  const m = Math.floor((cut - now) / 60000);
  el.innerHTML = `📦 Order within <b>${Math.floor(m / 60)}h ${m % 60}m</b> to ship today`;
}
shipToday(); setInterval(shipToday, 30000);
