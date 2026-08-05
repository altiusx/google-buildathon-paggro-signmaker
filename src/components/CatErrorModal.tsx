import React, { useState } from 'react';
import { X, RefreshCw, Copy, Check, ShieldAlert } from 'lucide-react';
import { CatSticker } from './CatStickers';

interface CatErrorModalProps {
  isOpen: boolean;
  onClose: () => void;
  errorTitle?: string;
  errorMessage: string;
  onRetry?: () => void;
}

export const CatErrorModal: React.FC<CatErrorModalProps> = ({
  isOpen,
  onClose,
  errorTitle = 'Cat Overlords Encountered a Glitch!',
  errorMessage,
  onRetry
}) => {
  const [copied, setCopied] = useState(false);

  if (!isOpen) return null;

  const isMissingKey = errorMessage.toLowerCase().includes('api_key') || errorMessage.toLowerCase().includes('missing');

  const handleCopy = () => {
    navigator.clipboard.writeText(errorMessage);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content cat-error-modal" onClick={(e) => e.stopPropagation()}>
        <div className="cat-error-header">
          <div className="error-badge-icon">
            <ShieldAlert size={22} />
          </div>
          <h3>{errorTitle}</h3>
          <button className="close-btn" onClick={onClose}>
            <X size={20} />
          </button>
        </div>

        <div className="cat-error-body">
          <div className="error-cat-illustration">
            <CatSticker mascotId="this_shits_fucked" customQuote="HOUSTON WE HAVE A CAT TASTROPHE" size={160} />
          </div>

          <div className="error-message-box">
            {isMissingKey ? (
              <div className="missing-key-guide">
                <p className="error-headline">🔑 Backend API Key Not Configured!</p>
                <p className="error-desc">
                  To generate signs in your local environment, please add your <strong>GEMINI_API_KEY</strong> to the <code>.env</code> file in your project folder:
                </p>
                <div className="code-snippet">
                  <code>GEMINI_API_KEY=your_actual_key_here</code>
                </div>
                <p className="error-subnote">Then restart <code>npm run dev</code> in your terminal!</p>
              </div>
            ) : (
              <p className="error-text">{errorMessage}</p>
            )}
          </div>

          <div className="cat-error-actions">
            <button className="error-action-btn secondary" onClick={handleCopy}>
              {copied ? <Check size={16} /> : <Copy size={16} />}
              <span>{copied ? 'Copied' : 'Copy Error'}</span>
            </button>

            {onRetry && (
              <button className="error-action-btn primary" onClick={onRetry}>
                <RefreshCw size={16} />
                <span>Try Again</span>
              </button>
            )}

            <button className="error-action-btn close" onClick={onClose}>
              Got It
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
