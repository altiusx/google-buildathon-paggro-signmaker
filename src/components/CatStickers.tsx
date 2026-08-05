import React from 'react';
import type { CatMascotId } from '../types/sign';

interface CatStickerProps {
  mascotId: CatMascotId;
  customQuote?: string;
  className?: string;
  size?: number;
}

export const CatSticker: React.FC<CatStickerProps> = ({
  mascotId,
  customQuote,
  className = '',
  size = 200
}) => {
  const getBadgeText = (defaultText: string) => {
    return (customQuote || defaultText).toUpperCase();
  };

  switch (mascotId) {
    case 'panic_specialist':
      return (
        <div className={`cat-sticker-wrapper ${className}`} style={{ width: size }}>
          <svg viewBox="0 0 240 240" className="cat-sticker-svg" width="100%" height="100%">
            <defs>
              <filter id="sticker-shadow" x="-10%" y="-10%" width="120%" height="120%">
                <feDropShadow dx="0" dy="6" stdDeviation="4" floodColor="#000" floodOpacity="0.15" />
              </filter>
            </defs>
            <g filter="url(#sticker-shadow)">
              {/* White Sticker Outline */}
              <path
                d="M 50 170 C 20 160 20 100 45 70 C 40 40 70 30 90 45 C 120 25 155 35 170 50 C 195 40 215 70 200 100 C 220 140 195 180 160 185 C 130 195 70 190 50 170 Z"
                fill="#ffffff"
                stroke="#334155"
                strokeWidth="6"
                strokeLinejoin="round"
              />
              
              {/* Sweat Drops */}
              <path d="M 55 75 Q 50 65 53 60 Q 58 65 55 75 Z" fill="#38bdf8" stroke="#0284c7" strokeWidth="1.5" />
              <path d="M 185 80 Q 180 70 183 65 Q 188 70 185 80 Z" fill="#38bdf8" stroke="#0284c7" strokeWidth="1.5" />

              {/* Cat Body (Chubby Orange & White) */}
              <ellipse cx="120" cy="120" rx="65" ry="55" fill="#fb923c" />
              <ellipse cx="120" cy="130" rx="45" ry="40" fill="#fff7ed" />

              {/* Ears */}
              <path d="M 65 80 L 50 42 L 85 62 Z" fill="#fb923c" stroke="#334155" strokeWidth="3.5" strokeLinejoin="round" />
              <path d="M 68 75 L 56 49 L 81 63 Z" fill="#f472b6" />

              <path d="M 175 80 L 190 42 L 155 62 Z" fill="#fb923c" stroke="#334155" strokeWidth="3.5" strokeLinejoin="round" />
              <path d="M 172 75 L 184 49 L 159 63 Z" fill="#f472b6" />

              {/* Stressed Face */}
              <ellipse cx="98" cy="95" rx="4.5" ry="6" fill="#1e293b" />
              <ellipse cx="142" cy="95" rx="4.5" ry="6" fill="#1e293b" />
              {/* Worried Eyebrows */}
              <path d="M 90 83 Q 98 87 104 83" fill="none" stroke="#1e293b" strokeWidth="3" strokeLinecap="round" />
              <path d="M 136 83 Q 142 87 150 83" fill="none" stroke="#1e293b" strokeWidth="3" strokeLinecap="round" />

              {/* Nose & Mouth */}
              <polygon points="120,102 116,98 124,98" fill="#f472b6" />
              <path d="M 115 107 Q 120 112 125 107" fill="none" stroke="#1e293b" strokeWidth="2.5" strokeLinecap="round" />

              {/* Pink Cheeks */}
              <ellipse cx="88" cy="104" rx="8" ry="5" fill="#f472b6" opacity="0.6" />
              <ellipse cx="152" cy="104" rx="8" ry="5" fill="#f472b6" opacity="0.6" />

              {/* Trembling Hands holding Coffee */}
              <rect x="102" y="125" width="36" height="42" rx="4" fill="#78350f" stroke="#334155" strokeWidth="3" />
              <rect x="98" y="121" width="44" height="8" rx="2" fill="#d97706" stroke="#334155" strokeWidth="2" />
              {/* Coffee Sleeve */}
              <rect x="102" y="137" width="36" height="18" fill="#fef3c7" stroke="#d97706" strokeWidth="1.5" />
              <text x="120" y="150" textAnchor="middle" fontSize="9" fontWeight="bold" fill="#78350f">HOT</text>
              {/* Paws holding cup */}
              <ellipse cx="98" cy="140" rx="8" ry="7" fill="#fb923c" stroke="#334155" strokeWidth="2.5" />
              <ellipse cx="142" cy="140" rx="8" ry="7" fill="#fb923c" stroke="#334155" strokeWidth="2.5" />

              {/* Tremble Vibrations */}
              <path d="M 82 125 Q 78 135 82 145" fill="none" stroke="#64748b" strokeWidth="2" strokeLinecap="round" />
              <path d="M 158 125 Q 162 135 158 145" fill="none" stroke="#64748b" strokeWidth="2" strokeLinecap="round" />
            </g>

            {/* Sticker Text Badge */}
            <g transform="translate(120, 205)">
              <rect x="-85" y="-16" width="170" height="32" rx="8" fill="#ffffff" stroke="#1e293b" strokeWidth="4" />
              <text x="0" y="5" textAnchor="middle" fontSize="13" fontWeight="900" fontFamily="sans-serif" fill="#1e293b" letterSpacing="0.5">
                {getBadgeText("PANIC SPECIALIST")}
              </text>
            </g>
          </svg>
        </div>
      );

    case 'this_shits_fucked':
      return (
        <div className={`cat-sticker-wrapper ${className}`} style={{ width: size }}>
          <svg viewBox="0 0 240 240" className="cat-sticker-svg" width="100%" height="100%">
            <defs>
              <filter id="sticker-shadow-2" x="-10%" y="-10%" width="120%" height="120%">
                <feDropShadow dx="0" dy="6" stdDeviation="4" floodColor="#000" floodOpacity="0.15" />
              </filter>
            </defs>
            <g filter="url(#sticker-shadow-2)">
              {/* White Sticker Outline */}
              <path
                d="M 40 160 C 10 110 30 40 80 35 C 120 20 170 30 190 70 C 220 110 200 170 160 185 C 120 195 60 190 40 160 Z"
                fill="#ffffff"
                stroke="#334155"
                strokeWidth="6"
                strokeLinejoin="round"
              />

              {/* Frizzy Fluffy Grey Cat */}
              {/* Fur tufts */}
              <path d="M 45 90 Q 30 85 45 75 Q 32 65 52 60 Q 42 45 65 45 Q 60 30 80 32 Z" fill="#94a3b8" />
              <path d="M 195 90 Q 210 85 195 75 Q 208 65 188 60 Q 198 45 175 45 Q 180 30 160 32 Z" fill="#94a3b8" />

              <ellipse cx="120" cy="115" rx="68" ry="58" fill="#cbd5e1" stroke="#334155" strokeWidth="3" />
              <ellipse cx="120" cy="130" rx="45" ry="38" fill="#f8fafc" />

              {/* Ears */}
              <path d="M 68 65 L 48 28 L 88 48 Z" fill="#94a3b8" stroke="#334155" strokeWidth="3.5" strokeLinejoin="round" />
              <path d="M 72 60 L 55 35 L 83 50 Z" fill="#f472b6" />

              <path d="M 172 65 L 192 28 L 152 48 Z" fill="#94a3b8" stroke="#334155" strokeWidth="3.5" strokeLinejoin="round" />
              <path d="M 168 60 L 185 35 L 157 50 Z" fill="#f472b6" />

              {/* Wide Shocked / Disappointed Eyes */}
              <circle cx="95" cy="95" r="10" fill="#ffffff" stroke="#1e293b" strokeWidth="3" />
              <circle cx="95" cy="95" r="4" fill="#1e293b" />

              <circle cx="145" cy="95" r="10" fill="#ffffff" stroke="#1e293b" strokeWidth="3" />
              <circle cx="145" cy="95" r="4" fill="#1e293b" />

              {/* Sad/Exasperated Brows */}
              <path d="M 85 78 Q 95 83 105 80" fill="none" stroke="#1e293b" strokeWidth="3.5" strokeLinecap="round" />
              <path d="M 135 80 Q 145 83 155 78" fill="none" stroke="#1e293b" strokeWidth="3.5" strokeLinecap="round" />

              {/* Nose & Mouth */}
              <polygon points="120,104 115,100 125,100" fill="#f472b6" />
              <path d="M 112 114 Q 120 108 128 114" fill="none" stroke="#1e293b" strokeWidth="3" strokeLinecap="round" />

              {/* Blush */}
              <circle cx="82" cy="108" r="7" fill="#f472b6" opacity="0.6" />
              <circle cx="158" cy="108" r="7" fill="#f472b6" opacity="0.6" />

              {/* Whiskers */}
              <path d="M 60 105 L 40 102 M 62 112 L 38 115" stroke="#475569" strokeWidth="2.5" strokeLinecap="round" />
              <path d="M 180 105 L 200 102 M 178 112 L 202 115" stroke="#475569" strokeWidth="2.5" strokeLinecap="round" />

              {/* Paws Placed Stiffly */}
              <ellipse cx="90" cy="165" rx="14" ry="10" fill="#ffffff" stroke="#334155" strokeWidth="3" />
              <ellipse cx="150" cy="165" rx="14" ry="10" fill="#ffffff" stroke="#334155" strokeWidth="3" />
            </g>

            {/* Sticker Text Badge */}
            <g transform="translate(120, 205)">
              <rect x="-95" y="-16" width="190" height="32" rx="8" fill="#ffffff" stroke="#1e293b" strokeWidth="4" />
              <text x="0" y="5" textAnchor="middle" fontSize="12" fontWeight="900" fontFamily="sans-serif" fill="#1e293b" letterSpacing="0.5">
                {getBadgeText("THIS SHIT'S FUCKED")}
              </text>
            </g>
          </svg>
        </div>
      );

    case 'microwave_police':
      return (
        <div className={`cat-sticker-wrapper ${className}`} style={{ width: size }}>
          <svg viewBox="0 0 240 240" className="cat-sticker-svg" width="100%" height="100%">
            <g>
              <path
                d="M 45 160 C 20 120 30 50 80 40 C 120 30 170 30 190 70 C 215 110 200 170 160 185 C 120 195 65 190 45 160 Z"
                fill="#ffffff"
                stroke="#334155"
                strokeWidth="6"
                strokeLinejoin="round"
              />

              {/* Cat Body */}
              <ellipse cx="120" cy="115" rx="62" ry="55" fill="#facc15" stroke="#334155" strokeWidth="3" />
              {/* Tabby Stripes */}
              <path d="M 105 52 L 108 65 M 120 50 L 120 66 M 135 52 L 132 65" stroke="#ca8a04" strokeWidth="4" strokeLinecap="round" />

              {/* Ears */}
              <path d="M 68 65 L 50 30 L 86 48 Z" fill="#facc15" stroke="#334155" strokeWidth="3.5" />
              <path d="M 172 65 L 190 30 L 154 48 Z" fill="#facc15" stroke="#334155" strokeWidth="3.5" />

              {/* Safety Goggles / Glasses */}
              <rect x="75" y="80" width="40" height="26" rx="6" fill="#38bdf8" opacity="0.7" stroke="#0369a1" strokeWidth="3" />
              <rect x="125" y="80" width="40" height="26" rx="6" fill="#38bdf8" opacity="0.7" stroke="#0369a1" strokeWidth="3" />
              <line x1="115" y1="90" x2="125" y2="90" stroke="#0369a1" strokeWidth="3" />

              {/* Stern Mouth */}
              <line x1="110" y1="118" x2="130" y2="118" stroke="#1e293b" strokeWidth="3.5" strokeLinecap="round" />

              {/* Holding Dirty Sponge */}
              <rect x="100" y="135" width="40" height="25" rx="4" fill="#a3e635" stroke="#1e293b" strokeWidth="2.5" />
              <circle cx="110" cy="142" r="3" fill="#65a30d" />
              <circle cx="125" cy="148" r="4" fill="#65a30d" />
              {/* Bubbles */}
              <circle cx="92" cy="130" r="5" fill="#e0f2fe" stroke="#38bdf8" strokeWidth="1.5" />
              <circle cx="148" cy="135" r="4" fill="#e0f2fe" stroke="#38bdf8" strokeWidth="1.5" />
            </g>

            {/* Sticker Text Badge */}
            <g transform="translate(120, 205)">
              <rect x="-90" y="-16" width="180" height="32" rx="8" fill="#ffffff" stroke="#1e293b" strokeWidth="4" />
              <text x="0" y="5" textAnchor="middle" fontSize="12" fontWeight="900" fontFamily="sans-serif" fill="#1e293b" letterSpacing="0.5">
                {getBadgeText("MICROWAVE POLICE")}
              </text>
            </g>
          </svg>
        </div>
      );

    case 'per_my_last_email':
      return (
        <div className={`cat-sticker-wrapper ${className}`} style={{ width: size }}>
          <svg viewBox="0 0 240 240" className="cat-sticker-svg" width="100%" height="100%">
            <g>
              <path
                d="M 45 160 C 20 120 30 50 80 40 C 120 30 170 30 190 70 C 215 110 200 170 160 185 C 120 195 65 190 45 160 Z"
                fill="#ffffff"
                stroke="#334155"
                strokeWidth="6"
                strokeLinejoin="round"
              />

              {/* White/Calico Cat */}
              <ellipse cx="120" cy="115" rx="62" ry="55" fill="#fff7ed" stroke="#334155" strokeWidth="3" />
              <path d="M 68 65 Q 90 70 85 95 Q 60 90 68 65 Z" fill="#ea580c" />

              {/* Ears */}
              <path d="M 68 65 L 50 30 L 86 48 Z" fill="#ea580c" stroke="#334155" strokeWidth="3.5" />
              <path d="M 172 65 L 190 30 L 154 48 Z" fill="#334155" stroke="#334155" strokeWidth="3.5" />

              {/* Round Spectacles */}
              <circle cx="95" cy="92" r="14" fill="none" stroke="#1e293b" strokeWidth="3" />
              <circle cx="145" cy="92" r="14" fill="none" stroke="#1e293b" strokeWidth="3" />
              <line x1="109" y1="92" x2="131" y2="92" stroke="#1e293b" strokeWidth="3" />

              {/* Smug Eyes */}
              <path d="M 88 92 Q 95 88 102 92" fill="none" stroke="#1e293b" strokeWidth="2.5" strokeLinecap="round" />
              <path d="M 138 92 Q 145 88 152 92" fill="none" stroke="#1e293b" strokeWidth="2.5" strokeLinecap="round" />

              {/* Smug Smile */}
              <path d="M 112 110 Q 120 116 128 108" fill="none" stroke="#1e293b" strokeWidth="2.5" strokeLinecap="round" />

              {/* Laptop with Email Icon */}
              <rect x="80" y="130" width="80" height="40" rx="4" fill="#94a3b8" stroke="#334155" strokeWidth="3" />
              <rect x="86" y="135" width="68" height="30" rx="2" fill="#38bdf8" />
              <path d="M 96 142 L 120 155 L 144 142" fill="none" stroke="#ffffff" strokeWidth="2.5" />
            </g>

            {/* Sticker Text Badge */}
            <g transform="translate(120, 205)">
              <rect x="-95" y="-16" width="190" height="32" rx="8" fill="#ffffff" stroke="#1e293b" strokeWidth="4" />
              <text x="0" y="5" textAnchor="middle" fontSize="12" fontWeight="900" fontFamily="sans-serif" fill="#1e293b" letterSpacing="0.5">
                {getBadgeText("PER MY LAST EMAIL")}
              </text>
            </g>
          </svg>
        </div>
      );

    case 'not_my_department':
      return (
        <div className={`cat-sticker-wrapper ${className}`} style={{ width: size }}>
          <svg viewBox="0 0 240 240" className="cat-sticker-svg" width="100%" height="100%">
            <g>
              <path
                d="M 45 160 C 20 120 30 50 80 40 C 120 30 170 30 190 70 C 215 110 200 170 160 185 C 120 195 65 190 45 160 Z"
                fill="#ffffff"
                stroke="#334155"
                strokeWidth="6"
                strokeLinejoin="round"
              />

              {/* Sleeping Cinnamon Bun Cat */}
              <circle cx="120" cy="115" r="55" fill="#f97316" stroke="#334155" strokeWidth="3" />
              <circle cx="120" cy="115" r="38" fill="#ffedd5" />

              {/* Sleeping face */}
              <path d="M 100 110 Q 108 116 116 110" fill="none" stroke="#1e293b" strokeWidth="3" strokeLinecap="round" />
              <path d="M 124 110 Q 132 116 140 110" fill="none" stroke="#1e293b" strokeWidth="3" strokeLinecap="round" />

              {/* ZZZ Floating */}
              <text x="160" y="80" fontSize="18" fontWeight="bold" fill="#8b5cf6">Z</text>
              <text x="175" y="65" fontSize="14" fontWeight="bold" fill="#a78bfa">z</text>
              <text x="185" y="52" fontSize="11" fontWeight="bold" fill="#c4b5fd">z</text>
            </g>

            {/* Sticker Text Badge */}
            <g transform="translate(120, 205)">
              <rect x="-95" y="-16" width="190" height="32" rx="8" fill="#ffffff" stroke="#1e293b" strokeWidth="4" />
              <text x="0" y="5" textAnchor="middle" fontSize="12" fontWeight="900" fontFamily="sans-serif" fill="#1e293b" letterSpacing="0.5">
                {getBadgeText("NOT MY DEPARTMENT")}
              </text>
            </g>
          </svg>
        </div>
      );

    case 'fridge_guardian':
    default:
      return (
        <div className={`cat-sticker-wrapper ${className}`} style={{ width: size }}>
          <svg viewBox="0 0 240 240" className="cat-sticker-svg" width="100%" height="100%">
            <g>
              <path
                d="M 45 160 C 20 120 30 50 80 40 C 120 30 170 30 190 70 C 215 110 200 170 160 185 C 120 195 65 190 45 160 Z"
                fill="#ffffff"
                stroke="#334155"
                strokeWidth="6"
                strokeLinejoin="round"
              />

              {/* Fierce Black Cat */}
              <ellipse cx="120" cy="115" rx="60" ry="52" fill="#1e293b" stroke="#020617" strokeWidth="3" />

              {/* Ears */}
              <path d="M 68 65 L 50 30 L 86 48 Z" fill="#1e293b" stroke="#020617" strokeWidth="3.5" />
              <path d="M 172 65 L 190 30 L 154 48 Z" fill="#1e293b" stroke="#020617" strokeWidth="3.5" />

              {/* Sharp Yellow Eyes */}
              <ellipse cx="95" cy="95" rx="10" ry="12" fill="#facc15" />
              <line x1="95" y1="85" x2="95" y2="105" stroke="#020617" strokeWidth="3.5" />

              <ellipse cx="145" cy="95" rx="10" ry="12" fill="#facc15" />
              <line x1="145" y1="85" x2="145" y2="105" stroke="#020617" strokeWidth="3.5" />

              {/* Tiny Fork/Trident */}
              <line x1="170" y1="70" x2="170" y2="140" stroke="#94a3b8" strokeWidth="3.5" />
              <path d="M 162 70 L 162 82 M 170 65 L 170 82 M 178 70 L 178 82" stroke="#94a3b8" strokeWidth="3" strokeLinecap="round" />
            </g>

            {/* Sticker Text Badge */}
            <g transform="translate(120, 205)">
              <rect x="-90" y="-16" width="180" height="32" rx="8" fill="#ffffff" stroke="#1e293b" strokeWidth="4" />
              <text x="0" y="5" textAnchor="middle" fontSize="12" fontWeight="900" fontFamily="sans-serif" fill="#1e293b" letterSpacing="0.5">
                {getBadgeText("FRIDGE GUARDIAN")}
              </text>
            </g>
          </svg>
        </div>
      );
  }
};
