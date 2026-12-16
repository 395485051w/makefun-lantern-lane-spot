// Tiny WebAudio chimes, synthesised on the spot: no sound files to load.
let context = null;

function ensureContext() {
  if (!context) {
    const AudioCtor = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtor) return null;
    context = new AudioCtor();
  }
  if (context.state === "suspended") context.resume();
  return context;
}

function tone(freq, start, length, type = "sine", gain = 0.12) {
  const ctx = ensureContext();
  if (!ctx) return;
  const osc = ctx.createOscillator();
  const amp = ctx.createGain();
  const t = ctx.currentTime + start;
  osc.type = type;
  osc.frequency.setValueAtTime(freq, t);
  amp.gain.setValueAtTime(0, t);
  amp.gain.linearRampToValueAtTime(gain, t + 0.015);
  amp.gain.exponentialRampToValueAtTime(0.0001, t + length);
  osc.connect(amp).connect(ctx.destination);
  osc.start(t);
  osc.stop(t + length + 0.05);
}

// A rising two-note chime; the pitch climbs with the player's streak.
export function playFound(streak = 1) {
  const base = 660 * Math.pow(1.059, Math.min(streak - 1, 7));
  tone(base, 0, 0.22);
  tone(base * 1.5, 0.09, 0.3);
}

export function playWrong() {
  tone(196, 0, 0.22, "triangle", 0.14);
  tone(147, 0.1, 0.28, "triangle", 0.12);
}

export function playHint() {
  tone(880, 0, 0.18, "sine", 0.08);
  tone(1175, 0.12, 0.24, "sine", 0.08);
}

export function playLevelComplete() {
  [523, 659, 784, 1047].forEach((freq, i) => tone(freq, i * 0.13, 0.42));
}

export function playTimeUp() {
  [392, 330, 262].forEach((freq, i) => tone(freq, i * 0.18, 0.4, "triangle", 0.12));
}
