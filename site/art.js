/* كل الرسومات هنا مرسومة بالكود: زخارف هندسية ونباتية فقط، بلا صور ولا ذوات أرواح */
(() => {
const rad = d => d * Math.PI / 180, f = n => +n.toFixed(1);
const pt = (r, d) => `${f(r * Math.sin(rad(d)))} ${f(-r * Math.cos(rad(d)))}`;
const spin = (n, s, off = 0) => Array.from({ length: n }, (_, i) => `<g transform="rotate(${f(off + i * 360 / n)})">${s}</g>`).join('');
const at = (x, y, s, k = 1, r = 0) => `<g transform="translate(${x} ${y}) rotate(${r}) scale(${k})">${s}</g>`;
const svg = (body, vb = '0 0 400 800', par = 'xMidYMid slice') => `<svg viewBox="${vb}" preserveAspectRatio="${par}" aria-hidden="true">${body}</svg>`;
const star = (n, R, r) => 'M' + Array.from({ length: n * 2 }, (_, i) => pt(i % 2 ? r : R, i * 180 / n)).join('L') + 'Z';
/* إطار ذهبي رفيع مزدوج، ونجمة ثمانية مفرغة */
const G = '#c2a56c';
const frame2 = (x, y, w, h, c = G) => `<g fill="none" stroke="${c}"><rect x="${x}" y="${y}" width="${w}" height="${h}" stroke-width="1.6"/><rect x="${x + 6}" y="${y + 6}" width="${w - 12}" height="${h - 12}" stroke-width=".8"/></g>`;
const mark = (R, c = G, w = 1.6) => `<path d="${star(8, R, R * .765)}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linejoin="round"/>`;
const crescent = (R, c) => `<path d="M${f(R * .34)} ${f(-R * .94)}A${R} ${R} 0 1 0 ${f(R * .94)} ${f(R * .34)}A${f(R * .8)} ${f(R * .8)} 0 1 1 ${f(R * .34)} ${f(-R * .94)}Z" fill="${c}"/>`;
const olive = (n, c1, c2, fr) => { let s = `<path d="M0 0C30-12 ${n * 12}-20 ${n * 20 + 8}-8" fill="none" stroke="${c2}" stroke-width="2.4" stroke-linecap="round"/>`; for (let i = 0; i < n; i++) { const x = 12 + i * 20, y = -5 - 9 * Math.sin(i / n * Math.PI); s += at(x, y, `<path d="M0 0C5-13 17-19 30-19C25-7 13 1 0 0Z" fill="${i % 2 ? c1 : c2}"/>`, 1, -14) + at(x + 5, y + 1, `<path d="M0 0C5 13 17 17 29 15C23 5 12-1 0 0Z" fill="${i % 2 ? c2 : c1}"/>`, .92, 10); if (i % 2) s += `<ellipse cx="${x + 11}" cy="${y + 9}" rx="4.4" ry="6" fill="${fr}"/>`; } return s; };
const title = (t, y, size, fill, font, x = 200) => `<text x="${x}" y="${y}" text-anchor="middle" font-size="${t.length > 9 ? size * .8 : size}" fill="${fill}" style="font-family:${font}" direction="rtl">${t}</text>`;
const lg = (id, stops, v = 'x1="0" y1="0" x2="0" y2="1"') => `<linearGradient id="${id}" ${v}>${stops.map(([o, c, a]) => `<stop offset="${o}" stop-color="${c}"${a == null ? '' : ` stop-opacity="${a}"`}/>`).join('')}</linearGradient>`;

/* ===== كتب كتاب: غلاف كتاب ===== */
const katb = t => ({ full: svg(`<defs>${lg('kc', [[0, '#000', .3], [1, '#000', 0]], 'x1="1" y1="0" x2="0" y2="0"')}</defs>
  <rect width="400" height="800" fill="#3d4d6b"/>${frame2(26, 26, 348, 748)}${at(200, 292, mark(24))}
  ${title(t, 386, 54, '#f3e8cf', "'Aref Ruqaa',serif")}<path d="M150 424H250" stroke="${G}"/>
  <rect x="360" width="40" height="800" fill="url(#kc)"/>`) });

/* ===== فرح: باب داخل عقد ===== */
const HOLE = 'M58 800V352C58 240 128 214 200 142C272 214 342 240 342 352V800Z';
const farah = t => ({
  leaves: svg(`<rect width="400" height="800" fill="#2e5049"/>${[[74, 118], [208, 118]].map(([x, w]) => frame2(x, 250, w, 520) + at(x + w / 2, 420, mark(17))).join('')}
  <path d="M200 0V800" stroke="#1f3833" stroke-width="3"/>${[184, 216].map(x => `<circle cx="${x}" cy="556" r="4" fill="${G}"/><circle cx="${x}" cy="570" r="11" fill="none" stroke="${G}" stroke-width="2.4"/>`).join('')}`),
  frame: svg(`<defs><clipPath id="fd"><path clip-rule="evenodd" d="M0-2H400V802H0Z${HOLE}"/></clipPath></defs><g clip-path="url(#fd)"><rect width="400" height="800" fill="#f1e9d8"/></g>
  <path d="${HOLE}" fill="none" stroke="#8f6b35" stroke-width="1.8"/><path d="M46 800V350C46 230 120 206 200 125C280 206 354 230 354 350V800" fill="none" stroke="#8f6b35"/>
  ${title(t, 82, 52, '#2e5049', "'Gulzar','Aref Ruqaa',serif")}`)
});

/* ===== حنة: ستارة ===== */
const hinna = t => ({
  leaves: svg(`<defs>${lg('ha', [[0, '#000', 0], [.5, '#000', .13], [1, '#000', 0]], 'x1="0" y1="0" x2="1" y2="0"')}<pattern id="hb" width="50" height="800" patternUnits="userSpaceOnUse"><rect width="50" height="800" fill="url(#ha)"/></pattern></defs>
  <rect width="400" height="800" fill="#96594f"/><rect width="400" height="800" fill="url(#hb)"/>
  ${[186, 192, 208, 214].map((x, i) => `<path d="M${x} 0V800" stroke="${G}" stroke-width="${i % 3 ? 1.6 : .8}"/>`).join('')}<path d="M200 0V800" stroke="#6c3b34" stroke-width="2"/>${[100, 300].map(x => at(x, 420, mark(20, '#e0c48e'))).join('')}`),
  frame: svg(`<path d="M0-2H400V118${Array.from({ length: 5 }, (_, i) => `C${400 - i * 80} 158 ${320 - i * 80} 158 ${320 - i * 80} 118`).join('')}Z" fill="#f5ebda"/><path d="M400 110${Array.from({ length: 5 }, (_, i) => `C${400 - i * 80} 148 ${320 - i * 80} 148 ${320 - i * 80} 110`).join('')}" fill="none" stroke="#8f6b35"/>
  ${title(t, 82, 52, '#7d443b', "'Rakkas','Aref Ruqaa',serif")}`)
});

/* ===== سبوع: سما وهلال وسحاب ===== */
const cloud = (x, y, k, c) => `<g transform="translate(${x} ${y}) scale(${k})" fill="${c}"><circle cx="-70" cy="10" r="42"/><circle cx="-18" cy="-18" r="58"/><circle cx="46" cy="-4" r="48"/><circle cx="96" cy="18" r="34"/><rect x="-112" y="8" width="242" height="60" rx="30"/></g>`;
const stars = n => Array.from({ length: n }, (_, i) => { const x = f((i * 137.5 + 30) % 400), y = f((i * 89.3 + 20) % 560); return i % 6 ? `<circle cx="${x}" cy="${y}" r="1.4" fill="#f5e9cf" opacity=".6"/>` : at(x, y, `<path d="${star(4, 6, 1.6)}" fill="#f5e9cf" class="tw" style="animation-delay:-${i % 5}s"/>`); }).join('');
const sky = (id, stops) => `<defs>${lg(id, stops)}</defs><rect width="400" height="800" fill="url(#${id})"/>${stars(18)}`;
const sabou = t => ({
  back: svg(`${sky('sa', [[0, '#37435f'], [.6, '#66708c'], [1, '#cbb5ad']])}${at(200, 330, crescent(74, '#f0dcae'), 1, 18)}${at(214, 318, mark(13, '#f0dcae'))}${title(t, 186, 60, '#f7ecd3', "'Marhey','Reem Kufi',sans-serif")}`),
  leaves: svg(`${cloud(20, 560, 1, '#9a98ac')}${cloud(340, 580, 1.1, '#9a98ac')}${cloud(110, 650, 1.3, '#c4b3b4')}${cloud(320, 670, 1.3, '#c4b3b4')}${cloud(40, 730, 1.5, '#ecdfd2')}${cloud(270, 745, 1.7, '#ecdfd2')}<rect y="770" width="400" height="40" fill="#ecdfd2"/>`)
});

/* ===== عقيقة: شباك وغصن زيتون ===== */
const WIN = 'M66 640V330C66 236 136 214 200 158C264 214 334 236 334 330V640Z', OL = ['#94a37a', '#6f8058', '#5d5561'];
const aqiqa = t => ({
  leaves: svg(`<rect width="400" height="800" fill="#8a6d50"/>${[[78, 114], [208, 114]].map(([x, w]) => frame2(x, 250, w, 376, '#dcc398') + at(x + w / 2, 430, mark(17, '#dcc398'))).join('')}<path d="M200 0V800" stroke="#5f4833" stroke-width="3"/>`),
  frame: svg(`<defs><clipPath id="ac"><path clip-rule="evenodd" d="M0-2H400V802H0Z${WIN}"/></clipPath></defs><g clip-path="url(#ac)"><rect width="400" height="800" fill="#f1ead9"/></g><path d="${WIN}" fill="none" stroke="#8f6b35" stroke-width="1.8"/><path d="M54 640V328C54 226 128 206 200 141C272 206 346 226 346 328V640" fill="none" stroke="#8f6b35"/><rect x="38" y="640" width="324" height="14" fill="#d9caa9"/>
  ${at(206, 672, olive(6, ...OL), .95)}<g transform="translate(194 672) scale(-1 1)">${at(0, 0, olive(6, ...OL), .95)}</g>${title(t, 92, 58, '#56663f', "'El Messiri',sans-serif")}`)
});
const COVERS = { katb, farah, hinna, sabou, aqiqa };

/* ===== علامة صغيرة بين خطين رفيعين: للرؤوس والفواصل ===== */
const line = (c, m, w = 130, g = 28) => `<path d="M${-w} 0H${-g}M${g} 0H${w}" stroke="${c}" stroke-width="1"/>${m}`;
const sprig = k => at(1, 3, olive(2, ...OL), k) + `<g transform="scale(-1 1)">${at(1, 3, olive(2, ...OL), k)}</g>`;
const MARK = { katb: ['#8f6b35', mark(12, '#8f6b35')], farah: ['#d3b57a', mark(12, '#d3b57a')], hinna: ['#8f6b35', mark(12, '#96594f')], sabou: ['#e6cf9c', at(0, 0, crescent(12, '#e6cf9c'), 1, 18)], aqiqa: ['#8f6b35', sprig(.62), 44] };
const HEAD = Object.fromEntries(Object.entries(MARK).map(([k, [c, m, g]]) => [k, () => svg(at(240, 66, line(c, m, 170, g), 1.15), '0 0 480 96', 'xMidYMid meet')]));
const DIV = Object.fromEntries(Object.entries(MARK).map(([k, [c, m, g]]) => [k, line(c, m, 130, g)]));
/* نجوم ذهبية بخط باهت لواجهة المتجر */
const tile = (id, z, bg) => `<pattern id="${id}" width="${z}" height="${z}" patternUnits="userSpaceOnUse"><rect width="${z}" height="${z}" fill="${bg}"/><g opacity=".42" fill="none">${at(z / 2, z / 2, mark(z * .5, '#b9975a', 1.1) + mark(z * .2, '#b9975a', 1))}</g></pattern>`;
const cover = (k, t) => { const c = COVERS[k](t); return `<div class="stack">${['back', 'leaves', 'full', 'frame'].map(p => c[p] || '').join('')}</div>`; };
window.Art = { COVERS, HEAD, SKY: svg(sky('sz', [[0, '#333e59'], [1, '#474a68']]), '0 0 400 800'), div: k => svg(DIV[k], '-145 -26 290 52', 'xMidYMid meet'), tile, cover, svg };
})();
