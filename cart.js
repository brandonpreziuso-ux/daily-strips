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
    const t = this.total(), left = Math.max(0, FREE_SHIP - t);
    document.querySelectorAll('.cart-count').forEach(e => { e.textContent = this.count(); e.hidden = !this.count(); });
    document.getElementById('cart-body').innerHTML = this.items.length ? this.items.map(i => `
      <div class="ci">
        <div class="ci-img${i.key === 'variety' ? ' vp' : ''}" style="background:${(P[i.key] || VARIETY).page}">${i.key === 'variety' ? VARIETY.keys.map(k => boxFront(k)).join('') : boxFront(i.key)}</div>
        <div class="ci-info"><b>${i.key === 'variety' ? VARIETY.name : P[i.key].name + ' strips'}</b><small>${i.boxes} box${i.boxes > 1 ? 'es' : ''}${i.sub ? ' · Subscribe & save' : ''}</small>
          <div class="ci-q"><button aria-label="Remove one" onclick="Cart.qty('${i.id}',-1)">−</button><span>${i.qty}</span><button aria-label="Add one" onclick="Cart.qty('${i.id}',1)">+</button></div></div>
        <b>$${(i.price * i.qty).toFixed(2)}</b>
      </div>`).join('') : '<p class="empty">Your cart is empty.<br><a href="index.html#shop">Find your strip →</a></p>';
    document.getElementById('cart-ship').innerHTML = left ? `You're <b>$${left.toFixed(2)}</b> away from free shipping` : '🎉 You unlocked <b>free shipping</b>';
    document.getElementById('cart-bar').style.width = Math.min(100, t / FREE_SHIP * 100) + '%';
    document.getElementById('cart-total').textContent = '$' + t.toFixed(2);
  }
};

document.body.insertAdjacentHTML('beforeend', `
<div class="cart-scrim" onclick="Cart.close()"></div>
<aside class="cart" id="cart" tabindex="-1" role="dialog" aria-label="Your cart">
  <div class="cart-head"><b>Your cart</b><button aria-label="Close cart" onclick="Cart.close()">✕</button></div>
  <div class="cart-shipbox"><div id="cart-ship"></div><div class="cart-track"><div id="cart-bar"></div></div></div>
  <div id="cart-body" class="cart-body"></div>
  <div class="cart-foot"><div class="cart-sum"><span>Subtotal (CAD)</span><b id="cart-total">$0.00</b></div>
    <button class="btn" style="width:100%" onclick="document.getElementById('cart-note').hidden=false">Checkout →</button>
    <p id="cart-note" class="note" hidden style="margin-top:12px">Checkout isn't connected yet. Connect Shopify or Stripe to take payments.</p>
    <small>Taxes calculated at checkout · 60-day money-back guarantee</small></div>
</aside>`);
document.querySelectorAll('[aria-label=Cart]').forEach(a => {
  a.insertAdjacentHTML('beforeend', '<span class="cart-count" hidden>0</span>');
  a.addEventListener('click', e => { e.preventDefault(); Cart.open(); });
});
document.addEventListener('keydown', e => { if (e.key === 'Escape') Cart.close(); });
Cart.render();
