export interface GradingResult {
  score: number;
  maxScore: number;
  feedback: string;
  strengths: string[];
  weaknesses: string[];
  improvedAnswer: string;
}

export interface GradingRequest {
  question: string;
  studentAnswer: string;
  rubric?: string;
  maxScore: number;
}

export enum GradingStatus {
  IDLE = 'IDLE',
  GRADING = 'GRADING',
  SUCCESS = 'SUCCESS',
  ERROR = 'ERROR'
}

export interface GradingHistoryItem {
  id?: number;
  timestamp: number;
  question: string;
  studentAnswer: string;
  rubric?: string;
  maxScore: number;
  result: GradingResult;
}