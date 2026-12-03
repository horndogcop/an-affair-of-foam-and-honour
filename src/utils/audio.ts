/**
 * Web Audio API synthesizer for Victorian polyethylene dueling soundscapes.
 * Uses native AudioContext clock scheduling for sample-accurate multi-sound sequences.
 */

let audioCtx: AudioContext | null = null;

function getAudioContext(): AudioContext | null {
  if (typeof window === "undefined") return null;
  if (!audioCtx) {
    const AudioContextClass =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (AudioContextClass) {
      audioCtx = new AudioContextClass();
    }
  }
  if (audioCtx && audioCtx.state === "suspended") {
    audioCtx.resume();
  }
  return audioCtx;
}

/**
 * Resonant hollow acoustic thwack of closed-cell polyethylene.
 */
export function playFoamThwack(delay = 0) {
  const ctx = getAudioContext();
  if (!ctx) return;

  const now = ctx.currentTime + delay;

  const osc = ctx.createOscillator();
  const gain = ctx.createGain();

  osc.type = "sine";
  osc.frequency.setValueAtTime(135, now);
  osc.frequency.exponentialRampToValueAtTime(42, now + 0.16);

  gain.gain.setValueAtTime(0.6, now);
  gain.gain.exponentialRampToValueAtTime(0.001, now + 0.16);

  osc.connect(gain);
  gain.connect(ctx.destination);

  osc.start(now);
  osc.stop(now + 0.18);

  const bufferSize = Math.floor(ctx.sampleRate * 0.05);
  const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < bufferSize; i++) {
    data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (ctx.sampleRate * 0.012));
  }

  const noise = ctx.createBufferSource();
  noise.buffer = buffer;

  const filter = ctx.createBiquadFilter();
  filter.type = "lowpass";
  filter.frequency.value = 500;

  const noiseGain = ctx.createGain();
  noiseGain.gain.setValueAtTime(0.35, now);
  noiseGain.gain.exponentialRampToValueAtTime(0.005, now + 0.05);

  noise.connect(filter);
  filter.connect(noiseGain);
  noiseGain.connect(ctx.destination);

  noise.start(now);
  noise.stop(now + 0.06);
}

/**
 * Deep muffled, cushioned thud of silk stovepipe top hat struck by foil.
 */
export function playMuffledHatThud(delay = 0) {
  const ctx = getAudioContext();
  if (!ctx) return;

  const now = ctx.currentTime + delay;

  const osc = ctx.createOscillator();
  const gain = ctx.createGain();

  osc.type = "triangle";
  osc.frequency.setValueAtTime(100, now);
  osc.frequency.exponentialRampToValueAtTime(30, now + 0.22);

  gain.gain.setValueAtTime(0.65, now);
  gain.gain.exponentialRampToValueAtTime(0.001, now + 0.22);

  osc.connect(gain);
  gain.connect(ctx.destination);

  osc.start(now);
  osc.stop(now + 0.24);

  const sub = ctx.createOscillator();
  const subGain = ctx.createGain();
  sub.type = "sine";
  sub.frequency.setValueAtTime(70, now + 0.02);
  sub.frequency.exponentialRampToValueAtTime(22, now + 0.2);
  subGain.gain.setValueAtTime(0.45, now + 0.02);
  subGain.gain.exponentialRampToValueAtTime(0.001, now + 0.2);

  sub.connect(subGain);
  subGain.connect(ctx.destination);
  sub.start(now + 0.02);
  sub.stop(now + 0.22);
}

/**
 * Clean airy whoosh of a polyethylene cylinder swung through the air.
 */
export function playFencingSwoosh(delay = 0) {
  const ctx = getAudioContext();
  if (!ctx) return;

  const now = ctx.currentTime + delay;
  const bufferSize = Math.floor(ctx.sampleRate * 0.2);
  const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < bufferSize; i++) {
    data[i] = Math.random() * 2 - 1;
  }

  const noise = ctx.createBufferSource();
  noise.buffer = buffer;

  const filter = ctx.createBiquadFilter();
  filter.type = "bandpass";
  filter.frequency.setValueAtTime(260, now);
  filter.frequency.exponentialRampToValueAtTime(850, now + 0.09);
  filter.frequency.exponentialRampToValueAtTime(240, now + 0.2);
  filter.Q.value = 2.5;

  const gain = ctx.createGain();
  gain.gain.setValueAtTime(0.01, now);
  gain.gain.linearRampToValueAtTime(0.4, now + 0.08);
  gain.gain.exponentialRampToValueAtTime(0.001, now + 0.2);

  noise.connect(filter);
  filter.connect(gain);
  gain.connect(ctx.destination);

  noise.start(now);
  noise.stop(now + 0.21);
}

/**
 * Gentle warm flex wobble of bent polymer cylinder.
 */
export function playSpringyWobble(delay = 0) {
  const ctx = getAudioContext();
  if (!ctx) return;

  const now = ctx.currentTime + delay;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();

  osc.type = "sine";
  const lfo = ctx.createOscillator();
  const lfoGain = ctx.createGain();

  lfo.frequency.setValueAtTime(10, now);
  lfoGain.gain.setValueAtTime(25, now);

  lfo.connect(osc.frequency);
  osc.frequency.setValueAtTime(170, now);
  osc.frequency.exponentialRampToValueAtTime(115, now + 0.35);

  gain.gain.setValueAtTime(0.3, now);
  gain.gain.exponentialRampToValueAtTime(0.001, now + 0.35);

  osc.connect(gain);
  gain.connect(ctx.destination);

  lfo.start(now);
  osc.start(now);

  lfo.stop(now + 0.36);
  osc.stop(now + 0.36);
}

/**
 * Polite gentleman's salute: two soft, dignified leather-gloved taps.
 */
export function playGentlemanSaluteTap(delay = 0) {
  const ctx = getAudioContext();
  if (!ctx) return;

  const playSingleTap = (offset: number) => {
    const now = ctx.currentTime + delay + offset;

    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "triangle";
    osc.frequency.setValueAtTime(120, now);
    osc.frequency.exponentialRampToValueAtTime(48, now + 0.1);

    gain.gain.setValueAtTime(0.38, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.1);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start(now);
    osc.stop(now + 0.12);
  };

  playSingleTap(0);
  playSingleTap(0.18);
}

/**
 * Official Umpire Whistle (brass referee summons).
 */
export function playUmpireWhistle(delay = 0) {
  const ctx = getAudioContext();
  if (!ctx) return;

  const now = ctx.currentTime + delay;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();

  osc.type = "sine";
  osc.frequency.setValueAtTime(1850, now);
  osc.frequency.setValueAtTime(1920, now + 0.12);
  osc.frequency.setValueAtTime(1850, now + 0.25);

  gain.gain.setValueAtTime(0.25, now);
  gain.gain.exponentialRampToValueAtTime(0.001, now + 0.45);

  osc.connect(gain);
  gain.connect(ctx.destination);

  osc.start(now);
  osc.stop(now + 0.48);
}

/**
 * Spectator Polite Applause (warm filtered rustle).
 */
export function playSpectatorApplause(delay = 0) {
  const ctx = getAudioContext();
  if (!ctx) return;

  const now = ctx.currentTime + delay;
  const duration = 0.6;
  const bufferSize = Math.floor(ctx.sampleRate * duration);
  const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
  const data = buffer.getChannelData(0);

  for (let i = 0; i < bufferSize; i++) {
    const t = i / ctx.sampleRate;
    const envelope = Math.sin((t / duration) * Math.PI) * (0.8 + Math.random() * 0.4);
    data[i] = (Math.random() * 2 - 1) * envelope;
  }

  const noise = ctx.createBufferSource();
  noise.buffer = buffer;

  const filter = ctx.createBiquadFilter();
  filter.type = "bandpass";
  filter.frequency.value = 1800;
  filter.Q.value = 1.2;

  const gain = ctx.createGain();
  gain.gain.setValueAtTime(0.01, now);
  gain.gain.linearRampToValueAtTime(0.25, now + 0.15);
  gain.gain.exponentialRampToValueAtTime(0.001, now + duration);

  noise.connect(filter);
  filter.connect(gain);
  gain.connect(ctx.destination);

  noise.start(now);
  noise.stop(now + duration + 0.05);
}

/**
 * Sharp Polyethylene Parry Clash (double impact).
 */
export function playParryClash(delay = 0) {
  playFoamThwack(delay);
  playFoamThwack(delay + 0.08);
}

/**
 * Delicate Porcelain Teacup Clink.
 */
export function playTeacupClink(delay = 0) {
  const ctx = getAudioContext();
  if (!ctx) return;

  const now = ctx.currentTime + delay;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();

  osc.type = "sine";
  osc.frequency.setValueAtTime(2450, now);
  osc.frequency.exponentialRampToValueAtTime(1800, now + 0.3);

  gain.gain.setValueAtTime(0.2, now);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.35);

  osc.connect(gain);
  gain.connect(ctx.destination);

  osc.start(now);
  osc.stop(now + 0.38);
}

/**
 * Archival Paper Rustle.
 */
export function playArchivePaperRustle(delay = 0) {
  const ctx = getAudioContext();
  if (!ctx) return;

  const now = ctx.currentTime + delay;
  const duration = 0.25;
  const bufferSize = Math.floor(ctx.sampleRate * duration);
  const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
  const data = buffer.getChannelData(0);

  for (let i = 0; i < bufferSize; i++) {
    data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (ctx.sampleRate * 0.08));
  }

  const noise = ctx.createBufferSource();
  noise.buffer = buffer;

  const filter = ctx.createBiquadFilter();
  filter.type = "highpass";
  filter.frequency.value = 2500;

  const gain = ctx.createGain();
  gain.gain.setValueAtTime(0.3, now);
  gain.gain.exponentialRampToValueAtTime(0.001, now + duration);

  noise.connect(filter);
  filter.connect(gain);
  gain.connect(ctx.destination);

  noise.start(now);
  noise.stop(now + duration + 0.02);
}

/**
 * Muffled Footsteps on Gravel.
 */
export function playGravelFootsteps(delay = 0) {
  const ctx = getAudioContext();
  if (!ctx) return;

  const playStep = (offset: number) => {
    const now = ctx.currentTime + delay + offset;
    const bufferSize = Math.floor(ctx.sampleRate * 0.12);
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (ctx.sampleRate * 0.03));
    }

    const noise = ctx.createBufferSource();
    noise.buffer = buffer;

    const filter = ctx.createBiquadFilter();
    filter.type = "bandpass";
    filter.frequency.value = 450;
    filter.Q.value = 1.0;

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.4, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.12);

    noise.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);

    noise.start(now);
    noise.stop(now + 0.14);
  };

  playStep(0);
  playStep(0.25);
  playStep(0.5);
}

/**
 * Victorian Steam Engine Whistle.
 */
export function playSteamWhistle(delay = 0) {
  const ctx = getAudioContext();
  if (!ctx) return;

  const now = ctx.currentTime + delay;
  const osc1 = ctx.createOscillator();
  const osc2 = ctx.createOscillator();
  const gain = ctx.createGain();

  osc1.type = "sine";
  osc2.type = "sine";

  osc1.frequency.setValueAtTime(580, now);
  osc2.frequency.setValueAtTime(870, now);

  gain.gain.setValueAtTime(0.01, now);
  gain.gain.linearRampToValueAtTime(0.3, now + 0.1);
  gain.gain.setValueAtTime(0.3, now + 0.5);
  gain.gain.exponentialRampToValueAtTime(0.001, now + 0.8);

  osc1.connect(gain);
  osc2.connect(gain);
  gain.connect(ctx.destination);

  osc1.start(now);
  osc2.start(now);
  osc1.stop(now + 0.85);
  osc2.stop(now + 0.85);
}

/**
 * Bound leather folio page turn: soft vellum lift, paper sweep, and gentle page settle.
 * Shared by the Carlton Club Muniment Library and Dr. Preece's Field Manual.
 */
export function playBookPageTurn(delay = 0) {
  const ctx = getAudioContext();
  if (!ctx) return;

  const now = ctx.currentTime + delay;

  // Stage 1: Heavy rag-paper page lift & sweep
  const sweepDur = 0.22;
  const sweepLen = Math.floor(ctx.sampleRate * sweepDur);
  const sweepBuf = ctx.createBuffer(1, sweepLen, ctx.sampleRate);
  const sweepData = sweepBuf.getChannelData(0);
  for (let i = 0; i < sweepLen; i++) {
    const t = i / ctx.sampleRate;
    const env = Math.sin((t / sweepDur) * Math.PI);
    sweepData[i] = (Math.random() * 2 - 1) * env;
  }

  const sweepSrc = ctx.createBufferSource();
  sweepSrc.buffer = sweepBuf;

  const sweepFilter = ctx.createBiquadFilter();
  sweepFilter.type = "bandpass";
  sweepFilter.frequency.setValueAtTime(1100, now);
  sweepFilter.frequency.exponentialRampToValueAtTime(2400, now + 0.12);
  sweepFilter.frequency.exponentialRampToValueAtTime(1350, now + sweepDur);
  sweepFilter.Q.value = 1.6;

  const sweepGain = ctx.createGain();
  sweepGain.gain.setValueAtTime(0.01, now);
  sweepGain.gain.linearRampToValueAtTime(0.26, now + 0.08);
  sweepGain.gain.exponentialRampToValueAtTime(0.001, now + sweepDur);

  sweepSrc.connect(sweepFilter);
  sweepFilter.connect(sweepGain);
  sweepGain.connect(ctx.destination);
  sweepSrc.start(now);
  sweepSrc.stop(now + sweepDur + 0.02);

  // Stage 2: Gentle vellum settle & bound spine thump
  const settleOsc = ctx.createOscillator();
  const settleGain = ctx.createGain();
  settleOsc.type = "triangle";
  settleOsc.frequency.setValueAtTime(115, now + 0.16);
  settleOsc.frequency.exponentialRampToValueAtTime(52, now + 0.26);
  settleGain.gain.setValueAtTime(0.16, now + 0.16);
  settleGain.gain.exponentialRampToValueAtTime(0.001, now + 0.27);

  settleOsc.connect(settleGain);
  settleGain.connect(ctx.destination);
  settleOsc.start(now + 0.16);
  settleOsc.stop(now + 0.28);
}

