// Shared cart drawer, saved in localStorage. Load after boxes.js.
// shortcut: no real checkout, the Checkout button is a placeholder until a store (e.g. Shopify) is connected
const FREE_SHIP = 40;
const Cart = {
  items: (() => { try { return JSON.parse(localStorage.getItem('daily-cart') || '[]').filter(i => P[i.key] || i.key === 'variety'); } catch { return []; } })(), // drops items saved under retired products
  save() { try { localStorage.setItem('daily-cart', JSON.stringify(this.items)); } catch {} this.render(); },
  add(item) {
    const same = this.items.find(i => i.id === item.id);
    same ? same.qty++ : this.items.push({ ...item, qty: 1 });
    this.save(); this.open();
  },
  qty(id, d) {
    const it = this.items.find(i => i.id === id);
    if (!it) return;
    it.qty += d;
    if (it.qty < 1) this.items = this.items.filter(i => i.id !== id);
    this.save();
  },
  total() { return this.items.reduce((s, i) => s + i.price * i.qty, 0); },
  count() { return this.items.reduce((s, i) => s + i.qty, 0); },
  open() { document.body.classList.add('cart-open'); document.getElementById('cart').focus(); },
  close() { document.body.classList.remove('cart-open'); },
  render() {
    const t = this.total(), left = Math.max(0, FREE_SHIP - t), n = this.count();
    document.querySelectorAll('.cart-count').forEach(e => { e.textContent = n; e.hidden = !n; });
    const chip = document.getElementById('cart-n'); if (chip) chip.textContent = n ? n + (n > 1 ? ' items' : ' item') : 'empty';
    document.getElementById('cart-body').innerHTML = this.items.length ? this.items.map((i, idx) => {
      const p = P[i.key] || VARIETY, name = i.key === 'variety' ? VARIETY.name : P[i.key].name + ' strips';
      return `<div class="ci" style="--pg:${p.page};--d:${idx * 60}ms">
        <div class="ci-img${i.key === 'variety' ? ' vp' : ''}">${i.key === 'variety' ? VARIETY.keys.map(k => boxFront(k)).join('') : boxFront(i.key)}</div>
        <div class="ci-info"><b>${name}</b><small>${i.boxes} box${i.boxes > 1 ? 'es' : ''} · ${i.boxes * 30} strips${i.sub ? ' · <span class="ci-sub">Subscribe &amp; save</span>' : ''}</small>
          <div class="ci-row"><div class="ci-q"><button type="button" aria-label="Remove one ${name}" onclick="Cart.qty('${i.id}',-1)">−</button><span aria-live="polite">${i.qty}</span><button type="button" aria-label="Add one ${name}" onclick="Cart.qty('${i.id}',1)">+</button></div>
          <b class="ci-price">$${(i.price * i.qty).toFixed(2)}</b></div></div>
      </div>`;
    }).join('') : `<div class="empty"><div class="empty-art">${logoSVG('brand', '#14102B', '')}</div><p><b>Your cart is feeling light.</b><br>Pick a strip for every part of your day.</p>
      <div class="empty-pills">${Object.keys(P).map(k => `<a href="${k}.html" style="--tc:${P[k].bg}">${P[k].name}</a>`).join('')}</div></div>`;
    const inCart = new Set(this.items.map(i => i.key));
    const ups = Object.keys(P).filter(k => !inCart.has(k)).slice(0, 3);
    document.getElementById('cart-up').innerHTML = this.items.length && ups.length ? `<p class="up-h">Complete your routine</p><div class="up-row">${ups.map(k => `<a class="up" href="${k}.html" style="--pg:${P[k].page};--tc:${P[k].bg}"><span class="up-img">${boxFront(k)}</span><b>${P[k].name}</b><small>${P[k].title}</small></a>`).join('')}</div>` : '';
    document.getElementById('cart-ship').innerHTML = left ? `You're <b>$${left.toFixed(2)}</b> away from <b>free shipping</b>` : 'You unlocked <b>free shipping</b>';
    document.getElementById('cart-bar').style.width = Math.min(100, t / FREE_SHIP * 100) + '%';
    document.querySelector('.cart-shipbox').classList.toggle('done', !left);
    document.getElementById('cart-total').textContent = '$' + t.toFixed(2);
    document.querySelector('.cart-foot').hidden = !this.items.length;
  }
};

document.body.insertAdjacentHTML('beforeend', `
<div class="cart-scrim" onclick="Cart.close()"></div>
<aside class="cart" id="cart" tabindex="-1" role="dialog" aria-modal="true" aria-label="Your cart">
  <div class="cart-head"><div><b>Your cart</b><span class="cart-chip" id="cart-n">empty</span></div><button type="button" class="mm-x" aria-label="Close cart" onclick="Cart.close()"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg></button></div>
  <div class="cart-shipbox"><div class="ship-ico" aria-hidden="true"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"><path d="M3 7h11v9H3zM14 10h4l3 3v3h-7z"/><circle cx="7" cy="17.5" r="1.8"/><circle cx="17" cy="17.5" r="1.8"/></svg></div><div class="ship-txt"><div id="cart-ship"></div><div class="cart-track"><div id="cart-bar"></div></div></div></div>
  <div class="cart-scroll"><div id="cart-body" class="cart-body"></div><div id="cart-up" class="cart-up"></div></div>
  <div class="cart-foot">
    <div class="cart-sum"><span>Subtotal <small>CAD</small></span><b id="cart-total">$0.00</b></div>
    <button type="button" class="btn checkout" onclick="document.getElementById('cart-note').hidden=false"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/></svg>Checkout</button>
    <p id="cart-note" class="note" hidden>Checkout isn't connected yet. Connect Shopify or Stripe to take payments.</p>
    <ul class="cart-perks"><li>60-day money back</li><li>Free shipping $40+</li><li>Vegan friendly</li></ul>
    <small>Taxes and shipping calculated at checkout</small>
  </div>
</aside>`);
document.querySelectorAll('[aria-label=Cart]').forEach(a => {
  a.insertAdjacentHTML('beforeend', '<span class="cart-count" hidden>0</span>');
  a.addEventListener('click', e => { e.preventDefault(); Cart.open(); });
});
document.addEventListener('keydown', e => { if (e.key === 'Escape') Cart.close(); });
Cart.render();
