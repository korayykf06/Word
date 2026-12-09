import type { FruitKey } from '../data/fruits';

interface FruitFallbackSvgProps {
  fruitKey: FruitKey;
  className?: string;
}

export function FruitFallbackSvg({ fruitKey, className = 'w-48 h-48' }: FruitFallbackSvgProps) {
  switch (fruitKey) {
    case 'apple':
      return (
        <svg className={className} viewBox="0 0 200 200" aria-label="Red apple illustration">
          <path d="M98 48 Q100 25 112 20" stroke="#6b4226" strokeWidth="8" fill="none" strokeLinecap="round" />
          <path d="M102 38 Q135 18 145 42 Q122 58 102 38 Z" fill="#52b788" stroke="#2d6a4f" strokeWidth="3" />
          <path
            d="M100 55 C70 42 35 65 38 112 C40 155 72 180 95 173 C98 172 102 172 105 173 C128 180 160 155 162 112 C165 65 130 42 100 55 Z"
            fill="#e63946"
            stroke="#b51724"
            strokeWidth="4"
          />
          <ellipse cx="68" cy="88" rx="10" ry="20" transform="rotate(-20 68 88)" fill="rgba(255,255,255,0.38)" />
        </svg>
      );
    case 'orange':
      return (
        <svg className={className} viewBox="0 0 200 200" aria-label="Orange fruit illustration">
          <rect x="96" y="30" width="8" height="16" rx="4" fill="#6b4226" />
          <path d="M102 36 Q135 20 142 42 Q118 52 102 36 Z" fill="#52b788" stroke="#2d6a4f" strokeWidth="3" />
          <circle cx="100" cy="110" r="65" fill="#ff9f1c" stroke="#e07a00" strokeWidth="4" />
          <circle cx="62" cy="85" r="2.5" fill="#e07a00" />
          <circle cx="70" cy="75" r="2" fill="#e07a00" />
          <circle cx="135" cy="88" r="2.5" fill="#e07a00" />
          <circle cx="130" cy="140" r="2" fill="#e07a00" />
          <ellipse cx="72" cy="78" rx="12" ry="7" transform="rotate(-35 72 78)" fill="rgba(255,255,255,0.38)" />
        </svg>
      );
    case 'grapes':
      return (
        <svg className={className} viewBox="0 0 200 200" aria-label="Purple grapes illustration">
          <path d="M100 50 L100 25 Q105 18 115 20" stroke="#6b4226" strokeWidth="7" fill="none" strokeLinecap="round" />
          <path d="M100 38 Q65 18 58 42 Q80 56 100 38 Z" fill="#52b788" stroke="#2d6a4f" strokeWidth="3" />
          <circle cx="72" cy="75" r="22" fill="#9d4edd" stroke="#5a189a" strokeWidth="3" />
          <circle cx="100" cy="72" r="22" fill="#7b2cbf" stroke="#5a189a" strokeWidth="3" />
          <circle cx="128" cy="75" r="22" fill="#9d4edd" stroke="#5a189a" strokeWidth="3" />
          <circle cx="84" cy="105" r="22" fill="#7b2cbf" stroke="#5a189a" strokeWidth="3" />
          <circle cx="116" cy="105" r="22" fill="#9d4edd" stroke="#5a189a" strokeWidth="3" />
          <circle cx="100" cy="135" r="22" fill="#7b2cbf" stroke="#5a189a" strokeWidth="3" />
          <circle cx="100" cy="162" r="18" fill="#9d4edd" stroke="#5a189a" strokeWidth="3" />
        </svg>
      );
    case 'watermelon':
      return (
        <svg className={className} viewBox="0 0 200 200" aria-label="Watermelon slice illustration">
          <path d="M22 85 A80 80 0 0 0 178 85 Z" fill="#2d6a4f" stroke="#1b4332" strokeWidth="4" />
          <path d="M32 85 A70 70 0 0 0 168 85 Z" fill="#d8f3dc" />
          <path d="M40 85 A62 62 0 0 0 160 85 Z" fill="#ef233c" />
          <ellipse cx="68" cy="105" rx="3" ry="5" transform="rotate(-15 68 105)" fill="#2b2d42" />
          <ellipse cx="132" cy="105" rx="3" ry="5" transform="rotate(15 132 105)" fill="#2b2d42" />
          <ellipse cx="82" cy="130" rx="3" ry="5" fill="#2b2d42" />
          <ellipse cx="118" cy="130" rx="3" ry="5" fill="#2b2d42" />
          <ellipse cx="100" cy="116" rx="3" ry="5" fill="#2b2d42" />
        </svg>
      );
    case 'melon':
      return (
        <svg className={className} viewBox="0 0 200 200" aria-label="Yellow melon illustration">
          <ellipse cx="88" cy="98" rx="60" ry="55" fill="#f4d35e" stroke="#d4a328" strokeWidth="4" />
          <path d="M88 43 Q60 98 88 153" stroke="#e0b53e" strokeWidth="3" fill="none" />
          <path d="M88 43 Q116 98 88 153" stroke="#e0b53e" strokeWidth="3" fill="none" />
          <path d="M88 43 Q92 26 105 24" stroke="#6b4226" strokeWidth="6" fill="none" strokeLinecap="round" />
          <path d="M85 135 A55 55 0 0 0 185 110 Z" fill="#8ac926" stroke="#558b2f" strokeWidth="3" />
          <path d="M92 132 A47 47 0 0 0 177 111 Z" fill="#fff3b0" />
        </svg>
      );
  }
}
