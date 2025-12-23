
export type AgeRange = 'under 13' | 'teen' | '20s' | '30s' | '40+';

export type ContentType = 'Trend' | 'Detail';
export type Goal = 'Inform' | 'Spark interest' | 'Persuade';
export type Tone = 'Friendly' | 'Neutral' | 'Professional';
export type KnowledgeLevel = 'Beginner' | 'Intermediate' | 'Advanced';

export interface UserProfile {
  ageRange: AgeRange | '';
  country: string;
  interests: string[];
  description: string;
}

export interface ContentPreferences {
  topic: string;
  contentType: ContentType;
  goal: Goal;
  tone: Tone;
  knowledgeLevel: KnowledgeLevel;
}

export interface AppState {
  step: 'welcome' | 'onboarding-1' | 'onboarding-2' | 'onboarding-3' | 'preferences' | 'generating' | 'result';
  profile: UserProfile;
  preferences: ContentPreferences;
}

export const INTEREST_OPTIONS = [
  'AI', 'Fintech', 'Blockchain', 'Software Engineering', 
  'Startups', 'Design', 'Productivity', 'Marketing', 
  'Psychology', 'Space', 'Environment', 'Economy'
];
