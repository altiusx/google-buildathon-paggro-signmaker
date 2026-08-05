import { forwardRef } from 'react';
import type { SignData, CatMascotId } from '../types/sign';
import { CatSticker } from './CatStickers';
import { ShieldAlert, AlertTriangle, Sparkles } from 'lucide-react';

interface SignCanvasProps {
  signData: SignData;
  selectedMascot?: CatMascotId;
  editable?: boolean;
  onUpdateSignData?: (updated: SignData) => void;
  scale?: number;
}

export const SignCanvas = forwardRef<HTMLDivElement, SignCanvasProps>(({
  signData,
  selectedMascot,
  editable = false,
  onUpdateSignData,
  scale = 1
}, ref) => {
  const activeMascot = selectedMascot || signData.catMascot;

  const handleTextChange = (field: keyof SignData, value: any) => {
    if (onUpdateSignData) {
      onUpdateSignData({
        ...signData,
        [field]: value
      });
    }
  };

  const handleBulletChange = (index: number, value: string) => {
    if (onUpdateSignData) {
      const newBullets = [...signData.bulletPoints];
      newBullets[index] = value;
      onUpdateSignData({
        ...signData,
        bulletPoints: newBullets
      });
    }
  };

  return (
    <div className={`sign-canvas-container theme-${signData.theme}`}>
      <div 
        className="sign-paper-transform-wrapper"
        style={{
          transform: scale !== 1 ? `scale(${scale})` : undefined,
          transformOrigin: 'top center',
          transition: 'transform 0.25s cubic-bezier(0.4, 0, 0.2, 1)'
        }}
      >
        <div className="sign-paper" ref={ref} id="printable-sign-paper">
          {/* Top Hazard / Notice Bar */}
          <div className="sign-header-bar">
            <div className="hazard-stripes"></div>
            <div className="header-badge">
              <ShieldAlert size={18} className="header-icon" />
              <span>OFFICIAL WORKPLACE NOTICE</span>
              <ShieldAlert size={18} className="header-icon" />
            </div>
            <div className="hazard-stripes"></div>
          </div>

          {/* Main Title Section */}
          <div className="sign-title-box">
            {editable ? (
              <textarea
                className="editable-input editable-title"
                value={signData.title}
                onChange={(e) => handleTextChange('title', e.target.value)}
                rows={2}
              />
            ) : (
              <h1 className="sign-title">{signData.title}</h1>
            )}

            {editable ? (
              <input
                type="text"
                className="editable-input editable-subtitle"
                value={signData.subtitle}
                onChange={(e) => handleTextChange('subtitle', e.target.value)}
              />
            ) : (
              <p className="sign-subtitle">{signData.subtitle}</p>
            )}
          </div>

          {/* Content Grid */}
          <div className="sign-body">
            {/* Rules / Bullet Points */}
            <div className="rules-section">
              <div className="rules-header">
                <AlertTriangle size={18} />
                <span>MANDATORY ETIQUETTE RULES</span>
              </div>
              <ul className="rules-list">
                {signData.bulletPoints.map((bullet, idx) => (
                  <li key={idx} className="rule-item">
                    <span className="bullet-paw">🐾</span>
                    {editable ? (
                      <input
                        type="text"
                        className="editable-input editable-bullet"
                        value={bullet}
                        onChange={(e) => handleBulletChange(idx, e.target.value)}
                      />
                    ) : (
                      <span className="rule-text">{bullet}</span>
                    )}
                  </li>
                ))}
              </ul>
            </div>

            {/* Cat Mascot & Translation Box */}
            <div className="cat-feature-box">
              <div className="cat-sticker-display">
                <CatSticker mascotId={activeMascot} customQuote={signData.customCatQuote} size={180} />
              </div>

              <div className="speech-bubble">
                <div className="speech-bubble-tail"></div>
                <div className="cat-translation-header">
                  <Sparkles size={14} />
                  <span>FELINE TRANSLATION</span>
                </div>
                {editable ? (
                  <textarea
                    className="editable-input editable-translation"
                    value={signData.catTranslation}
                    onChange={(e) => handleTextChange('catTranslation', e.target.value)}
                    rows={3}
                  />
                ) : (
                  <p className="cat-translation-text">"{signData.catTranslation}"</p>
                )}
              </div>
            </div>
          </div>

          {/* Official Stamp & Sign-off Footer */}
          <div className="sign-footer">
            <div className="stamp-watermark">
              <div className="stamp-border">
                <span className="stamp-star">★</span>
                <span className="stamp-text">{signData.stampText || 'APPROVED BY CAT OVERLORDS'}</span>
                <span className="stamp-star">★</span>
              </div>
            </div>

            <div className="footer-details">
              {editable ? (
                <input
                  type="text"
                  className="editable-input editable-footer"
                  value={signData.footerNote}
                  onChange={(e) => handleTextChange('footerNote', e.target.value)}
                />
              ) : (
                <p className="footer-note">{signData.footerNote}</p>
              )}
              <p className="footer-timestamp">ISSUED: {signData.timestamp} • REF: PURR-892</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
});

SignCanvas.displayName = 'SignCanvas';
