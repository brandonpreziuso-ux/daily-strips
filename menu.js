// Full-page menu: one colour block per product (name, tagline, box), then reviews / how it works / account, then a big offer button.
// Slides in from the left. Load after boxes.js and cart.js.
(() => {
  const BLOCKS = [
    ...Object.keys(P).map(k => ({ k, href: k + '.html', name: P[k].name, tag: P[k].title, bg: P[k].side, ac: P[k].page, pic: P[k].page, art: boxFront(k) })),
    { k: 'variety', href: 'variety.html', name: 'Variety', tag: 'All four + a free tin', bg: '#14102B', ac: '#FFD93B', pic: VARIETY.page, art: VARIETY.keys.map(k => boxFront(k)).join('') }
  ];
  const here = location.pathname.split('/').pop() || 'index.html';
  const X = '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>';
  const BAG = document.querySelector('.bag-btn') ? document.querySelector('.bag-btn').innerHTML.replace(/<span class="cart-count".*$/, '') : '';
  const ARROW = '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';
  const row = (href, label, meta) => `<a class="mm-row" href="${href}"><b>${label}</b><span>${meta}</span></a>`;

  document.body.insertAdjacentHTML('beforeend', `
<div class="mm-scrim" data-mm-close></div>
<aside class="mm" id="mm" tabindex="-1" role="dialog" aria-modal="true" aria-label="Menu">
  <div class="mm-head">
    <button type="button" class="mm-x" aria-label="Close menu" data-mm-close>${X}</button>
    <a class="mm-logo" href="index.html" aria-label="Daily Strips home">${logoSVG('brand', '#14102B')}</a>
    <a class="icon-btn bag-btn" href="index.html#shop" aria-label="Cart" data-mm-cart>${BAG}<span class="cart-count" hidden>0</span></a>
  </div>
  <div class="mm-blocks" role="navigation" aria-label="Products">
    ${BLOCKS.map((b, i) => `<a class="mm-b${here === b.href ? ' on' : ''}" href="${b.href}" style="--bg:${b.bg};--ac:${b.ac};--pic:${b.pic};--i:${i}">
      <span class="mm-t"><b>${b.name}</b><small>Oral strips</small><em>${b.tag}</em></span>
      <span class="mm-pic${b.k === 'variety' ? ' vp' : ''}">${b.art}</span>
    </a>`).join('')}
  </div>
  <div class="mm-rows">
    ${row('shop.html', 'Shop all', '')}
    ${row('index.html#reviews', 'Reviews', '<i class="mm-stars" aria-label="5 stars">★★★★★</i>')}
    ${row('index.html#how', 'How it works', 'Peel · place · melt')}
    ${row('account.html', 'Account', 'Login / manage')}
  </div>
  <div class="mm-foot">
    <p class="mm-links"><a href="policies.html#shipping">Shipping</a><a href="policies.html#returns">Returns</a><a href="policies.html#contact">Contact</a></p>
    <a class="btn mm-cta" href="index.html#news">Get 15% off your first order ${ARROW}</a>
  </div>
</aside>`);

  const mm = document.getElementById('mm');
  const btns = document.querySelectorAll('.menu-btn');
  let last = null;
  const open = () => { last = document.activeElement; document.body.classList.add('mm-open'); btns.forEach(b => b.setAttribute('aria-expanded', 'true')); mm.focus(); };
  const close = () => { document.body.classList.remove('mm-open'); btns.forEach(b => b.setAttribute('aria-expanded', 'false')); if (last) last.focus(); };
  btns.forEach(b => b.addEventListener('click', open));
  mm.querySelectorAll('[data-mm-close]').forEach(b => b.addEventListener('click', close));
  document.querySelector('.mm-scrim').addEventListener('click', close);
  mm.querySelectorAll('a').forEach(a => a.addEventListener('click', () => { if (!a.hasAttribute('data-mm-cart')) close(); }));
  mm.querySelector('[data-mm-cart]').addEventListener('click', e => { e.preventDefault(); close(); Cart.open(); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && document.body.classList.contains('mm-open')) close(); });
  if (window.Cart) Cart.render();
})();
