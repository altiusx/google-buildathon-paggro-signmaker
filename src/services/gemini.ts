import type { SignData, ToneLevel, SignTheme } from '../types/sign';

export const generateSignContent = async (
  grievancePrompt: string,
  tone: ToneLevel,
  theme: SignTheme = 'corporate_hazard'
): Promise<SignData> => {
  const response = await fetch('/api/generate-sign', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      grievancePrompt,
      tone,
      theme,
    }),
  });

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    throw new Error(errorData.error || `Server returned error ${response.status}`);
  }

  const signData: SignData = await response.json();
  return signData;
};

export const generateRandomGrievance = async (): Promise<string> => {
  const response = await fetch('/api/random-grievance', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
  });

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    throw new Error(errorData.error || 'Failed to generate random grievance');
  }

  const data = await response.json();
  return data.grievance || 'Someone left an empty coffee pot on the heating burner for 3 hours.';
};
