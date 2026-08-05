import React from 'react';
import { Radio } from 'lucide-react';

const CAT_QUOTES = [
  "🐾 PER MY LAST MEOW: The microwave cover is located 2 inches to your left.",
  "🥛 0 DAYS SINCE STOLEN ALMOND MILK DRAMA.",
  "📧 YOUR 45-MINUTE MEETING COULD HAVE BEEN A 2-WORD MEOW.",
  "☕ MAGIC SINK ELVES DO NOT WASH COMMUNA COFFEE MUGS AFTER 5 PM.",
  "😼 I AM SIDE-EYING THE PERSON WHO LEFT 2 DROPS OF OAT MILK IN THE FRIDGE.",
  "💻 REPLY ALL IS A CLAW-FUL SIN. PURR-LEASE STOP.",
  "📦 NOT MY DEPARTMENT. I AM CURRENTLY NAPPING IN A BOX."
];

export const CatTicker: React.FC = () => {
  return (
    <div className="cat-ticker-bar" title="Live workplace cat grievances ticker">
      <div className="ticker-badge">
        <Radio size={12} className="live-dot-pulse" />
        <span>CAT DISAPPROVAL FEED</span>
      </div>
      <div className="ticker-scroll-container">
        <div className="ticker-track">
          {CAT_QUOTES.concat(CAT_QUOTES).map((quote, idx) => (
            <span key={idx} className="ticker-item">
              {quote}
              <span className="ticker-dot">•</span>
            </span>
          ))}
        </div>
      </div>
    </div>
  );
};
