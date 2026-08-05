import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import { VitePWA } from 'vite-plugin-pwa';
import dotenv from 'dotenv';
import { GoogleGenAI, Type } from '@google/genai';

dotenv.config();

function geminiApiPlugin(): Plugin {
  return {
    name: 'vite-plugin-gemini-api',
    configureServer(server) {
      server.middlewares.use(async (req, res, next) => {
        if (req.url === '/api/generate-sign' && req.method === 'POST') {
          let body = '';
          req.on('data', chunk => { body += chunk; });
          req.on('end', async () => {
            try {
              const { grievancePrompt, tone = 'passive_aggressive', theme = 'corporate_hazard' } = JSON.parse(body || '{}');

              const apiKey = process.env.GEMINI_API_KEY || process.env.VITE_GEMINI_API_KEY;
              if (!apiKey) {
                res.statusCode = 500;
                res.setHeader('Content-Type', 'application/json');
                return res.end(JSON.stringify({
                  error: 'GEMINI_API_KEY environment variable is not configured on the backend server.'
                }));
              }

              const ai = new GoogleGenAI({ apiKey });
              const toneInstructions: Record<string, string> = {
                polite: 'Polite corporate memo style. Ultra professional, passive-aggressive undertones, heavy corporate speak like "per our conversation", "gentle reminder", "value your compliance".',
                passive_aggressive: 'Classic office drama passive-aggressive style. Extremely sarcastic, witty, slightly judgey, pointing out obvious courtesy rules that shouldn\'t need to be explained to adults.',
                unhinged_chaos: 'Unhinged cat meltdown style! Hilariously dramatic, chaotic feline panic, bold exclamation points, extreme office exasperation, purr-fectly chaotic.'
              };

              const systemPrompt = `You are "Purrfectly Passive", an expert passive-aggressive sign generator for office grievances.
Your goal is to write a printout notice sign that is funny, sarcastic, polite yet savage, and cat-themed.

Requested Tone: ${toneInstructions[tone] || toneInstructions.passive_aggressive}
Grievance Description: "${grievancePrompt}"

Respond strictly with valid JSON conforming to the requested JSON schema.`;

              const signResponseSchema = {
                type: Type.OBJECT,
                properties: {
                  title: { type: Type.STRING, description: 'Bold, punchy title' },
                  subtitle: { type: Type.STRING, description: 'Sarcastic subtitle' },
                  bulletPoints: { type: Type.ARRAY, items: { type: Type.STRING } },
                  catTranslation: { type: Type.STRING },
                  footerNote: { type: Type.STRING },
                  recommendedCatMascot: {
                    type: Type.STRING,
                    enum: ['panic_specialist', 'this_shits_fucked', 'microwave_police', 'per_my_last_email', 'not_my_department', 'fridge_guardian']
                  },
                  customCatQuote: { type: Type.STRING },
                  stampText: { type: Type.STRING }
                },
                required: ['title', 'subtitle', 'bulletPoints', 'catTranslation', 'footerNote', 'recommendedCatMascot', 'customCatQuote', 'stampText']
              };

              const response = await ai.models.generateContent({
                model: 'gemini-1.5-flash',
                contents: systemPrompt,
                config: {
                  responseMimeType: 'application/json',
                  responseSchema: signResponseSchema,
                  temperature: 0.8,
                }
              });

              const parsed = JSON.parse(response.text || '{}');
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

              res.statusCode = 200;
              res.setHeader('Content-Type', 'application/json');
              return res.end(JSON.stringify(signData));
            } catch (err: any) {
              console.error('Vite dev backend error:', err);
              res.statusCode = 500;
              res.setHeader('Content-Type', 'application/json');
              return res.end(JSON.stringify({ error: err.message || 'Server error' }));
            }
          });
        } else if (req.url === '/api/random-grievance' && req.method === 'POST') {
          try {
            const apiKey = process.env.GEMINI_API_KEY || process.env.VITE_GEMINI_API_KEY;
            if (!apiKey) {
              res.statusCode = 500;
              res.setHeader('Content-Type', 'application/json');
              return res.end(JSON.stringify({ error: 'GEMINI_API_KEY environment variable is not configured.' }));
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
            res.statusCode = 200;
            res.setHeader('Content-Type', 'application/json');
            return res.end(JSON.stringify({ grievance: randomPrompt }));
          } catch (err: any) {
            console.error('Vite random grievance error:', err);
            res.statusCode = 500;
            res.setHeader('Content-Type', 'application/json');
            return res.end(JSON.stringify({ error: 'Failed to generate random grievance' }));
          }
        } else {
          next();
        }
      });
    }
  };
}

export default defineConfig({
  plugins: [
    react(),
    geminiApiPlugin(),
    VitePWA({
      registerType: 'autoUpdate',
      includeAssets: ['favicon.ico', 'apple-touch-icon.png', 'masked-icon.svg'],
      manifest: {
        name: 'Purrfectly Passive - Office Sign Maker',
        short_name: 'PurrfectlyPassive',
        description: 'Generate cat-themed passive-aggressive office grievance signs using Gemini AI',
        theme_color: '#ff6b81',
        background_color: '#0f172a',
        display: 'standalone',
        icons: [
          { src: 'pwa-192x192.png', sizes: '192x192', type: 'image/png' },
          { src: 'pwa-512x512.png', sizes: '512x512', type: 'image/png' }
        ]
      }
    })
  ]
});
