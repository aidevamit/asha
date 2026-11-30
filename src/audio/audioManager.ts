import { Howl, Howler } from 'howler';

class AudioManager {
  private static instance: AudioManager | null = null;
  private backgroundMusic: Howl | null = null;
  private soundEffects: Map<string, Howl> = new Map();
  private isMuted: boolean = false;
  private currentVolume: number = 0.65;

  private constructor() {
    // Howler global settings can be initialized here
  }

  public static getInstance(): AudioManager {
    if (!AudioManager.instance) {
      AudioManager.instance = new AudioManager();
    }
    return AudioManager.instance;
  }

  public initBackgroundMusic(src: string, defaultVolume = 0.65, loop = true): void {
    if (typeof window === 'undefined') return;

    if (this.backgroundMusic) {
      this.backgroundMusic.unload();
    }

    this.currentVolume = defaultVolume;
    this.backgroundMusic = new Howl({
      src: [src],
      html5: true, // Use HTML5 Audio for streaming larger audio assets
      loop,
      volume: this.isMuted ? 0 : this.currentVolume,
    });
  }

  public playMusic(): void {
    if (!this.backgroundMusic) return;
    if (!this.backgroundMusic.playing()) {
      this.backgroundMusic.play();
    }
  }

  public pauseMusic(): void {
    if (this.backgroundMusic && this.backgroundMusic.playing()) {
      this.backgroundMusic.pause();
    }
  }

  public setMuted(muted: boolean): void {
    this.isMuted = muted;
    Howler.mute(muted);
    if (this.backgroundMusic) {
      this.backgroundMusic.volume(muted ? 0 : this.currentVolume);
    }
  }

  public setVolume(volume: number): void {
    this.currentVolume = Math.max(0, Math.min(1, volume));
    if (!this.isMuted && this.backgroundMusic) {
      this.backgroundMusic.volume(this.currentVolume);
    }
  }

  public playSfx(id: string, src: string, volume = 0.8): void {
    if (typeof window === 'undefined') return;

    let sfx = this.soundEffects.get(id);
    if (!sfx) {
      sfx = new Howl({
        src: [src],
        volume,
      });
      this.soundEffects.set(id, sfx);
    }
    sfx.play();
  }

  public dispose(): void {
    if (this.backgroundMusic) {
      this.backgroundMusic.unload();
      this.backgroundMusic = null;
    }
    this.soundEffects.forEach((sfx) => sfx.unload());
    this.soundEffects.clear();
  }
}

export const audioManager = AudioManager.getInstance();
