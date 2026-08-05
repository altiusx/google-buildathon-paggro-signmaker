import React, { useState, useRef, useEffect } from 'react';
import { toPng } from 'html-to-image';
import confetti from 'canvas-confetti';
import { useSnackbar } from 'notistack';
import type { SignData, ToneLevel, SignTheme, CatMascotId } from './types/sign';
import { PRESET_GRIEVANCES } from './constants/presets';
import { generateSignContent } from './services/gemini';
import { Header } from './components/Header';
import { FormPanel } from './components/FormPanel';
import { SignCanvas } from './components/SignCanvas';
import { ExportBar } from './components/ExportBar';
import { CatErrorModal } from './components/CatErrorModal';

import './styles/index.css';
import './styles/canvas.css';
import './styles/print.css';

const INITIAL_SIGN: SignData = {
  id: 'sign_initial',
  title: 'NOTICE: MICROWAVE ETIQUETTE IS MANDATORY',
  subtitle: 'A polite reminder from the feline workplace safety board',
  grievanceContext: PRESET_GRIEVANCES[0].prompt,
  tone: 'passive_aggressive',
  catMascot: 'microwave_police',
  bulletPoints: [
    'Exploding tomato sauce creates a 3rd-degree biohazard splash zone.',
    'Wiping down your own splatters takes 4.2 seconds.',
    'The microwave cover plate is located 2 inches to your left.',
    'Magic microwave elves do not work here after 5:00 PM.'
  ],
  catTranslation: 'Meow meow clean your sauce before I claw your chair meow!',
  footerNote: 'Warm regards, Management & The Feline Patrol',
  theme: 'corporate_hazard',
  customCatQuote: 'MICROWAVE POLICE',
  stampText: 'APPROVED BY CAT OVERLORDS',
  timestamp: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
};

export const App: React.FC = () => {
  const { enqueueSnackbar } = useSnackbar();
  const [signData, setSignData] = useState<SignData>(INITIAL_SIGN);
  const [customPrompt, setCustomPrompt] = useState<string>(PRESET_GRIEVANCES[0].prompt);
  const [tone, setTone] = useState<ToneLevel>('passive_aggressive');
  const [theme, setTheme] = useState<SignTheme>('corporate_hazard');
  const [selectedMascot, setSelectedMascot] = useState<CatMascotId>('microwave_police');
  const [activePresetId, setActivePresetId] = useState<string | null>('microwave');

  const [isGenerating, setIsGenerating] = useState<boolean>(false);
  const [isDownloading, setIsDownloading] = useState<boolean>(false);
  const [isEditable, setIsEditable] = useState<boolean>(false);

  // Cat Error Modal state
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  // PWA Install Prompt
  const [deferredPrompt, setDeferredPrompt] = useState<any>(null);

  const canvasRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleBeforeInstallPrompt = (e: Event) => {
      e.preventDefault();
      setDeferredPrompt(e);
    };

    window.addEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
    return () => {
      window.removeEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
    };
  }, []);

  const handleSelectPreset = (presetId: string) => {
    const preset = PRESET_GRIEVANCES.find((p) => p.id === presetId);
    if (preset) {
      setActivePresetId(preset.id);
      setCustomPrompt(preset.prompt);
      setTone(preset.recommendedTone);
      setSelectedMascot(preset.recommendedMascot);
    }
  };

  const handleGenerate = async () => {
    if (!customPrompt.trim()) return;

    setIsGenerating(true);
    setErrorMessage(null);

    try {
      const newSign = await generateSignContent(customPrompt, tone, theme);
      setSignData(newSign);
      setSelectedMascot(newSign.catMascot);

      // Trigger Confetti effect!
      confetti({
        particleCount: 60,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#ff6b81', '#facc15', '#38bdf8', '#a855f7']
      });

      // Trigger Cat-Themed Notistack Toast!
      enqueueSnackbar(`Your passive-aggressive poster "${newSign.title}" is ready!`, {
        variant: 'catToast' as any,
        autoHideDuration: 4500,
      });
    } catch (err: any) {
      setErrorMessage(err.message || 'An unexpected error occurred while communicating with Gemini API.');
    } finally {
      setIsGenerating(false);
    }
  };

  const handleThemeChange = (newTheme: SignTheme) => {
    setTheme(newTheme);
    setSignData((prev) => ({ ...prev, theme: newTheme }));
  };

  const handleMascotChange = (newMascot: CatMascotId) => {
    setSelectedMascot(newMascot);
    setSignData((prev) => ({ ...prev, catMascot: newMascot }));
  };

  const handleDownloadPng = async () => {
    if (!canvasRef.current) return;
    setIsDownloading(true);

    try {
      const dataUrl = await toPng(canvasRef.current, { cacheBust: true, quality: 0.95 });
      const link = document.createElement('a');
      link.download = `office-sign-${signData.catMascot}-${Date.now()}.png`;
      link.href = dataUrl;
      link.click();
    } catch (err: any) {
      console.error('Error downloading PNG:', err);
      setErrorMessage('Failed to generate PNG download. Please try using the Print option instead.');
    } finally {
      setIsDownloading(false);
    }
  };

  const handlePrint = () => {
    window.print();
  };

  const handleShare = () => {
    const textToCopy = `🐾 ${signData.title}\n"${signData.subtitle}"\n\n${signData.bulletPoints.map((b) => '• ' + b).join('\n')}\n\n🐱 Cat Translation: ${signData.catTranslation}`;
    navigator.clipboard.writeText(textToCopy);
    alert('Copied sign text to clipboard!');
  };

  const handleReset = () => {
    setSignData(INITIAL_SIGN);
    setCustomPrompt(PRESET_GRIEVANCES[0].prompt);
    setActivePresetId('microwave');
    setIsEditable(false);
    setErrorMessage(null);
  };

  const handleInstallPwa = () => {
    if (deferredPrompt) {
      deferredPrompt.prompt();
      deferredPrompt.userChoice.then((choiceResult: any) => {
        if (choiceResult.outcome === 'accepted') {
          setDeferredPrompt(null);
        }
      });
    }
  };

  const [scale, setScale] = useState<number>(1);

  return (
    <div className="app-container">
      <Header
        canInstallPwa={!!deferredPrompt}
        onInstallPwa={handleInstallPwa}
      />

      <main className="main-layout">
        <FormPanel
          customPrompt={customPrompt}
          setCustomPrompt={(val) => {
            setCustomPrompt(val);
            setActivePresetId(null);
          }}
          tone={tone}
          setTone={setTone}
          theme={theme}
          setTheme={handleThemeChange}
          selectedMascot={selectedMascot}
          setSelectedMascot={handleMascotChange}
          onGenerate={handleGenerate}
          isGenerating={isGenerating}
          onSelectPreset={handleSelectPreset}
          activePresetId={activePresetId}
          onError={(msg) => setErrorMessage(msg)}
        />

        <section className="studio-container">
          <ExportBar
            onDownloadPng={handleDownloadPng}
            onPrint={handlePrint}
            isEditable={isEditable}
            onToggleEditable={() => setIsEditable(!isEditable)}
            onShare={handleShare}
            onReset={handleReset}
            isDownloading={isDownloading}
            scale={scale}
            onScaleChange={setScale}
          />

          <SignCanvas
            ref={canvasRef}
            signData={signData}
            selectedMascot={selectedMascot}
            editable={isEditable}
            onUpdateSignData={(updated) => setSignData(updated)}
            scale={scale}
          />
        </section>
      </main>

      <CatErrorModal
        isOpen={!!errorMessage}
        onClose={() => setErrorMessage(null)}
        errorMessage={errorMessage || ''}
        onRetry={handleGenerate}
      />
    </div>
  );
};

export default App;
