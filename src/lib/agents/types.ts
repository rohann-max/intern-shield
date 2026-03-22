export type AgentResult = {
  name: string;
  score: number; // 0-100, higher = more risky
  flags: string[];
  icon: string;
};

export type AnswerClassification = 'safe' | 'suspicious' | 'critical';

export type ClassifiedAnswers = {
  classifications: Record<string, AnswerClassification>;
  safeCount: number;
  suspiciousCount: number;
  criticalCount: number;
};

export type AnalysisInput = {
  answers: Record<string, string>;
  extractedText: string;
};

export type DebugLog = {
  extractedCompanyName: string | null;
  companyMatchResult: string;
  emailDomainValidation: string;
  extractedTextLength: number;
  letterScore: number;
  answersScore: number;
  finalScore: number;
  riskLevel: string;
  hasDocument: boolean;
  weightingMode: string;
  answerClassifications: Record<string, string>;
};

export type FullAnalysisResult = {
  finalScore: number;
  riskLevel: 'low' | 'medium' | 'high';
  confidence: 'High' | 'Medium' | 'Low';
  agents: AgentResult[];
  allFlags: string[];
  criticalOverride: boolean;
  debugLog: DebugLog;
  documentValid: boolean;
  documentMessage?: string;
};
