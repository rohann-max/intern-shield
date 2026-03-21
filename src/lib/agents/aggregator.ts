import { AnalysisInput, FullAnalysisResult } from './types';
import { runUrgencyAgent } from './urgency-agent';
import { runReputationAgent } from './reputation-agent';
import { runFinancialAgent } from './financial-agent';
import { runLegitimacyAgent } from './legitimacy-agent';

const WEIGHTS = {
  'Urgency & Manipulation': 0.20,
  'Company Reputation': 0.25,
  'Financial Risk': 0.30,
  'Legitimacy & Hiring': 0.25,
};

export function analyzeRisk(input: AnalysisInput): FullAnalysisResult {
  const agents = [
    runUrgencyAgent(input),
    runReputationAgent(input),
    runFinancialAgent(input),
    runLegitimacyAgent(input),
  ];

  const finalScore = Math.round(
    agents.reduce((sum, agent) => {
      const weight = WEIGHTS[agent.name as keyof typeof WEIGHTS] ?? 0.25;
      return sum + agent.score * weight;
    }, 0)
  );

  const allFlags = agents.flatMap(a => a.flags);

  let riskLevel: 'low' | 'medium' | 'high' = 'low';
  if (finalScore >= 75) riskLevel = 'high';
  else if (finalScore >= 50) riskLevel = 'medium';

  const confidence = input.extractedText.trim().length > 20 ? 'High' : 'Medium';

  return { finalScore, riskLevel, confidence, agents, allFlags };
}
