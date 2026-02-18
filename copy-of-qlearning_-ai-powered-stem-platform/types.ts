
export interface UserProfile {
  xp: number;
  level: number;
  streak: number;
  completedModules: string[];
  history: string[];
}

export interface LearningStep {
  id: string;
  text: string;
  simulationType: 'physics' | 'math' | 'cs' | 'biology' | 'chemistry';
  simulationConfig: any;
  interactionHint?: string;
  checkpoint?: QuizQuestion; // Optional mini-question within a step
}

export interface LearningModule {
  id: string;
  title: string;
  duration: string;
  // Summary of the module content for display in the dashboard
  content: string;
  steps: LearningStep[];
  finalQuiz: QuizQuestion[];
  relatedTerms: string[];
}

export interface QuizQuestion {
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
}

export interface LearningPath {
  topic: string;
  modules: LearningModule[];
}

export enum AppState {
  LANDING = 'LANDING',
  ONBOARDING = 'ONBOARDING',
  DASHBOARD = 'DASHBOARD',
  LEARNING = 'LEARNING',
  KNOWLEDGE_MAP = 'KNOWLEDGE_MAP',
  LIBRARY = 'LIBRARY'
}
