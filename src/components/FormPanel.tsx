import React, { useState } from 'react';
import type { ToneLevel, SignTheme, CatMascotId } from '../types/sign';
import { PRESET_GRIEVANCES } from '../constants/presets';
import { generateRandomGrievance } from '../services/gemini';
import { DramaMeter } from './DramaMeter';
import { Sparkles, Flame, Smile, Cat, Palette, RefreshCw, Dices, Edit3, Grid, Utensils, Milk, Mail, Coffee, Users, Zap } from 'lucide-react';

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
  onError: (msg: string) => void;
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
  activePresetId,
  onError
}) => {
  const [inputMode, setInputMode] = useState<'preset' | 'custom'>('preset');
  const [isAiGeneratingPrompt, setIsAiGeneratingPrompt] = useState<boolean>(false);

  const mascotsList: { id: CatMascotId; label: string; icon: string }[] = [
    { id: 'panic_specialist', label: 'Panic Specialist', icon: '☕' },
    { id: 'this_shits_fucked', label: 'Meltdown Fluff', icon: '🙀' },
    { id: 'microwave_police', label: 'Microwave Police', icon: '🧼' },
    { id: 'per_my_last_email', label: 'Per My Last Email', icon: '👓' },
    { id: 'not_my_department', label: 'Not My Department', icon: '😴' },
    { id: 'fridge_guardian', label: 'Fridge Guardian', icon: '👑' },
  ];

  const themesList: { id: SignTheme; label: string; color: string }[] = [
    { id: 'corporate_hazard', label: 'Hazard Yellow', color: '#facc15' },
    { id: 'matcha_pastel', label: 'Matcha Green', color: '#86efac' },
    { id: 'blush_meltdown', label: 'Blush Pink', color: '#f472b6' },
    { id: 'cyber_slate', label: 'Cyber Slate', color: '#38bdf8' },
    { id: 'ink_saver', label: 'Ink-Saver B&W', color: '#64748b' },
  ];

  const getPresetIcon = (id: string) => {
    switch (id) {
      case 'microwave': return <Utensils size={14} />;
      case 'stolen_milk': return <Milk size={14} />;
      case 'per_my_last_email': return <Mail size={14} />;
      case 'panic_deadline': return <Flame size={14} />;
      case 'sink_dishes': return <Coffee size={14} />;
      case 'room_squatter': return <Users size={14} />;
      default: return <Zap size={14} />;
    }
  };

  const handleAiSurpriseMe = async () => {
    setIsAiGeneratingPrompt(true);
    try {
      const generatedPrompt = await generateRandomGrievance();
      setCustomPrompt(generatedPrompt);
      setInputMode('custom');
    } catch (err: any) {
      onError(err.message || 'Failed to generate surprise grievance with Gemini AI.');
    } finally {
      setIsAiGeneratingPrompt(false);
    }
  };

  return (
    <aside className="form-panel paagro-panel">
      {/* Drama Intensity Gauge Widget */}
      <DramaMeter tone={tone} />

      {/* Mode Switcher: Presets vs Custom */}
      <div className="mode-toggle-container">
        <button
          type="button"
          className={`mode-toggle-btn ${inputMode === 'preset' ? 'active' : ''}`}
          onClick={() => setInputMode('preset')}
        >
          <Grid size={15} />
          <span>Quick Presets</span>
        </button>

        <button
          type="button"
          className={`mode-toggle-btn ${inputMode === 'custom' ? 'active' : ''}`}
          onClick={() => setInputMode('custom')}
        >
          <Edit3 size={15} />
          <span>Custom Grievance</span>
        </button>
      </div>

      {/* Quick Grievance Presets (If Preset Mode) */}
      {inputMode === 'preset' && (
        <div className="form-section">
          <label className="section-label">
            <Sparkles size={15} className="section-icon" />
            <span>Common Office Drama Presets</span>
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
                  <div className="preset-card-header">
                    <span className="preset-card-icon">{getPresetIcon(preset.id)}</span>
                    <span className="preset-label">{preset.label}</span>
                  </div>
                  <span className="preset-category">{preset.category}</span>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Custom Prompt Text Area + Gemini Surprise Me Button */}
      <div className="form-section">
        <div className="section-label-row">
          <label className="section-label" htmlFor="grievance-input">
            <Flame size={15} className="section-icon" />
            <span>{inputMode === 'custom' ? 'Describe Office Drama' : 'Active Grievance Prompt'}</span>
          </label>

          <button
            type="button"
            className="ai-surprise-btn"
            onClick={handleAiSurpriseMe}
            disabled={isAiGeneratingPrompt}
            title="Use Gemini AI to craft a funny random office drama scenario"
          >
            {isAiGeneratingPrompt ? (
              <RefreshCw size={12} className="spin-icon" />
            ) : (
              <Dices size={12} />
            )}
            <span>{isAiGeneratingPrompt ? 'AI Cooking...' : 'Surprise Me 🎲'}</span>
          </button>
        </div>

        <textarea
          id="grievance-input"
          className="prompt-textarea"
          placeholder="e.g. Someone left an empty coffee pot on heating pad, or typed aggressively on Zoom without muting..."
          value={customPrompt}
          onChange={(e) => setCustomPrompt(e.target.value)}
          rows={3}
        />
      </div>

      {/* Sarcasm Tone Level */}
      <div className="form-section">
        <label className="section-label">
          <Smile size={15} className="section-icon" />
          <span>Cat Sarcasm Level</span>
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
          <Palette size={15} className="section-icon" />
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
          <Cat size={15} className="section-icon" />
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
              <span className="mascot-emoji">{m.icon}</span>
              <span>{m.label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Generate Action Button */}
      <button
        type="button"
        className="generate-btn paagro-gen-btn"
        onClick={onGenerate}
        disabled={isGenerating || !customPrompt.trim()}
      >
        {isGenerating ? (
          <>
            <RefreshCw size={19} className="spin-icon" />
            <span>Consulting Gemini Cat Overlords...</span>
          </>
        ) : (
          <>
            <Sparkles size={19} />
            <span>Generate Cat Sign 🐾</span>
          </>
        )}
      </button>
    </aside>
  );
};
