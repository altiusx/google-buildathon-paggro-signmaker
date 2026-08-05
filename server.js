import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { GoogleGenAI, Type } from '@google/genai';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors());
app.use(express.json());

const signResponseSchema = {
  type: Type.OBJECT,
  properties: {
    title: { type: Type.STRING, description: 'Bold, punchy, high-impact office notice title in uppercase (max 6 words)' },
    subtitle: { type: Type.STRING, description: 'Sarcastic, polite corporate subtitle (max 12 words)' },
    bulletPoints: {
      type: Type.ARRAY,
      items: { type: Type.STRING },
      description: '3 to 4 sarcastic, passive-aggressive office rules or demands'
    },
    catTranslation: { type: Type.STRING, description: 'Honest cat translation of the grievance starting with Meow/Purr' },
    footerNote: { type: Type.STRING, description: 'Polite formal corporate sign-off phrase' },
    recommendedCatMascot: {
      type: Type.STRING,
      enum: ['panic_specialist', 'this_shits_fucked', 'microwave_police', 'per_my_last_email', 'not_my_department', 'fridge_guardian'],
      description: 'The cat mascot character that best fits this grievance'
    },
    customCatQuote: { type: Type.STRING, description: 'Short 2-4 word punchy sticker caption like PANIC SPECIALIST or THIS SHITS FUCKED' },
    stampText: { type: Type.STRING, description: 'Funny official badge stamp like APPROVED BY CAT OVERLORDS or MANDATORY AUDIT' }
  },
  required: ['title', 'subtitle', 'bulletPoints', 'catTranslation', 'footerNote', 'recommendedCatMascot', 'customCatQuote', 'stampText']
};

app.post('/api/generate-sign', async (req, res) => {
  try {
    const { grievancePrompt, tone = 'passive_aggressive', theme = 'corporate_hazard' } = req.body;

    if (!grievancePrompt || typeof grievancePrompt !== 'string') {
      return res.status(400).json({ error: 'Grievance description is required.' });
    }

    const apiKey = process.env.GEMINI_API_KEY || process.env.VITE_GEMINI_API_KEY;
    if (!apiKey) {
      return res.status(500).json({
        error: 'Backend API key not configured. Please set GEMINI_API_KEY on the server environment.'
      });
    }

    const ai = new GoogleGenAI({ apiKey });

    const toneInstructions = {
      polite: 'Polite corporate memo style. Ultra professional, passive-aggressive undertones, heavy corporate speak like "per our conversation", "gentle reminder", "value your compliance".',
      passive_aggressive: 'Classic office drama passive-aggressive style. Extremely sarcastic, witty, slightly judgey, pointing out obvious courtesy rules that shouldn\'t need to be explained to adults.',
      unhinged_chaos: 'Unhinged cat meltdown style! Hilariously dramatic, chaotic feline panic, bold exclamation points, extreme office exasperation, purr-fectly chaotic.'
    };

    const systemPrompt = `You are "Purrfectly Passive", an expert passive-aggressive sign generator for office grievances.
Your goal is to write a printout notice sign that is funny, sarcastic, polite yet savage, and cat-themed.

Requested Tone: ${toneInstructions[tone] || toneInstructions.passive_aggressive}
Grievance Description: "${grievancePrompt}"

Respond strictly with valid JSON conforming to the requested JSON schema.`;

    const response = await ai.models.generateContent({
      model: 'gemini-3.5-flash-lite',
      contents: systemPrompt,
      config: {
        responseMimeType: 'application/json',
        responseSchema: signResponseSchema,
        temperature: 0.8,
      }
    });

    const responseText = response.text;
    if (!responseText) {
      return res.status(500).json({ error: 'Gemini API returned empty output.' });
    }

    const parsed = JSON.parse(responseText);

    const signData = {
      id: 'sign_' + Date.now() + '_' + Math.random().toString(36).substr(2, 5),
      title: parsed.title || 'NOTICE: OFFICE COURTESY REQUIRED',
      subtitle: parsed.subtitle || 'A gentle reminder regarding shared workspace etiquette',
      grievanceContext: grievancePrompt,
      tone: tone,
      catMascot: parsed.recommendedCatMascot || 'panic_specialist',
      bulletPoints: Array.isArray(parsed.bulletPoints) ? parsed.bulletPoints : ['Please clean up after yourself.'],
      catTranslation: parsed.catTranslation || 'Translation: Meow meow clean your mess meow.',
      footerNote: parsed.footerNote || 'Warm regards, Management & The Feline Supervisory Board',
      theme: theme,
      customCatQuote: parsed.customCatQuote || 'PANIC SPECIALIST',
      stampText: parsed.stampText || 'APPROVED BY CAT OVERLORDS',
      timestamp: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
    };

    return res.json(signData);
  } catch (error) {
    console.error('Server error generating sign:', error);
    return res.status(500).json({ error: error.message || 'Internal server error' });
  }
});

app.post('/api/random-grievance', async (req, res) => {
  try {
    const apiKey = process.env.GEMINI_API_KEY || process.env.VITE_GEMINI_API_KEY;
    if (!apiKey) {
      return res.status(500).json({ error: 'GEMINI_API_KEY environment variable is not configured.' });
    }

    const ai = new GoogleGenAI({ apiKey });
    const response = await ai.models.generateContent({
      model: 'gemini-3.5-flash-lite',
      contents: 'Generate 1 hilarious, highly specific, passive-aggressive office drama grievance scenario (max 25 words). Examples: someone leaving 1 potato chip in a bag, taking top half of muffin, loud mechanical keyboard typing on muted Zoom calls, heating fish in microwave. Respond with ONLY the raw grievance text string, no quotes or intro.',
      config: {
        temperature: 0.95,
      }
    });

    const randomPrompt = (response.text || 'Someone left an empty coffee pot on the heating burner for 3 hours.').trim().replace(/^["']|["']$/g, '');
    return res.json({ grievance: randomPrompt });
  } catch (error) {
    console.error('Error generating random grievance:', error);
    return res.status(500).json({ error: 'Failed to generate random grievance.' });
  }
});

// Serve frontend in production
app.use(express.static('dist'));

app.listen(PORT, () => {
  console.log(`🐱 Purrfectly Passive Backend Server running on http://localhost:${PORT}`);
});
