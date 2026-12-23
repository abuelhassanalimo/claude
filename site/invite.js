(() => {
const $ = (s, r = document) => r.querySelector(s), root = $('#inv'), snd = $('#snd');
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
const ar = n => Number(n).toLocaleString('ar-EG', { useGrouping: false });
let D, X, opened = false;

/* لهجة الدعوة: مصري، خليجي، فصحى */
const say = (e, k, f) => ({ kh: k, fs: f ?? k })[D.dl] || e;
/* وقت بلد المناسبة الصحيح أيًا كان مكان الضيف (شامل التوقيت الصيفي) */
const land = () => CTRY[D.c] || CTRY.eg;
const when = at => { const [y, m, d, h, i] = at.split(/\D/).map(Number), u = Date.UTC(y, m - 1, d, h, i); const off = t => { const p = Object.fromEntries(new Intl.DateTimeFormat('en-US', { timeZone: land().tz, hourCycle: 'h23', year: 'numeric', month: 'numeric', day: 'numeric', hour: 'numeric', minute: 'numeric' }).formatToParts(t).map(x => [x.type, +x.value])); return Date.UTC(p.year, p.month - 1, p.day, p.hour, p.minute) - t; }; return new Date(u - off(u - off(u))); };
const fmt = (d, o, cal = '') => new Intl.DateTimeFormat('ar-EG' + cal, { timeZone: land().tz, ...o }).format(d);
const isOver = () => !!D.after || Date.now() > +when(D.at) + 8 * 36e5;
const clock = t => { const [h, m] = t.split(':').map(Number); return `${ar(h % 12 || 12)}:${m < 10 ? ar(0) : ''}${ar(m)} ${h < 12 ? 'ص' : 'م'}`; };
const go = (phone, t) => { const a = document.createElement('a'); a.href = `https://wa.me/${String(phone || '').replace(/\D/g, '')}?text=${encodeURIComponent(t)}`; a.target = '_blank'; a.rel = 'noopener'; document.body.append(a); a.click(); a.remove(); };
const STAR = 'M50 0L64.500 15H85V35.500L100 50L85 64.500V85H64.500L50 100L35.500 85H15V64.500L0 50L15 35.500V15H35.500Z', ico = d => `<svg viewBox="0 0 100 100" aria-hidden="true"><path d="${d}"/></svg>`;
const cap = () => D.tt || say(OCC[D.o].t, OCC[D.o].kt, OCC[D.o].ft), names = j => [D.n1, D.n2].filter(Boolean).join(j), tx = k => ({ ...SECS[k], ...(SECS[k]?.k && D.dl && D.dl !== 'eg' ? { t: SECS[k].k } : {}), ...D.tx?.[k] }), rows = s => String(s || '').split('\n').map(x => x.trim()).filter(Boolean);

const intro = () => { const b = x => `<b>${esc(x)}</b>`, f = D.g === 'f', fam = [D.by1, D.by2].filter(Boolean).map(b).join(' و'), H = `${esc(D.n1)}${D.n1 && D.n2 ? '<i>و</i>' : ''}${esc(D.n2)}`;
  return [isOver() ? `بفضل الله تمّت فرحة ${esc(cap())}` : {
    katb: `يتشرّف ${fam} بدعوتكم لحضور عقد قران`, farah: say(`يتشرّف ${fam} بدعوتكم لمشاركتهم فرحة زفاف`, `يتشرّف ${fam} بدعوتكم لحضور حفل زواج`, `يتشرّف ${fam} بدعوتكم لحضور حفل زفاف`), khotoba: `بفضل الله وتوفيقه، يتشرّف ${fam} بدعوتكم لحضور خطوبة`,
    hinna: say(`بقلوب مليانة فرحة، يدعوكنّ ${fam} لليلة حنّة العروس`, `بقلوب تملؤها الفرحة، يدعوكنّ ${fam} لليلة حنّاء العروس`),
    sabou: say(`الحمد لله الذي بنعمته تتم الصالحات، ${f ? 'نوّرت بيتنا' : 'نوّر بيتنا'}. يدعوكم ${fam} لسبوع`, `الحمد لله الذي بنعمته تتم الصالحات. يسرّ ${fam} دعوتكم لمشاركتهم الفرحة بقدوم`),
    aqiqa: `بفضل الله وكرمه رُزقنا ${f ? 'بمولودتنا' : 'بمولودنا'}، ويسعد ${fam} حضوركم وليمة عقيقة`,
    omra: `الحمد لله على سلامة الوصول وتمام النعمة. يدعوكم ${fam} للسلام على`,
    najah: say(`الحمد لله الذي بنعمته تتم الصالحات. يدعوكم ${fam} لمشاركتهم فرحة نجاح`, `الحمد لله الذي بنعمته تتم الصالحات. يدعوكم ${fam} لمشاركتهم فرحة تخرّج`)
  }[D.o], H]; };
const closing = () => { const f = D.g === 'f', z = 'اللهم بارك لهما، وبارك عليهما، واجمع بينهما في خير'; return { katb: z, farah: z, khotoba: 'اللهم وفّقهما لما تحب وترضى، وأتمم لهما على خير', hinna: 'اللهم أتمم لها على خير، واجعل بيتها عامرًا بالمودة', sabou: f ? 'اللهم أنبتها نباتًا حسنًا، واجعلها قرة عين لوالديها' : 'اللهم أنبته نباتًا حسنًا، واجعله قرة عين لوالديه', aqiqa: f ? 'بارك الله لكم في الموهوبة لكم، ورُزقتم برّها' : 'بارك الله لكم في الموهوب لكم، ورُزقتم برّه', omra: 'تقبّل الله منهم، ورزقنا وإياكم زيارة بيته الحرام', najah: f ? 'اللهم انفعها بما علّمتها، وزدها علمًا وتوفيقًا' : 'اللهم انفعه بما علّمته، وزده علمًا وتوفيقًا' }[D.o]; };
const HALL = 'M2 100V38C2 20 26 15 50 1C74 15 98 20 98 38V100Z';
const step = (id, l, v) => `<label for="${id}m">${l}<span class="st"><button type="button" id="${id}m" data-s="${id}" data-d="-1" aria-label="${l}: أقل">−</button><output id="${id}">${ar(v)}</output><button type="button" data-s="${id}" data-d="1" aria-label="${l}: أكثر">+</button></span></label>`;
const place = () => [D.v, D.addr].filter(Boolean).join('، ');
/* الخريطة ومشغّل يوتيوب يعملان في رابط العميل، لا في معاينة المتجر */
const live = () => !!D.slug, soon = t => `<p class="soon">${t}</p>`;

/* ===== الأقسام ===== */
const text = k => () => `<h2>${esc(tx(k).h)}</h2><p class="txt">${rows(tx(k).t).map(esc).join('<br>')}</p>`;
const list = (h, a) => `<h2>${esc(h)}</h2><ul>${a.map(x => `<li>${ico(STAR)}<span>${x}</span></li>`).join('')}</ul>`;
const SEC = {
  aya: () => { const T = TEXTS[D.txt]; if (!T) return ''; return `<div class="aya"><blockquote class="${T.k === 'h' ? 'h' : ''}">${T.k === 'h' ? `قال رسول الله ﷺ: «${T.t}»` : `﴿${T.t}﴾`}</blockquote><cite>${T.s}</cite>${T.a && D.snd !== 'silent' ? '<button class="lis" type="button" id="lis"><svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3 1L14 8L3 15Z"/></svg><span>استمع للآية</span></button>' : ''}</div>`; },
  voice: () => { const n = esc(D.vfrom || 'أصحاب الدعوة'); return `<h2>${esc(tx('voice').h)}</h2>${D.voice ? `<div class="vo"><button class="lis" type="button" id="vo"><svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3 1L14 8L3 15Z"/></svg><span>${VT(false)}</span></button></div>` : soon(`هنا يسمع الضيف رسالة بصوت ${n}. سجّلوها من «الصوت».`)}`; },
  pass: () => { const k = D.k || (live() ? '' : 'NMWZG'); return k ? `<h2>${esc(tx('pass').h)}</h2><div class="pass"><div id="qr" data-q="BSH:${esc(D.slug || 'demo')}:${esc(k)}"></div><p><b>${esc(D.guest || 'ضيفنا الكريم')}</b>${D.kn > 1 ? `<span>الدعوة لعدد ${ar(D.kn)}</span>` : ''}<small>${say('ورّي الكارت ده على الباب، وهو خاص بيك', 'أبرز هذا الكرت عند الدخول، وهو خاص بك', 'أبرز هذه البطاقة عند الدخول، وهي خاصة بك')}</small></p></div>` : ''; },
  thanks: () => isOver() ? `<h2>${esc(tx('thanks').h)}</h2><p class="txt">${rows(tx('thanks').t).map(esc).join('<br>')}</p>` : '',
  cd: () => '<h2>باقي على الفرحة</h2><div class="cd" id="cd"></div>',
  when: () => { const at = when(D.at), z = d => d.toISOString().replace(/[-:]|\.\d+/g, ''), map = /^https:\/\//.test(D.map || '') ? D.map : 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(place());
    const cal = `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(`${cap()} ${names(' و')}`)}&dates=${z(at)}/${z(new Date(+at + 3 * 36e5))}&location=${encodeURIComponent(place())}`;
    return `<h2>الموعد والمكان</h2><div class="day"><span>${fmt(at, { weekday: 'long' })}</span><b>${fmt(at, { day: 'numeric' })}</b><span>${fmt(at, { month: 'long' })}<br>${fmt(at, { year: 'numeric' })}</span></div>
  <p class="mid">${esc(D.hijri || fmt(at, { day: 'numeric', month: 'long', year: 'numeric' }, '-u-ca-islamic-umalqura'))}<small>الساعة ${clock(D.at.slice(11, 16))} ${land().at}</small></p>
  <p class="mid" style="margin-top:22px"><span class="ven">${esc(D.v)}</span><small>${esc(D.addr)}</small></p>
  <div class="act"><a href="${esc(map)}" target="_blank" rel="noopener">افتح الخريطة</a><a href="${cal}" target="_blank" rel="noopener">أضف للتقويم</a></div>
  ${D.women ? `<p class="only">${say('السهرة للسيدات فقط', 'الأمسية للنساء فقط')}</p>` : D.sep && D.vw ? `<p class="only">${D.vw === 'w' ? `${LADY()}<br><small>${esc(D.lad || 'مدخل خاص منفصل')}</small>` : `قاعة الرجال<br><small>${esc(D.men || 'المدخل الرئيسي')}</small>`}</p>` : D.sep ? `<div class="gates">${[['قاعة الرجال', D.men || 'المدخل الرئيسي'], [LADY(), D.lad || 'مدخل خاص منفصل']].map(([a, b]) => `<div><svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><path vector-effect="non-scaling-stroke" d="${HALL}"/></svg>${a}<small>${esc(b)}</small></div>`).join('')}</div>` : ''}`; },
  map: () => `<h2>المكان على الخريطة</h2>${live() ? `<iframe class="map" title="خريطة المكان" loading="lazy" referrerpolicy="no-referrer-when-downgrade" src="https://www.google.com/maps?q=${encodeURIComponent(place())}&hl=ar&z=15&output=embed"></iframe>` : soon('هنا تظهر خريطة جوجل للمكان في رابط الدعوة النهائي.')}`,
  prog: () => D.prog?.length ? `<h2>برنامج اليوم</h2><ol>${D.prog.map(([t, l]) => `<li><time>${t ? clock(t) : ''}</time><span>${esc(l)}</span></li>`).join('')}</ol>` : '',
  adab: () => list(D.women || D.vw === 'w' ? say('قبل ما تيجي', 'قبل حضوركنّ') : 'قبل حضوركم', (D.adab || [D.pray, D.women || (D.sep && D.vw !== 'm') ? say('نرجو عدم التصوير في مكان السيدات، حفاظًا على خصوصيتهن', 'نرجو عدم التصوير في قسم النساء، حفاظًا على الخصوصية') : 'نرجو الاستئذان قبل تصوير أي أحد', 'الاحتفال بلا موسيقى، وفرحتنا بدعائكم ووجودكم', say('الأطفال على الراس والعين', 'أطفالكم على الراس والعين', 'أطفالكم موضع ترحيب')].filter(Boolean)).map(esc)),
  menu: () => list(tx('menu').h, rows(tx('menu').t).map(esc)),
  call: () => { const w = tx('call'); return `<h2>${esc(w.h)}</h2><div class="tel">${rows(w.t).map(r => { const n = r.replace(/[٠-٩]/g, c => '٠١٢٣٤٥٦٧٨٩'.indexOf(c)).match(/\+?\d[\d\s-]{6,}/)?.[0], l = r.split(/[:：]/)[0]; return n ? `<a href="tel:${n.replace(/[^\d+]/g, '')}"><b>${esc(l === r ? 'اتصال' : l)}</b><span dir="ltr">${esc(n.trim())}</span></a>` : `<p>${esc(r)}</p>`; }).join('')}</div>`; },
  story: text('story'), dress: text('dress'), way: text('way'), gift: text('gift'), duaa: text('duaa'),
  nash: () => { const id = D.nash, n = NASH.find(x => x.id === id); return id && /^[\w-]{11}$/.test(id) ? `<h2>${esc(tx('nash').h)}</h2><div class="nash" id="nb"><p>${esc(n ? n.l : 'أنشودة من اختياركم')}</p>${live() ? `<button class="lis" type="button" id="np"><svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3 1L14 8L3 15Z"/></svg><span>شغّل الأنشودة</span></button>` : `<a class="lis" href="https://www.youtube.com/watch?v=${id}" target="_blank" rel="noopener">اسمعها على يوتيوب</a>`}</div>` : ''; },
  rsvp: () => `<h2>${D.women || D.vw === 'w' ? say('هتنوّرينا؟', 'بتنوّرينا؟', 'هل تشرّفيننا؟') : say('هتنوّرونا؟', 'بتنوّرونا؟', 'هل تشرّفوننا؟')}</h2><form id="rs"><label for="rn">الاسم<input id="rn" name="name" required maxlength="80" autocomplete="name" placeholder="اكتب اسمك" value="${esc(D.guest)}"></label>
  <fieldset class="yn"><label><input type="radio" id="ry" name="yn" value="1" checked>بإذن الله حاضرين</label><label><input type="radio" id="rx" name="yn" value="0">نعتذر، ودعواتنا معكم</label></fieldset>
  <div class="nums" id="nm">${(D.women || D.vw === 'w' ? [step('cw', say('سيدات', 'نساء'), 1)] : D.vw === 'm' ? [step('cm', 'رجال', 1)] : [step('cm', 'رجال', 1), step('cw', say('سيدات', 'نساء'), 1)]).join('')}${step('ck', 'أطفال', 0)}</div>
  <button class="send" type="submit">أرسل الرد على واتساب</button><p class="fine">ردّك يصل لأصحاب الدعوة وحدهم</p></form>`,
  wish: () => { if (!D.wm) return ''; const wall = D.wm !== 'wa' && Wall.on(); return `<h2>${esc(tx('wish').h)}</h2><form id="wf"><label for="wn">الاسم<input id="wn" required maxlength="60" placeholder="اكتب اسمك" value="${esc(D.guest)}"></label><label for="wt">المباركة<textarea id="wt" required rows="3" maxlength="300" placeholder="اكتب دعوة من قلبك"></textarea></label>
  <button class="send" type="submit">${wall ? 'انشر المباركة' : 'أرسل المباركة على واتساب'}</button><p class="fine" id="wm" role="status">${wall ? say('مباركتك هتظهر هنا لكل الضيوف', 'مباركتك بتظهر هنا لكل الضيوف', 'ستظهر مباركتك هنا لكل الضيوف') : 'مباركتك تصل لأصحاب الدعوة وحدهم'}</p></form>${wall ? '<div class="wall" id="wl"></div>' : ''}`; },
  end: () => `<div class="end"><p>${closing()}</p></div>`
};
const LADY = () => say('قاعة السيدات', 'قاعة النساء'), VT = on => on ? `بصوت ${esc(D.vfrom || 'أصحاب الدعوة')}` : `اسمع ${esc(D.vfrom || 'أصحاب الدعوة')}`;
const custom = k => { const w = D.tx?.[k]; return w && (w.h || w.t) ? `${w.h ? `<h2>${esc(w.h)}</h2>` : ''}<p class="txt">${rows(w.t).map(esc).join('<br>')}</p>` : ''; };

/* ===== حائط المباركات: قاعدة بيانات لو مضبوطة، وإلا عرض تجريبي على الجهاز ===== */
const Wall = { mine: [],
  on: () => !live() || !!SHOP.api.url,
  async rpc(fn, a) { const r = await fetch(`${SHOP.api.url}/rest/v1/rpc/${fn}`, { method: 'POST', headers: { 'content-type': 'application/json', apikey: SHOP.api.key }, body: JSON.stringify(a) }); if (!r.ok) throw new Error((await r.json().catch(() => ({}))).message || r.status); return r.status === 204 ? null : r.json(); },
  async list() { if (live()) return Wall.rpc('list_wishes', { p_slug: D.slug }); const f = D.g === 'f'; return [...Wall.mine, { name: 'أم عبد الله', message: say('ألف مبروك يا حبايبي، ربنا يتمم بخير ويفرّح قلوبكم', 'ألف مبروك، الله يتمم لكم بخير ويفرّح قلوبكم') }, { name: say('الحاج رضا', 'أبو سعود'), message: { katb: 'بارك الله لكما وجمع بينكما في خير', farah: 'بارك الله لكما وجمع بينكما في خير', khotoba: say('ربنا يتمم لكم على خير', 'الله يتمم لكم على خير'), hinna: say('ربنا يسعدها ويهنّيها', 'الله يسعدها ويهنّيها'), omra: say('تقبّل الله، وعقبالنا يا رب', 'تقبّل الله طاعتهم، والله يكتبها لنا'), najah: say('مبروك النجاح، وعقبال أعلى الدرجات', 'مبروك التخرّج، ومنها للأعلى') }[D.o] || (f ? 'تتربى في عزكم، ويجعلها الله من الصالحات' : 'يتربى في عزكم، ويجعله الله من الصالحين') }]; },
  async add(name, message) { if (live()) return Wall.rpc('add_wish', { p_slug: D.slug, p_name: name, p_message: message }); Wall.mine.unshift({ name, message }); }
};
const drawWall = async () => { const el = $('#wl'); if (!el) return; try { const a = await Wall.list(); el.innerHTML = a.length ? a.map(w => `<blockquote><p>${esc(w.message)}</p><cite>${esc(w.name)}</cite></blockquote>`).join('') : '<p class="fine">كن أول من يبارك</p>'; } catch { el.innerHTML = '<p class="fine">تعذّر تحميل المباركات. جرّب بعد قليل.</p>'; } };

function page() { const at = when(D.at), [lead, H] = intro(), moon = X.k === 'sky' && !X.o.day && X.dark; document.title = `${cap()} ${names(' و')}`;
  const GONE = 'voice cd when map prog adab menu dress way gift rsvp pass thanks'.split(' '), L0 = D.sec || OCC[D.o].sec, L = isOver() ? ['thanks', ...L0.filter(k => !GONE.includes(k))] : D.k && !L0.includes('pass') ? ['pass', ...L0] : L0;
  const body = L.map(k => { const h = (SEC[k] || (() => custom(k)))(); if (!h) return ''; const s = `<div class="dv">${Art.div(X)}</div><section data-k="${esc(k)}">${h}</section>`; return s; }).join('');
  return `${moon ? `<div class="sky">${Art.night(X)}</div>` : ''}<div id="pg" class="${X.lay}"><header>${Art.head(X)}<div class="in">${D.nobsm ? '' : '<p class="bsm">بسم الله الرحمن الرحيم</p>'}${D.guest ? `<p class="lead"><b>${esc(D.guest)}</b></p>` : ''}<p class="lead">${lead}</p><h1 class="${Math.max(D.n1.length, D.n2.length) > 11 ? "long" : ""}">${H}</h1><p class="sum">${fmt(at, { weekday: 'long', day: 'numeric', month: 'long' })}، ${clock(D.at.slice(11, 16))}</p></div></header>${body}
  <p class="by">${D.demo ? 'نموذج للعرض، الأسماء والأماكن غير حقيقية. ' : ''}صُنعت بحب في ${esc(SHOP.name)}</p></div>${X.fx === 'none' ? '' : `<div class="fx ${X.fx}" aria-hidden="true">${Array.from({ length: 12 }, (_, i) => `<i style="left:${(i * 37 + 6) % 96}%;--s:${(9 + i * 5 % 9)}px;--d:${11 + i * 3 % 9}s;animation-delay:-${i * 2.3}s"></i>`).join('')}</div>`}`; }
const coverHTML = () => `<div id="cv">${Art.layers(D, cap()).map(([c, s]) => `<div class="ly ${c}">${s}</div>`).join('')}<div class="hint"><span class="to">${D.guest ? `دعوة خاصة إلى<b>${esc(D.guest)}</b>` : '<b>لأهلنا وأحبابنا</b>'}${D.voice && !isOver() ? `<i class="vh">ومعاها رسالة بصوت ${esc(D.vfrom || 'أصحاب الدعوة')}</i>`.replace('ومعاها', say('ومعاها', 'ومعها')) : ''}</span><button type="button" id="op">${X.open}</button></div></div>`;

function tick() { const el = $('#cd'); if (!el) return; const ms = when(D.at) - Date.now(); if (ms <= 0) { el.innerHTML = `<p>${ms > -8 * 36e5 ? say('الفرحة النهارده، نوّرتونا', 'الفرحة اليوم، نوّرتونا') : 'تمت بحمد الله، شكرًا لدعواتكم'}</p>`; return; }
  const s = ms / 1000 | 0, v = [[s / 86400, 'يوم'], [s / 3600 % 24, 'ساعة'], [s / 60 % 60, 'دقيقة'], [s % 60, 'ثانية']];
  if (!el.children[3]) el.innerHTML = v.map(x => `<div>${ico(STAR)}<b></b><span>${x[1]}</span></div>`).join('');
  v.forEach((x, i) => { el.children[i].children[1].textContent = ar(x[0] | 0); }); }

/* ===== الصوت: صوت واحد فقط في كل لحظة. الخلفية قرآن أو طبيعة، تبدأ مع فتح الدعوة وزر إيقافها ظاهر دائمًا ===== */
let bg = null, bgOn = false, one = null, gap, vo = null, vurl = '', vsrc = '';
/* رسالة بصوت أصحاب الدعوة: تُحفظ نصًا داخل ملف الدعوة، وتتحول هنا لملف صوت */
const vUrl = () => { if (vsrc !== D.voice) { if (vurl) URL.revokeObjectURL(vurl); const [h, b] = D.voice.split(','); vurl = URL.createObjectURL(new Blob([Uint8Array.from(atob(b), c => c.charCodeAt())], { type: h.match(/:(.*?)[;,]/)?.[1] || 'audio/wav' })); vsrc = D.voice; } return vurl; };
const voUI = on => { const b = $('#vo'); if (!b) return; b.lastElementChild.textContent = VT(on); $('path', b).setAttribute('d', on ? 'M2 2H6V14H2ZM10 2H14V14H10Z' : 'M3 1L14 8L3 15Z'); if (!on) b.style.setProperty('--p', 0); };
const voStop = () => { if (!vo) return; const a = vo; vo = null; a.pause(); voUI(false); showSnd(); };
const voPlay = then => { hush(); const a = vo = new Audio(vUrl()); voUI(true); showSnd(); a.ontimeupdate = () => $('#vo')?.style.setProperty('--p', a.currentTime / (a.duration || 1)); const end = () => { if (vo !== a) return; voStop(); then?.(); }; a.onended = end; a.onerror = end; a.play().catch(end); };
const isNat = () => D.snd === 'nature', hasBg = () => D.snd === 'nature' || D.snd === 'bg';
const recOf = () => { const r = RECS[D.rec] || RECS.rahman, T = TEXTS[D.txt]; return D.rec === 'aya' ? (T?.a ? { a: T.a, l: T.s } : RECS.rahman) : r; };
const bgStart = () => { stopOne(); bgOn = true; if (isNat()) { try { Nature.play(D.nat || (X.dark ? 'night' : 'garden')); } catch { bgOn = false; } } else { const r = recOf(); if (!bg || bg.dataset.a !== r.a) { bg?.pause(); bg = new Audio(r.a); bg.dataset.a = r.a; bg.onended = () => { gap = setTimeout(() => bgOn && bg?.play().catch(() => {}), 2500); }; } bg.play().catch(() => { bgOn = false; showSnd(); }); } showSnd(); };
const bgStop = () => { bgOn = false; clearTimeout(gap); bg?.pause(); Nature.stop(); showSnd(); };
const showSnd = () => { if (!D) return; snd.hidden = !opened || !(hasBg() || vo); const live1 = bgOn || !!vo; const n = vo ? `رسالة بصوت ${D.vfrom || 'أصحاب الدعوة'}` : isNat() ? `صوت ${NATS[D.nat] || 'الطبيعة'}` : `تلاوة ${recOf().l}`; snd.setAttribute('aria-pressed', live1); snd.setAttribute('aria-label', `${live1 ? 'إيقاف' : 'تشغيل'} ${n}`); $('span', snd).textContent = live1 ? n : 'الصوت متوقف'; };
const lisUI = on => { const b = $('#lis'); if (!b) return; if (!on) b.style.setProperty('--p', 0); b.lastElementChild.textContent = on ? 'إيقاف التلاوة' : 'استمع للآية'; $('path', b).setAttribute('d', on ? 'M2 2H6V14H2ZM10 2H14V14H10Z' : 'M3 1L14 8L3 15Z'); };
const stopOne = () => { voStop(); if (one) { one.pause(); one = null; lisUI(false); } const f = $('#nb iframe'); if (f) { f.remove(); $('#np').hidden = false; } };
function aya() { if (one) return stopOne(); const was = bgOn; bgStop(); stopOne(); const a = one = new Audio(TEXTS[D.txt].a); lisUI(true); a.ontimeupdate = () => $('#lis')?.style.setProperty('--p', a.currentTime / (a.duration || 1)); const end = () => { if (one !== a) return; stopOne(); if (was) bgStart(); }; a.onended = end; a.onerror = end; a.play().catch(end); }
function nasheed() { bgStop(); stopOne(); const f = document.createElement('iframe'); f.className = 'yt'; f.title = 'أنشودة'; f.allow = 'autoplay; encrypted-media; picture-in-picture'; f.allowFullscreen = true; f.src = `https://www.youtube-nocookie.com/embed/${D.nash}?autoplay=1&rel=0&playsinline=1`; $('#np').hidden = true; $('#nb').append(f); }
const hush = () => { stopOne(); bgStop(); };

function open(quiet) { const cv = $('#cv'); if (!cv || opened) return; opened = true; root.classList.remove('shut'); cv.classList.add('go'); if ((hasBg() || D.voice) && !quiet && !isOver()) { const bgGo = () => hasBg() && bgStart(); D.voice && D.vauto !== false ? voPlay(bgGo) : bgGo(); snd.classList.add('say'); setTimeout(() => snd.classList.remove('say'), 6500); } showSnd(); setTimeout(() => cv.remove(), 2800); }

let qrLib; const drawQR = async () => { const el = $('#qr'); if (!el) return; qrLib ??= new Promise((ok, no) => { const s = document.createElement('script'); s.src = 'lib/qrcode.js'; s.onload = ok; s.onerror = no; document.head.append(s); }); try { await qrLib; const q = qrcode(0, 'M'); q.addData(el.dataset.q); q.make(); const n = q.getModuleCount(); let p = ''; for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) if (q.isDark(y, x)) p += `M${x} ${y}h1v1h-1z`; el.innerHTML = `<svg viewBox="-3 -3 ${n + 6} ${n + 6}" role="img" aria-label="باركود الدخول" shape-rendering="crispEdges"><rect x="-3" y="-3" width="${n + 6}" height="${n + 6}" fill="#fff"/><path d="${p}" fill="#111"/></svg>`; } catch { el.textContent = 'تعذّر تحميل الباركود. حدّث الصفحة.'; } };

function render(d, keep) { d = { ...d }; if (d.vw && !d.sep) d.vw = ''; if (d.vw === 'w') { if (d.wtm && d.wtm !== d.at.slice(11)) { d.at = d.at.slice(0, 11) + d.wtm; d.prog = []; } if (d.wv) { d.v = d.wv; d.map = ''; } if (d.wph) d.phone = d.wph; }
  const same = keep && D && D.o === d.o && (D.ds || '') === (d.ds || ''), sk = x => JSON.stringify([x?.snd, x?.rec, x?.txt, x?.nat, x?.voice?.length]), snds = sk(D); D = d; X = Art.design(D); if (!same) { opened = false; scrollTo(0, 0); hush(); } else { stopOne(); if (snds !== sk(D)) bgStop(); }
  document.body.dataset.f = X.font; document.body.style.cssText = `${Art.vars(X.pal, X.dark)};--f:${Art.FONTS[X.font][1]}`; root.classList.toggle('shut', !opened); root.innerHTML = page() + (opened ? '' : coverHTML()); tick(); drawWall(); drawQR(); showSnd(); }

root.addEventListener('click', e => { if (e.target.closest('#cv')) return open(); if (e.target.closest('#vo')) return vo ? voStop() : voPlay(bgOn ? bgStart : null); if (e.target.closest('button#lis')) return aya(); if (e.target.closest('#np')) return nasheed(); if (e.target.closest('#wa2')) return go(D.phone, Wall.last); const s = e.target.closest('[data-s]'); if (s) { const o = $('#' + s.dataset.s), v = Math.max(0, Math.min(30, (o.dataset.v ?? (o.id === 'ck' ? 0 : 1)) * 1 + +s.dataset.d)); o.dataset.v = v; o.textContent = ar(v); } });
root.addEventListener('change', e => { if (e.target.name === 'yn') $('#nm').hidden = e.target.value === '0'; });
root.addEventListener('submit', async e => { e.preventDefault(); const f = e.target;
  if (f.id === 'wf') { const n = $('#wn').value.trim(), t = $('#wt').value.trim(); if (!n || !t) return; const msg = `السلام عليكم، مباركة ${cap()} ${names(' و')}\nمن: ${n}\n${t}`; if (!$('#wl')) return go(D.phone, msg);
    const b = $('.send', f); b.disabled = true; try { await Wall.add(n, t); $('#wt').value = ''; Wall.last = msg; $('#wm').innerHTML = `مباركتك ظهرت، جزاك الله خيرًا.${D.wm === 'both' ? ' <button type="button" id="wa2">ابعتها كمان على واتساب</button>' : ''}`; await drawWall(); } catch (x) { $('#wm').textContent = /link/.test(x.message) ? 'اكتب المباركة من غير روابط أو أرقام.' : /slow/.test(x.message) ? 'استنى شوية وجرّب تاني.' : 'المباركة ما اتبعتتش. جرّب تاني.'; } b.disabled = false; return; }
  const n = i => { const o = $('#' + i); return o ? +(o.dataset.v ?? (i === 'ck' ? 0 : 1)) : 0; }, c = [['cm', 'رجال'], ['cw', 'سيدات'], ['ck', 'أطفال']].filter(x => n(x[0])).map(x => `${x[1]}: ${ar(n(x[0]))}`).join('، ');
  go(D.phone, [`السلام عليكم، ردّ على دعوة ${cap()} ${names(' و')}`, `الاسم: ${$('#rn').value}`, f.yn.value === '1' ? `الحضور: بإذن الله حاضرين${c ? ` (${c})` : ''}` : 'نعتذر عن الحضور'].join('\n')); });
snd.onclick = () => { snd.classList.remove('say'); vo ? voStop() : bgOn ? bgStop() : hasBg() ? bgStart() : D.voice && voPlay(); };
let back = false; document.addEventListener('visibilitychange', () => { if (document.hidden) { back = bgOn; hush(); } else if (back) { back = false; bgStart(); } });
addEventListener('message', e => { if (e.source !== parent || !e.data) return; if (e.data.hush) { hush(); } if (OCC[e.data.d?.o]) { render(e.data.d, true); if (e.data.open) open(true); } if (e.data.go) { open(true); const s = $(`[data-k="${CSS.escape(e.data.go)}"]`); if (s) scrollTo({ top: s.getBoundingClientRect().top + scrollY - 40, behavior: 'smooth' }); } });
setInterval(tick, 1000);

/* مصدر البيانات: نافذة المتجر، أو ملف عميل ?c=اسم-الملف&g=اسم الضيف، أو نموذج ?demo=katb&ds=masjid */
(async () => { const q = new URLSearchParams(location.search); let d; try { d = JSON.parse(window.name); } catch {} if (OCC[d?.o]) return render(d);
  if (parent !== window) parent.postMessage({ need: 1 }, '*');
  const c = q.get('c'); if (c && /^[\w-]+$/.test(c)) try { const r = await fetch(`clients/${c}.json`); if (!r.ok) throw 0; d = await r.json(); d.slug = c; if (q.has('g')) d.guest = q.get('g').slice(0, 60); if (/^[mw]$/.test(q.get('v'))) d.vw = q.get('v'); if (/^[A-Z0-9]{5,8}$/.test(q.get('k'))) { d.k = q.get('k'); d.kn = Math.min(30, +q.get('n') || 1); } return render(d); } catch { root.innerHTML = '<p style="padding:40vh 24px;text-align:center">تعذّر فتح الدعوة. تأكد من الرابط أو تواصل مع أصحاب المناسبة.</p>'; return; }
  const o = OCC[q.get('demo')] ? q.get('demo') : 'katb'; const kh = q.get('r') === 'kh'; render({ o, demo: 1, ds: q.get('ds') || '', ...OCC[o].data, ...(kh ? { ...OCC[o].kh, addr: CTRY.sa.city, c: 'sa', dl: 'kh' } : {}) }); })();
})();
