/* كل الرسومات هنا مرسومة بالكود: زخارف هندسية ونباتية فقط، بلا صور ولا ذوات أرواح */
(() => {
const rad = d => d * Math.PI / 180, f = n => +n.toFixed(1);
const pt = (r, d) => `${f(r * Math.sin(rad(d)))} ${f(-r * Math.cos(rad(d)))}`;
const spin = (n, s, off = 0) => Array.from({ length: n }, (_, i) => `<g transform="rotate(${f(off + i * 360 / n)})">${s}</g>`).join('');
const at = (x, y, s, k = 1, r = 0) => `<g transform="translate(${x} ${y}) rotate(${r}) scale(${k})">${s}</g>`;
const svg = (body, vb = '0 0 400 800', par = 'xMidYMid slice') => `<svg viewBox="${vb}" preserveAspectRatio="${par}" aria-hidden="true">${body}</svg>`;
/* حلقة مفصّصة بأطراف مدببة */
const lobes = (n, a, b) => { let d = 'M' + pt(a, 0); const s = 360 / n; for (let i = 0; i < n; i++) d += `Q${pt(b * .97, i * s + s * .12)} ${pt(b, i * s + s / 2)}Q${pt(b * .97, i * s + s * .88)} ${pt(a, (i + 1) * s)}`; return d + 'Z'; };
const star = (n, R, r) => 'M' + Array.from({ length: n * 2 }, (_, i) => pt(i % 2 ? r : R, i * 180 / n)).join('L') + 'Z';
const BUD = 'M0 0C9-6 13-18 0-34C-13-18-9-6 0 0Z';
const LEAF = 'M0 0C4-14 18-22 34-20C28-6 14 4 0 0Z';
const tulip = (a, b) => `<path d="M0 0C-15-4-18-22-13-40C-7-33-3-28 0-44C3-28 7-33 13-40C18-22 15-4 0 0Z" fill="${a}"/><path d="M0-4C-6-10-6-20 0-32C6-20 6-10 0-4Z" fill="${b}"/>`;
const carn = (a, b, c) => `<path d="M0 0L-22-22L-24-30L-17-29L-16-37L-9-34L-6-42L0-37L6-42L9-34L16-37L17-29L24-30L22-22Z" fill="${a}"/><path d="M0-2L-11-22L-6-20L-4-27L0-23L4-27L6-20L11-22Z" fill="${b}"/><path d="M0 7C-6 4-7-3-5-6L0-3L5-6C7-3 6 4 0 7Z" fill="${c}"/>`;
const rosette = (c1, c2, c3, c4) => `<path d="${lobes(8, 17, 24)}" fill="${c1}"/><path d="${lobes(8, 11, 16)}" fill="${c2}"/><circle r="7" fill="${c3}"/><circle r="3" fill="${c4}"/>`;

/* شمسة تذهيب بطبقات */
const shamsa = (R, c) => {
  const k = R / 100, n = 16;
  return `<g transform="scale(${k})">
  ${spin(n, `<path d="M0-100V-122" stroke="${c.g}" stroke-width="1.6"/><path d="M0-122C4-127 4-132 0-138C-4-132-4-127 0-122Z" fill="${c.g}"/><circle cy="-112" r="2.4" fill="${c.r}"/>`, 11.25)}
  <path d="${lobes(n, 90, 104)}" fill="${c.g}"/><path d="${lobes(n, 86, 99)}" fill="${c.d}"/>
  ${spin(n, `<path d="${BUD}" transform="translate(0-66) scale(.72)" fill="${c.t}"/><path d="${BUD}" transform="translate(0-68) scale(.36)" fill="${c.w}"/>`, 11.25)}
  ${spin(n, `<circle cy="-82" r="2.6" fill="${c.r}"/>`)}
  <path d="${lobes(n, 58, 67)}" fill="${c.g}"/><path d="${lobes(n, 54, 63)}" fill="${c.b}"/>
  </g>`;
};
/* طبق نجمي مملوكي */
const tabaq = (R, c) => {
  const n = 12, k = R / 100, s = 180 / n;
  return `<g transform="scale(${k})" stroke="${c.g}" stroke-width="2.2" stroke-linejoin="round">
  ${spin(n, `<path d="M0-98L${pt(80, s)}L${pt(62, s)}L0-50L${pt(62, -s)}L${pt(80, -s)}Z" fill="${c.a}"/><path d="M0-90L${pt(77, s * .62)}L0-60L${pt(77, -s * .62)}Z" fill="${c.b}" stroke-width="1"/>`)}
  ${spin(n, `<path d="M0-62L${pt(47, s * .9)}L0-30L${pt(47, -s * .9)}Z" fill="${c.i}" stroke-width="1.6"/>`, s)}
  <path d="${star(n, 44, 26)}" fill="${c.s}"/><circle r="12" fill="${c.g}" stroke="none"/><circle r="6" fill="${c.a}" stroke="none"/></g>`;
};
const khatam = (id, z, bg, line, fill, w = 2) => `<pattern id="${id}" width="${z}" height="${z}" patternUnits="userSpaceOnUse"><rect width="${z}" height="${z}" fill="${bg}"/><g transform="translate(${z / 2} ${z / 2}) scale(${z / 100})"><path d="${star(8, 50, 38.3)}" fill="${fill}" stroke="${line}" stroke-width="${w * 100 / z}"/><path d="${star(8, 26, 19.9)}" fill="none" stroke="${line}" stroke-width="${w * 60 / z}"/></g></pattern>`;
const mashr = (id, z, wood, hi, dk) => `<pattern id="${id}" width="${z}" height="${z}" patternUnits="userSpaceOnUse"><g transform="scale(${z / 40})"><path d="M0 20H40M20 0V40" stroke="${dk}" stroke-width="7"/><path d="M0 20H40M20 0V40" stroke="${wood}" stroke-width="4.6"/><path d="M20 20L0 0M20 20L40 0M20 20L0 40M20 20L40 40" stroke="${wood}" stroke-width="2.2"/><circle cx="20" cy="20" r="9.4" fill="${dk}"/><circle cx="20" cy="20" r="8" fill="${wood}"/><circle cx="18" cy="17.5" r="3" fill="${hi}"/><g fill="${wood}"><circle r="5"/><circle cx="40" r="5"/><circle cy="40" r="5"/><circle cx="40" cy="40" r="5"/></g></g></pattern>`;
/* مشكاة معلّقة */
const lamp = (x, len, k, c) => `<g transform="translate(${x} 0)"><path d="M0-20V${len}" stroke="${c.g}" stroke-width="1.4"/><g class="sway" style="transform-origin:0 0;animation-delay:-${x % 7}s"><g transform="translate(0 ${len}) scale(${k})"><circle cy="38" r="46" fill="${c.l}" opacity=".16"/><path d="M-3 0H3L9 9H-9Z" fill="${c.g}"/><path d="M-15 9H15L9 22H-9Z" fill="${c.a}"/><path d="M-9 22H9C25 28 27 48 13 58H-13C-27 48-25 28-9 22Z" fill="${c.l}"/><path d="M9 22C25 28 27 48 13 58H4C16 46 14 30 4 22Z" fill="${c.a}" opacity=".35"/><path d="M-20 38H20" stroke="${c.a}" stroke-width="5"/><path d="M-20 38H20" stroke="${c.g}" stroke-width="1.6" stroke-dasharray="3 3"/><path d="M-13 58H13L9 66H-9Z" fill="${c.g}"/><path d="M0 66V74" stroke="${c.g}" stroke-width="2"/><circle cy="77" r="3" fill="${c.g}"/></g></g></g>`;
const crescent = (R, c) => `<path d="M${f(R * .34)} ${f(-R * .94)}A${R} ${R} 0 1 0 ${f(R * .94)} ${f(R * .34)}A${f(R * .8)} ${f(R * .8)} 0 1 1 ${f(R * .34)} ${f(-R * .94)}Z" fill="${c}"/>`;
const olive = (n, c1, c2, fr) => { let s = `<path d="M0 0C30-12 ${n * 12}-20 ${n * 20 + 8}-8" fill="none" stroke="${c2}" stroke-width="2.4" stroke-linecap="round"/>`; for (let i = 0; i < n; i++) { const x = 12 + i * 20, y = -5 - 9 * Math.sin(i / n * Math.PI); s += at(x, y, `<path d="M0 0C5-13 17-19 30-19C25-7 13 1 0 0Z" fill="${i % 2 ? c1 : c2}"/>`, 1, -14) + at(x + 5, y + 1, `<path d="M0 0C5 13 17 17 29 15C23 5 12-1 0 0Z" fill="${i % 2 ? c2 : c1}"/>`, .92, 10); if (i % 2) s += `<ellipse cx="${x + 11}" cy="${y + 9}" rx="4.4" ry="6" fill="${fr}"/>`; } return s; };
const title = (t, y, size, fill, font, x = 200) => `<text x="${x}" y="${y}" text-anchor="middle" font-size="${t.length > 9 ? size * .8 : size}" fill="${fill}" style="font-family:${font}" direction="rtl">${t}</text>`;
const lg = (id, stops, v = 'x1="0" y1="0" x2="0" y2="1"') => `<linearGradient id="${id}" ${v}>${stops.map(([o, c, a]) => `<stop offset="${o}" stop-color="${c}"${a == null ? '' : ` stop-opacity="${a}"`}/>`).join('')}</linearGradient>`;

/* ===== كتب كتاب: غلاف مخطوط ===== */
const KB = { g: '#dcb35c', d: '#142a66', t: '#2f9aa0', w: '#f8ecd0', r: '#c8452f', b: '#0e1f50' };
const katb = t => ({ full: svg(`<defs>${lg('ka', [[0, '#24459a'], [1, '#132a68']], 'x1="1" y1="0" x2="0" y2="1"')}${khatam('kb', 25, '#0f2258', '#dcb35c', '#1c3d8c', 1)}${lg('kc', [[0, '#000', .5], [.6, '#000', .12], [1, '#000', 0]], 'x1="1" y1="0" x2="0" y2="0"')}<clipPath id="kd"><rect x="51" y="51" width="298" height="698"/></clipPath></defs>
  <rect width="400" height="800" fill="url(#ka)"/>
  <rect x="17" y="17" width="366" height="766" fill="url(#kb)" stroke="#dcb35c" stroke-width="2.5"/>
  <rect x="42" y="42" width="316" height="716" fill="url(#ka)" stroke="#dcb35c" stroke-width="2.5"/><rect x="48" y="48" width="304" height="704" fill="none" stroke="#dcb35c" stroke-width="1"/>
  <g clip-path="url(#kd)">${[[51, 51], [349, 51], [51, 749], [349, 749]].map(([x, y]) => at(x, y, shamsa(86, KB))).join('')}</g>
  <g transform="translate(200 372)">${[-1, 1].map(s => `<g transform="scale(1 ${s})"><path d="M0-168V-228" stroke="#dcb35c" stroke-width="2"/><path d="${lobes(8, 17, 24)}" transform="translate(0-196)" fill="#dcb35c"/><path d="${lobes(8, 12, 18)}" transform="translate(0-196)" fill="#c8452f"/><circle cy="-196" r="5" fill="#f8ecd0"/><path d="${BUD}" transform="translate(0-222) scale(.8)" fill="#dcb35c"/></g>`).join('')}
  <g transform="scale(1 1.2)">${shamsa(118, KB)}</g></g>
  ${title(t, 386, 43, '#f7dfa0', "'Aref Ruqaa',serif")}
  <rect x="352" width="48" height="800" fill="url(#kc)"/><path d="M364 0V800" stroke="#0b1a45" stroke-width="2" opacity=".6"/>`) });

/* ===== فرح: باب مملوكي داخل عقد أبلق ===== */
const HOLE = 'M58 800V352C58 240 128 214 200 142C272 214 342 240 342 352V800Z';
const FD = { g: '#dcae58', a: '#0f5546', b: '#17705c', i: '#b9853a', s: '#0b3f35' };
const farah = t => ({
  leaves: svg(`<defs>${lg('fa', [[0, '#0c4438'], [1, '#08332a']])}${khatam('fb', 47, '#0c4a3d', '#dcae58', '#135f4e', 1.5)}</defs><rect width="400" height="800" fill="url(#fa)"/>
  ${[[0, 196], [204, 400]].map(([a, b]) => `<rect x="${a + 60 * (a == 0)}" y="150" width="${b - a - 60}" height="640" fill="none" stroke="#dcae58" stroke-width="3"/>`).join('')}
  <rect x="70" y="180" width="260" height="150" fill="url(#fb)" stroke="#dcae58" stroke-width="2"/>
  <rect x="70" y="622" width="260" height="170" fill="url(#fb)" stroke="#dcae58" stroke-width="2"/>
  <rect x="70" y="344" width="260" height="264" fill="#0a3b31" stroke="#dcae58" stroke-width="2"/>
  <defs><clipPath id="fc"><rect x="71" y="345" width="258" height="262"/></clipPath></defs><g clip-path="url(#fc)">${[[71, 345], [329, 345], [71, 607], [329, 607]].map(([x, y]) => at(x, y, tabaq(62, FD))).join('')}${at(200, 476, tabaq(124, FD))}</g>
  <rect x="193" width="14" height="800" fill="#b9853a"/><path d="M200 0V800" stroke="#06251f" stroke-width="3"/>
  ${[172, 228].map(x => `<circle cx="${x}" cy="566" r="11" fill="#dcae58"/><circle cx="${x}" cy="566" r="5" fill="#8d6122"/><path d="M${x - 14} 586A14 16 0 1 0 ${x + 14} 586A14 16 0 1 0 ${x - 14} 586Z" fill="none" stroke="#dcae58" stroke-width="6"/>`).join('')}`),
  frame: svg(`<defs><clipPath id="fd"><path clip-rule="evenodd" d="M0-2H400V802H0Z${HOLE}"/></clipPath><clipPath id="fe"><path clip-rule="evenodd" d="M22 800V352C22 214 112 184 200 92C288 184 378 214 378 352V800Z${HOLE}"/></clipPath>${lg('ff', [[0, '#3a1a10', .0], [1, '#3a1a10', .34]])}</defs>
  <g clip-path="url(#fd)"><rect width="400" height="800" fill="#f0e2c4"/>${Array.from({ length: 10 }, (_, i) => `<rect y="${i * 80 + 40}" width="400" height="40" fill="#c0694b"/>`).join('')}
  <rect y="0" width="400" height="352" fill="#f0e2c4"/>${[62, 338].map(x => at(x, 178, `<path d="${lobes(12, 33, 40)}" fill="#c0694b"/><path d="${lobes(12, 28, 34)}" fill="#f0e2c4"/>` + spin(6, `<path d="${BUD}" transform="scale(.8)" fill="#0f5546"/>`) + `<circle r="6" fill="#dcae58"/>`)).join('')}
  <rect x="14" y="20" width="372" height="68" fill="#0f5546"/><rect x="19" y="25" width="362" height="58" fill="none" stroke="#dcae58" stroke-width="1.6"/>${[42, 358].map(x => at(x, 54, `<path d="${star(8, 18, 13.8)}" fill="#dcae58"/><circle r="6" fill="#c0694b"/>`)).join('')}
  </g><g clip-path="url(#fe)"><rect width="400" height="800" fill="#f0e2c4"/>${Array.from({ length: 11 }, (_, i) => { const a = -90 + i * 180 / 10.5; return `<path d="M200 352L${200 + 420 * Math.sin(rad(a))} ${352 - 420 * Math.cos(rad(a))}L${200 + 420 * Math.sin(rad(a + 8.6))} ${352 - 420 * Math.cos(rad(a + 8.6))}Z" fill="#a84e35"/>`; }).join('')}${Array.from({ length: 6 }, (_, i) => `<rect y="${360 + i * 80}" width="400" height="40" fill="#a84e35"/>`).join('')}</g>
  <path d="${HOLE}" fill="none" stroke="#6d2f1e" stroke-width="3"/><path d="M22 800V352C22 214 112 184 200 92C288 184 378 214 378 352V800" fill="none" stroke="#6d2f1e" stroke-width="2"/>
  ${title(t, 67, 38, '#f6dc9d', "'Gulzar','Aref Ruqaa',serif")}`)
});

/* ===== حنة: سرادق خيامية ===== */
const hm = (R, a, b, c, d) => `<g transform="scale(${R / 100})"><path d="${lobes(8, 84, 104)}" fill="${a}"/><path d="${lobes(8, 74, 93)}" fill="none" stroke="${b}" stroke-width="3" stroke-dasharray="7 5"/>${spin(8, `<path d="M0-22C22-30 24-58 0-84C-24-58-22-30 0-22Z" fill="${b}"/><path d="M0-34C11-40 12-54 0-68C-12-54-11-40 0-34Z" fill="${c}"/>`)}${spin(8, `<path d="${BUD}" transform="translate(0-30) scale(.9)" fill="${d}"/>`, 22.5)}<circle r="24" fill="${d}"/><path d="${star(8, 20, 15.3)}" fill="${b}"/><circle r="6" fill="${a}"/></g>`;
const hinna = t => ({
  leaves: svg(`<defs>${lg('ha', [[0, '#000', .0], [.5, '#000', .3], [1, '#000', 0]], 'x1="0" y1="0" x2="1" y2="0"')}<pattern id="hb" width="44" height="800" patternUnits="userSpaceOnUse"><rect width="44" height="800" fill="url(#ha)"/></pattern></defs>
  <rect width="400" height="800" fill="#b3231d"/>
  ${[100, 300].map(x => [250, 458, 666].map((y, i) => at(x, y, hm(84, i % 2 ? '#1d3568' : '#f7ead0', i % 2 ? '#f7ead0' : '#1d3568', '#e2a02c', '#c9382c'))).join('')).join('')}
  ${[100, 300].map(x => [354, 562, 770].map(y => [-78, 78].map(d => at(x + d, y, `<path d="${star(8, 17, 9)}" fill="#e2a02c"/><circle r="4" fill="#f7ead0"/>`)).join('')).join('')).join('')}
  ${[0, 192, 392].map(x => `<rect x="${x}" width="${x == 192 ? 16 : 8}" height="800" fill="#1d3568"/>`).join('')}<path d="M196 0V800M204 0V800" stroke="#e2a02c" stroke-width="2.4" stroke-dasharray="8 5"/>
  <rect width="400" height="800" fill="url(#hb)"/>`),
  frame: svg(`<defs>${lg('hc', [[0, '#000', .35], [1, '#000', 0]])}</defs><path d="M0 126H400V170H0Z" fill="url(#hc)"/>
  ${Array.from({ length: 8 }, (_, i) => `<g transform="translate(${i * 50} 0)"><path d="M0 100H50V120C50 142 34 146 25 160C16 146 0 142 0 120Z" fill="${i % 2 ? '#e2a02c' : '#f7ead0'}"/><path d="M8 108H42V120C42 134 32 138 25 148C18 138 8 134 8 120Z" fill="${i % 2 ? '#b3231d' : '#1d3568'}"/><circle cx="25" cy="121" r="6" fill="${i % 2 ? '#f7ead0' : '#e2a02c'}"/></g>`).join('')}
  <rect width="400" height="104" fill="#1d3568"/><rect y="8" width="400" height="88" fill="#f7ead0"/><rect y="14" width="400" height="76" fill="#1d3568"/>
  ${[44, 356].map(x => at(x, 52, hm(35, '#b3231d', '#f7ead0', '#e2a02c', '#e2a02c'))).join('')}
  ${title(t, 68, 46, '#f7ead0', "'Rakkas','Aref Ruqaa',serif")}`)
});

/* ===== سبوع: سما وهلال وسحاب ===== */
const cloud = (x, y, k, c) => `<g transform="translate(${x} ${y}) scale(${k})" fill="${c}"><circle cx="-70" cy="10" r="42"/><circle cx="-18" cy="-18" r="58"/><circle cx="46" cy="-4" r="48"/><circle cx="96" cy="18" r="34"/><rect x="-112" y="8" width="242" height="60" rx="30"/></g>`;
const stars = n => Array.from({ length: n }, (_, i) => { const x = (i * 137.5) % 400, y = (i * 89.3) % 560, r = 1 + (i % 4) * .5; return i % 7 ? `<circle cx="${f(x)}" cy="${f(y)}" r="${r}" fill="#fff3d6" opacity="${.4 + (i % 5) * .12}"/>` : at(f(x), f(y), `<path d="${star(4, 7, 1.8)}" fill="#fff3d6" class="tw" style="animation-delay:-${i % 5}s"/>`); }).join('');
const hang = (x, len, r, c) => `<g transform="translate(${x} 0)"><path d="M0-10V${len - r}" stroke="#f3cf86" stroke-width="1.2"/><g transform="translate(0 ${len})"><path d="${star(8, r, r * .74)}" fill="${c}"/><path d="${star(8, r * .5, r * .37)}" fill="#24336e"/></g></g>`;
const SKY = `<defs>${lg('sa', [[0, '#182356'], [.5, '#3c4a8c'], [.78, '#b77f9d'], [1, '#f5b995']])}</defs><rect width="400" height="800" fill="url(#sa)"/>${stars(60)}`;
const sabou = t => ({
  back: svg(`${SKY}<circle cx="200" cy="318" r="148" fill="#ffe9b8" opacity=".1"/><circle cx="200" cy="318" r="118" fill="#ffe9b8" opacity=".12"/>${at(200, 318, crescent(94, '#ffe3a3'), 1, 18)}
  ${at(216, 300, `<path d="M0-62V-20" stroke="#ffe3a3" stroke-width="1.6"/><path d="${star(8, 23, 17.4)}" fill="#ffd077"/><path d="${star(8, 12, 9)}" fill="#e98a72"/>`)}
  ${hang(48, 150, 15, '#ffd077')}${hang(98, 92, 11, '#f2a58c')}${hang(302, 100, 12, '#f2a58c')}${hang(354, 164, 16, '#ffd077')}${title(t, 162, 60, '#fff1cf', "'Marhey','Reem Kufi',sans-serif")}`),
  leaves: svg(`${cloud(20, 520, 1, '#8f7fae')}${cloud(330, 545, 1.1, '#8f7fae')}${cloud(120, 600, 1.2, '#d59db0')}${cloud(330, 640, 1.2, '#d59db0')}${cloud(30, 690, 1.4, '#f7d3c2')}${cloud(260, 715, 1.6, '#f7d3c2')}<rect y="745" width="400" height="60" fill="#f7d3c2"/>`)
});

/* ===== عقيقة: شباك مشربية ===== */
const WIN = 'M66 640V330C66 236 136 214 200 158C264 214 334 236 334 330V640Z';
const aqiqa = t => ({
  leaves: svg(`<defs>${mashr('aa', 26, '#9a5a2c', '#d59a5c', '#5a2f13')}${lg('ab', [[0, '#ffe9ad'], [1, '#e8c87a']])}</defs><rect width="400" height="800" fill="url(#ab)"/><rect y="130" width="400" height="530" fill="url(#aa)"/>
  ${[[64, 196], [204, 336]].map(([a, b]) => `<rect x="${a}" y="130" width="${b - a}" height="512" fill="none" stroke="#6b3a19" stroke-width="13"/><rect x="${a}" y="446" width="${b - a}" height="13" fill="#6b3a19"/>${at((a + b) / 2, 548, `<rect x="-59" y="-88" width="118" height="180" fill="#8a4e25"/>` + tabaq(56, { g: '#d59a5c', a: '#6b3a19', b: '#9a5a2c', i: '#d59a5c', s: '#5a2f13' }))}`).join('')}
  <rect x="194" y="120" width="12" height="530" fill="#4c260e"/>`),
  frame: svg(`<defs><clipPath id="ac"><path clip-rule="evenodd" d="M0 0H400V800H0Z${WIN}"/></clipPath>${lg('ad', [[0, '#f3e6c8'], [1, '#e2cd9f']])}</defs><g clip-path="url(#ac)"><rect width="400" height="800" fill="url(#ad)"/>
  <path d="M38 660V330C38 214 120 190 200 112C280 190 362 214 362 330V660Z" fill="#5f7a3c"/><path d="M50 660V330C50 224 128 202 200 134C272 202 350 224 350 330V660Z" fill="#f3e6c8"/></g><path d="${WIN}" fill="none" stroke="#5a2f13" stroke-width="4"/>
  <rect x="24" y="638" width="352" height="22" fill="#cdb37e"/><rect x="34" y="660" width="332" height="9" fill="#b0945c"/>
  ${at(14, 664, olive(8, '#7d9a4c', '#48632c', '#3a2a40'), 1.12, 6)}<g transform="translate(386 664) scale(-1 1)">${at(0, 0, olive(8, '#7d9a4c', '#48632c', '#3a2a40'), 1.12, 6)}</g>
  ${at(-8, 150, olive(6, '#7d9a4c', '#48632c', '#3a2a40'), 1, -34)}<g transform="translate(408 150) scale(-1 1)">${at(0, 0, olive(6, '#7d9a4c', '#48632c', '#3a2a40'), 1, -34)}</g>
  ${title(t, 84, 58, '#48632c', "'El Messiri',sans-serif")}`)
});
const COVERS = { katb, farah, hinna, sabou, aqiqa };

/* ===== رؤوس الصفحات من الداخل ===== */
const HEAD = {
  katb: () => svg(`<defs>${khatam('ia', 24, '#142a66', '#dcb35c', '#24459a', 1)}<clipPath id="ib"><path d="M0 0H480V120C400 120 372 150 330 158C290 166 262 190 240 226C218 190 190 166 150 158C108 150 80 120 0 120Z"/></clipPath></defs><g clip-path="url(#ib)"><rect width="480" height="240" fill="#1b3984"/>${at(240, 40, shamsa(112, KB))}${at(0, 20, shamsa(88, KB))}${at(480, 20, shamsa(88, KB))}${[120, 360].map(x => at(x, 112, rosette('#dcb35c', '#c8452f', '#f8ecd0', '#142a66'))).join('')}</g><path d="M0 120C80 120 108 150 150 158C190 166 218 190 240 226C262 190 290 166 330 158C372 150 400 120 480 120" fill="none" stroke="#dcb35c" stroke-width="5"/><path d="M0 129C76 129 104 159 148 167C186 175 214 200 240 240C266 200 294 175 332 167C376 159 404 129 480 129" fill="none" stroke="#c8452f" stroke-width="1.6"/>`, '0 0 480 244', 'xMidYMin meet'),
  farah: () => svg(`<defs>${khatam('ja', 40, '#0b3a30', '#8a6a2c', '#0e463a', 1)}</defs><path d="M0 0H480V40C400 44 360 60 320 78C280 94 258 108 240 128C222 108 200 94 160 78C120 60 80 44 0 40Z" fill="url(#ja)" stroke="#dcae58" stroke-width="2.4"/>${[[60, 74, .8], [140, 112, .95], [240, 140, 1.25], [340, 112, .95], [420, 74, .8]].map(([x, l, k]) => lamp(x, l, k, { g: '#dcae58', a: '#a84e35', l: '#ffe7ab' })).join('')}`, '0 0 480 244', 'xMidYMin meet'),
  hinna: () => svg(`<rect width="480" height="58" fill="#1d3568"/><rect y="6" width="480" height="46" fill="#b3231d"/>${Array.from({ length: 9 }, (_, i) => at(24 + i * 54, 29, `<path d="${star(8, 19, 11)}" fill="${i % 2 ? '#e2a02c' : '#f7ead0'}"/><circle r="5" fill="#1d3568"/>`)).join('')}${Array.from({ length: 8 }, (_, i) => `<g transform="translate(${i * 60} 58)"><path d="M0 0H60C60 34 42 40 30 62C18 40 0 34 0 0Z" fill="${['#b3231d', '#e2a02c', '#1d3568'][i % 3]}"/><path d="${BUD}" transform="translate(30 42) scale(.85)" fill="#f7ead0"/></g>`).join('')}${at(240, 172, hm(66, '#b3231d', '#f7ead0', '#1d3568', '#e2a02c'))}`, '0 0 480 244', 'xMidYMin meet'),
  sabou: () => svg(`${at(240, 128, `<circle r="86" fill="#ffe9b8" opacity=".12"/>` + crescent(62, '#ffe3a3'), 1, 18)}${at(250, 116, `<path d="${star(8, 16, 12)}" fill="#ffd077"/>`)}${[[40, 96, 14, '#ffd077'], [92, 156, 12, '#f2a58c'], [140, 70, 10, '#ffd077'], [340, 76, 10, '#f2a58c'], [392, 150, 13, '#ffd077'], [444, 90, 14, '#f2a58c']].map(a => hang(...a)).join('')}`, '0 0 480 244', 'xMidYMin meet'),
  aqiqa: () => svg(`<path d="M0 0H480V34C330 34 280 66 240 104C200 66 150 34 0 34Z" fill="#5f7a3c"/><path d="M0 40C146 40 198 74 240 114C282 74 334 40 480 40" fill="none" stroke="#b9853a" stroke-width="2"/>${at(236, 168, olive(9, '#7d9a4c', '#48632c', '#4b3350'), 1.05, -12)}<g transform="translate(244 168) scale(-1 1)">${at(0, 0, olive(9, '#7d9a4c', '#48632c', '#4b3350'), 1.05, -12)}</g>${at(240, 168, `<path d="${star(8, 22, 16.8)}" fill="#b9853a"/><path d="${star(8, 12, 9.2)}" fill="#fbf6e6"/>`)}`, '0 0 480 244', 'xMidYMin meet')
};
const DIV = {
  katb: `<path d="M-130 0H-26M26 0H130" stroke="#b98a2e" stroke-width="1.4"/>${rosette('#b98a2e', '#1b3984', '#c8452f', '#f8ecd0')}<circle cx="-134" r="3" fill="#c8452f"/><circle cx="134" r="3" fill="#c8452f"/>`,
  farah: `<path d="M-130 0H-26M26 0H130" stroke="#dcae58" stroke-width="1.2"/><path d="${star(8, 18, 13.8)}" fill="none" stroke="#dcae58" stroke-width="2"/><path d="${star(8, 8, 6)}" fill="#dcae58"/>`,
  hinna: [-96, -48, 0, 48, 96].map((x, i) => at(x, 0, `<path d="${star(8, 15, 9)}" fill="${['#1d3568', '#e2a02c', '#b3231d', '#e2a02c', '#1d3568'][i]}"/><circle r="4" fill="#fff6e4"/>`)).join(''),
  sabou: [-80, -40, 0, 40, 80].map((x, i) => at(x, 0, `<path d="${star(4, i == 2 ? 17 : 10, i == 2 ? 4.5 : 2.8)}" fill="${i % 2 ? '#f2a58c' : '#ffd077'}"/>`)).join(''),
  aqiqa: at(2, 4, olive(4, '#7d9a4c', '#48632c', '#4b3350'), .9) + `<g transform="scale(-1 1)">${at(2, 4, olive(4, '#7d9a4c', '#48632c', '#4b3350'), .9)}</g>`
};
/* بلاطة إزنيق لواجهة المتجر */
const tile = (id, z, bg) => { const W = '#fffdf6', B = '#123f8c', R = '#d9402a', T = '#1ba3a6';
  return `<pattern id="${id}" width="${z}" height="${z}" patternUnits="userSpaceOnUse"><g transform="scale(${z / 200})"><rect width="200" height="200" fill="${bg}"/>
  ${[[0, 0], [200, 0], [0, 200], [200, 200]].map(([x, y]) => at(x, y, `<path d="${lobes(8, 40, 52)}" fill="${B}"/><path d="${lobes(8, 34, 45)}" fill="${W}"/>` + spin(8, `<path d="${BUD}" transform="translate(0-6) scale(1.02)" fill="${T}"/>`) + rosette(R, W, B, W))).join('')}
  <g transform="translate(100 100)">${spin(4, `<path d="M0-16C-12-34 14-48 0-66" fill="none" stroke="${T}" stroke-width="3"/>${at(0, -56, tulip(R, W), .86)}<path d="${LEAF}" transform="translate(2-26) rotate(-18)" fill="${T}"/><path d="${LEAF}" transform="translate(-2-26) scale(-1 1) rotate(-18)" fill="${T}"/>`)}
  ${spin(4, `<path d="M0-14V-40" stroke="${T}" stroke-width="3"/>${at(0, -40, carn(B, W, T), .86)}`, 45)}${rosette(B, W, R, W)}</g></g></pattern>`; };
const cover = (k, t) => { const c = COVERS[k](t); return `<div class="stack">${['back', 'leaves', 'full', 'frame'].map(p => c[p] || '').join('')}</div>`; };
window.Art = { COVERS, HEAD, SKY: svg(SKY.replace('#3c4a8c', '#2b3876').replace('#b77f9d', '#3f3b78').replace('#f5b995', '#574579').replaceAll('sa"', 'sz"').replace('#sa)', '#sz)'), '0 0 400 800'), div: k => svg(DIV[k], '-145 -26 290 52', 'xMidYMid meet'), tile, cover, svg };
})();
