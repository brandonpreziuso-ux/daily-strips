// Shared product data + 3D box markup for every page.
// shortcut: ingredients are placeholders, confirm exact formulas and doses with your manufacturer before launch
const P = {
  energy: { name:'Energy', title:'Energy in a flash', bg:'#FF5A1F', side:'#CF3B07', top:'#FFB800', ink:'#fff', page:'#FFDB94', short:'Caffeine · B12 · L-Theanine',
    desc:'A clean, fast lift without the crash or the can. Pop one before work, the gym or a long drive.',

    dir:'Adults: place 1 strip on the tongue and let it dissolve. Take 1 to 2 strips a day.',
    benefits:['Fast-acting lift','Smooth, no jitters','Zero sugar'],
    ingr:[['Caffeine','Natural energy to wake you up','50 mg'],['L-Theanine','Smooths out the caffeine kick','50 mg'],['Vitamin B12','Supports normal energy metabolism','500 mcg']] },
  sleep: { name:'Sleep', title:'Sleep, sorted', bg:'#2C18D2', side:'#1D0F97', top:'#AD85FF', ink:'#170B6F', page:'#D9C5FF', short:'Melatonin · L-Theanine · B6',
    desc:'Calming ingredients to help you unwind and drift off. Take one 30 minutes before bed.',

    dir:'Adults: place 1 strip on the tongue 30 minutes before bed and let it dissolve.',
    benefits:['Fall asleep easier','Wake up refreshed','Non-habit forming'],
    ingr:[['Melatonin','Supports your natural sleep cycle','1 mg'],['L-Theanine','Promotes calm and relaxation','50 mg'],['Vitamin B6','Supports normal nervous system function','1 mg']] },
  health: { name:'Health', title:'Your daily basics', bg:'#00B3A4', side:'#00857A', top:'#C6FF3D', ink:'#fff', page:'#E1FFA1', short:'Vitamin D3 · K2 · C · Zinc',
    desc:'Your everyday multivitamin in one strip. No big pills, no water. Take one each morning.',

    dir:'Adults: place 1 strip on the tongue once a day and let it dissolve.',
    benefits:['Daily essentials','Immune support','No big pills'],
    ingr:[['Vitamin D3','Supports bones and immunity','25 mcg (1000 IU)'],['Vitamin C','Supports the immune system','30 mg'],['Zinc','Supports normal immune function','5 mg'],['Vitamin B12','Supports normal energy metabolism','500 mcg'],['Folate','Supports normal cell function','200 mcg'],['Vitamin K2','Works with D3 for healthy bones','50 mcg'],['Selenium','An antioxidant mineral for immune health','50 mcg']] },
  beauty: { name:'Beauty', title:'Glow from within', bg:'#FF4F8B', side:'#E61A62', top:'#FFB3CC', ink:'#fff', page:'#FFD2E1', short:'Biotin · Zinc · Vitamin C',
    desc:'Beauty support from within for hair, skin and nails. One strip a day, part of your routine.',

    dir:'Adults: place 1 strip on the tongue once a day and let it dissolve.',
    benefits:['Hair, skin and nails','Daily glow ritual','Vegan friendly'],
    ingr:[['Biotin','Supports healthy hair and nails','5000 mcg'],['Zinc','Supports normal skin, hair and nails','5 mg'],['Vitamin C','Supports your body\'s own collagen formation','30 mg'],['Vitamin E','An antioxidant vitamin','10 mg'],['Selenium','Supports normal hair and nails','50 mcg']] }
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

// daily wordmark + "d" icon: exact outlines of the final logo (Fraunces soft 700 + DM Sans "STRIPS"), so it looks the same with or without the fonts.
// The dot on the i is the product icon: stacked strips for the brand, yellow bolt, moonlight moon, light green cross, sparkle pair.
const ACCENT = { brand: '#FF4F8B', energy: '#FFD21F', sleep: '#FFF4CC', health: '#B6F5A0', beauty: '#fff' };
const LOGO_FONT = "Fraunces, 'Cooper Black', Georgia, serif";
const LOGO = {"w": 220.9, "icx": 124.5, "xh": 48.2, "word": "M37.2 -9.8 36.4 -10.1V-58.5Q36.4 -60.5 35.9 -61.2Q35.4 -62 34.5 -62.4L33.1 -62.7Q32.1 -63.2 31.5 -64Q30.9 -64.7 30.9 -65.9Q30.9 -67.2 31.7 -68.2Q32.5 -69.1 34.4 -69.8L43.4 -73.3Q45.6 -74.1 47 -74.5Q48.4 -74.9 49.8 -74.9Q51.5 -74.9 52.4 -73.8Q53.3 -72.7 53.3 -71V-12.2Q53.3 -10 53.7 -9.1Q54.1 -8.2 54.9 -7.8L55.9 -7.3Q57 -6.6 57.6 -5.7Q58.1 -4.9 58.1 -3.6Q58.1 -1.9 57.1 -1Q56.1 0 54.2 0H44.7Q41.6 0 39.4 -2.1Q37.2 -4.2 37.2 -7.1ZM2.6 -21.8Q2.6 -29.8 5.6 -35.6Q8.7 -41.4 14 -44.5Q19.4 -47.7 26.1 -47.7Q31.9 -47.7 36.2 -45Q40.6 -42.4 43.5 -37.3L39 -31.6Q37.1 -35.5 34.6 -37.1Q32.2 -38.7 29.4 -38.7Q26.7 -38.7 24.6 -37Q22.5 -35.2 21.3 -31.9Q20.1 -28.6 20.1 -23.8Q20.1 -18.8 21.3 -15.5Q22.6 -12.2 24.8 -10.6Q27 -9 29.8 -9Q32.8 -9 35.3 -10.8Q37.7 -12.6 39.6 -16.3L42.5 -12.6Q38.6 -6.2 33.5 -2.5Q28.5 1.2 22.1 1.2Q16.4 1.2 12 -1.7Q7.6 -4.6 5.1 -9.8Q2.6 -15 2.6 -21.8ZM89 -7.4V-8.8L87.5 -9.3V-36Q87.5 -38.5 86.2 -39.9Q84.9 -41.3 82.5 -41.3Q80.6 -41.3 79.4 -40.5Q78.2 -39.6 78.2 -38.2V-35.4Q78.2 -31.8 75.9 -29.9Q73.6 -28 69.3 -28Q65.5 -28 63.7 -29.7Q61.8 -31.4 61.8 -34.3Q61.8 -37.5 64.6 -40.6Q67.4 -43.7 72.9 -45.7Q78.5 -47.6 86.7 -47.6Q95.6 -47.6 100 -43.9Q104.3 -40.2 104.3 -33.9V-11.5Q104.3 -10.7 104.7 -10.1Q105.2 -9.4 106.2 -9.4Q106.8 -9.4 107.2 -9.6Q107.6 -9.8 107.9 -10Q108.1 -10.2 108.4 -10.4Q108.7 -10.6 109.1 -10.6Q110.2 -10.6 110.8 -9.8Q111.4 -9 111.4 -7.8Q111.4 -5.6 110 -3.6Q108.6 -1.5 106.1 -0.1Q103.6 1.2 100.2 1.2Q95.4 1.2 92.2 -1.2Q89 -3.6 89 -7.4ZM60 -10.5Q60 -17.2 65.8 -21.1Q71.7 -25 81.5 -25Q84.2 -25 86.5 -24.6Q88.8 -24.3 90.3 -23.6L88.7 -18.5Q87.4 -19.1 86.1 -19.4Q84.8 -19.7 83.3 -19.7Q80.4 -19.7 78.7 -18.1Q77 -16.5 77 -13.8Q77 -11.1 78.6 -9.6Q80.2 -8.1 82.7 -8.1Q84.8 -8.1 86.6 -9Q88.4 -9.9 89.4 -11.3L90.6 -6.3Q88.2 -2.7 83.7 -0.7Q79.3 1.2 74.2 1.2Q67.7 1.2 63.8 -2.1Q60 -5.3 60 -10.5ZM133.3 -43.7V-12.2Q133.3 -10 133.8 -9.1Q134.2 -8.2 134.9 -7.8L135.9 -7.3Q137 -6.6 137.6 -5.7Q138.2 -4.9 138.2 -3.6Q138.2 -1.9 137.1 -1Q136.1 0 134.2 0H115.5Q113.7 0 112.6 -1Q111.6 -1.9 111.6 -3.6Q111.6 -4.9 112.2 -5.7Q112.7 -6.6 113.8 -7.3L114.8 -7.8Q115.6 -8.2 116 -9.1Q116.4 -10 116.4 -12.2V-31.2Q116.4 -33.1 115.9 -33.9Q115.4 -34.6 114.5 -35L113.2 -35.3Q112.1 -35.9 111.5 -36.7Q110.9 -37.4 110.9 -38.6Q110.9 -39.9 111.7 -40.8Q112.6 -41.8 114.4 -42.5L123.5 -46Q125.7 -46.8 127.1 -47.2Q128.5 -47.6 129.9 -47.6Q131.5 -47.6 132.4 -46.5Q133.3 -45.4 133.3 -43.7ZM161.4 -71V-12.2Q161.4 -10 161.8 -9.1Q162.3 -8.2 163 -7.8L164 -7.3Q165.1 -6.6 165.7 -5.7Q166.3 -4.9 166.3 -3.6Q166.3 -1.9 165.2 -1Q164.2 0 162.4 0H143.6Q141.8 0 140.7 -1Q139.7 -1.9 139.7 -3.6Q139.7 -4.9 140.3 -5.7Q140.8 -6.6 141.9 -7.3L142.9 -7.8Q143.7 -8.2 144.1 -9.1Q144.5 -10 144.5 -12.2V-58.5Q144.5 -60.5 144 -61.2Q143.6 -62 142.6 -62.4L141.3 -62.7Q140.2 -63.2 139.6 -64Q139 -64.7 139 -65.9Q139 -67.2 139.8 -68.2Q140.6 -69.1 142.5 -69.8L151.5 -73.3Q153.7 -74.1 155.1 -74.5Q156.5 -74.9 157.9 -74.9Q159.6 -74.9 160.5 -73.8Q161.4 -72.7 161.4 -71ZM201.1 -6.7 191.8 9.7 171.6 -34.9Q170.7 -36.8 169.7 -37.6Q168.7 -38.3 167.2 -39.1Q166.1 -39.9 165.6 -40.7Q165.1 -41.6 165.1 -42.8Q165.1 -44.5 166.1 -45.5Q167.2 -46.5 169 -46.5H191.3Q193.1 -46.5 194.1 -45.6Q195.1 -44.6 195.1 -42.9Q195.1 -41.6 194.4 -40.7Q193.7 -39.8 192.3 -39.3L190.9 -38.8Q189.6 -38.2 189.4 -36.7Q189.3 -35.2 190.4 -32.5ZM189 7.4 191.4 1.9 194.9 -4.3 205.8 -32.2Q206.8 -34.9 206.5 -36.5Q206.2 -38.1 204.5 -38.8L203 -39.3Q201.7 -39.8 201.1 -40.7Q200.5 -41.6 200.5 -42.9Q200.5 -44.6 201.5 -45.6Q202.6 -46.5 204.4 -46.5H217.4Q219.2 -46.5 220.3 -45.6Q221.3 -44.6 221.3 -42.9Q221.3 -41.8 220.9 -41Q220.4 -40.1 219.1 -39.3Q217.6 -38.4 216.5 -37.1Q215.4 -35.8 214.1 -32.7L198.6 4.7Q195.6 11.7 192.9 15.9Q190.2 20 187 21.9Q183.8 23.8 179.4 23.8Q172.9 23.8 169.1 20.1Q165.3 16.4 165.3 10.7Q165.3 7.2 167.1 5.1Q168.8 3 171.9 3Q174.7 3 176.2 4.6Q177.6 6.1 179 9.1L179.9 11.2Q180.5 12.8 181.3 13.5Q182.1 14.2 183.2 14.2Q184.2 14.2 185.2 13.6Q186.1 13 187 11.5Q188 10 189 7.4Z", "strips": "M5.1 0.2Q3.8 0.2 2.8 -0.3Q1.9 -0.7 1.3 -1.6Q0.8 -2.4 0.8 -3.6H2.6Q2.6 -2.9 2.9 -2.4Q3.2 -1.9 3.7 -1.5Q4.3 -1.2 5.1 -1.2Q5.8 -1.2 6.4 -1.5Q6.9 -1.7 7.1 -2.1Q7.4 -2.5 7.4 -3.1Q7.4 -3.7 7.1 -4.1Q6.9 -4.5 6.4 -4.8Q5.9 -5 5.2 -5.2Q4.6 -5.5 3.9 -5.7Q2.5 -6.2 1.8 -6.9Q1.1 -7.6 1.1 -8.8Q1.1 -9.8 1.6 -10.5Q2.1 -11.3 2.9 -11.7Q3.8 -12.1 5 -12.1Q6.1 -12.1 7 -11.7Q7.8 -11.3 8.3 -10.5Q8.8 -9.8 8.8 -8.8H7Q7 -9.2 6.8 -9.7Q6.6 -10.1 6.1 -10.4Q5.6 -10.7 4.9 -10.7Q4.3 -10.7 3.9 -10.5Q3.4 -10.3 3.2 -9.9Q2.9 -9.5 2.9 -8.9Q2.9 -8.4 3.1 -8.1Q3.4 -7.7 3.8 -7.5Q4.2 -7.3 4.8 -7.1Q5.4 -6.9 6.1 -6.6Q7 -6.3 7.7 -5.9Q8.4 -5.5 8.8 -4.9Q9.2 -4.2 9.2 -3.2Q9.2 -2.3 8.7 -1.5Q8.3 -0.8 7.4 -0.3Q6.5 0.2 5.1 0.2ZM23 0V-10.5H19.5V-11.9H28.2V-10.5H24.7V0ZM39 0V-11.9H43Q44.4 -11.9 45.3 -11.4Q46.2 -10.9 46.6 -10.2Q47.1 -9.4 47.1 -8.4Q47.1 -7.4 46.6 -6.6Q46.2 -5.8 45.3 -5.3Q44.4 -4.8 42.9 -4.8H40.7V0ZM45.2 0 42.7 -5.3H44.5L47.2 0ZM40.7 -6.1H42.9Q44.1 -6.1 44.7 -6.7Q45.3 -7.4 45.3 -8.3Q45.3 -9.3 44.7 -9.9Q44.2 -10.5 42.9 -10.5H40.7ZM58.2 0V-11.9H59.9V0ZM71.4 0V-11.9H75.5Q76.9 -11.9 77.8 -11.4Q78.8 -10.9 79.2 -10.2Q79.6 -9.4 79.6 -8.3Q79.6 -7.4 79.2 -6.6Q78.8 -5.7 77.8 -5.3Q76.9 -4.8 75.5 -4.8H73.1V0ZM73.1 -6.2H75.4Q76.8 -6.2 77.3 -6.8Q77.9 -7.4 77.9 -8.3Q77.9 -9.4 77.3 -9.9Q76.8 -10.5 75.4 -10.5H73.1ZM94.4 0.2Q93.1 0.2 92.1 -0.3Q91.1 -0.7 90.5 -1.6Q90 -2.4 90 -3.6H91.8Q91.8 -2.9 92.1 -2.4Q92.4 -1.9 93 -1.5Q93.5 -1.2 94.4 -1.2Q95.1 -1.2 95.6 -1.5Q96.1 -1.7 96.4 -2.1Q96.7 -2.5 96.7 -3.1Q96.7 -3.7 96.4 -4.1Q96.1 -4.5 95.6 -4.8Q95.1 -5 94.5 -5.2Q93.8 -5.5 93.1 -5.7Q91.7 -6.2 91 -6.9Q90.4 -7.6 90.4 -8.8Q90.4 -9.8 90.8 -10.5Q91.3 -11.3 92.2 -11.7Q93 -12.1 94.2 -12.1Q95.4 -12.1 96.2 -11.7Q97.1 -11.3 97.6 -10.5Q98.1 -9.8 98.1 -8.8H96.3Q96.3 -9.2 96 -9.7Q95.8 -10.1 95.3 -10.4Q94.8 -10.7 94.1 -10.7Q93.6 -10.7 93.1 -10.5Q92.7 -10.3 92.4 -9.9Q92.1 -9.5 92.1 -8.9Q92.1 -8.4 92.4 -8.1Q92.6 -7.7 93 -7.5Q93.5 -7.3 94.1 -7.1Q94.7 -6.9 95.4 -6.6Q96.2 -6.3 96.9 -5.9Q97.6 -5.5 98 -4.9Q98.4 -4.2 98.4 -3.2Q98.4 -2.3 98 -1.5Q97.5 -0.8 96.6 -0.3Q95.7 0.2 94.4 0.2Z", "sw": 99.2, "sCap": 11.9, "dPath": "M37.2 -9.8 36.4 -10.1V-58.5Q36.4 -60.5 35.9 -61.2Q35.4 -62 34.5 -62.4L33.1 -62.7Q32.1 -63.2 31.5 -64Q30.9 -64.7 30.9 -65.9Q30.9 -67.2 31.7 -68.2Q32.5 -69.1 34.4 -69.8L43.4 -73.3Q45.6 -74.1 47 -74.5Q48.4 -74.9 49.8 -74.9Q51.5 -74.9 52.4 -73.8Q53.3 -72.7 53.3 -71V-12.2Q53.3 -10 53.7 -9.1Q54.1 -8.2 54.9 -7.8L55.9 -7.3Q57 -6.6 57.6 -5.7Q58.1 -4.9 58.1 -3.6Q58.1 -1.9 57.1 -1Q56.1 0 54.2 0H44.7Q41.6 0 39.4 -2.1Q37.2 -4.2 37.2 -7.1ZM2.6 -21.8Q2.6 -29.8 5.6 -35.6Q8.7 -41.4 14 -44.5Q19.4 -47.7 26.1 -47.7Q31.9 -47.7 36.2 -45Q40.6 -42.4 43.5 -37.3L39 -31.6Q37.1 -35.5 34.6 -37.1Q32.2 -38.7 29.4 -38.7Q26.7 -38.7 24.6 -37Q22.5 -35.2 21.3 -31.9Q20.1 -28.6 20.1 -23.8Q20.1 -18.8 21.3 -15.5Q22.6 -12.2 24.8 -10.6Q27 -9 29.8 -9Q32.8 -9 35.3 -10.8Q37.7 -12.6 39.6 -16.3L42.5 -12.6Q38.6 -6.2 33.5 -2.5Q28.5 1.2 22.1 1.2Q16.4 1.2 12 -1.7Q7.6 -4.6 5.1 -9.8Q2.6 -15 2.6 -21.8Z", "dBox": [2.6, -1.2, 58.1, 74.9], "icons": {"brand": "<rect x=\"3.2\" y=\"7.6\" width=\"9.6\" height=\"13\" rx=\"1.8\" fill=\"#3B2BBF\" stroke=\"#FFFFFF\" stroke-width=\"0.9\" transform=\"rotate(-14 8.0 14.1)\"></rect><rect x=\"5.9\" y=\"5.9\" width=\"9.6\" height=\"13\" rx=\"1.8\" fill=\"#00B3A4\" stroke=\"#FFFFFF\" stroke-width=\"0.9\" transform=\"rotate(-7 10.7 12.4)\"></rect><rect x=\"8.6\" y=\"4.2\" width=\"9.6\" height=\"13\" rx=\"1.8\" fill=\"#FF5A1F\" stroke=\"#FFFFFF\" stroke-width=\"0.9\" transform=\"rotate(0 13.4 10.7)\"></rect><rect x=\"11.3\" y=\"2.5\" width=\"9.6\" height=\"13\" rx=\"1.8\" fill=\"#FF4F8B\" stroke=\"#FFFFFF\" stroke-width=\"0.9\" transform=\"rotate(7 16.1 9.0)\"></rect>", "energy": "<path d=\"M13 2 L4 14 H11 L10 22 L19 10 H12 Z\" fill=\"#FFD21F\" stroke=\"#FF7A00\" stroke-width=\"1.3\" stroke-linejoin=\"round\"></path>", "sleep": "<path d=\"M20 14.5 A8 8 0 0 1 9.5 4 A8 8 0 1 0 20 14.5 Z\" fill=\"#FFF4CC\" stroke=\"#E3BC3A\" stroke-width=\"1.2\" stroke-linejoin=\"round\"></path><circle cx=\"9\" cy=\"14\" r=\"1.2\" fill=\"#E3BC3A\" opacity=\"0.45\"></circle><circle cx=\"12.5\" cy=\"17.5\" r=\"0.8\" fill=\"#E3BC3A\" opacity=\"0.45\"></circle>", "health": "<path d=\"M9 3 H15 V9 H21 V15 H15 V21 H9 V15 H3 V9 H9 Z\" fill=\"#B6F5A0\" stroke=\"#2E9E5B\" stroke-width=\"1.3\" stroke-linejoin=\"round\"></path>", "beauty": "<path d=\"M10.5 4.0 L12.59 11.41 L20.0 13.5 L12.59 15.59 L10.5 23.0 L8.41 15.59 L1.0 13.5 L8.41 11.41 Z\" fill=\"#FFFFFF\" stroke=\"#FF4F8B\" stroke-width=\"1.3\" stroke-linejoin=\"round\"></path><path d=\"M20.2 0.6000000000000001 L20.99 3.41 L23.8 4.2 L20.99 4.99 L20.2 7.800000000000001 L19.41 4.99 L16.599999999999998 4.2 L19.41 3.41 Z\" fill=\"#FFD93B\" stroke=\"#FF4F8B\" stroke-width=\"0.9\" stroke-linejoin=\"round\"></path>"}};
// product icon centred on x, y; s matches the old accent size (icon is 1.2 * s across)
function accentMark(k, x, y, s) {
  const size = s * 1.2, sc = size / 24;
  return '<g transform="translate(' + f1(x - size / 2) + ' ' + f1(y - size / 2) + ') scale(' + sc.toFixed(4) + ')">' + (LOGO.icons[k] || LOGO.icons.brand) + '</g>';
}
// wordmark fragment: left x, baseline y, width w; sub = small caps line under it ('' for none)
function logoMark(k, x, y, w, color, sub) {
  const s = w / LOGO.w, isz = 42 * s;
  const ix = x + LOGO.icx * s - isz / 2, iy = y - (LOGO.xh + 7) * s - isz;
  let out = '<path d="' + LOGO.word + '" fill="' + color + '" transform="translate(' + f1(x) + ' ' + f1(y) + ') scale(' + s.toFixed(4) + ')"/>'
    + '<g transform="translate(' + f1(ix) + ' ' + f1(iy) + ') scale(' + (isz / 24).toFixed(4) + ')">' + (LOGO.icons[k] || LOGO.icons.brand) + '</g>';
  if (sub === 'STRIPS') out += '<path d="' + LOGO.strips + '" fill="' + color + '" transform="translate(' + f1(x + (LOGO.w - LOGO.sw) / 2 * s) + ' ' + f1(y + 42 * s) + ') scale(' + s.toFixed(4) + ')"/>';
  else if (sub) out += '<text x="' + f1(x + w / 2) + '" y="' + f1(y + 31 * s) + '" text-anchor="middle" font-family="Poppins, sans-serif" font-weight="800" font-size="' + f1(17 * s) + '" letter-spacing="' + f1(7 * s) + '" fill="' + color + '">' + sub + '</text>';
  return out;
}
const logoSVG = (k = 'brand', color = 'currentColor', sub = 'STRIPS') => '<svg viewBox="0 0 100 ' + (sub ? 66 : 58) + '" role="img" aria-label="Daily Strips">' + logoMark(k, 4, 46, 92, color, sub) + '</svg>';
// "d" icon fragment centred on x, baseline y, font size s
const dIcon = (k, x, y, s, color) => {
  const sc = s / 100, b = LOGO.dBox;
  return '<path d="' + LOGO.dPath + '" fill="' + color + '" transform="translate(' + f1(x - (b[0] + b[2]) / 2 * sc) + ' ' + f1(y) + ') scale(' + sc.toFixed(4) + ')"/>' + accentMark(k, x + s * .36, y - s * .74, s * .3);
};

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
    : logoMark(k, 30, 28, 60, '#fff', p.name.toUpperCase());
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
<rect x="10" y="83" width="${Math.min(p.title.length * 3.9 + 12, 78)}" height="11" rx="5.5" fill="${p.page}" stroke="#14102B" stroke-width="1"/><text x="16" y="90.8" font-size="5.8" font-weight="800" fill="#14102B" font-family="Poppins" textLength="${Math.min(p.title.length * 3.9, 66)}" lengthAdjust="spacingAndGlyphs">${p.title.toUpperCase()}</text>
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
// variety pack: one box of every product; the free gift (also on the 3-box tier) is the sticker-art travel tin
const GIFT = 'a pocket travel tin covered in our sticker art';
const VARIETY = { name: 'Variety Pack', page: '#EAE3FF', keys: ['energy', 'sleep', 'health', 'beauty'], gift: GIFT };

// free gift: pocket tin, seen from above at a slight tilt; lid wrapped in the mixed sticker art, white label with the logo
function tinArt(id = 'tin') {
  const W = 150, H = 100, r = 18, side = 12;
  return '<svg viewBox="-6 -6 ' + (W + 12) + ' ' + (H + side + 14) + '" role="img" aria-label="Daily Strips sticker travel tin">'
    + '<defs><clipPath id="' + id + 'c"><rect width="' + W + '" height="' + H + '" rx="' + r + '"/></clipPath>'
    + '<linearGradient id="' + id + 'm" x1="0" x2="1"><stop offset="0" stop-color="#9aa3b5"/><stop offset=".45" stop-color="#eef1f6"/><stop offset="1" stop-color="#7d8597"/></linearGradient>'
    + '<linearGradient id="' + id + 'g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".55"/><stop offset=".35" stop-color="#fff" stop-opacity="0"/></linearGradient></defs>'
    + '<rect x="2" y="' + (side + 4) + '" width="' + W + '" height="' + H + '" rx="' + r + '" fill="' + INK + '" opacity=".25"/>'
    + '<rect y="' + side + '" width="' + W + '" height="' + H + '" rx="' + r + '" fill="url(#' + id + 'm)" stroke="' + INK + '" stroke-width="2.5"/>'
    + '<g clip-path="url(#' + id + 'c)">' + doodleWall('mix', id, W, H, -8) + '<rect width="' + W + '" height="' + H + '" fill="url(#' + id + 'g)"/></g>'
    + '<rect width="' + W + '" height="' + H + '" rx="' + r + '" fill="none" stroke="' + INK + '" stroke-width="2.5"/>'
    + '<rect x="' + (W / 2 - 34) + '" y="' + (H / 2 - 19) + '" width="68" height="38" rx="12" fill="#fff" stroke="' + INK + '" stroke-width="2"/>'
    + logoMark('brand', W / 2 - 25, H / 2 + 8, 50, INK, 'STRIPS')
    + '</svg>';
}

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
  const here = location.pathname.split('/').pop() || 'index.html'; // highlight the menu pill for this page
  document.querySelectorAll('nav ul a').forEach(l => l.classList.toggle('on', l.getAttribute('href') === here));
  // product pages: that product's sticker art behind the cream product section; other pages stay plain cream
  if (P[window.PRODUCT]) document.body.style.background = 'linear-gradient(rgba(255,242,223,.25), rgba(255,242,223,.25)), ' + stickerTile(window.PRODUCT) + ' 0 0 / 760px auto repeat ' + THEMES[window.PRODUCT].bg;
  else document.body.classList.add('plain-bg');
});

// ---- hover-to-open carton (shared by the home product cards and the shop page) ----
// cartonOpener(k, W) builds a 3D carton; draw(p) poses it for progress p in 0..1 (lid opens, strips rise, then fan)
const _clamp = (v) => Math.min(1, Math.max(0, v)), _seg = (p, a, b) => _clamp((p - a) / (b - a));
const _ease = (t) => t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
function cartonOpener(k, W) {
  const el = document.createElement('div'); let H = W * 1.583;
  el.className = 'ob'; el.style.setProperty('--W', W + 'px'); el.style.setProperty('--side', P[k].side); el.style.setProperty('--top', P[k].side);
  const fsvg = (c) => '<svg class="' + c + '" viewBox="0 0 120 44" preserveAspectRatio="none">' + flapArt(k) + '</svg>';
  el.innerHTML = '<div class="back"></div><div class="left"></div><div class="right"></div><div class="bottom"></div>'
    + [0, 1, 2, 3].map(() => '<div class="strip">' + packet(k) + '</div>').join('')
    + '<div class="front">' + boxFront(k, false) + '</div><div class="lid"><div class="flap">' + fsvg('fa') + fsvg('fb') + '</div></div>';
  const lid = el.querySelector('.lid'), strips = [...el.querySelectorAll('.strip')];
  const draw = (p) => {
    W = el.offsetWidth || W; H = W * 1.583;
    const open = _ease(_seg(p, 0, .36)), rise = _ease(_seg(p, .34, .76)), fan = _ease(_seg(p, .76, 1));
    el.style.transform = 'perspective(1100px) translateY(' + (rise * H * .3).toFixed(1) + 'px) rotateX(' + (-14 - 10 * open + 8 * fan).toFixed(2) + 'deg) rotateY(' + (-28 + 16 * fan).toFixed(2) + 'deg)';
    lid.style.transform = 'translateZ(' + (-W * .09).toFixed(1) + 'px) rotateX(' + (90 + 150 * open).toFixed(2) + 'deg)';
    lid.classList.toggle('flipped', open > .6);
    strips.forEach((s, i) => {
      const o = i - 1.5, lift = rise * H * .9;
      s.style.transform = 'translate3d(' + (o * W * .34 * fan).toFixed(1) + 'px,' + (-lift + Math.abs(o) * 14 * fan * W / 140).toFixed(1) + 'px,' + (o * 3) + 'px) rotateZ(' + (o * 12 * fan).toFixed(2) + 'deg)';
    });
  };
  return { el, draw };
}
// hoverOpen(trigger, wrap, keys, W): fills wrap with cartons; hovering/focusing trigger opens them, leaving closes them
function hoverOpen(trigger, wrap, keys, W) {
  const ops = keys.map(k => cartonOpener(k, W)); ops.forEach(o => wrap.appendChild(o.el));
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let cur = 0, target = 0, raf = 0, last = 0;
  const render = () => { ops.forEach(o => o.draw(cur)); trigger.classList.toggle('open', target === 1); };
  const loop = (now) => {
    const dt = Math.min(.05, (now - last) / 1000); last = now;
    const sp = target > cur ? 1 / .95 : 1 / .7;
    cur = target > cur ? Math.min(target, cur + dt * sp) : Math.max(target, cur - dt * sp);
    render(); raf = cur !== target ? requestAnimationFrame(loop) : 0;
  };
  const setT = (t) => { target = t; if (reduce) { cur = t; render(); return; } if (!raf) { last = performance.now(); raf = requestAnimationFrame(loop); } };
  trigger.addEventListener('mouseenter', () => setT(1)); trigger.addEventListener('mouseleave', () => setT(0));
  trigger.addEventListener('focusin', () => setT(1)); trigger.addEventListener('focusout', () => setT(0));
  requestAnimationFrame(render);
}
// per-day price: 3-box bundle with Subscribe & Save ($84.99 for 90 strips)
const PER_DAY = (84.99 / 90).toFixed(2);
