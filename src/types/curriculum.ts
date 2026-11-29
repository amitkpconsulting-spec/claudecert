export type TrackId = 'CCAO-F' | 'CCDV-F' | 'CCAR-F' | 'CCAR-P';

export type QuestionSourceSet =
  | 'practice'
  | 'mock-1'
  | 'mock-2'
  | 'mock-3'
  | 'preporato';

export interface ExamDomain {
  id: string;
  trackId: TrackId;
  number: string;
  title: string;
  weightPercentage: number;
  summary: string;
}

export interface FlowStep {
  stepNumber: number;
  title: string;
  actor: string;
  detail: string;
  payloadSnippet?: string;
  examNote: string;
}

export interface CodeComparison {
  title: string;
  recommendedLabel: string;
  recommendedCode: string;
  antiPatternLabel: string;
  antiPatternCode: string;
  explanation: string;
}

export interface DomainLesson {
  id: string;
  trackId: TrackId;
  domainId: string;
  number: string;
  title: string;
  estimatedMinutes: number;
  coreObjective: string;
  keyPrinciples: {
    heading: string;
    body: string;
  }[];
  interactiveFlow: {
    title: string;
    subtitle: string;
    steps: FlowStep[];
  };
  codeComparison: CodeComparison;
  examTraps: string[];
}

export interface ExamQuestion {
  id: string;
  trackId: TrackId;
  domainId: string;
  domainName?: string;
  source?: QuestionSourceSet;
  difficulty: 'Foundational' | 'Scenario' | 'Architecture';
  scenario: string;
  options: [string, string, string, string];
  correctIndex: 0 | 1 | 2 | 3;
  explanation: string;
  optionBreakdowns: [string, string, string, string];
}

export type FlashcardConfidence = 'unseen' | 'review' | 'getting_there' | 'mastered';

export interface Flashcard {
  id: string;
  trackId: TrackId;
  domainId: string;
  topic: string;
  frontPrompt: string;
  backAnswer: string;
  keyRule: string;
}

export interface StudyDayTask {
  id: string;
  trackId: TrackId;
  dayRange: string;
  week: 1 | 2 | 3 | 4;
  title: string;
  domainFocus: string;
  deliverable: string;
  linkedLessonId?: string;
}

export interface TrackCheatSheet {
  goldenRules: string[];
  decisionTable: {
    situation: string;
    rightInstinct: string;
  }[];
  traps: string[];
  clockStrategy: string[];
}

export interface CertificationTrack {
  id: TrackId;
  code: string;
  shortTitle: string;
  fullTitle: string;
  level: 'Foundations' | 'Professional';
  targetAudience: string;
  idealRoles: string[];
  examFormat: {
    questionCount: number;
    durationMinutes: number;
    passingScorePercent: number;
    scaledPassingScore: string;
    feeUsd: number;
    deliveryMethod: string;
  };
  prerequisites: string;
  overview: string;
  domains: ExamDomain[];
  cheatSheet: TrackCheatSheet;
}

export interface QuizAttemptRecord {
  id: string;
  trackId: TrackId;
  timestamp: string;
  mode: 'timed' | 'study';
  sourceSet?: string;
  domainFilter: string;
  scoreCount: number;
  totalQuestions: number;
  percentage: number;
  durationSeconds: number;
  domainScores: Record<string, { correct: number; total: number }>;
}

export interface StudyProgressState {
  activeTrackId: TrackId;
  completedLessonIds: string[];
  completedDayTaskIds: string[];
  flashcardConfidence: Record<string, FlashcardConfidence>;
  quizAttempts: QuizAttemptRecord[];
  lastUpdated: string;
}
