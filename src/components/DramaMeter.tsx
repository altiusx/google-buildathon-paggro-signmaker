import React from 'react';
import type { ToneLevel } from '../types/sign';
import { Flame } from 'lucide-react';

interface DramaMeterProps {
  tone: ToneLevel;
}

export const DramaMeter: React.FC<DramaMeterProps> = ({ tone }) => {
  const getMeterConfig = () => {
    switch (tone) {
      case 'polite':
        return {
          percentage: 33,
          label: 'LEVEL 1: SOFT MEOW NUDGE',
          color: '#22c55e',
          badge: 'POLITE CORPORATE',
          catEmoji: '😇',
          desc: 'Gentle passive-aggressive undertones hidden in polite memo jargon.'
        };
      case 'passive_aggressive':
        return {
          percentage: 66,
          label: 'LEVEL 2: SAVAGE SIDE-EYE',
          color: '#f59e0b',
          badge: 'OFFICE DRAMA ACTIVE',
          catEmoji: '😼',
          desc: 'High-potency sarcasm pointing out obvious adult courtesy rules.'
        };
      case 'unhinged_chaos':
      default:
        return {
          percentage: 100,
          label: 'LEVEL 3: UNHINGED CAT MELTDOWN',
          color: '#ef4444',
          badge: 'CODE RED FELINE CHAOS',
          catEmoji: '🙀',
          desc: 'Unhinged chaotic cat panic! Pure workplace exasperation.'
        };
    }
  };

  const config = getMeterConfig();

  return (
    <div className="drama-meter-card">
      <div className="drama-meter-header">
        <div className="meter-title">
          <Flame size={16} className="meter-icon" style={{ color: config.color }} />
          <span>PAAGRO CAT DRAMA METER</span>
        </div>
        <span className="meter-badge" style={{ borderColor: config.color, color: config.color }}>
          {config.badge}
        </span>
      </div>

      <div className="meter-display">
        <span className="meter-emoji">{config.catEmoji}</span>
        <div className="meter-track-wrapper">
          <div className="meter-labels">
            <span className="meter-level-name">{config.label}</span>
            <span className="meter-percent">{config.percentage}%</span>
          </div>
          <div className="meter-track">
            <div
              className="meter-fill"
              style={{
                width: `${config.percentage}%`,
                backgroundColor: config.color,
                boxShadow: `0 0 12px ${config.color}`
              }}
            ></div>
          </div>
        </div>
      </div>

      <p className="meter-description">{config.desc}</p>
    </div>
  );
};
