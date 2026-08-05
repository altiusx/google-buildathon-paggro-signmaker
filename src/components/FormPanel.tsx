import React from 'react';
import type { ToneLevel, SignTheme, CatMascotId } from '../types/sign';
import { PRESET_GRIEVANCES } from '../constants/presets';
import { Sparkles, Flame, Smile, Cat, Palette, RefreshCw } from 'lucide-react';

interface FormPanelProps {
  customPrompt: string;
  setCustomPrompt: (prompt: string) => void;
  tone: ToneLevel;
  setTone: (tone: ToneLevel) => void;
  theme: SignTheme;
  setTheme: (theme: SignTheme) => void;
  selectedMascot: CatMascotId;
  setSelectedMascot: (mascot: CatMascotId) => void;
  onGenerate: () => void;
  isGenerating: boolean;
  onSelectPreset: (presetId: string) => void;
  activePresetId: string | null;
}

export const FormPanel: React.FC<FormPanelProps> = ({
  customPrompt,
  setCustomPrompt,
  tone,
  setTone,
  theme,
  setTheme,
  selectedMascot,
  setSelectedMascot,
  onGenerate,
  isGenerating,
  onSelectPreset,
  activePresetId
}) => {
  const mascotsList: { id: CatMascotId; label: string }[] = [
    { id: 'panic_specialist', label: 'Panic Specialist' },
    { id: 'this_shits_fucked', label: 'Meltdown Fluff' },
    { id: 'microwave_police', label: 'Microwave Police' },
    { id: 'per_my_last_email', label: 'Per My Last Email' },
    { id: 'not_my_department', label: 'Not My Department' },
    { id: 'fridge_guardian', label: 'Fridge Guardian' },
  ];

  const themesList: { id: SignTheme; label: string; color: string }[] = [
    { id: 'corporate_hazard', label: 'Hazard Yellow', color: '#facc15' },
    { id: 'matcha_pastel', label: 'Matcha Green', color: '#86efac' },
    { id: 'blush_meltdown', label: 'Blush Pink', color: '#f472b6' },
    { id: 'cyber_slate', label: 'Cyber Slate', color: '#38bdf8' },
    { id: 'ink_saver', label: 'Ink-Saver B&W', color: '#64748b' },
  ];

  return (
    <aside className="form-panel">
      {/* Quick Grievance Presets */}
      <div className="form-section">
        <label className="section-label">
          <Sparkles size={16} className="section-icon" />
          <span>Quick Office Drama Presets</span>
        </label>
        <div className="presets-grid">
          {PRESET_GRIEVANCES.map((preset) => {
            const isActive = activePresetId === preset.id;
            return (
              <button
                key={preset.id}
                type="button"
                className={`preset-card ${isActive ? 'active' : ''}`}
                onClick={() => onSelectPreset(preset.id)}
              >
                <span className="preset-label">{preset.label}</span>
                <span className="preset-category">{preset.category}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Custom Prompt Text Area */}
      <div className="form-section">
        <label className="section-label" htmlFor="grievance-input">
          <Flame size={16} className="section-icon" />
          <span>Describe Your Grievance</span>
        </label>
        <textarea
          id="grievance-input"
          className="prompt-textarea"
          placeholder="e.g. Someone left an empty coffee pot on heating pad, or played loud mechanical keyboard typing on Zoom..."
          value={customPrompt}
          onChange={(e) => setCustomPrompt(e.target.value)}
          rows={3}
        />
      </div>

      {/* Sarcasm Tone Level */}
      <div className="form-section">
        <label className="section-label">
          <Smile size={16} className="section-icon" />
          <span>Sarcasm Tone Level</span>
        </label>
        <div className="tone-selector">
          <button
            type="button"
            className={`tone-btn ${tone === 'polite' ? 'active' : ''}`}
            onClick={() => setTone('polite')}
          >
            <span className="tone-emoji">😇</span>
            <div className="tone-info">
              <span className="tone-title">Polite Nudge</span>
              <span className="tone-desc">Corporate Speak</span>
            </div>
          </button>

          <button
            type="button"
            className={`tone-btn ${tone === 'passive_aggressive' ? 'active' : ''}`}
            onClick={() => setTone('passive_aggressive')}
          >
            <span className="tone-emoji">😼</span>
            <div className="tone-info">
              <span className="tone-title">Passive Aggressive</span>
              <span className="tone-desc">Classic Savage</span>
            </div>
          </button>

          <button
            type="button"
            className={`tone-btn ${tone === 'unhinged_chaos' ? 'active' : ''}`}
            onClick={() => setTone('unhinged_chaos')}
          >
            <span className="tone-emoji">🙀</span>
            <div className="tone-info">
              <span className="tone-title">Unhinged Chaos</span>
              <span className="tone-desc">Cat Meltdown</span>
            </div>
          </button>
        </div>
      </div>

      {/* Theme Selection */}
      <div className="form-section">
        <label className="section-label">
          <Palette size={16} className="section-icon" />
          <span>Sign Style & Color Theme</span>
        </label>
        <div className="themes-grid">
          {themesList.map((t) => (
            <button
              key={t.id}
              type="button"
              className={`theme-chip ${theme === t.id ? 'active' : ''}`}
              onClick={() => setTheme(t.id)}
            >
              <span className="theme-dot" style={{ backgroundColor: t.color }}></span>
              <span>{t.label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Mascot Selection Override */}
      <div className="form-section">
        <label className="section-label">
          <Cat size={16} className="section-icon" />
          <span>Cat Mascot Character</span>
        </label>
        <div className="mascot-grid">
          {mascotsList.map((m) => (
            <button
              key={m.id}
              type="button"
              className={`mascot-chip ${selectedMascot === m.id ? 'active' : ''}`}
              onClick={() => setSelectedMascot(m.id)}
            >
              <span>{m.label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Generate Action Button */}
      <button
        type="button"
        className="generate-btn"
        onClick={onGenerate}
        disabled={isGenerating || !customPrompt.trim()}
      >
        {isGenerating ? (
          <>
            <RefreshCw size={20} className="spin-icon" />
            <span>Consulting Gemini AI Cat Overlords...</span>
          </>
        ) : (
          <>
            <Sparkles size={20} />
            <span>Generate Passive-Aggressive Sign</span>
          </>
        )}
      </button>
    </aside>
  );
};
