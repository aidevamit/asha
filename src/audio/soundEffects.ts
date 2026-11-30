/**
 * Creates and plays a sparkling celestial chime audio effect using the Web Audio API
 * synthesized procedurally so it works immediately even before any MP3 asset is downloaded.
 */
export function playCelestialChime(volume = 0.7): void {
  if (typeof window === 'undefined') return;

  try {
    const AudioContextClass =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioContextClass) return;

    const ctx = new AudioContextClass();

    // Pentatonic frequencies for a dreamy celestial chime chord
    const frequencies = [523.25, 659.25, 783.99, 1046.5, 1318.51, 1567.98];

    frequencies.forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, ctx.currentTime);

      const startTime = ctx.currentTime + idx * 0.06;
      const duration = 1.8;

      gain.gain.setValueAtTime(0.001, startTime);
      gain.gain.exponentialRampToValueAtTime(
        (volume / frequencies.length) * 1.5,
        startTime + 0.04
      );
      gain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);

      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.start(startTime);
      osc.stop(startTime + duration);
    });
  } catch (err) {
    console.warn('Celestial chime audio trigger failed:', err);
  }
}
