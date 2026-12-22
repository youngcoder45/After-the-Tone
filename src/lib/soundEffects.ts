// Subtle UI sound effects via Web Audio API, plus a locally generated
// noir ambient loop (`public/audio/ambient-noir.mp3`).

let audioCtx: AudioContext | null = null;

let ambientAudio: HTMLAudioElement | null = null;
let ambientFadeTimer: number | null = null;
let ambientWanted = false;
let ambientTargetVolume = 0;

// The encoded loop is fairly loud; scale the user's 0..1 music volume into a
// comfortable ambient range (default 0.35 => ~0.23 actual media volume).
const AMBIENT_MAX_VOLUME = 0.65;

function clampVolume(volume: number): number {
  if (!Number.isFinite(volume)) return 0;
  return Math.max(0, Math.min(1, volume));
}

function ambientLevel(volume: number): number {
  return clampVolume(volume) * AMBIENT_MAX_VOLUME;
}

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

function getAmbientAudio(): HTMLAudioElement | null {
  if (typeof window === "undefined") return null;
  if (!ambientAudio) {
    ambientAudio = new Audio("/audio/ambient-noir.mp3");
    ambientAudio.loop = true;
    ambientAudio.preload = "auto";
    ambientAudio.volume = 0;
  }
  return ambientAudio;
}

function fadeAmbient(
  audio: HTMLAudioElement,
  target: number,
  durationMs: number,
  pauseAfter: boolean
): void {
  if (ambientFadeTimer !== null) {
    window.clearInterval(ambientFadeTimer);
    ambientFadeTimer = null;
  }
  const startVolume = audio.volume;
  const steps = Math.max(1, Math.round(durationMs / 40));
  let step = 0;
  ambientFadeTimer = window.setInterval(() => {
    step += 1;
    const progress = Math.min(1, step / steps);
    const eased = progress * progress * (3 - 2 * progress);
    audio.volume = Math.max(
      0,
      Math.min(1, startVolume + (target - startVolume) * eased)
    );
    if (progress >= 1) {
      if (ambientFadeTimer !== null) {
        window.clearInterval(ambientFadeTimer);
        ambientFadeTimer = null;
      }
      if (pauseAfter) {
        audio.pause();
      }
    }
  }, 40);
}

export function startAmbientMusic(
  enabled: boolean,
  volume = 0.35
): void {
  if (!enabled) {
    stopAmbientMusic();
    return;
  }
  ambientWanted = true;
  ambientTargetVolume = ambientLevel(volume);
  const audio = getAmbientAudio();
  if (!audio) return;

  if (audio.paused) {
    const playResult = audio.play();
    if (playResult && typeof playResult.catch === "function") {
      playResult.catch(() => {
        // Autoplay may be blocked until the first user gesture.
      });
    }
  }
  fadeAmbient(audio, ambientTargetVolume, 2200, false);
}

export function setAmbientMusicVolume(volume: number): void {
  ambientTargetVolume = ambientLevel(volume);
  const audio = getAmbientAudio();
  if (!audio) return;
  if (audio.paused) return;
  fadeAmbient(audio, ambientTargetVolume, 160, false);
}

export function stopAmbientMusic(): void {
  ambientWanted = false;
  const audio = getAmbientAudio();
  if (!audio) return;
  if (audio.paused) return;
  fadeAmbient(audio, 0, 650, true);
}

/** Call from a user gesture to unlock audio and start the ambient bed. */
export function unlockAmbientMusic(
  enabled: boolean,
  volume = 0.35
): void {
  if (!enabled) return;
  if (!ambientWanted) {
    startAmbientMusic(true, volume);
    return;
  }
  ambientTargetVolume = ambientLevel(volume);
  const audio = getAmbientAudio();
  if (audio && audio.paused) {
    const playResult = audio.play();
    if (playResult && typeof playResult.catch === "function") {
      playResult.catch(() => {});
    }
    fadeAmbient(audio, ambientTargetVolume, 1400, false);
  }
}

export function playTapSound(enabled: boolean, volume = 1): void {
  if (!enabled) return;
  const level = clampVolume(volume);
  if (level <= 0) return;
  const ctx = getContext();
  if (!ctx) return;

  try {
    const now = ctx.currentTime;

    // Soft tactile body.
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "triangle";
    osc.frequency.setValueAtTime(640, now);
    osc.frequency.exponentialRampToValueAtTime(320, now + 0.04);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(0.048 * level, now + 0.004);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.065);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.07);

    // Tiny click transient for a mechanical, tactile edge.
    const length = Math.max(1, Math.floor(ctx.sampleRate * 0.012));
    const buffer = ctx.createBuffer(1, length, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < length; i += 1) {
      const falloff = 1 - i / length;
      data[i] = (Math.random() * 2 - 1) * falloff * falloff;
    }
    const source = ctx.createBufferSource();
    source.buffer = buffer;
    const filter = ctx.createBiquadFilter();
    filter.type = "bandpass";
    filter.frequency.setValueAtTime(1900, now);
    filter.Q.value = 1.1;
    const clickGain = ctx.createGain();
    clickGain.gain.setValueAtTime(0.022 * level, now);
    clickGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.014);
    source.connect(filter);
    filter.connect(clickGain);
    clickGain.connect(ctx.destination);
    source.start(now);
    source.stop(now + 0.016);
  } catch {
    // Ignore audio errors
  }
}

export function playPinSound(enabled: boolean, volume = 1): void {
  if (!enabled) return;
  const level = clampVolume(volume);
  if (level <= 0) return;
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
    thudGain.gain.setValueAtTime(0.05 * level, now);
    thudGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.1);
    thud.connect(thudGain);
    thudGain.connect(ctx.destination);
    thud.start(now);
    thud.stop(now + 0.11);

    const tick = ctx.createOscillator();
    const tickGain = ctx.createGain();
    tick.type = "triangle";
    tick.frequency.setValueAtTime(880, now + 0.02);
    tickGain.gain.setValueAtTime(0.0001, now + 0.02);
    tickGain.gain.linearRampToValueAtTime(0.03 * level, now + 0.03);
    tickGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.12);
    tick.connect(tickGain);
    tickGain.connect(ctx.destination);
    tick.start(now + 0.02);
    tick.stop(now + 0.13);
  } catch {
    // Ignore audio errors
  }
}

export function playUnlockSound(enabled: boolean, volume = 1): void {
  if (!enabled) return;
  const level = clampVolume(volume);
  if (level <= 0) return;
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

      gain.gain.setValueAtTime(0.0001, now + idx * 0.07);
      gain.gain.linearRampToValueAtTime(
        0.045 * level,
        now + idx * 0.07 + 0.02
      );
      gain.gain.exponentialRampToValueAtTime(
        0.0001,
        now + idx * 0.07 + 0.22
      );

      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now + idx * 0.07);
      osc.stop(now + idx * 0.07 + 0.24);
    });
  } catch {
    // Ignore audio errors
  }
}

export function playDenySound(enabled: boolean, volume = 1): void {
  if (!enabled) return;
  const level = clampVolume(volume);
  if (level <= 0) return;
  const ctx = getContext();
  if (!ctx) return;

  try {
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "triangle";
    osc.frequency.setValueAtTime(240, now);
    osc.frequency.exponentialRampToValueAtTime(150, now + 0.16);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(0.05 * level, now + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.22);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.24);
  } catch {
    // Ignore audio errors
  }
}

export function playPageTurnSound(enabled: boolean, volume = 1): void {
  if (!enabled) return;
  const level = clampVolume(volume);
  if (level <= 0) return;
  const ctx = getContext();
  if (!ctx) return;

  try {
    const now = ctx.currentTime;
    const length = Math.floor(ctx.sampleRate * 0.14);
    const buffer = ctx.createBuffer(1, length, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < length; i += 1) {
      data[i] = (Math.random() * 2 - 1) * (1 - i / length);
    }

    const source = ctx.createBufferSource();
    source.buffer = buffer;

    const filter = ctx.createBiquadFilter();
    filter.type = "bandpass";
    filter.frequency.setValueAtTime(1200, now);
    filter.frequency.exponentialRampToValueAtTime(700, now + 0.12);
    filter.Q.value = 0.8;

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.025 * level, now);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.14);

    source.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);
    source.start(now);
    source.stop(now + 0.15);
  } catch {
    // Ignore audio errors
  }
}
