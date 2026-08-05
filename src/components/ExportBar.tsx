import React from 'react';
import { Download, Printer, Edit3, Check, Share2, RefreshCw } from 'lucide-react';

interface ExportBarProps {
  onDownloadPng: () => void;
  onPrint: () => void;
  isEditable: boolean;
  onToggleEditable: () => void;
  onShare: () => void;
  onReset: () => void;
  isDownloading: boolean;
}

export const ExportBar: React.FC<ExportBarProps> = ({
  onDownloadPng,
  onPrint,
  isEditable,
  onToggleEditable,
  onShare,
  onReset,
  isDownloading
}) => {
  return (
    <div className="export-bar">
      <div className="export-actions">
        <button
          className="export-btn primary"
          onClick={onDownloadPng}
          disabled={isDownloading}
        >
          {isDownloading ? <RefreshCw size={18} className="spin-icon" /> : <Download size={18} />}
          <span>{isDownloading ? 'Rendering PNG...' : 'Download PNG'}</span>
        </button>

        <button className="export-btn secondary" onClick={onPrint}>
          <Printer size={18} />
          <span>Print Sign</span>
        </button>

        <button
          className={`export-btn toggle ${isEditable ? 'active' : ''}`}
          onClick={onToggleEditable}
        >
          {isEditable ? <Check size={18} /> : <Edit3 size={18} />}
          <span>{isEditable ? 'Done Editing' : 'Edit Text'}</span>
        </button>

        <button className="export-btn icon-only" onClick={onShare} title="Copy Sign Text">
          <Share2 size={18} />
        </button>

        <button className="export-btn icon-only" onClick={onReset} title="New Sign">
          <RefreshCw size={18} />
        </button>
      </div>
    </div>
  );
};
