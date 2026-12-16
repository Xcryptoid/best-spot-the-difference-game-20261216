// Tiny WebAudio sound effects, generated with oscillators. No audio files.
let ctx = null;
function ac() {
  if (!ctx) {
    try { ctx = new (window.AudioContext || window.webkitAudioContext)(); } catch { return null; }
  }
  if (ctx.state === 'suspended') ctx.resume();
  return ctx;
}
function tone(freq, at, dur, type = 'sine', gain = 0.16) {
  const a = ac(); if (!a) return;
  const o = a.createOscillator(), g = a.createGain();
  o.type = type; o.frequency.value = freq;
  g.gain.setValueAtTime(gain, a.currentTime + at);
  g.gain.exponentialRampToValueAtTime(0.001, a.currentTime + at + dur);
  o.connect(g).connect(a.destination);
  o.start(a.currentTime + at); o.stop(a.currentTime + at + dur + 0.02);
}
export const sfx = {
  found(streak = 1) { tone(660 + streak * 60, 0, 0.16, 'triangle'); tone(990 + streak * 60, 0.09, 0.22, 'triangle'); },
  wrong() { tone(180, 0, 0.22, 'sawtooth', 0.1); tone(140, 0.08, 0.26, 'sawtooth', 0.1); },
  hint() { tone(880, 0, 0.14, 'sine'); tone(1174, 0.1, 0.2, 'sine'); },
  clear() { [523, 659, 784, 1046].forEach((f, i) => tone(f, i * 0.13, 0.3, 'triangle')); },
  over() { [392, 330, 262].forEach((f, i) => tone(f, i * 0.18, 0.34, 'triangle')); },
  click() { tone(520, 0, 0.07, 'triangle', 0.08); },
};
