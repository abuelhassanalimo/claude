/* أصوات طبيعة مولّدة بالكود: عصافير وماء، ليل هادئ، مطر، بحر. لا نغمات ولا آلات موسيقية. */
(() => {
let ctx, on = '', timer; const G = {};
const noise = () => { const b = ctx.createBuffer(1, ctx.sampleRate * 4, ctx.sampleRate), d = b.getChannelData(0); let l = 0; for (let i = 0; i < d.length; i++) { l = (l + .03 * (Math.random() * 2 - 1)) / 1.03; d[i] = l * 3.2 + (Math.random() * 2 - 1) * .12; } for (let i = 0, n = ctx.sampleRate / 4; i < n; i++) { const k = i / n, e = d.length - n + i | 0; d[e] = d[e] * (1 - k) + d[i] * k; } const s = ctx.createBufferSource(); s.buffer = b; s.loop = true; return s; };
const bed = (out, type, f, q, g, lfo, dep = .45) => { const s = noise(), fl = ctx.createBiquadFilter(), a = ctx.createGain(), o = ctx.createOscillator(), og = ctx.createGain(); fl.type = type; fl.frequency.value = f; fl.Q.value = q; a.gain.value = g; o.frequency.value = lfo; og.gain.value = g * dep; o.connect(og).connect(a.gain); s.connect(fl).connect(a).connect(out); s.start(); o.start(); };
const BEDS = { garden: [['bandpass', 900, .6, .4, .13], ['highpass', 2600, .3, .16, .31]], night: [['bandpass', 420, .6, .5, .13], ['highpass', 2600, .3, .05, .31]], rain: [['highpass', 1800, .4, 1.1, .07, .15], ['bandpass', 500, .5, .22, .11, .3]], sea: [['lowpass', 520, .4, .55, .09, .8], ['highpass', 1500, .3, .3, .09, .9]] };
const chirp = out => { const t = ctx.currentTime + .05, base = 2500 + Math.random() * 1700, n = 2 + Math.random() * 4 | 0, pan = ctx.createStereoPanner(); pan.pan.value = Math.random() * 1.4 - .7; pan.connect(out);
  for (let i = 0; i < n; i++) { const o = ctx.createOscillator(), g = ctx.createGain(), s = t + i * (.11 + Math.random() * .05), up = Math.random() > .5 ? 1.25 : .8; o.frequency.setValueAtTime(base, s); o.frequency.exponentialRampToValueAtTime(base * up, s + .05); o.frequency.exponentialRampToValueAtTime(base * .95, s + .09); g.gain.setValueAtTime(0, s); g.gain.linearRampToValueAtTime(.05, s + .015); g.gain.exponentialRampToValueAtTime(.0005, s + .1); o.connect(g).connect(pan); o.start(s); o.stop(s + .12); } };
const loop = () => { clearTimeout(timer); timer = setTimeout(() => { if (on === 'garden') { chirp(G.garden); loop(); } }, 1400 + Math.random() * 4200); };
const fade = (g, v, t) => { g.gain.cancelScheduledValues(0); g.gain.setTargetAtTime(v, ctx.currentTime, t); };
window.Nature = {
  get on() { return on; },
  play(k) { if (!BEDS[k]) k = 'garden'; ctx ??= new (window.AudioContext || window.webkitAudioContext)(); if (!G[k]) { G[k] = ctx.createGain(); G[k].gain.value = 0; G[k].connect(ctx.destination); BEDS[k].forEach(b => bed(G[k], ...b)); } for (const x in G) if (x !== k) fade(G[x], 0, .15); ctx.resume(); on = k; fade(G[k], .5, .8); loop(); },
  stop() { if (!ctx) return; on = ''; for (const x in G) fade(G[x], 0, .15); }
};
})();
