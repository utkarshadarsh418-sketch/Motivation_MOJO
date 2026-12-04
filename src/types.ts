export type MojoMode = 
  | 'all-in-one'
  | 'excuse-buster'
  | 'speech'
  | 'shayari'
  | 'jokes'
  | 'wisdom'
  | 'action-plan';

export type MojoTone = 
  | 'drill-sergeant'
  | 'zen-sage'
  | 'witty-best-friend'
  | 'empathetic-coach'
  | 'poetic-philosopher';

export interface ShayariData {
  urduHindi: string;
  transliteration: string;
  englishTranslation: string;
  deepMeaning: string;
  poetStyle?: string;
}

export interface ActionStep {
  stepNumber: number;
  action: string;
  estimatedMinutes: number;
  whyItWorks: string;
  completed?: boolean;
}

export interface MojoResponse {
  id: string;
  originalExcuse: string;
  tone: MojoTone;
  wittyComeback: string;
  realityCheck: string;
  shayari: ShayariData;
  speech: {
    headline: string;
    monologue: string;
    punchline: string;
  };
  joke: string;
  lifeLesson: {
    quote: string;
    author: string;
    sourceOrTradition: string;
    actionableInsight: string;
  };
  actionPlan: {
    microWinTitle: string;
    totalTimeMinutes: number;
    steps: ActionStep[];
  };
  powerMantra: string;
  moodShiftScore: number;
  natureMetaphor: string;
  timestamp: number;
}

export interface OracleCard {
  id: string;
  title: string;
  natureElement: string;
  elementIcon: string;
  mantra: string;
  insight: string;
  microQuest: string;
  stoicQuote: string;
  author: string;
  colorScheme: string;
}

export interface SavedMojoCard {
  id: string;
  excuse: string;
  comeback: string;
  mantra: string;
  tone: MojoTone;
  mode: MojoMode;
  shayari?: ShayariData;
  speech?: { headline: string; monologue: string; punchline: string };
  actionPlan?: { microWinTitle: string; steps: ActionStep[] };
  timestamp: number;
  isFavorite?: boolean;
}
