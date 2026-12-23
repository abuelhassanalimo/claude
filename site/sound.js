/* أصوات طبيعة مولّدة بالكود: ماء، نسيم، عصافير. لا نغمات ولا آلات موسيقية. */
(() => {
let ctx, out, timer, on = false;
const noise = () => { const b = ctx.createBuffer(1, ctx.sampleRate * 4, ctx.sampleRate), d = b.getChannelData(0); let l = 0; for (let i = 0; i < d.length; i++) { l = (l + .03 * (Math.random() * 2 - 1)) / 1.03; d[i] = l * 3.2 + (Math.random() * 2 - 1) * .12; } for (let i = 0, n = ctx.sampleRate / 4; i < n; i++) { const k = i / n, e = d.length - n + i | 0; d[e] = d[e] * (1 - k) + d[i] * k; } const s = ctx.createBufferSource(); s.buffer = b; s.loop = true; return s; };
const bed = (type, f, q, g, lfo) => { const s = noise(), fl = ctx.createBiquadFilter(), a = ctx.createGain(), o = ctx.createOscillator(), og = ctx.createGain(); fl.type = type; fl.frequency.value = f; fl.Q.value = q; a.gain.value = g; o.frequency.value = lfo; og.gain.value = g * .45; o.connect(og).connect(a.gain); s.connect(fl).connect(a).connect(out); s.start(); o.start(); };
const chirp = () => { const t = ctx.currentTime + .05, base = 2500 + Math.random() * 1700, n = 2 + Math.random() * 4 | 0, pan = ctx.createStereoPanner(); pan.pan.value = Math.random() * 1.4 - .7; pan.connect(out);
  for (let i = 0; i < n; i++) { const o = ctx.createOscillator(), g = ctx.createGain(), s = t + i * (.11 + Math.random() * .05), up = Math.random() > .5 ? 1.25 : .8; o.frequency.setValueAtTime(base, s); o.frequency.exponentialRampToValueAtTime(base * up, s + .05); o.frequency.exponentialRampToValueAtTime(base * .95, s + .09); g.gain.setValueAtTime(0, s); g.gain.linearRampToValueAtTime(.05, s + .015); g.gain.exponentialRampToValueAtTime(.0005, s + .1); o.connect(g).connect(pan); o.start(s); o.stop(s + .12); } };
const loop = night => { timer = setTimeout(() => { if (on && !night) chirp(); loop(night); }, 1400 + Math.random() * 4200); };
window.Nature = {
  get on() { return on; },
  play(night) { if (!ctx) { ctx = new (window.AudioContext || window.webkitAudioContext)(); out = ctx.createGain(); out.gain.value = 0; out.connect(ctx.destination); bed('bandpass', night ? 420 : 900, .6, night ? .5 : .4, .13); bed('highpass', 2600, .3, night ? .05 : .16, .31); loop(night); } ctx.resume(); on = true; out.gain.cancelScheduledValues(0); out.gain.setTargetAtTime(.5, ctx.currentTime, .8); },
  stop() { if (!ctx) return; on = false; out.gain.cancelScheduledValues(0); out.gain.setTargetAtTime(0, ctx.currentTime, .15); }
};
})();
