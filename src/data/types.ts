export type ModuleStatus = 'locked' | 'available' | 'in-progress' | 'completed';

export type ConfidenceLevel = 'confident' | 'shaky' | 'revisit' | null;

export interface Resource {
  type: 'youtube' | 'mslearn' | 'blog' | 'book' | 'course';
  title: string;
  url: string;
  description?: string;
  embedId?: string; // YouTube video ID for embedding
}

export interface LabStep {
  step: number;
  title: string;
  description: string;
  commands?: string[];
  expectedOutput?: string;
}

export interface Lab {
  id: string;
  title: string;
  estimatedMinutes: number;
  prerequisites: string[];
  steps: LabStep[];
  verificationCommands: string[];
  breakItDrill: string;
}

export interface QuizQuestion {
  id: string;
  question: string;
  type: 'multiple-choice' | 'short-answer';
  options?: string[];
  correctAnswer: string | number;
  explanation: string;
}

export interface InterviewQuestion {
  id: string;
  question: string;
  modelAnswer: string;
  followUp?: string;
}

export interface Module {
  id: string;
  title: string;
  shortTitle: string;
  track: string;
  trackNumber: number;
  moduleNumber: number;
  description: string;
  whyItMatters: string;
  estimatedHours: number;
  prerequisites: string[];
  unlocks: string;
  objectives: string[];
  resources: Resource[];
  labs: Lab[];
  miniProject: {
    title: string;
    description: string;
    deliverable: string;
  };
  quizQuestions: QuizQuestion[];
  interviewQuestions: InterviewQuestion[];
  xpReward: number;
  badgeId: string;
  // Graph layout
  position: { x: number; y: number };
}

export interface CapstoneProject {
  id: string;
  title: string;
  description: string;
  requiredModules: string[];
  deliverables: string[];
  estimatedHours: number;
  xpReward: number;
}

export interface Badge {
  id: string;
  name: string;
  flavorText: string;
  moduleId: string;
  svg: string;
  color: string;
}
