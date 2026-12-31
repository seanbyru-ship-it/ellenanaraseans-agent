let audioContext: AudioContext | null = null;

function getAudioContext() {
  if (typeof window === "undefined") return null;
  if (!audioContext) {
    const Ctor =
      window.AudioContext ??
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!Ctor) return null;
    audioContext = new Ctor();
  }
  if (audioContext.state === "suspended") void audioContext.resume();
  return audioContext;
}

function playTone(
  ctx: AudioContext,
  frequency: number,
  start: number,
  duration: number,
  options: { type?: OscillatorType; glideTo?: number; volume?: number } = {},
) {
  const { type = "triangle", glideTo, volume = 0.3 } = options;
  const oscillator = ctx.createOscillator();
  const gain = ctx.createGain();
  oscillator.type = type;
  oscillator.frequency.setValueAtTime(frequency, start);
  if (glideTo) oscillator.frequency.exponentialRampToValueAtTime(glideTo, start + duration);
  gain.gain.setValueAtTime(0.0001, start);
  gain.gain.exponentialRampToValueAtTime(volume, start + 0.02);
  gain.gain.exponentialRampToValueAtTime(0.0001, start + duration);
  oscillator.connect(gain).connect(ctx.destination);
  oscillator.start(start);
  oscillator.stop(start + duration + 0.05);
}

export function playCorrectSound() {
  const ctx = getAudioContext();
  if (!ctx) return;
  const now = ctx.currentTime;
  // Rising C major arpeggio: C5, E5, G5, C6
  [523.25, 659.25, 783.99, 1046.5].forEach((frequency, i) => {
    playTone(ctx, frequency, now + i * 0.09, i === 3 ? 0.45 : 0.18);
  });
}

export function playWrongSound() {
  const ctx = getAudioContext();
  if (!ctx) return;
  const now = ctx.currentTime;
  // Gentle two-step "uh-oh" that slides down, soft enough not to discourage young players.
  playTone(ctx, 392, now, 0.18, { type: "sine", glideTo: 370, volume: 0.25 });
  playTone(ctx, 311.13, now + 0.2, 0.4, { type: "sine", glideTo: 246.94, volume: 0.25 });
}
