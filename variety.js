// Variety pack page: one box of every product, same per-box price as the 3-box bundle, with the free gift.
const VP_N = VARIETY.keys.length, VP_PRICE = 31.4767 * VP_N, VP_WAS = 34.99 * VP_N, VP_SUB = 0.9; // CAD; per-box numbers match the 3-box tier in product.js
const money = (n) => '$' + n.toFixed(2);
document.title = 'Variety Pack | Daily Strips';

document.getElementById('app').innerHTML = `
<div class="wrap pp">
  <div class="gal">
    <div class="slide-wrap"><div class="slide art vp-slide" style="--pg:${VARIETY.page}">
      <span class="pill">Variety pack · ${VP_N} boxes · ${VP_N * 30} strips</span>
      <h2>Can't pick?<br>Get all four.</h2>
      <span class="tagpill">Every Daily Strip in one set.</span>
      <div class="vp-boxes">${VARIETY.keys.map(k => `<div class="shadowed">${box3d(k, 96)}</div>`).join('')}</div>
    </div></div>
  </div>

  <form class="buy" id="buy">
    <div class="buy-tags" style="display:flex;gap:8px;flex-wrap:wrap"><span class="pill">Sugar-free</span><span class="pill dark"><b>Free gift</b> included</span></div>
    <h1>Variety pack</h1>
    <p class="lede">One box of every Daily Strip: Energy, Sleep, Health and Beauty. Find your favourite, or run them all: energy in the morning, your multi and beauty at lunch, sleep at night.</p>

    <div class="vp-list">${VARIETY.keys.map(k => `
      <a class="vp-item" href="${k}.html" style="--tc:${P[k].bg};--pg:${P[k].page}">
        <div class="vp-thumb">${boxFront(k)}</div>
        <div><b>${P[k].name}</b><small>${P[k].short}</small></div><span>30 strips</span>
      </a>`).join('')}</div>

    <div class="vp-price">
      <div><span class="big" id="vpBox"></span><small>/box</small> <s id="vpWas"></s></div>
      <div class="perday" id="vpTotal"></div>
      <small style="opacity:.6">(prices in CAD)</small>
    </div>

    <div class="giftbar"><div class="g tin">${tinArt()}</div><div><strong>Free gift included:</strong> ${VARIETY.gift}.</div></div>

    <label class="subsave"><input type="checkbox" id="sub" checked><span class="ck"></span><span><b>Subscribe &amp; Save 20%</b><small>Delivered when your supply runs out | Cancel anytime</small></span></label>

    <button class="btn cart-btn" type="submit">Add to cart →</button>
    <div class="trust"><span>🚚 Free and fast shipping</span><span>🛡️ 60-day money back</span><span>📦 Ships within 24 hrs</span><span>😊 Free returns</span></div>
  </form>
</div>`;

const price = () => VP_PRICE * (document.getElementById('sub').checked ? VP_SUB : 1);
function renderPrice() {
  const p = price();
  document.getElementById('vpBox').textContent = money(p / VP_N);
  const sub = document.getElementById('sub').checked;
  // subscribed price is unchanged; the crossed-out price puts the 20% back on
  document.getElementById('vpWas').textContent = money((sub ? p / 0.8 : VP_WAS) / VP_N);
  document.getElementById('vpTotal').textContent = money(p) + ' total for ' + VP_N + ' boxes';
}
document.getElementById('sub').onchange = renderPrice;
renderPrice();

document.getElementById('buy').onsubmit = (e) => {
  e.preventDefault();
  const sub = document.getElementById('sub').checked;
  Cart.add({ id: ['variety', sub].join('-'), key: 'variety', boxes: VP_N, sub, price: +price().toFixed(2) });
};
