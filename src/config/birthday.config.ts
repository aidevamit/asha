import { BirthdayConfig, SceneId, SceneMeta } from '@/types';

export const SCENE_SEQUENCE: SceneMeta[] = [
  {
    id: 'loading',
    index: 0,
    title: 'Loading Experience',
    description: 'Preloading photorealistic shaders, 3D geometry, and cinematic audio buffers',
    is3D: false,
  },
  {
    id: 'entrance',
    index: 1,
    title: 'Cinematic Entrance',
    description: 'Atmospheric gold particle nebula entrance with personalized welcome',
    is3D: true,
  },
  {
    id: 'gift-box',
    index: 2,
    title: 'Gift Box Unwrapping',
    description: 'Interactive luxury 3D gift box with physics ribbon untying sequence',
    is3D: true,
  },
  {
    id: 'cake-candles',
    index: 3,
    title: 'Birthday Cake & Candle Blowing',
    description: 'Real-time 3D cake with dynamic candle flames and microphone blow detection',
    is3D: true,
  },
  {
    id: 'photo-album',
    index: 4,
    title: 'Realistic Photo Album',
    description: 'Physical photorealistic page-flipping memory keepsake',
    is3D: false,
  },
  {
    id: 'video-message',
    index: 5,
    title: 'Personal Video & Voice Message',
    description: 'Intimate audio/video player enveloped in ambient lighting',
    is3D: false,
  },
  {
    id: 'handwritten-letter',
    index: 6,
    title: 'Secret Handwritten Letter',
    description: 'Wax-sealed parchment letter with cursive calligraphy reveal',
    is3D: false,
  },
  {
    id: 'grand-finale',
    index: 7,
    title: 'Fireworks & Grand Finale',
    description: 'Spectacular 3D particle fireworks show with celebratory crescendo',
    is3D: true,
  },
];

export const ALL_SCENE_IDS: SceneId[] = SCENE_SEQUENCE.map((s) => s.id);

export const birthdayConfig: BirthdayConfig = {
  recipient: {
    name: 'Jerry',
    nickname: 'Jerry',
    birthdayDate: 'November 30',
  },
  sender: {
    name: 'With Love',
    relationship: 'Forever Friends',
  },
  messages: {
    entranceIntro: 'A MOMENT MADE FOR YOU',
    entranceHeading: 'Today is all about you.',
    entranceSupportingLine1: 'Some days are ordinary.',
    entranceSupportingLine2: 'But today, the world is a little more beautiful.',
    entranceButtonText: 'Open Your Surprise',
    entranceFooter: 'Made with a little extra magic ♡',
    openingSubtitle: 'A Special Cinematic Journey Prepared Just For You',
    openingHeadline: 'Step Into Your Birthday Story',
    birthdayWishes: [
      'May your year ahead be illuminated with joy, good health, and boundless wonders.',
      'Every memory we share is a treasure, and today we celebrate the wonderful soul you are.',
      'Here is to dreaming bigger, laughing louder, and thriving brighter with every sunset.',
    ],
    handwrittenLetter: {
      salutation: 'Dearest Jerry,',
      paragraphs: [
        'Words often fall short when trying to express how genuinely radiant you make the world around you. Today is a celebration not just of the day you arrived, but of the kindness, brilliance, and warmth you bring to every single life you touch.',
        'Watching your journey and seeing your courage through every chapter inspires everyone who knows you. As you turn another year wiser, know that you are deeply cherished, respected, and loved beyond measure.',
        'May this new cycle open doors you never thought possible, bring peace to your quiet hours, and fill your days with unforgettable laughter.',
      ],
      closing: 'With all my warmest love and admiration,',
      signature: 'Your Dearest Friend',
      postScript: 'P.S. Make sure you made a wish before the candle went out!',
    },
    finalMessage: {
      title: 'Happy Birthday, Jerry!',
      subtitle: 'May your brightest dreams take flight today and always.',
      cheer: 'Cheers to another extraordinary year of magic!',
    },
  },
  media: {
    album: [
      {
        id: 'photo-1',
        src: '/assets/photos/photo-1.jpg',
        caption: 'A smile that lights up the world wherever you go.',
        date: 'Cherished Times',
        location: 'Special Moments',
      },
      {
        id: 'photo-2',
        src: '/assets/photos/photo-2.jpg',
        caption: 'Radiant, beautiful, and full of grace — every single day.',
        date: 'Golden Memories',
        location: 'Unforgettable Days',
      },
      {
        id: 'photo-3',
        src: '/assets/photos/photo-3.jpg',
        caption: 'Pure warmth and joyous laughter that stays in the heart forever.',
        date: 'Timeless Joy',
        location: 'Everlasting Bond',
      },
      {
        id: 'photo-4',
        src: '/assets/photos/photo-4.jpg',
        caption: 'Every memory with you is a blessing beyond measure.',
        date: 'Sweet Milestones',
        location: 'Heartfelt Journeys',
      },
      {
        id: 'photo-5',
        src: '/assets/photos/photo-5.jpg',
        caption: 'Celebrating the incredible, kind-hearted soul that you are.',
        date: 'Precious Chapters',
        location: 'Moments of Love',
      },
      {
        id: 'photo-6',
        src: '/assets/photos/photo-6.jpg',
        caption: 'Here is to a lifetime of happiness, dreams fulfilled, and endless smiles.',
        date: 'Forever Celebrated',
        location: 'With All My Heart',
      },
      {
        id: 'photo-7',
        src: '/assets/photos/photo-7.jpg',
        caption: 'May your light always shine as bright as your pure, wonderful soul.',
        date: 'A Heartfelt Wish',
        location: 'Forever Treasured',
      },
      {
        id: 'photo-8',
        src: '/assets/photos/photo-8.jpg',
        caption: 'To endless adventures, heartwarming memories, and a truly happy birthday.',
        date: 'Forever & Always',
        location: 'In Our Hearts',
      },
      {
        id: 'photo-9',
        src: '/assets/photos/photo-9.jpg',
        caption: 'Grace in every moment, beauty in every smile, and kindness in every step.',
        date: 'Golden Glow',
        location: 'Cherished Memories',
      },
      {
        id: 'photo-10',
        src: '/assets/photos/photo-10.jpg',
        caption: 'May every new chapter bring you infinite joy, serenity, and boundless happiness.',
        date: 'Brightest Horizon',
        location: 'Always & Forever',
      },
      {
        id: 'photo-11',
        src: '/assets/photos/photo-11.jpg',
        caption: 'Celebrating the incredible magic and warmth you bring to every life you touch.',
        date: 'Pure Radiance',
        location: 'With All My Heart',
      },
      {
        id: 'photo-2',
        src: '/assets/photos/photo-2.jpg',
        caption: 'Radiant, beautiful, and full of grace — every single day.',
        date: 'Golden Memories',
        location: 'Unforgettable Days',
      },
      {
        id: 'photo-3',
        src: '/assets/photos/photo-3.jpg',
        caption: 'Pure warmth and joyous laughter that stays in the heart forever.',
        date: 'Timeless Joy',
        location: 'Everlasting Bond',
      },
      {
        id: 'photo-4',
        src: '/assets/photos/photo-4.jpg',
        caption: 'Every memory with you is a blessing beyond measure.',
        date: 'Sweet Milestones',
        location: 'Heartfelt Journeys',
      },
      {
        id: 'photo-5',
        src: '/assets/photos/photo-5.jpg',
        caption: 'Celebrating the incredible, kind-hearted soul that you are.',
        date: 'Precious Chapters',
        location: 'Moments of Love',
      },
      {
        id: 'photo-6',
        src: '/assets/photos/photo-6.jpg',
        caption: 'Here is to a lifetime of happiness, dreams fulfilled, and endless smiles.',
        date: 'Forever Celebrated',
        location: 'With All My Heart',
      },
      {
        id: 'photo-7',
        src: '/assets/photos/photo-7.jpg',
        caption: 'May your light always shine as bright as your pure, wonderful soul.',
        date: 'A Heartfelt Wish',
        location: 'Forever Treasured',
      },
      {
        id: 'photo-8',
        src: '/assets/photos/photo-8.jpg',
        caption: 'To endless adventures, heartwarming memories, and a truly happy birthday.',
        date: 'Forever & Always',
        location: 'In Our Hearts',
      },
      {
        id: 'photo-9',
        src: '/assets/photos/photo-9.jpg',
        caption: 'Grace in every moment, beauty in every smile, and kindness in every step.',
        date: 'Golden Glow',
        location: 'Cherished Memories',
      },
      {
        id: 'photo-10',
        src: '/assets/photos/photo-10.jpg',
        caption: 'May every new chapter bring you infinite joy, serenity, and boundless happiness.',
        date: 'Brightest Horizon',
        location: 'Always & Forever',
      },
      {
        id: 'photo-11',
        src: '/assets/photos/photo-11.jpg',
        caption: 'Celebrating the incredible magic and warmth you bring to every life you touch.',
        date: 'Pure Radiance',
        location: 'With All My Heart',
      },
    ],
    backgroundMusic: {
      src: '/assets/audio/cinematic-birthday-theme.mp3',
      title: 'Aura of Celebration (Orchestral Ambient)',
      defaultVolume: 0.65,
      loop: true,
    },
    chimeSoundEffect: {
      src: '/assets/audio/celestial-chime.mp3',
      volume: 0.75,
    },
    voiceMessage: {
      src: '/assets/audio/personal-voice-message.mp3',
      durationSeconds: 42,
      transcript: 'Happy Birthday! Sending you the warmest hug across the distance...',
    },
    personalVideo: {
      src: '/assets/videos/birthday-tribute.mp4',
      poster: '/assets/photos/video-cover.jpg',
      aspectRatio: '16/9',
    },
  },
  theme: {
    colors: {
      primary: '#D4AF77', // Champagne Gold
      secondary: '#E8B4B8', // Blush Pink
      accent: '#8C4658', // Deep Rose
      background: '#140E13', // Midnight Plum
      text: '#FFF5E6', // Warm Ivory
      gold: '#D4AF77',
      candleGlow: '#FFA726',
      // Palette mapping
      midnightPlum: '#140E13',
      champagneGold: '#D4AF77',
      blushPink: '#E8B4B8',
      warmIvory: '#FFF5E6',
      deepRose: '#8C4658',
    },
    particlesCount: 200,
    enableConfetti: true,
    enableSoundByDefault: false,
  },
  scenes: {
    enabledScenes: [
      'loading',
      'entrance',
      'gift-box',
      'cake-candles',
      'photo-album',
      'video-message',
      'handwritten-letter',
      'grand-finale',
    ],
  },
};
