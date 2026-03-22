export type AgentResult = {
  name: string;
  score: number; // 0-100, higher = more risky
  flags: string[];
  icon: string;
};

export type AnalysisInput = {
  answers: Record<string, string>;
  extractedText: string;
};

export type FullAnalysisResult = {
  finalScore: number;
  riskLevel: 'low' | 'medium' | 'high';
  confidence: 'High' | 'Medium';
  agents: AgentResult[];
  allFlags: string[];
  criticalOverride: boolean;
};
