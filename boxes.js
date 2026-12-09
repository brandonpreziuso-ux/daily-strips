// Shared product data + 3D box markup for every page.
// shortcut: ingredients are placeholders, confirm exact formulas and doses with your manufacturer before launch
const P = {
  energy: { name:'Energy', title:'Energy in a flash', bg:'#FF5A1F', side:'#CF3B07', top:'#FFB800', ink:'#fff', page:'#FFDB94', short:'Caffeine · B12 · L-Theanine',
    desc:'A clean, fast lift without the crash or the can. Pop one before work, the gym or a long drive.',
   
    benefits:['Fast-acting lift','Smooth, no jitters','Zero sugar'],
    ingr:[['Caffeine','Natural energy to wake you up'],['L-Theanine','Smooths out the caffeine kick'],['Vitamin B12','Supports normal energy metabolism'],['Vitamin B6','Helps reduce tiredness'],['Niacin (B3)','Supports energy release from food'],['Panax Ginseng','A traditional energy botanical']] },
  sleep: { name:'Sleep', title:'Sleep, sorted', bg:'#2C18D2', side:'#1D0F97', top:'#AD85FF', ink:'#170B6F', page:'#D9C5FF', short:'Melatonin · Magnesium · L-Theanine',
    desc:'Calming ingredients to help you unwind and drift off. Take one 30 minutes before bed.',
   
    benefits:['Fall asleep easier','Wake up refreshed','Non-habit forming'],
    ingr:[['Melatonin','Supports your natural sleep cycle'],['Magnesium Glycinate','Helps muscles and mind relax'],['L-Theanine','Promotes calm and relaxation'],['GABA','A calming amino acid'],['Chamomile','A classic bedtime botanical'],['Vitamin B6','Supports normal nervous system function']] },
  health: { name:'Health', title:'Your daily basics', bg:'#00B3A4', side:'#00857A', top:'#C6FF3D', ink:'#fff', page:'#E1FFA1', short:'Vitamin D3 · B12 · C · Zinc',
    desc:'Your everyday multivitamin in one strip. No big pills, no water. Take one each morning.',
   
    benefits:['Daily essentials','Immune support','No big pills'],
    ingr:[['Vitamin D3','Supports bones and immunity'],['Vitamin C','Supports the immune system'],['Zinc','Supports normal immune function'],['Vitamin B12','Supports normal energy metabolism'],['Folate','Supports normal cell function'],['Vitamin A','Supports normal vision and skin']] },
  beauty: { name:'Beauty', title:'Glow from within', bg:'#FF4F8B', side:'#E61A62', top:'#FFB3CC', ink:'#fff', page:'#FFD2E1', short:'Biotin · Collagen · Vitamin C',
    desc:'Beauty support from within for hair, skin and nails. One strip a day, part of your routine.',
   
    benefits:['Hair, skin and nails','Daily glow ritual','Vegan friendly'],
    ingr:[['Biotin','Supports healthy hair and nails'],['Vitamin C','Supports normal collagen formation'],['Collagen Peptides','Popular for skin elasticity'],['Hyaluronic Acid','Popular for skin hydration'],['Glutathione','An antioxidant for skin glow'],['Vitamin E','An antioxidant vitamin']] }
};


// Your logo: set to a file next to the pages (e.g. 'logo.png') or a data: URI. Empty = text wordmark.
const BRAND_LOGO = '';
// 3D cartoon sticker wall: chunky outlined shapes with hard shadow, gloss, stitching and halftone, packed edge to edge (120 x 190 units)
const INK = '#14102B';
const f1 = n => n.toFixed(1);
const pol = (a, r, sy = 1) => f1(Math.cos(a) * r) + ' ' + f1(Math.sin(a) * r * sy);
function bumpy(n, r, bump, sy = 1, dy = 0) {
  let d = '';
  for (let i = 0; i < n; i++) {
    const a0 = i * 2 * Math.PI / n - Math.PI / 2, a1 = a0 + 2 * Math.PI / n;
    const p = (a, rr) => f1(Math.cos(a) * rr) + ' ' + f1(Math.sin(a) * rr * sy + dy);
    d += (i ? '' : 'M' + p(a0, r)) + ' Q' + p((a0 + a1) / 2, r * (1 + bump)) + ' ' + p(a1, r);
  }
  return d + 'Z';
}
const zig = (n, r1, r2) => Array.from({ length: n * 2 }, (_, i) => (i ? 'L' : 'M') + pol(i * Math.PI / n - Math.PI / 2, i % 2 ? r2 : r1)).join('') + 'Z';
const OL = 'stroke="' + INK + '" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round"';
const circ = (cx, cy, r, f) => '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="' + f + '" ' + OL + '/>';
// each shape: d = main outline (gets shadow, gloss, stitch, halftone); under/over = extra parts; face = [x, y, scale] or null
const SH = {
  cloud:   () => ({ d: bumpy(7, 9.5, .55, .78) }),
  star:    () => ({ d: zig(5, 14, 6.8), face: [0, 1.5, .8] }),
  burst:   () => ({ d: zig(10, 14, 9.5) }),
  sun:     () => ({ d: zig(12, 14.5, 10.5) }),
  bolt:    () => ({ d: 'M4 -14 L-9 2 H-1 L-4 14 L9 -3 H1 Z', face: null, hl: false }),
  heart:   () => ({ d: 'M0 11 C-17 0 -12 -13 0 -5 C12 -13 17 0 0 11Z', face: [0, -1, .8] }),
  balloon: () => ({ d: 'M0 -12 C9 -12 11 -3 9 3 C7 8 3 10 0 10 C-3 10 -7 8 -9 3 C-11 -3 -9 -12 0 -12Z', over: '<path d="M-2 10 L0 13 L2 10Z" fill="' + INK + '"/>', face: [0, -2, .8] }),
  rainbow: () => ({ d: 'M-14 6 A14 14 0 0 1 14 6 H5.5 A5.5 5.5 0 0 0 -5.5 6 Z', over: '<path d="M-11.2 6 A11.2 11.2 0 0 1 11.2 6" fill="none" stroke="#FFD93B" stroke-width="2.6"/><path d="M-8.3 6 A8.3 8.3 0 0 1 8.3 6" fill="none" stroke="#2E8BFF" stroke-width="2.6"/>', face: null, hl: false, stitch: false }),
  moon:    () => ({ d: 'M4 -12 A12 12 0 1 0 12 6 A10 10 0 0 1 4 -12Z', face: [-5, 1, .75] }),
  planet:  () => ({ d: 'M-10 0 A10 10 0 1 0 10 0 A10 10 0 1 0 -10 0Z', over: '<ellipse rx="16" ry="4.5" fill="none" stroke="' + INK + '" stroke-width="3.6" transform="rotate(-20)"/><ellipse rx="16" ry="4.5" fill="none" stroke="#7FE7FF" stroke-width="1.6" transform="rotate(-20)"/>' }),
  plant:   () => ({ d: 'M-8 2 H8 L6 14 H-6Z', under: '<path d="M0 3 Q-14 -2 -12 -14 Q-2 -12 0 3Z M0 3 Q14 -2 12 -14 Q2 -12 0 3Z M0 3 Q-3 -9 0 -17 Q3 -9 0 3Z" fill="#2DEC99" ' + OL + '/>', face: [0, 8, .55], hl: false }),
  carrot:  () => ({ d: 'M-8 -8 Q0 -11 8 -8 L1 15 Q0 16 -1 15Z', under: '<path d="M-3 -8 Q-7 -16 -2 -15 M0 -8 V-17 M3 -8 Q7 -16 2 -15" fill="none" stroke="' + INK + '" stroke-width="3.6" stroke-linecap="round"/><path d="M-3 -8 Q-7 -16 -2 -15 M0 -8 V-17 M3 -8 Q7 -16 2 -15" fill="none" stroke="#2DEC99" stroke-width="1.8" stroke-linecap="round"/>', face: [0, -2, .6], hl: false }),
  apple:   () => ({ d: 'M0 -7 Q-13 -13 -12 1 Q-10 13 0 11 Q10 13 12 1 Q13 -13 0 -7Z', over: '<path d="M0 -7 Q2 -14 8 -14 Q6 -8 0 -7Z" fill="#2DEC99" ' + OL + '/>', face: [0, 1, .8] }),
  shroom:  () => ({ d: 'M-14 2 Q-14 -13 0 -13 Q14 -13 14 2 Z', under: '<path d="M-5 0 H5 L6 12 Q0 14 -6 12Z" fill="#FFEFC7" ' + OL + '/>', over: circ(-6, -6, 2.2, '#fff') + circ(4, -8, 2.6, '#fff') + circ(9, -2, 1.6, '#fff'), face: [0, 7, .55] }),
  broccoli:() => ({ d: bumpy(6, 8, .6, .85, -3), under: '<path d="M-4 2 H4 L5 14 H-5Z" fill="#6EE859" ' + OL + '/>', face: [0, -3, .75] }),
  tomato:  () => ({ d: bumpy(8, 11, .12, .9), over: '<path d="' + zig(5, 6, 2.5) + '" fill="#2DEC99" ' + OL + ' transform="translate(0 -9)"/>', face: [0, 2, .8] }),
  leaf:    () => ({ d: 'M-12 10 Q-12 -12 12 -12 Q12 10 -12 10Z', over: '<path d="M-12 10 L5 -5" fill="none" ' + OL + '/>', face: null }),
  flower:  () => ({ d: bumpy(6, 8, 1.0), over: circ(0, 0, 5, '#FFD93B'), face: [0, 0, .55] }),
  daisy:   () => ({ d: bumpy(10, 9.5, .6), over: circ(0, 0, 4.5, '#FFD93B'), face: [0, 0, .5] }),
  tulip:   () => ({ d: 'M-9 -10 L-4.5 -5 L0 -12 L4.5 -5 L9 -10 Q11 7 0 7 Q-11 7 -9 -10Z', under: '<path d="M0 5 V16" stroke="' + INK + '" stroke-width="3.6" stroke-linecap="round"/><path d="M0 5 V16" stroke="#2DEC99" stroke-width="1.8" stroke-linecap="round"/>', face: [0, -1, .65] }),
  rose:    () => ({ d: bumpy(5, 10, .25), over: '<path d="M0 0 Q3 -3 0 -5 Q-6 -5 -6 1 Q-5 7 1 7 Q8 6 8 -1 Q7 -9 -1 -9" fill="none" ' + OL + '/>', face: null }),
  sparkle: () => ({ d: 'M0 -14 Q1.8 -1.8 14 0 Q1.8 1.8 0 14 Q-1.8 1.8 -14 0 Q-1.8 -1.8 0 -14Z', face: null, hl: false })
};
function tinyFace(s, mood) {
  const e = mood === 'sleep'
    ? '<path d="M' + f1(-3.6 * s) + ' ' + f1(-.6 * s) + ' q' + f1(1.3 * s) + ' ' + f1(1.3 * s) + ' ' + f1(2.6 * s) + ' 0 M' + f1(1 * s) + ' ' + f1(-.6 * s) + ' q' + f1(1.3 * s) + ' ' + f1(1.3 * s) + ' ' + f1(2.6 * s) + ' 0" fill="none" stroke="' + INK + '" stroke-width="1" stroke-linecap="round"/>'
    : '<ellipse cx="' + f1(-2.4 * s) + '" cy="' + f1(-1 * s) + '" rx="' + f1(1 * s) + '" ry="' + f1(1.5 * s) + '" fill="' + INK + '"/><ellipse cx="' + f1(2.4 * s) + '" cy="' + f1(-1 * s) + '" rx="' + f1(1 * s) + '" ry="' + f1(1.5 * s) + '" fill="' + INK + '"/>';
  const m = mood === 'grin'
    ? '<path d="M' + f1(-2.2 * s) + ' ' + f1(1.6 * s) + ' Q0 ' + f1(5 * s) + ' ' + f1(2.2 * s) + ' ' + f1(1.6 * s) + 'Z" fill="' + INK + '"/>'
    : '<path d="M' + f1(-1.4 * s) + ' ' + f1(1.8 * s) + ' q' + f1(1.4 * s) + ' ' + f1(1.4 * s) + ' ' + f1(2.8 * s) + ' 0" fill="none" stroke="' + INK + '" stroke-width=".9" stroke-linecap="round"/>';
  return e + m + '<ellipse cx="' + f1(-4.4 * s) + '" cy="' + f1(1.4 * s) + '" rx="' + f1(1.2 * s) + '" ry="' + f1(.7 * s) + '" fill="#FF6F91" opacity=".75"/><ellipse cx="' + f1(4.4 * s) + '" cy="' + f1(1.4 * s) + '" rx="' + f1(1.2 * s) + '" ry="' + f1(.7 * s) + '" fill="#FF6F91" opacity=".75"/>';
}
const THEMES = {
  energy: { bg: '#4BC4FB', speck: INK, seed: 7, shapes: ['sun', 'sun', 'cloud', 'cloud', 'rainbow', 'bolt', 'star', 'balloon', 'burst'], cols: ['#FFD93B', '#FFB800', '#FF7A1A', '#fff', '#FF3D7F', '#FFD93B', '#fff', '#2E8BFF'] },
  sleep:  { bg: '#170B79', speck: '#fff', seed: 11, shapes: ['moon', 'moon', 'star', 'star', 'star', 'cloud', 'planet', 'plant', 'sparkle'], cols: ['#FFE07A', '#FFD93B', '#AD85FF', '#7FE7FF', '#fff', '#8E6BFF', '#C77DFF', '#FF7AB8'] },
  health: { bg: '#00857A', speck: INK, seed: 23, shapes: ['carrot', 'apple', 'shroom', 'broccoli', 'tomato', 'leaf', 'carrot', 'apple'], cols: ['#FF8A1A', '#FF3D3D', '#2DEC99', '#C6FF3D', '#FFD93B', '#6EE859', '#FF5A5A', '#B8F836'] },
  mix:    { bg: '#6B4BFF', speck: INK, seed: 5, shapes: ['sun', 'cloud', 'moon', 'star', 'carrot', 'apple', 'flower', 'daisy', 'heart', 'bolt', 'rainbow', 'balloon'], cols: ['#FFD93B', '#FF4F8B', '#7FE7FF', '#fff', '#2DEC99', '#FF7A1A', '#AD85FF', '#C6FF3D'] },
  beauty: { bg: '#E61A62', speck: INK, seed: 31, shapes: ['flower', 'flower', 'daisy', 'daisy', 'tulip', 'rose', 'heart', 'sparkle', 'balloon'], cols: ['#FFB3CC', '#AD85FF', '#FFD93B', '#7FE7FF', '#FF4F8B', '#fff', '#FF7AB8', '#C77DFF'] }
};
const LIGHT = ['#fff', '#FFD93B', '#FFE07A', '#FFEFC7', '#C6FF3D', '#FFB3CC', '#7FE7FF', '#B8F836', '#FFB800'];
// shortcut: layout is seeded per product so every box renders the same art on each load
const stickerDefs = (id, speck) => '<defs><pattern id="' + id + 'sp" width="5" height="5" patternUnits="userSpaceOnUse"><circle cx="1" cy="1" r=".45" fill="' + speck + '" opacity=".45"/><circle cx="3.6" cy="3.3" r=".3" fill="' + speck + '" opacity=".35"/></pattern>'
    + '<pattern id="' + id + 'hw" width="2.6" height="2.6" patternUnits="userSpaceOnUse"><circle cx="1.3" cy="1.3" r=".55" fill="#fff"/></pattern>'
    + '<pattern id="' + id + 'hk" width="2.6" height="2.6" patternUnits="userSpaceOnUse"><circle cx="1.3" cy="1.3" r=".5" fill="' + INK + '"/></pattern></defs>';
function stickerItem(k, x, y, rnd, id) {
  const t = THEMES[k];
  let out = '';
    const sh = SH[t.shapes[Math.floor(rnd() * t.shapes.length)]](), fill = t.cols[Math.floor(rnd() * t.cols.length)];
    const s = (1.2 + rnd() * .45).toFixed(2), rot = Math.round((rnd() - .5) * 36), light = LIGHT.includes(fill);
    const tone = rnd() < .3 ? '<path d="' + sh.d + '" fill="url(#' + id + (light ? 'hk' : 'hw') + ')" opacity=".55"/>' : '';
    const stitch = sh.stitch === false ? '' : '<path d="' + sh.d + '" fill="none" stroke="' + (light ? INK : '#fff') + '" stroke-width=".6" stroke-dasharray="1.6 1.2" opacity=".8" transform="scale(.8)"/>';
    const gloss = sh.hl === false ? '' : '<path d="M-7 -3 Q-6 -7.5 -1.5 -8" fill="none" stroke="#fff" stroke-width="1.7" stroke-linecap="round" opacity=".9"/><circle cx="-7.6" cy=".2" r=".9" fill="#fff" opacity=".9"/>';
    const fc = sh.face === undefined ? [0, 0, .8] : sh.face;
    const mood = k === 'sleep' && rnd() < .6 ? 'sleep' : ['dots', 'dots', 'grin', 'sleep'][Math.floor(rnd() * 4)];
    out += '<g transform="translate(' + f1(x) + ' ' + f1(y) + ') rotate(' + rot + ') scale(' + s + ')">'
      + '<g transform="translate(1.7 1.9)" opacity=".95">' + (sh.under || '').replace(/fill="[^"]*"/g, 'fill="' + INK + '"') + '<path d="' + sh.d + '" fill="' + INK + '"/></g>'
      + (sh.under || '') + '<path d="' + sh.d + '" fill="' + fill + '" ' + OL + '/>' + tone + stitch + gloss + (sh.over || '')
      + (fc ? '<g transform="translate(' + fc[0] + ' ' + fc[1] + ')">' + tinyFace(fc[2], mood) + '</g>' : '') + '</g>';
  return out;
}
function doodleWall(k, id, W = 120, H = 190, y0 = 42) {
  const t = THEMES[k]; let n = t.seed; const rnd = () => (n = (n * 9301 + 49297) % 233280) / 233280;
  let out = stickerDefs(id, t.speck) + '<rect width="' + W + '" height="' + H + '" fill="' + t.bg + '"/><rect width="' + W + '" height="' + H + '" fill="url(#' + id + 'sp)"/>';
  for (let r = 0; r < Math.ceil((H - y0) / 21) + 1; r++) for (let c = 0; c < Math.ceil(W / 25) + 2; c++) {
    const x = c * 25 - 4 + (r % 2 ? 12.5 : 0) + (rnd() - .5) * 6, y = y0 + r * 21 + (rnd() - .5) * 5;
    out += stickerItem(k, x, y, rnd, id);
  }
  return out;
}
// same art as a CSS background (W x H art units, cropped to cover the element)
const stickerBg = (k, W, H) => "url('data:image/svg+xml," + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + W + ' ' + H + '" preserveAspectRatio="xMidYMid slice">' + doodleWall(k, 'bg' + k + W + 'x' + H, W, H, -6) + '</svg>').replace(/'/g, '%27') + "')";
const SCENES = { energy: id => doodleWall('energy', id), sleep: id => doodleWall('sleep', id), health: id => doodleWall('health', id), beauty: id => doodleWall('beauty', id) };

// daily wordmark + "d" icon: chunky soft serif, accent mark over the i (pink pill for the master brand, product mark in the lid colour)
const ACCENT = { brand: '#FF4F8B', energy: '#FFD93B', sleep: '#FFE07A', health: '#C6FF3D', beauty: '#fff' };
const LOGO_FONT = "Fraunces, 'Cooper Black', Georgia, serif";
function accentMark(k, x, y, s) {
  const c = ACCENT[k] || ACCENT.brand, tf = 'translate(' + f1(x) + ' ' + f1(y) + ') scale(' + (s / 10).toFixed(3) + ')';
  const d = {
    brand: '<rect x="-6" y="-2.6" width="12" height="5.2" rx="2.6" transform="rotate(-28)"/>',
    energy: '<path d="M1.8 -6 L-4 1 H-.6 L-1.8 6 L4 -1 H.6 Z"/>',
    sleep: '<path d="M1.5 -5.5 A5.5 5.5 0 1 0 5.5 2.5 A4.4 4.4 0 0 1 1.5 -5.5Z"/>',
    health: '<path d="M-1.5 -5 H1.5 V-1.5 H5 V1.5 H1.5 V5 H-1.5 V1.5 H-5 V-1.5 H-1.5Z"/>',
    beauty: '<path d="M0 -5.5 Q.8 -.8 5.5 0 Q.8 .8 0 5.5 Q-.8 .8 -5.5 0 Q-.8 -.8 0 -5.5Z"/>'
  }[k] || '';
  return '<g transform="' + tf + '" fill="' + c + '">' + d + '</g>';
}
// wordmark fragment: left x, baseline y, width w; sub = small caps line under it ('' for none)
function logoMark(k, x, y, w, color, sub) {
  const fs = w * .42;
  return '<text x="' + f1(x) + '" y="' + f1(y) + '" font-family="' + LOGO_FONT + '" font-weight="900" font-size="' + f1(fs) + '" fill="' + color + '" textLength="' + f1(w) + '" lengthAdjust="spacingAndGlyphs">da\u0131ly</text>'
    + accentMark(k, x + w * .565, y - fs * .74, fs * .34)
    + (sub ? '<text x="' + f1(x + w / 2) + '" y="' + f1(y + fs * .36) + '" text-anchor="middle" font-family="Poppins, sans-serif" font-weight="800" font-size="' + f1(fs * .17) + '" letter-spacing="' + f1(fs * .07) + '" fill="' + color + '">' + sub + '</text>' : '');
}
const logoSVG = (k = 'brand', color = 'currentColor', sub = 'STRIPS') => '<svg viewBox="0 0 100 ' + (sub ? 56 : 46) + '" role="img" aria-label="Daily Strips">' + logoMark(k, 4, 40, 92, color, sub) + '</svg>';
// "d" icon fragment centred on x, baseline y, font size s
const dIcon = (k, x, y, s, color) => '<text x="' + f1(x) + '" y="' + f1(y) + '" text-anchor="middle" font-family="' + LOGO_FONT + '" font-weight="900" font-size="' + f1(s) + '" fill="' + color + '">d</text>' + accentMark(k, x + s * .36, y - s * .74, s * .3);

// one individually sealed strip packet (sachet with the product's "daily" wordmark), 72 x 111 units
function packet(k) {
  const p = P[k], id = 'pk' + (gid++), seal = (y) => Array.from({ length: 32 }, (_, i) => 'M' + f1(3 + i * 2.1) + ' ' + y + ' v7').join(' ');
  return '<svg viewBox="0 0 72 111" preserveAspectRatio="none" aria-hidden="true"><defs><linearGradient id="' + id + '" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="' + p.bg + '"/><stop offset="1" stop-color="' + p.side + '"/></linearGradient></defs>'
    + '<rect x="1" y="1" width="70" height="109" rx="4" fill="url(#' + id + ')" stroke="' + INK + '" stroke-width="1.4"/>'
    + '<path d="' + seal(2) + ' ' + seal(102) + '" stroke="#fff" stroke-opacity=".35" stroke-width=".6"/><path d="M1 9.5 H71 M1 101.5 H71" stroke="#000" stroke-opacity=".25" stroke-width=".7"/>'
    + '<path d="M9 22 L14.5 14 L20 22Z" fill="' + (ACCENT[k] === '#fff' ? '#FFB3CC' : ACCENT[k]) + '"/><text x="14.5" y="28.5" text-anchor="middle" font-family="Poppins, sans-serif" font-weight="800" font-size="4.2" fill="#fff">PEEL HERE</text>'
    + '<path d="M58 20 Q58.6 23.4 62 24 Q58.6 24.6 58 28 Q57.4 24.6 54 24 Q57.4 23.4 58 20Z M14 84 Q14.4 86.6 17 87 Q14.4 87.4 14 90 Q13.6 87.4 11 87 Q13.6 86.6 14 84Z" fill="#fff" opacity=".85"/>'
    + '<circle cx="36" cy="58" r="24" fill="#fff" opacity=".12"/><g transform="rotate(-14 36 58)">' + logoMark(k, 7, 63, 58, '#fff', p.name.toUpperCase()) + '</g>'
    + '<path d="M1 30 L40 1 H56 L1 46Z" fill="#fff" opacity=".12"/></svg>';
}

// colored flip-top flap with the logo, 120 x 44 units
function flapArt(k) {
  const p = P[k];
  const logo = BRAND_LOGO
    ? `<image href="${BRAND_LOGO}" x="20" y="7" width="80" height="28" preserveAspectRatio="xMidYMid meet"/>`
    : logoMark(k, 30, 25, 60, '#fff', p.name.toUpperCase());
  return `<rect width="120" height="44" fill="${p.side}"/><circle cx="108" cy="6" r="16" fill="${p.bg}" opacity=".6"/><rect y="40" width="120" height="4" fill="${p.top}"/>${logo}`;
}

let gid = 0;
// doodle carton front: art behind, solid white sticker labels (with hard shadow) keep text readable; flap=false when the lid draws the flap itself
function boxFront(k, flap = true) {
  const p = P[k], id = 'vg' + (gid++);
  const sticker = (x, y, w, h) => `<rect x="${x + 1.6}" y="${y + 1.6}" width="${w}" height="${h}" rx="6" fill="#14102B"/><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="6" fill="#fff" stroke="#14102B" stroke-width="1.4"/>`;
  const bullets = p.benefits.map((t, i) => {
    const y = 110 + i * 9.5;
    return `<circle cx="13" cy="${y}" r="2.9" fill="${p.bg}" stroke="#14102B" stroke-width=".8"/><path d="M11.8 ${y} l.9 .9 l1.7 -1.8" stroke="#fff" stroke-width=".9" fill="none"/><text x="18.5" y="${y + 2.1}" font-size="6" font-weight="700" fill="#14102B" font-family="Poppins">${t}</text>`;
  }).join('');
  return `<svg viewBox="0 0 120 190" aria-hidden="true">${SCENES[k](id)}
${flap ? flapArt(k) : ''}
${sticker(5, 49, 86, 89)}
<text x="10" y="67" font-size="18" font-weight="900" fill="${p.side}" font-family="Poppins" textLength="${Math.min(p.name.length * 12.5, 76)}" lengthAdjust="spacingAndGlyphs">${p.name.toUpperCase()}</text>
<text x="10.5" y="78" font-size="7.5" font-weight="800" letter-spacing="1.6" fill="#14102B" font-family="Poppins">ORAL STRIPS</text>
<rect x="10" y="83" width="${p.title.length * 3.3 + 12}" height="11" rx="5.5" fill="${p.page}" stroke="#14102B" stroke-width="1"/><text x="16" y="90.8" font-size="5.8" font-weight="800" fill="#14102B" font-family="Poppins">${p.title.toUpperCase()}</text>
<line x1="10" x2="86" y1="100" y2="100" stroke="#14102B" stroke-width=".6" stroke-dasharray="1.5 1.5"/>
${bullets}
${sticker(5, 157, 108, 29)}
<text x="10" y="168" font-size="5.4" font-weight="600" fill="#14102B" font-family="Poppins">${p.short}</text>
<text x="10" y="180.5" font-size="6.4" font-weight="900" fill="${p.side}" font-family="Poppins">30 STRIPS</text><text x="108" y="180.5" text-anchor="end" font-size="5.2" fill="#14102B" font-family="Poppins">Dietary supplement</text></svg>`;
}

// size = front width in px; a real 3D carton with front, side and lid faces
function box3d(k, size = 150, cls = '') {
  const p = P[k];
  return `<div class="b3 ${cls}" style="--w:${size}px;--side:${p.side};--top:${p.side}">
  <div class="b3-f">${boxFront(k)}</div><div class="b3-s"><span>daily</span></div><div class="b3-t"></div></div>`;
}

// swap every text logo for the new wordmark
document.addEventListener('DOMContentLoaded', () => document.querySelectorAll('a.logo, .brand').forEach(el => { el.innerHTML = logoSVG('brand'); }));


// sticker pattern behind every page (replaces the plain beige), under a soft cream wash so it stays calm; content sits on cream panels in styles.css
// tile that repeats with no seams: grid spacing divides W x H exactly and edge stickers are drawn again on the opposite side
function stickerTile(k, W = 300, H = 210) {
  const t = THEMES[k], id = 'tl' + k; let n = t.seed; const rnd = () => (n = (n * 9301 + 49297) % 233280) / 233280;
  let out = stickerDefs(id, t.speck) + '<rect width="' + W + '" height="' + H + '" fill="' + t.bg + '"/><rect width="' + W + '" height="' + H + '" fill="url(#' + id + 'sp)"/>';
  for (let r = 0; r < H / 21; r++) for (let c = 0; c < W / 25; c++) {
    const x = c * 25 + (r % 2 ? 12.5 : 0) + (rnd() - .5) * 6, y = r * 21 + (rnd() - .5) * 5, item = stickerItem(k, 0, 0, rnd, id);
    for (const dx of [-W, 0, W]) for (const dy of [-H, 0, H]) {
      const X = x + dx, Y = y + dy;
      if (X > -28 && X < W + 28 && Y > -28 && Y < H + 28) out += '<g transform="translate(' + f1(X) + ' ' + f1(Y) + ')">' + item + '</g>';
    }
  }
  return "url('data:image/svg+xml," + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + W + ' ' + H + '">' + out + '</svg>').replace(/'/g, '%27') + "')";
}
// page background: the product's own theme on product pages, the mixed one elsewhere
document.addEventListener('DOMContentLoaded', () => {
  document.body.style.backgroundImage = 'linear-gradient(rgba(255,242,223,.42), rgba(255,242,223,.42)), ' + stickerTile(P[window.PRODUCT] ? window.PRODUCT : 'mix');
});
