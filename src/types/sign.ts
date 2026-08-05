export type ToneLevel = 'polite' | 'passive_aggressive' | 'unhinged_chaos';

export type SignTheme = 'corporate_hazard' | 'matcha_pastel' | 'blush_meltdown' | 'cyber_slate' | 'ink_saver';

export type CatMascotId = 
  | 'panic_specialist' 
  | 'this_shits_fucked' 
  | 'microwave_police' 
  | 'per_my_last_email' 
  | 'not_my_department' 
  | 'fridge_guardian';

export interface SignData {
  id: string;
  title: string;
  subtitle: string;
  grievanceContext: string;
  tone: ToneLevel;
  catMascot: CatMascotId;
  bulletPoints: string[];
  catTranslation: string;
  footerNote: string;
  theme: SignTheme;
  customCatQuote?: string;
  stampText?: string;
  timestamp: string;
}

export interface PresetGrievance {
  id: string;
  label: string;
  iconName: string;
  category: string;
  prompt: string;
  recommendedTone: ToneLevel;
  recommendedMascot: CatMascotId;
}
