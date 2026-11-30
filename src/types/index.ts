export type SceneId =
  | 'loading'
  | 'entrance'
  | 'gift-box'
  | 'cake-candles'
  | 'photo-album'
  | 'video-message'
  | 'handwritten-letter'
  | 'grand-finale';

export interface SceneMeta {
  id: SceneId;
  index: number;
  title: string;
  description: string;
  is3D: boolean;
  requiredAssets?: string[];
}

export type TransitionState = 'idle' | 'entering' | 'active' | 'exiting';

export interface PhotoAlbumItem {
  id: string;
  src: string;
  thumbnail?: string;
  caption: string;
  date?: string;
  location?: string;
  rotation?: number;
}

export interface BirthdayThemeColors {
  primary: string;
  secondary: string;
  accent: string;
  background: string;
  text: string;
  gold: string;
  candleGlow: string;
  // Specific Cinematic Palette
  midnightPlum: string;
  champagneGold: string;
  blushPink: string;
  warmIvory: string;
  deepRose: string;
}

export interface BirthdayConfig {
  recipient: {
    name: string;
    nickname?: string;
    age?: number;
    birthdayDate: string;
  };
  sender: {
    name: string;
    relationship?: string;
  };
  messages: {
    entranceIntro: string; // "A MOMENT MADE FOR YOU"
    entranceHeading: string; // "Today is all about you."
    entranceSupportingLine1: string; // "Some days are ordinary."
    entranceSupportingLine2: string; // "But today, the world is a little more beautiful."
    entranceButtonText: string; // "Open Your Surprise"
    entranceFooter: string; // "Made with a little extra magic ♡"
    openingSubtitle: string;
    openingHeadline: string;
    birthdayWishes: string[];
    handwrittenLetter: {
      salutation: string;
      paragraphs: string[];
      closing: string;
      signature: string;
      postScript?: string;
    };
    finalMessage: {
      title: string;
      subtitle: string;
      cheer: string;
    };
  };
  media: {
    album: PhotoAlbumItem[];
    backgroundMusic: {
      src: string;
      title: string;
      defaultVolume: number;
      loop: boolean;
    };
    chimeSoundEffect: {
      src: string;
      volume: number;
    };
    voiceMessage?: {
      src: string;
      durationSeconds?: number;
      transcript?: string;
    };
    personalVideo?: {
      src: string;
      poster?: string;
      aspectRatio?: string;
    };
  };
  theme: {
    colors: BirthdayThemeColors;
    particlesCount: number;
    enableConfetti: boolean;
    enableSoundByDefault: boolean;
  };
  scenes: {
    enabledScenes: SceneId[];
  };
}
