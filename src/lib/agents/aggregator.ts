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

  // Weighted average
  let finalScore = Math.round(
    agents.reduce((sum, agent) => {
      const weight = WEIGHTS[agent.name as keyof typeof WEIGHTS] ?? 0.25;
      return sum + agent.score * weight;
    }, 0)
  );

  const allFlags = agents.flatMap(a => a.flags);
  let criticalOverride = false;
  const answers = input.answers;

  // --- Critical Override Rules ---

  // Rule 1: Payment before selection → floor 85
  const paymentBeforeSelection = answers.payment === 'yes_before';
  if (paymentBeforeSelection) {
    finalScore = Math.max(finalScore, 85);
    criticalOverride = true;
  }

  // Rule 2: Payment + urgency → floor 90
  const urgencyAgent = agents.find(a => a.name === 'Urgency & Manipulation');
  if (paymentBeforeSelection && urgencyAgent && urgencyAgent.score >= 35) {
    finalScore = Math.max(finalScore, 90);
    allFlags.push('Critical: Payment demand combined with urgency tactics — high probability scam');
    criticalOverride = true;
  }

  // Rule 3: No interview + informal comms → floor 75
  if (answers.selection_process === 'no_process' &&
      (answers.communication === 'whatsapp_only' || answers.communication === 'avoided_formal')) {
    finalScore = Math.max(finalScore, 75);
    criticalOverride = true;
  }

  // Rule 4: 2 moderate flags → at least medium risk
  const moderateFlagCount = [
    answers.payment === 'yes_after',
    answers.selection_process === 'basic_questions',
    answers.offer_letter === 'informal',
    answers.communication === 'mixed',
    answers.stipend === 'commission',
    answers.source === 'instagram_ads',
  ].filter(Boolean).length;

  if (moderateFlagCount >= 2) {
    finalScore = Math.max(finalScore, 50);
  }

  // Rule 5: 3+ critical flags → at least medium
  const criticalFlagCount = [
    answers.payment === 'yes_before' || answers.payment === 'yes_after',
    answers.selection_process === 'no_process',
    answers.offer_letter === 'no',
    answers.communication === 'whatsapp_only' || answers.communication === 'avoided_formal',
    answers.stipend === 'unrealistic',
  ].filter(Boolean).length;

  if (criticalFlagCount >= 3) {
    finalScore = Math.max(finalScore, 65);
    criticalOverride = true;
  } else if (criticalFlagCount >= 2) {
    finalScore = Math.max(finalScore, 50);
  }

  finalScore = Math.min(finalScore, 100);

  let riskLevel: 'low' | 'medium' | 'high' = 'low';
  if (finalScore >= 75) riskLevel = 'high';
  else if (finalScore >= 50) riskLevel = 'medium';

  if (criticalOverride) {
    allFlags.push('⚠️ Critical Risk Detected — override rules triggered');
  }

  const confidence = input.extractedText.trim().length > 20 ? 'High' : 'Medium';

  return { finalScore, riskLevel, confidence, agents, allFlags, criticalOverride };
}
