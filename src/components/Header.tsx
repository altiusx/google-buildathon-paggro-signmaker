import React from 'react';
import { Cat, Download, Sparkles, ShieldCheck } from 'lucide-react';
import { CatTicker } from './CatTicker';

interface HeaderProps {
  canInstallPwa: boolean;
  onInstallPwa: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  canInstallPwa,
  onInstallPwa
}) => {
  return (
    <header className="app-header-section">
      <CatTicker />

      <div className="app-header">
        <div className="header-brand">
          <div className="brand-logo-badge cat-ears-badge">
            <Cat size={28} className="brand-icon side-eye-cat" />
            <div className="cat-ear ear-left"></div>
            <div className="cat-ear ear-right"></div>
          </div>
          <div className="brand-titles">
            <h1 className="brand-name">
              Purrfectly Passive <span className="cat-paw-accent">🐾</span>
            </h1>
            <span className="brand-tagline">Sarcastic Cat-Themed Office Drama Sign Studio</span>
          </div>
        </div>

        <div className="header-actions">
          <div className="ai-badge">
            <Sparkles size={14} className="sparkle-icon" />
            <span>Gemini Flash AI</span>
          </div>

          <div className="security-badge" title="API Key is securely managed on backend server">
            <ShieldCheck size={14} />
            <span>Secure Backend</span>
          </div>

          {canInstallPwa && (
            <button className="pwa-install-btn" onClick={onInstallPwa}>
              <Download size={16} />
              <span>Install App</span>
            </button>
          )}
        </div>
      </div>
    </header>
  );
};
