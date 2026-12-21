// Synthesized subtle UI audio and ambient background bed via Web Audio API
// (no external audio files).

let audioCtx: AudioContext | null = null;

interface AmbientGraph {
  master: GainNode;
  nodes: AudioScheduledSourceNode[];
}

let ambientGraph: AmbientGraph | null = null;
let ambientWanted = false;

const AMBIENT_VOLUME = 0.055;

function getContext(): AudioContext | null {
  if (typeof window === "undefined") return null;
  if (!audioCtx) {
    const AudioContextClass =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext })
        .webkitAudioContext;
    if (AudioContextClass) {
      audioCtx = new AudioContextClass();
    }
  }
  if (audioCtx && audioCtx.state === "suspended") {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

function buildAmbientGraph(ctx: AudioContext): AmbientGraph {
  const master = ctx.createGain();
  master.gain.value = 0.0001;
  master.connect(ctx.destination);

  // Soft low-pass filter keeps the pad dark and unobtrusive.
  const filter = ctx.createBiquadFilter();
  filter.type = "lowpass";
  filter.frequency.value = 480;
  filter.Q.value = 0.6;
  filter.connect(master);

  const nodes: AudioScheduledSourceNode[] = [];

  // Slow breathing LFO on the filter cutoff.
  const filterLfo = ctx.createOscillator();
  const filterLfoGain = ctx.createGain();
  filterLfo.type = "sine";
  filterLfo.frequency.value = 0.04;
  filterLfoGain.gain.value = 120;
  filterLfo.connect(filterLfoGain);
  filterLfoGain.connect(filter.frequency);
  filterLfo.start();
  nodes.push(filterLfo);

  // Quiet minor pad: A2, E3, C4, G4.
  const padVoices: { freq: number; type: OscillatorType; gain: number; detuneRate: number }[] = [
    { freq: 110, type: "sine", gain: 0.34, detuneRate: 0.05 },
    { freq: 164.81, type: "triangle", gain: 0.16, detuneRate: 0.07 },
    { freq: 261.63, type: "sine", gain: 0.12, detuneRate: 0.03 },
    { freq: 392, type: "sine", gain: 0.05, detuneRate: 0.09 },
  ];

  padVoices.forEach((voice, idx) => {
    const osc = ctx.createOscillator();
    const voiceGain = ctx.createGain();
    osc.type = voice.type;
    osc.frequency.value = voice.freq;
    voiceGain.gain.value = voice.gain;

    // Gentle detune drift so the chord never feels static.
    const drift = ctx.createOscillator();
    const driftGain = ctx.createGain();
    drift.type = "sine";
    drift.frequency.value = voice.detuneRate + idx * 0.011;
    driftGain.gain.value = 4 + idx * 1.5;
    drift.connect(driftGain);
    driftGain.connect(osc.detune);
    drift.start();
    nodes.push(drift);

    // Per-voice swell.
    const swell = ctx.createOscillator();
    const swellGain = ctx.createGain();
    swell.type = "sine";
    swell.frequency.value = 0.06 + idx * 0.017;
    swellGain.gain.value = voice.gain * 0.35;
    swell.connect(swellGain);
    swellGain.connect(voiceGain.gain);
    swell.start();
    nodes.push(swell);

    osc.connect(voiceGain);
    voiceGain.connect(filter);
    osc.start();
    nodes.push(osc);
  });

  // Soft air / room noise from a filtered noise buffer.
  const noiseLength = Math.floor(ctx.sampleRate * 4);
  const noiseBuffer = ctx.createBuffer(1, noiseLength, ctx.sampleRate);
  const data = noiseBuffer.getChannelData(0);
  let last = 0;
  for (let i = 0; i < noiseLength; i += 1) {
    const white = Math.random() * 2 - 1;
    last = (last + 0.02 * white) / 1.02;
    data[i] = last * 3.2;
  }

  const noise = ctx.createBufferSource();
  noise.buffer = noiseBuffer;
  noise.loop = true;

  const noiseFilter = ctx.createBiquadFilter();
  noiseFilter.type = "bandpass";
  noiseFilter.frequency.value = 320;
  noiseFilter.Q.value = 0.5;

  const noiseGain = ctx.createGain();
  noiseGain.gain.value = 0.16;

  noise.connect(noiseFilter);
  noiseFilter.connect(noiseGain);
  noiseGain.connect(master);
  noise.start();
  nodes.push(noise);

  // Slow volume swell on the whole bed.
  const masterLfo = ctx.createOscillator();
  const masterLfoGain = ctx.createGain();
  masterLfo.type = "sine";
  masterLfo.frequency.value = 0.03;
  masterLfoGain.gain.value = 0.012;
  masterLfo.connect(masterLfoGain);
  masterLfoGain.connect(master.gain);
  masterLfo.start();
  nodes.push(masterLfo);

  return { master, nodes };
}

export function startAmbientMusic(enabled: boolean): void {
  if (!enabled) {
    stopAmbientMusic();
    return;
  }
  ambientWanted = true;
  const ctx = getContext();
  if (!ctx) return;

  if (!ambientGraph) {
    try {
      ambientGraph = buildAmbientGraph(ctx);
    } catch {
      ambientGraph = null;
      return;
    }
  }

  try {
    const now = ctx.currentTime;
    ambientGraph.master.gain.cancelScheduledValues(now);
    ambientGraph.master.gain.setValueAtTime(
      Math.max(ambientGraph.master.gain.value, 0.0001),
      now
    );
    ambientGraph.master.gain.exponentialRampToValueAtTime(
      AMBIENT_VOLUME,
      now + 2.4
    );
    if (ctx.state === "suspended") {
      ctx.resume().catch(() => {});
    }
  } catch {
    // Ignore audio errors
  }
}

export function stopAmbientMusic(): void {
  ambientWanted = false;
  if (!audioCtx || !ambientGraph) return;
  try {
    const now = audioCtx.currentTime;
    ambientGraph.master.gain.cancelScheduledValues(now);
    ambientGraph.master.gain.setValueAtTime(
      Math.max(ambientGraph.master.gain.value, 0.0001),
      now
    );
    ambientGraph.master.gain.exponentialRampToValueAtTime(0.0001, now + 0.6);
  } catch {
    // Ignore audio errors
  }
}

/** Call from a user gesture to unlock audio and start the ambient bed. */
export function unlockAmbientMusic(enabled: boolean): void {
  if (!enabled) return;
  const ctx = getContext();
  if (!ctx) return;
  if (ambientWanted || !ambientGraph) {
    startAmbientMusic(true);
  }
}

export function playTapSound(enabled: boolean): void {
  if (!enabled) return;
  const ctx = getContext();
  if (!ctx) return;

  try {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(520, ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(240, ctx.currentTime + 0.045);

    gain.gain.setValueAtTime(0.04, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.045);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + 0.05);
  } catch {
    // Ignore audio errors
  }
}

export function playPinSound(enabled: boolean): void {
  if (!enabled) return;
  const ctx = getContext();
  if (!ctx) return;

  try {
    const now = ctx.currentTime;
    // Soft paper tap plus a low pin thud.
    const thud = ctx.createOscillator();
    const thudGain = ctx.createGain();
    thud.type = "sine";
    thud.frequency.setValueAtTime(190, now);
    thud.frequency.exponentialRampToValueAtTime(96, now + 0.09);
    thudGain.gain.setValueAtTime(0.05, now);
    thudGain.gain.exponentialRampToValueAtTime(0.001, now + 0.1);
    thud.connect(thudGain);
    thudGain.connect(ctx.destination);
    thud.start(now);
    thud.stop(now + 0.11);

    const tick = ctx.createOscillator();
    const tickGain = ctx.createGain();
    tick.type = "triangle";
    tick.frequency.setValueAtTime(880, now + 0.02);
    tickGain.gain.setValueAtTime(0.001, now + 0.02);
    tickGain.gain.linearRampToValueAtTime(0.03, now + 0.03);
    tickGain.gain.exponentialRampToValueAtTime(0.001, now + 0.12);
    tick.connect(tickGain);
    tickGain.connect(ctx.destination);
    tick.start(now + 0.02);
    tick.stop(now + 0.13);
  } catch {
    // Ignore audio errors
  }
}

export function playUnlockSound(enabled: boolean): void {
  if (!enabled) return;
  const ctx = getContext();
  if (!ctx) return;

  try {
    const now = ctx.currentTime;
    const notes = [440, 554.37, 659.25];
    notes.forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "triangle";
      osc.frequency.setValueAtTime(freq, now + idx * 0.07);

      gain.gain.setValueAtTime(0.001, now + idx * 0.07);
      gain.gain.linearRampToValueAtTime(0.045, now + idx * 0.07 + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.07 + 0.22);

      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now + idx * 0.07);
      osc.stop(now + idx * 0.07 + 0.24);
    });
  } catch {
    // Ignore audio errors
  }
}
