import express from 'express';
import path from 'path';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI, Type } from '@google/genai';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Initialize Gemini Client
const getGeminiClient = () => {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    console.warn('GEMINI_API_KEY not found in environment variables. Running in fallback mode.');
    return null;
  }
  return new GoogleGenAI({
    apiKey: apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
};

// Health Check
app.get('/api/health', (req, res) => {
  res.json({
    status: 'ok',
    app: 'Motivation Mojo',
    timestamp: new Date().toISOString(),
  });
});

// Model Priority for robust failover (using active, non-deprecated models)
const CANDIDATE_MODELS = [
  'gemini-3.6-flash',
  'gemini-3.7-flash',
  'gemini-flash-latest',
  'gemini-3.1-flash-lite',
];

// Helper to delay execution during transient retries
const sleep = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

// Generate dynamic fallback response tailored to user excuse and tone
function generateSmartFallback(excuse: string, tone: string) {
  const cleanExcuse = excuse.trim();
  const truncatedExcuse = cleanExcuse.length > 60 ? cleanExcuse.slice(0, 57) + '...' : cleanExcuse;

  return {
    id: `mojo-smart-${Date.now()}`,
    originalExcuse: cleanExcuse,
    tone: tone,
    wittyComeback: `Your excuse ("${truncatedExcuse}") sounds utterly reasonable until you remember that tomorrow you'll wish you had spent just five minutes today.`,
    realityCheck: `Friction only exists on the threshold. Once you take the first 90 seconds of messy action, inertia flips from your enemy into your ally.`,
    shayari: {
      urduHindi: 'मंजिलें उन्हीं को मिलती हैं जिनके हौसलों में जान होती है,\nपंखों से कुछ नहीं होता, इरादों से ही उड़ान होती है!',
      transliteration: 'Manzilen unhin ko milti hain jinke hauslon mein jaan hoti hai,\nPankhon se kuch nahi hota, iraadon se hi udaan hoti hai!',
      englishTranslation: 'Destiny yields only to those whose resolve is fueled by vital fire;\nWings alone accomplish nothing—it is unbroken courage that takes flight!',
      deepMeaning: 'Circumstances do not dictate your trajectory; your deliberate choice to act right now is what breaks the cycle of hesitation.',
      poetStyle: 'Courageous Urdu Couplet'
    },
    speech: {
      headline: 'Burn the Hesitation, Kindle the Fire',
      monologue: `You arrived here carrying this weight: "${truncatedExcuse}". Now leave it at the forest edge. The mountain doesn't negotiate with your doubts, but it yields to every step you take into the morning light. Breathe in the crisp cedar air. You are far more capable than your temporary fatigue.`,
      punchline: 'Step across the threshold now. The rest of the world can wait.'
    },
    joke: 'Your brain inventing excuses to avoid starting is like a cat carefully inspecting an empty cardboard box: completely absorbed in artificial drama.',
    lifeLesson: {
      quote: 'We suffer more often in imagination than in reality.',
      author: 'Seneca',
      sourceOrTradition: 'Stoic Philosophy',
      actionableInsight: 'Notice that 90% of your resistance right now is mental anticipation, not the actual difficulty of the task.'
    },
    actionPlan: {
      microWinTitle: 'The 5-Minute Friction Breaker',
      totalTimeMinutes: 5,
      steps: [
        {
          stepNumber: 1,
          action: 'Select the smallest single atomic sub-task you can finish in 2 minutes.',
          estimatedMinutes: 1,
          whyItWorks: 'Shrinks psychological resistance down to zero.'
        },
        {
          stepNumber: 2,
          action: 'Silence notifications and close all unrelated browser tabs.',
          estimatedMinutes: 1,
          whyItWorks: 'Stops cognitive attention leakage immediately.'
        },
        {
          stepNumber: 3,
          action: 'Execute with 100% focused presence for 3 uninterrupted minutes.',
          estimatedMinutes: 3,
          whyItWorks: 'Ignites natural momentum and dissolves inertia.'
        }
      ]
    },
    powerMantra: 'I trade my excuses for execution. I am unstoppable momentum.',
    moodShiftScore: 96,
    natureMetaphor: 'Like pine roots splitting ancient granite over time, quiet consistent pressure overcomes the heaviest resistance.',
    timestamp: Date.now()
  };
}

// Mojo Generation Endpoint
app.post('/api/mojo/generate', async (req, res) => {
  const { excuse, tone = 'drill-sergeant', mode = 'all-in-one' } = req.body;

  if (!excuse || typeof excuse !== 'string' || excuse.trim().length === 0) {
    return res.status(400).json({ error: 'Please provide an excuse or feeling.' });
  }

  const ai = getGeminiClient();

  if (!ai) {
    return res.json(generateSmartFallback(excuse, tone));
  }

  const systemPrompt = `You are "Motivation Mojo" — an elite, witty, nature-inspired, philosophical motivational engine.
Your purpose is to obliterate excuses, transform frustration and overwhelm, and inject raw, unshakeable momentum into the user.
The user has provided an excuse or stated why they feel stuck.

Tone Guide:
- drill-sergeant: Direct, razor-sharp tough love, witty callouts, no sugarcoating, highly energized.
- zen-sage: Deep, serene, grounded in nature (ancient pines, rivers, stone, amber fires), stoic clarity, calm authority.
- witty-best-friend: Sarcastic, hilarious, relatable, loving reality checks, pop-culture/life analogies.
- empathetic-coach: Warm, deeply validating, understands the nervous system, empowering, encouraging.
- poetic-philosopher: Soulful, poetic, cinematic, profound, artistic, stirring deep emotions.

You MUST produce a comprehensive, structured output including:
1. wittyComeback: A sharp, memorable 1-2 sentence comeback to the user's specific excuse.
2. realityCheck: A piercing truth about why the excuse is self-sabotage.
3. shayari: A beautiful, soulful 2-to-4 line Shayari (poetic verse) in original Devanagari/Urdu script, along with Latin Roman transliteration, eloquent English translation, deep philosophical meaning, and style.
4. speech: A cinematic motivational monologue with a stirring headline and punchline. Use evocative nature metaphors (forests, amber fires, mountain storms, deep roots).
5. joke: A witty, self-deprecating or satirical joke about human procrastination/excuses.
6. lifeLesson: A timeless stoic, eastern (Vedic/Taoist/Zen/Sufi), or historical wisdom lesson with quote, author, tradition, and actionable insight.
7. actionPlan: A 3-step micro-win action plan taking 3-10 minutes total to kill friction immediately.
8. powerMantra: A high-impact 1-sentence affirmation.
9. moodShiftScore: A number from 85 to 99 representing the potential mojo elevation.
10. natureMetaphor: A 1-sentence poetic nature metaphor connecting the excuse to the natural world.`;

  const schemaConfig = {
    systemInstruction: systemPrompt,
    temperature: 0.8,
    responseMimeType: 'application/json',
    responseSchema: {
      type: Type.OBJECT,
      properties: {
        wittyComeback: { type: Type.STRING, description: 'Witty, sharp comeback to the excuse' },
        realityCheck: { type: Type.STRING, description: 'Raw, honest reality check' },
        shayari: {
          type: Type.OBJECT,
          properties: {
            urduHindi: { type: Type.STRING, description: 'Original Urdu/Hindi verse in Devanagari or Nastaliq' },
            transliteration: { type: Type.STRING, description: 'Roman/Latin transliteration' },
            englishTranslation: { type: Type.STRING, description: 'Poetic English translation' },
            deepMeaning: { type: Type.STRING, description: 'Philosophical meaning of the verse' },
            poetStyle: { type: Type.STRING, description: 'Poetic style or inspiration' }
          },
          required: ['urduHindi', 'transliteration', 'englishTranslation', 'deepMeaning']
        },
        speech: {
          type: Type.OBJECT,
          properties: {
            headline: { type: Type.STRING, description: 'Inspiring cinematic headline' },
            monologue: { type: Type.STRING, description: '2-3 paragraph cinematic spoken-word speech' },
            punchline: { type: Type.STRING, description: 'Memorable punchline closing' }
          },
          required: ['headline', 'monologue', 'punchline']
        },
        joke: { type: Type.STRING, description: 'Witty relatable joke about the excuse' },
        lifeLesson: {
          type: Type.OBJECT,
          properties: {
            quote: { type: Type.STRING },
            author: { type: Type.STRING },
            sourceOrTradition: { type: Type.STRING },
            actionableInsight: { type: Type.STRING }
          },
          required: ['quote', 'author', 'sourceOrTradition', 'actionableInsight']
        },
        actionPlan: {
          type: Type.OBJECT,
          properties: {
            microWinTitle: { type: Type.STRING },
            totalTimeMinutes: { type: Type.INTEGER },
            steps: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  stepNumber: { type: Type.INTEGER },
                  action: { type: Type.STRING },
                  estimatedMinutes: { type: Type.INTEGER },
                  whyItWorks: { type: Type.STRING }
                },
                required: ['stepNumber', 'action', 'estimatedMinutes', 'whyItWorks']
              }
            }
          },
          required: ['microWinTitle', 'totalTimeMinutes', 'steps']
        },
        powerMantra: { type: Type.STRING },
        moodShiftScore: { type: Type.INTEGER },
        natureMetaphor: { type: Type.STRING }
      },
      required: [
        'wittyComeback',
        'realityCheck',
        'shayari',
        'speech',
        'joke',
        'lifeLesson',
        'actionPlan',
        'powerMantra',
        'moodShiftScore',
        'natureMetaphor'
      ]
    }
  };

  // Try candidate models in sequence for high availability
  let lastError: any = null;
  for (const modelName of CANDIDATE_MODELS) {
    for (let attempt = 0; attempt < 2; attempt++) {
      try {
        const response = await ai.models.generateContent({
          model: modelName,
          contents: `Excuse / Feeling: "${excuse}"\nTone requested: ${tone}\nPrimary focus mode: ${mode}`,
          config: schemaConfig
        });

        const parsed = JSON.parse(response.text?.trim() || '{}');
        if (parsed.wittyComeback && parsed.realityCheck) {
          const result = {
            id: `mojo-${Date.now()}-${Math.random().toString(36).substr(2, 6)}`,
            originalExcuse: excuse,
            tone,
            ...parsed,
            timestamp: Date.now()
          };
          return res.json(result);
        }
      } catch (modelErr: any) {
        lastError = modelErr;
        const errMsg = modelErr.message || String(modelErr);
        const isTransient = errMsg.includes('503') || errMsg.includes('UNAVAILABLE') || errMsg.includes('429') || errMsg.includes('high demand');
        
        console.warn(`Model ${modelName} (attempt ${attempt + 1}) encountered: ${errMsg}`);
        if (isTransient && attempt === 0) {
          await sleep(350);
          continue; // retry this model once before moving to next candidate
        }
        break; // move to next model in CANDIDATE_MODELS
      }
    }
  }

  // If all models encounter demand spikes or network errors, return the tailored smart fallback seamlessly
  console.warn('All AI model attempts exhausted or experiencing high demand. Serving tailored fallback response.');
  return res.json(generateSmartFallback(excuse, tone));
});

// Dynamic Oracle / Fortune Card Generator
app.post('/api/mojo/oracle', async (req, res) => {
  const { element = 'All', excludeTitles = [] } = req.body || {};

  const natureArchetypes = [
    'Alpine Glaciers & Pure Will',
    'Volcanic Magma & Transmutation',
    'Midnight Ocean Abyss & Depth',
    'Ancient Cedar Grove & Grounding',
    'Desert Oasis & Rare Bloom',
    'Thunderhead Storm & Radical Reset',
    'Celestial Aurora & Vision',
    'Solar Flare & Radiant Energy',
    'Bamboo Grove & Unyielding Flexibility',
    'Granite Cliff & Stoic Stillness',
    'Wild Meadow & Spontaneous Joy',
    'Canyon Wind & Spatial Clarity'
  ];

  const randomArchetype = natureArchetypes[Math.floor(Math.random() * natureArchetypes.length)];

  const fallbackCard = {
    id: `oracle-${Date.now()}-${Math.random().toString(36).substr(2, 5)}`,
    title: `The ${randomArchetype.split('&')[0].trim()}`,
    natureElement: element !== 'All' ? `${element} & Inner Mastery` : randomArchetype,
    elementIcon: element === 'Fire' ? 'Flame' : element === 'Water' ? 'Waves' : element === 'Air' ? 'Wind' : element === 'Light' || element === 'Cosmos' ? 'Sun' : 'Trees',
    mantra: 'Stand tall where others bend to the wind; your roots are deeper than the storm.',
    insight: 'True power does not shout. It anchors itself deep below the surface of fleeting chaos and moves with steady, deliberate resolve.',
    microQuest: 'Step away from all screens for 120 seconds, take three deep diaphragmatic breaths, and execute one small step.',
    stoicQuote: 'He who lives in harmony with himself lives in harmony with the universe.',
    author: 'Marcus Aurelius',
    colorScheme: 'from-emerald-950 to-[#143224]'
  };

  const ai = getGeminiClient();
  if (!ai) {
    return res.json(fallbackCard);
  }

  const prompt = `Generate a completely unique, highly poetic and profound nature-inspired daily wisdom oracle card for motivation, stoic focus, and clarity.
${element !== 'All' ? `Target element / domain: ${element}` : ''}
${excludeTitles && excludeTitles.length > 0 ? `Do NOT duplicate or repeat any of these titles: ${excludeTitles.slice(0, 15).join(', ')}` : ''}
Create a distinctive archetype (e.g. ancient trees, deep ocean, glacial flow, cosmic aurora, desert dunes, volcanic fires, granite cliffs).
Ensure the mantra is memorable, the insight is psychologically grounding, the microQuest takes 1-3 minutes, and the quote is authentic (Stoic, Taoist, Zen, Sufi, or Transcendentalist).`;

  for (const modelName of CANDIDATE_MODELS) {
    try {
      const response = await ai.models.generateContent({
        model: modelName,
        contents: prompt,
        config: {
          responseMimeType: 'application/json',
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              title: { type: Type.STRING, description: 'Unique poetic title (e.g., The Midnight Tide, The Granite Sentry)' },
              natureElement: { type: Type.STRING, description: 'Nature element & virtue (e.g. Earth & Rooted Fortitude)' },
              elementIcon: { type: Type.STRING, description: 'One of: Trees, Flame, Waves, Wind, Sun' },
              mantra: { type: Type.STRING, description: 'Inspiring 1-sentence mantra' },
              insight: { type: Type.STRING, description: '2-3 sentence philosophical wisdom insight' },
              microQuest: { type: Type.STRING, description: '1-3 minute actionable micro-quest' },
              stoicQuote: { type: Type.STRING, description: 'Historical philosophical or stoic quote' },
              author: { type: Type.STRING, description: 'Quote author' },
              colorScheme: { type: Type.STRING, description: 'Tailwind gradient classes' }
            },
            required: ['title', 'natureElement', 'mantra', 'insight', 'microQuest', 'stoicQuote', 'author']
          }
        }
      });

      const card = JSON.parse(response.text?.trim() || '{}');
      if (card.title && card.mantra) {
        return res.json({
          id: `oracle-ai-${Date.now()}-${Math.random().toString(36).substr(2, 6)}`,
          ...card
        });
      }
    } catch (err: any) {
      console.warn(`Oracle draw attempt on ${modelName} failed (${err.message || 'unknown'}), trying next...`);
    }
  }

  return res.json(fallbackCard);
});

// Start Server with Vite Middleware
async function startServer() {
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Motivation Mojo server running at http://0.0.0.0:${PORT}`);
  });
}

startServer();
