import React from 'react';
import { Cat, Download, Sparkles, ShieldCheck } from 'lucide-react';

interface HeaderProps {
  canInstallPwa: boolean;
  onInstallPwa: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  canInstallPwa,
  onInstallPwa
}) => {
  return (
    <header className="app-header">
      <div className="header-brand">
        <div className="brand-logo-badge">
          <Cat size={28} className="brand-icon" />
        </div>
        <div className="brand-titles">
          <h1 className="brand-name">Purrfectly Passive</h1>
          <span className="brand-tagline">Cat-Themed Office Drama Sign Studio</span>
        </div>
      </div>

      <div className="header-actions">
        <div className="ai-badge">
          <Sparkles size={14} className="sparkle-icon" />
          <span>Gemini 2.5 Backend API</span>
        </div>

        <div className="security-badge" title="API Key is securely managed on the backend server">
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
    </header>
  );
};
