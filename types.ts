export enum AppView {
  DASHBOARD = "DASHBOARD",
  RESUME_ANALYZE = "RESUME_ANALYZE",
  LEARNING_PLAN = "LEARNING_PLAN",
  QUIZ = "QUIZ",
  INTERVIEW = "INTERVIEW",
  PROGRESS = "PROGRESS",
  JOB_SEARCH = "JOB_SEARCH",
  AUTH = "AUTH",
}

export interface UserProfile {
  name: string;
  email: string;
  role: string;
  skills: string[];
  resumeScore: number;
  skillScore: number;
  quizzesTaken?: number;
  interviewsDone?: number;
  progressPercent?: number;
}

export interface ResumeAnalysis {
  score: number;
  summary: string;
  strengths: string[];
  weaknesses: string[];
  suggestedSkills: string[];
  atsOptimizations: string[];
}

export interface LearningRoadmap {
  title: string;
  duration: string;
  steps: {
    phase: string;
    topics: string[];
    resources: { title: string; type: "video" | "article"; url: string }[];
  }[];
}

export interface QuizQuestion {
  id: number;
  question: string;
  options: string[];
  correctAnswer: number;
}

export interface InterviewMessage {
  role: "user" | "assistant";
  content: string;
}

export interface JobRecommendation {
  title: string;
  company: string;
  location: string;
  description: string;
  url: string;
}
