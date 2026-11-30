/**
 * Plays a realistic wax-seal crack and letter unfold sound effect via Web Audio API.
 */
export function playWaxSealCrack(volume = 0.6): void {
  if (typeof window === 'undefined') return;

  try {
    const AudioContextClass =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioContextClass) return;

    const ctx = new AudioContextClass();

    // 1. Crisp wax stamp snap click
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = 'triangle';
    osc.frequency.setValueAtTime(450, ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(80, ctx.currentTime + 0.08);

    gain.gain.setValueAtTime(volume * 0.8, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.09);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start(ctx.currentTime);
    osc.stop(ctx.currentTime + 0.1);

    // 2. Soft paper unfolding rustle right after
    const bufferSize = ctx.sampleRate * 0.28;
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const output = buffer.getChannelData(0);

    let seed = 9876;
    for (let i = 0; i < bufferSize; i++) {
      seed = (seed * 16807) % 2147483647;
      output[i] = ((seed - 1) / 2147483646) * 2 - 1;
    }

    const noise = ctx.createBufferSource();
    noise.buffer = buffer;

    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(1100, ctx.currentTime + 0.05);
    filter.Q.setValueAtTime(2.2, ctx.currentTime + 0.05);

    const noiseGain = ctx.createGain();
    noiseGain.gain.setValueAtTime(0.001, ctx.currentTime);
    noiseGain.gain.setValueAtTime(volume * 0.5, ctx.currentTime + 0.05);
    noiseGain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.32);

    noise.connect(filter);
    filter.connect(noiseGain);
    noiseGain.connect(ctx.destination);

    noise.start(ctx.currentTime + 0.05);
    noise.stop(ctx.currentTime + 0.33);
  } catch (err) {
    console.warn('Wax seal crack sound failed:', err);
  }
}
