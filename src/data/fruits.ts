import appleImg from '../assets/images/fruit_red_apple_1796798359882.jpg';
import orangeImg from '../assets/images/fruit_sweet_orange_1796798360279.jpg';
import grapesImg from '../assets/images/fruit_purple_grapes_1796798360298.jpg';
import watermelonImg from '../assets/images/fruit_big_watermelon_1796798361184.jpg';
import melonImg from '../assets/images/fruit_yellow_melon_1796798361273.jpg';

export type FruitKey = 'apple' | 'orange' | 'grapes' | 'watermelon' | 'melon';

export interface FruitItem {
  key: FruitKey;
  word: string;
  sentence: string;
  colorHex: string;
  textAccentClass: string;
  softSurfaceClass: string;
  imagePath: string;
  turkishWord: string;
  aliases: string[];
}

export const FRUITS: FruitItem[] = [
  {
    key: 'apple',
    word: 'apple',
    sentence: 'It is a red apple.',
    colorHex: '#DC2626',
    textAccentClass: 'text-red-600',
    softSurfaceClass: 'bg-red-50/70',
    imagePath: appleImg,
    turkishWord: 'elma',
    aliases: ['apple', 'apples', 'red apple'],
  },
  {
    key: 'orange',
    word: 'orange',
    sentence: 'It is a sweet orange.',
    colorHex: '#EA580C',
    textAccentClass: 'text-orange-600',
    softSurfaceClass: 'bg-orange-50/70',
    imagePath: orangeImg,
    turkishWord: 'portakal',
    aliases: ['orange', 'oranges', 'sweet orange'],
  },
  {
    key: 'grapes',
    word: 'grapes',
    sentence: 'They are purple grapes.',
    colorHex: '#7C3AED',
    textAccentClass: 'text-violet-700',
    softSurfaceClass: 'bg-violet-50/70',
    imagePath: grapesImg,
    turkishWord: 'üzüm',
    aliases: ['grapes', 'grape', 'purple grapes'],
  },
  {
    key: 'watermelon',
    word: 'watermelon',
    sentence: 'It is a big watermelon.',
    colorHex: '#059669',
    textAccentClass: 'text-emerald-700',
    softSurfaceClass: 'bg-emerald-50/70',
    imagePath: watermelonImg,
    turkishWord: 'karpuz',
    aliases: ['watermelon', 'watermelons', 'big watermelon'],
  },
  {
    key: 'melon',
    word: 'melon',
    sentence: 'It is a yellow melon.',
    colorHex: '#D97706',
    textAccentClass: 'text-amber-600',
    softSurfaceClass: 'bg-amber-50/70',
    imagePath: melonImg,
    turkishWord: 'kavun',
    aliases: ['melon', 'melons', 'yellow melon'],
  },
];

export const FRUIT_BY_KEY: Record<FruitKey, FruitItem> = FRUITS.reduce(
  (acc, item) => {
    acc[item.key] = item;
    return acc;
  },
  {} as Record<FruitKey, FruitItem>,
);

const TURKISH_TO_ENGLISH: Record<string, FruitKey> = {
  elma: 'apple',
  portakal: 'orange',
  uzum: 'grapes',
  üzüm: 'grapes',
  karpuz: 'watermelon',
  kavun: 'melon',
};

export function findFruitMatch(rawInput: string): {
  fruit: FruitItem | null;
  turkishSuggestion: FruitItem | null;
  singularGrapesHint: boolean;
} {
  const normalized = rawInput.trim().toLowerCase();
  if (!normalized) {
    return { fruit: null, turkishSuggestion: null, singularGrapesHint: false };
  }

  for (const fruit of FRUITS) {
    if (fruit.aliases.includes(normalized)) {
      return {
        fruit,
        turkishSuggestion: null,
        singularGrapesHint: normalized === 'grape',
      };
    }
  }

  const turkishKey = TURKISH_TO_ENGLISH[normalized];
  if (turkishKey) {
    return {
      fruit: null,
      turkishSuggestion: FRUIT_BY_KEY[turkishKey],
      singularGrapesHint: false,
    };
  }

  return { fruit: null, turkishSuggestion: null, singularGrapesHint: false };
}

export function speakEnglish(text: string, rate = 0.85): void {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
    return;
  }
  try {
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'en-US';
    utterance.rate = rate;
    utterance.pitch = 1.05;

    const voices = window.speechSynthesis.getVoices();
    const englishVoice =
      voices.find((v) => v.lang === 'en-US' && v.localService) ||
      voices.find((v) => v.lang.startsWith('en'));
    if (englishVoice) {
      utterance.voice = englishVoice;
    }

    window.speechSynthesis.speak(utterance);
  } catch {
    // Ignore speech synthesis errors in restricted environments
  }
}
