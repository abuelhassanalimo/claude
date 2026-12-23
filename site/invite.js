(() => {
const $ = (s, r = document) => r.querySelector(s), root = $('#inv'), snd = $('#snd');
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
const ar = n => Number(n).toLocaleString('ar-EG', { useGrouping: false });
let D, opened = false, wantNature = false, audio;

/* وقت القاهرة الصحيح أيًا كان مكان الضيف (شامل التوقيت الصيفي) */
const cairo = at => { const [y, m, d, h, i] = at.split(/\D/).map(Number), u = Date.UTC(y, m - 1, d, h, i); const off = t => { const p = Object.fromEntries(new Intl.DateTimeFormat('en-US', { timeZone: 'Africa/Cairo', hourCycle: 'h23', year: 'numeric', month: 'numeric', day: 'numeric', hour: 'numeric', minute: 'numeric' }).formatToParts(t).map(x => [x.type, +x.value])); return Date.UTC(p.year, p.month - 1, p.day, p.hour, p.minute) - t; }; return new Date(u - off(u - off(u))); };
const fmt = (d, o, cal = '') => new Intl.DateTimeFormat('ar-EG' + cal, { timeZone: 'Africa/Cairo', ...o }).format(d);
const clock = t => { const [h, m] = t.split(':').map(Number); return `${ar(h % 12 || 12)}:${m < 10 ? ar(0) : ''}${ar(m)} ${h < 12 ? 'ص' : 'م'}`; };
const wa = (phone, t) => `https://wa.me/${String(phone || '').replace(/\D/g, '')}?text=${encodeURIComponent(t)}`;
const STAR = 'M50 0L64.500 15H85V35.500L100 50L85 64.500V85H64.500L50 100L35.500 85H15V64.500L0 50L15 35.500V15H35.500Z';

const intro = () => { const b = x => `<b>${esc(x)}</b>`, f = D.g === 'f';
  const fam = [D.by1, D.by2].filter(Boolean).map(b).join(' و');
  return {
    katb: [`يتشرّف ${fam} بدعوتكم لحضور عقد قران`, `${esc(D.n1)}<i>و</i>${esc(D.n2)}`],
    farah: [`يتشرّف ${fam} بدعوتكم لمشاركتهم فرحة زفاف`, `${esc(D.n1)}<i>و</i>${esc(D.n2)}`],
    hinna: [`بقلوب مليانة فرحة، يدعوكنّ ${fam} لليلة حنّة العروس`, esc(D.n2)],
    sabou: [`الحمد لله الذي بنعمته تتم الصالحات، ${f ? 'نوّرت بيتنا' : 'نوّر بيتنا'}. يدعوكم ${fam} لسبوع`, esc(D.n1)],
    aqiqa: [`بفضل الله وكرمه رُزقنا ${f ? 'بمولودتنا' : 'بمولودنا'}، ويسعد ${fam} حضوركم وليمة عقيقة`, esc(D.n1)]
  }[D.o]; };
const closing = () => ({ katb: 'اللهم بارك لهما، وبارك عليهما، واجمع بينهما في خير', farah: 'اللهم بارك لهما، وبارك عليهما، واجمع بينهما في خير', hinna: 'ربنا يتمم لها على خير، ويجعل بيتها عامرًا بالمودة', sabou: D.g === 'f' ? 'اللهم أنبتها نباتًا حسنًا، واجعلها قرة عين لوالديها' : 'اللهم أنبته نباتًا حسنًا، واجعله قرة عين لوالديه', aqiqa: D.g === 'f' ? 'بارك الله لكم في الموهوبة لكم، ورُزقتم برّها' : 'بارك الله لكم في الموهوب لكم، ورُزقتم برّه' })[D.o];
const HALL = 'M2 100V38C2 20 26 15 50 1C74 15 98 20 98 38V100Z';
const step = (id, l, v) => `<label for="${id}m">${l}<span class="st"><button type="button" id="${id}m" data-s="${id}" data-d="-1" aria-label="${l}: أقل">−</button><output id="${id}">${ar(v)}</output><button type="button" data-s="${id}" data-d="1" aria-label="${l}: أكثر">+</button></span></label>`;

function page() {
  const at = cairo(D.at), T = TEXTS[D.txt], [lead, names] = intro(), z = at.toISOString().replace(/[-:]|\.\d+/g, ''), z2 = new Date(+at + 3 * 36e5).toISOString().replace(/[-:]|\.\d+/g, '');
  const plain = [D.n1, D.n2].filter(Boolean).join(' و'), what = `${OCC[D.o].t} ${plain}`, place = [D.v, D.addr].filter(Boolean).join('، ');
  const map = D.map && /^https:\/\//.test(D.map) ? D.map : 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(place);
  const cal = `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(what)}&dates=${z}/${z2}&location=${encodeURIComponent(place)}`;
  const dv = `<div class="dv">${Art.div(D.o)}</div>`, adab = [D.pray, D.women || D.sep ? 'نرجو عدم التصوير في مكان السيدات، حفاظًا على خصوصيتهن' : 'نرجو الاستئذان قبل تصوير أي أحد', 'الاحتفال بلا موسيقى، وفرحتنا بدعائكم ووجودكم', 'الأطفال على الراس والعين'].filter(Boolean);
  document.title = what;
  return `${D.o === 'sabou' ? `<div class="sky">${Art.SKY}</div>` : ''}<div id="pg"><header>${Art.HEAD[D.o]()}<div class="in"><p class="bsm">بسم الله الرحمن الرحيم</p>${D.guest ? `<p class="lead"><b>${esc(D.guest)}</b></p>` : ''}<p class="lead">${lead}</p><h1>${names}</h1><p class="sum">${fmt(at, { weekday: 'long', day: 'numeric', month: 'long' })}، ${clock(D.at.slice(11, 16))}</p></div></header>
  ${dv}<section class="aya"><blockquote class="${T.k === 'h' ? 'h' : ''}">${T.k === 'h' ? `قال رسول الله ﷺ: «${T.t}»` : `﴿${T.t}﴾`}</blockquote><cite>${T.s}</cite>${T.a && D.snd !== 'silent' ? `<button class="lis" type="button" id="lis"><svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3 1L14 8L3 15Z"/></svg><span>استمع للتلاوة</span></button>` : ''}</section>
  ${dv}<section><h2>باقي على الفرحة</h2><div class="cd" id="cd"></div></section>
  ${dv}<section><h2>الموعد والمكان</h2><div class="day"><span>${fmt(at, { weekday: 'long' })}</span><b>${fmt(at, { day: 'numeric' })}</b><span>${fmt(at, { month: 'long' })}<br>${fmt(at, { year: 'numeric' })}</span></div>
  <p class="mid">${esc(D.hijri || fmt(at, { day: 'numeric', month: 'long', year: 'numeric' }, '-u-ca-islamic-umalqura'))}<small>الساعة ${clock(D.at.slice(11, 16))} بتوقيت القاهرة</small></p>
  <p class="mid" style="margin-top:22px"><span class="ven">${esc(D.v)}</span><small>${esc(D.addr)}</small></p>
  <div class="act"><a href="${esc(map)}" target="_blank" rel="noopener">افتح الخريطة</a><a href="${cal}" target="_blank" rel="noopener">أضف للتقويم</a></div>
  ${D.women ? '<p class="only">السهرة للسيدات فقط</p>' : D.sep ? `<div class="gates">${[['قاعة الرجال', D.men || 'المدخل الرئيسي'], ['قاعة السيدات', D.lad || 'مدخل خاص منفصل']].map(([a, b]) => `<div><svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><path vector-effect="non-scaling-stroke" d="${HALL}"/></svg>${a}<small>${esc(b)}</small></div>`).join('')}</div>` : ''}</section>
  ${D.prog?.length ? `${dv}<section><h2>برنامج اليوم</h2><ol>${D.prog.map(([t, l]) => `<li><time>${clock(t)}</time><span>${esc(l)}</span></li>`).join('')}</ol></section>` : ''}
  ${dv}<section><h2>${D.women ? 'قبل ما تيجي' : 'قبل حضوركم'}</h2><ul>${adab.map(x => `<li><svg viewBox="0 0 100 100" aria-hidden="true"><path d="${STAR}"/></svg><span>${esc(x)}</span></li>`).join('')}</ul></section>
  ${dv}<section><h2>${D.women ? 'هتنوّرينا؟' : 'هتنوّرونا؟'}</h2><form id="rs"><label for="rn">الاسم<input id="rn" name="name" required autocomplete="name" placeholder="اكتب اسمك" value="${esc(D.guest)}"></label>
  <fieldset class="yn"><label><input type="radio" id="ry" name="yn" value="1" checked>بإذن الله حاضرين</label><label><input type="radio" id="rx" name="yn" value="0">نعتذر، ودعواتنا معكم</label></fieldset>
  <div class="nums" id="nm">${(D.women ? [step('cw', 'سيدات', 1)] : [step('cm', 'رجال', 1), step('cw', 'سيدات', 1)]).join('')}${step('ck', 'أطفال', 0)}</div>
  <label for="rd">${/sabou|aqiqa/.test(D.o) ? 'دعوة للمولود' : D.women ? 'دعوة للعروس' : 'دعوة للعروسين'}<textarea id="rd" name="dua" rows="2" placeholder="اكتب دعوة من قلبك"></textarea></label>
  <button class="send" type="submit">أرسل الرد على واتساب</button><p class="fine">ردّك يصل لأصحاب الدعوة وحدهم</p></form></section>
  ${dv}<section class="end"><p>${closing()}</p><small>${D.demo ? 'نموذج للعرض، الأسماء والأماكن غير حقيقية. ' : ''}صُنعت بحب في ${esc(SHOP.name)}</small></section></div>`;
}
function coverHTML() { const c = Art.COVERS[D.o](OCC[D.o].t);
  return `<div id="cv">${c.back ? `<div class="bk">${c.back}</div>` : ''}${c.full ? `<div class="lf w">${c.full}</div>` : `<div class="lf l">${c.leaves}</div><div class="lf r">${c.leaves}</div>`}${c.frame ? `<div class="fr">${c.frame}</div>` : ''}<div class="hint"><span class="to">${D.guest ? `دعوة خاصة إلى<b>${esc(D.guest)}</b>` : '<b>لأهلنا وأحبابنا</b>'}</span><button type="button" id="op">${OCC[D.o].open}</button></div></div>`; }

function tick() { const el = $('#cd'); if (!el) return; const ms = cairo(D.at) - Date.now(); if (ms <= 0) { el.innerHTML = `<p>${ms > -8 * 36e5 ? 'الفرحة النهارده، نوّرتونا' : 'تمت بحمد الله، شكرًا لدعواتكم'}</p>`; return; }
  const s = ms / 1000 | 0, v = [[s / 86400, 'يوم'], [s / 3600 % 24, 'ساعة'], [s / 60 % 60, 'دقيقة'], [s % 60, 'ثانية']];
  if (!el.children[3]) el.innerHTML = v.map(x => `<div><svg viewBox="0 0 100 100" aria-hidden="true"><path d="${STAR}"/></svg><b></b><span>${x[1]}</span></div>`).join('');
  v.forEach((x, i) => { el.children[i].children[1].textContent = ar(x[0] | 0); }); }

const showSnd = () => { snd.hidden = !opened || D.snd === 'silent' || !wantNature; snd.setAttribute('aria-pressed', Nature.on); snd.setAttribute('aria-label', 'صوت الطبيعة'); snd.title = Nature.on ? 'إيقاف صوت الطبيعة' : 'تشغيل صوت الطبيعة'; };
const stopAya = () => { if (audio) { audio.pause(); audio = null; } const b = $('#lis'); if (b) { b.style.setProperty('--p', 0); b.lastElementChild.textContent = 'استمع للتلاوة'; $('path', b).setAttribute('d', 'M3 1L14 8L3 15Z'); } };
/* القرآن لا يعمل تلقائيًا أبدًا، وتسكت كل الأصوات أثناء التلاوة */
function aya() { if (audio) { stopAya(); return; } const was = Nature.on, b = $('#lis'); Nature.stop(); showSnd(); const a = audio = new Audio(TEXTS[D.txt].a);
  b.lastElementChild.textContent = 'إيقاف التلاوة'; $('path', b).setAttribute('d', 'M2 2H6V14H2ZM10 2H14V14H10Z');
  a.ontimeupdate = () => b.style.setProperty('--p', a.currentTime / (a.duration || 1)); const end = () => { if (audio !== a) return; stopAya(); if (was) { Nature.play(D.o === 'sabou'); showSnd(); } }; a.onended = end; a.onerror = end; a.play().catch(end); }

function open(quiet) { const cv = $('#cv'); if (!cv || opened) return; opened = true; root.classList.remove('shut'); cv.classList.add('go'); if (wantNature && !quiet) try { Nature.play(D.o === 'sabou'); } catch {} showSnd(); setTimeout(() => cv.remove(), 2700); parent !== window && parent.postMessage({ opened: 1 }, '*'); }

function render(d, keep) { const same = keep && D && D.o === d.o; D = d; if (!same) { opened = false; Nature.stop(); scrollTo(0, 0); } stopAya(); wantNature = D.snd === 'nature'; if (!wantNature) Nature.stop(); document.body.dataset.o = D.o; root.classList.toggle('shut', !opened); root.innerHTML = page() + (opened ? '' : coverHTML()); tick(); showSnd(); }

root.addEventListener('click', e => { if (e.target.closest('#cv')) return open(); if (e.target.closest('#lis')) return aya(); const s = e.target.closest('[data-s]'); if (s) { const o = $('#' + s.dataset.s), v = Math.max(0, Math.min(30, (o.dataset.v ?? (o.id === 'ck' ? 0 : 1)) * 1 + +s.dataset.d)); o.dataset.v = v; o.textContent = ar(v); } });
root.addEventListener('change', e => { if (e.target.name === 'yn') $('#nm').hidden = e.target.value === '0'; });
root.addEventListener('submit', e => { e.preventDefault(); const f = e.target, n = i => { const o = $('#' + i); return o ? +(o.dataset.v ?? (i === 'ck' ? 0 : 1)) : 0; }, yes = f.yn.value === '1';
  const c = [['cm', 'رجال'], ['cw', 'سيدات'], ['ck', 'أطفال']].filter(x => n(x[0])).map(x => `${x[1]}: ${ar(n(x[0]))}`).join('، ');
  const t = [`السلام عليكم، ردّ على دعوة ${OCC[D.o].t} ${[D.n1, D.n2].filter(Boolean).join(' و')}`, `الاسم: ${$("#rn").value}`, yes ? `الحضور: بإذن الله حاضرين (${c})` : 'نعتذر عن الحضور', f.dua.value && `الدعوة: ${f.dua.value}`].filter(Boolean).join('\n');
  const a = document.createElement('a'); a.href = wa(D.phone, t); a.target = '_blank'; a.rel = 'noopener'; document.body.append(a); a.click(); a.remove(); });
snd.onclick = () => { if (Nature.on) Nature.stop(); else { stopAya(); Nature.play(D.o === 'sabou'); } showSnd(); };
document.addEventListener('visibilitychange', () => { if (document.hidden) { Nature.stop(); stopAya(); showSnd(); } });
addEventListener('message', e => { if (e.source !== parent || !e.data) return; if (e.data.hush) { Nature.stop(); stopAya(); showSnd(); } if (OCC[e.data.d?.o]) { render(e.data.d, true); if (e.data.open) open(true); } });
setInterval(tick, 1000);

/* مصدر البيانات: نافذة المتجر، أو ملف عميل ?c=اسم-الملف&g=اسم الضيف، أو نموذج ?demo=katb */
(async () => { const q = new URLSearchParams(location.search); let d; try { d = JSON.parse(window.name); } catch {} if (OCC[d?.o]) return render(d);
  if (parent !== window) parent.postMessage({ need: 1 }, '*');
  const c = q.get('c'); if (c && /^[\w-]+$/.test(c)) try { const r = await fetch(`clients/${c}.json`); if (!r.ok) throw 0; d = await r.json(); if (q.has('g')) d.guest = q.get('g'); return render(d); } catch { root.innerHTML = '<p style="padding:40vh 24px;text-align:center">تعذّر فتح الدعوة. تأكد من الرابط أو تواصل مع أصحاب المناسبة.</p>'; return; }
  const o = OCC[q.get('demo')] ? q.get('demo') : 'katb'; render({ o, demo: 1, ...OCC[o].data }); })();
})();
