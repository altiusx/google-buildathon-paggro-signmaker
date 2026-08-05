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
