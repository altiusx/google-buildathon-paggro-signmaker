import React from 'react';
import { Download, Printer, Edit3, Check, Share2, RefreshCw, ZoomIn, ZoomOut, Maximize2 } from 'lucide-react';

interface ExportBarProps {
  onDownloadPng: () => void;
  onPrint: () => void;
  isEditable: boolean;
  onToggleEditable: () => void;
  onShare: () => void;
  onReset: () => void;
  isDownloading: boolean;
  scale?: number;
  onScaleChange?: (newScale: number) => void;
}

export const ExportBar: React.FC<ExportBarProps> = ({
  onDownloadPng,
  onPrint,
  isEditable,
  onToggleEditable,
  onShare,
  onReset,
  isDownloading,
  scale = 1,
  onScaleChange
}) => {
  return (
    <div className="export-bar">
      <div className="export-actions">
        <button
          className="export-btn primary"
          onClick={onDownloadPng}
          disabled={isDownloading}
          title="Export high-resolution PNG poster image"
        >
          {isDownloading ? <RefreshCw size={17} className="spin-icon" /> : <Download size={17} />}
          <span>{isDownloading ? 'Rendering...' : 'Download PNG'}</span>
        </button>

        <button className="export-btn secondary" onClick={onPrint} title="Print sign directly or save as PDF">
          <Printer size={17} />
          <span>Print Sign</span>
        </button>

        <button
          className={`export-btn toggle ${isEditable ? 'active' : ''}`}
          onClick={onToggleEditable}
          title="Click text elements on canvas to edit inline"
        >
          {isEditable ? <Check size={17} /> : <Edit3 size={17} />}
          <span>{isEditable ? 'Done Editing' : 'Edit Text'}</span>
        </button>

        <div className="export-divider"></div>

        {onScaleChange && (
          <div className="zoom-controls">
            <button
              className="export-btn icon-only"
              onClick={() => onScaleChange(Math.max(0.65, scale - 0.1))}
              disabled={scale <= 0.65}
              title="Zoom out sign preview"
            >
              <ZoomOut size={16} />
            </button>
            <span className="scale-readout">{Math.round(scale * 100)}%</span>
            <button
              className="export-btn icon-only"
              onClick={() => onScaleChange(Math.min(1.1, scale + 0.1))}
              disabled={scale >= 1.1}
              title="Zoom in sign preview"
            >
              <ZoomIn size={16} />
            </button>
            <button
              className={`export-btn icon-only ${scale === 1 ? 'active' : ''}`}
              onClick={() => onScaleChange(1)}
              title="Reset to 100% scale"
            >
              <Maximize2 size={15} />
            </button>
          </div>
        )}

        <div className="export-right-group">
          <button className="export-btn icon-only" onClick={onShare} title="Copy sign text to clipboard">
            <Share2 size={17} />
          </button>

          <button className="export-btn icon-only" onClick={onReset} title="Reset sign to default template">
            <RefreshCw size={17} />
          </button>
        </div>
      </div>
    </div>
  );
};
