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
            <Cat size={26} className="brand-icon side-eye-cat" />
            <div className="cat-ear ear-left"></div>
            <div className="cat-ear ear-right"></div>
          </div>
          <div className="brand-titles">
            <h1 className="brand-name">
              Purrfectly Passive <span className="cat-paw-accent">🐾</span>
            </h1>
            <p className="brand-tagline">Sarcastic Cat-Themed Office Drama Sign Studio</p>
          </div>
        </div>

        <div className="header-actions">
          <div className="ai-badge" title="Powered by Google Gemini AI Engine">
            <Sparkles size={14} className="sparkle-icon" />
            <span>Gemini AI Engine</span>
          </div>

          <div className="security-badge" title="API Key managed on secure backend server">
            <ShieldCheck size={14} />
            <span>Secure Backend</span>
          </div>

          {canInstallPwa && (
            <button className="pwa-install-btn" onClick={onInstallPwa} title="Install Sign Studio Web App">
              <Download size={15} />
              <span>Install App</span>
            </button>
          )}
        </div>
      </div>
    </header>
  );
};
