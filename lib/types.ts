// ===== Core Types for InterviewAI Pro =====

export type ExperienceLevel = 'Junior' | 'Mid-Level' | 'Senior' | 'Lead' | 'Principal';

export type TargetRole =
  | 'Data Scientist'
  | 'Data Analyst'
  | 'Software Engineer'
  | 'Machine Learning Engineer'
  | 'Product Analyst';

export interface CandidateSetup {
  fullName: string;
  targetRole: TargetRole;
  skills: string[];
  experienceLevel: ExperienceLevel;
}

export interface InterviewQuestion {
  id: number;
  question: string;
  category: string;
}

export interface InterviewAnswer {
  questionId: number;
  question: string;
  answer: string;
  category: string;
}

export interface CategoryScore {
  name: string;
  score: number;
  maxScore: number;
  feedback: string;
}

export interface InterviewEvaluation {
  overallScore: number;
  overallFeedback: string;
  hiringReadiness: 'Strong Yes' | 'Yes' | 'Maybe' | 'No' | 'Strong No';
  hiringReadinessExplanation: string;
  categoryScores: {
    technicalKnowledge: CategoryScore;
    communication: CategoryScore;
    confidence: CategoryScore;
    problemSolving: CategoryScore;
    domainKnowledge: CategoryScore;
  };
  strengths: string[];
  weaknesses: string[];
  recommendations: string[];
  learningPath: string[];
  detailedFeedback: Array<{
    questionId: number;
    question: string;
    answer: string;
    feedback: string;
    score: number;
  }>;
}

export interface InterviewSession {
  id: string;
  candidate: CandidateSetup;
  questions: InterviewQuestion[];
  answers: InterviewAnswer[];
  evaluation: InterviewEvaluation | null;
  startedAt: string;
  completedAt: string | null;
}

export interface RadarDataPoint {
  subject: string;
  score: number;
  fullMark: number;
}
