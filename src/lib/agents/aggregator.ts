import { AnalysisInput, FullAnalysisResult, DebugLog } from './types';
import { runUrgencyAgent } from './urgency-agent';
import { runReputationAgent } from './reputation-agent';
import { runFinancialAgent } from './financial-agent';
import { runLegitimacyAgent } from './legitimacy-agent';
import { classifyAnswers, computeAnswersScore } from './answer-classifier';
import { calculateLegitimacyScore } from './fuzzy-match';

const WEIGHTS = {
  'Urgency & Manipulation': 0.20,
  'Company Reputation': 0.25,
  'Financial Risk': 0.30,
  'Legitimacy & Hiring': 0.25,
};

function validateDocument(extractedText: string): { valid: boolean; message?: string } {
  const trimmed = extractedText.trim();
  if (!trimmed) return { valid: false, message: 'No document uploaded — analysis based on user answers only' };
  if (trimmed.startsWith('[Image uploaded')) return { valid: false, message: 'Image OCR not available — analysis based on user answers only' };
  if (trimmed.length < 30) return { valid: false, message: 'Document text too short or unreadable — analysis based on user answers only' };
  return { valid: true };
}

export function analyzeRisk(input: AnalysisInput): FullAnalysisResult {
  const agents = [
    runUrgencyAgent(input),
    runReputationAgent(input),
    runFinancialAgent(input),
    runLegitimacyAgent(input),
  ];

  const docValidation = validateDocument(input.extractedText);
  const hasDocument = docValidation.valid;

  // --- Weighted average from agents (letter-based analysis) ---
  const letterScore = Math.round(
    agents.reduce((sum, agent) => {
      const weight = WEIGHTS[agent.name as keyof typeof WEIGHTS] ?? 0.25;
      return sum + agent.score * weight;
    }, 0)
  );

  // --- Answers-only score ---
  const answersScore = computeAnswersScore(input.answers);
  const classified = classifyAnswers(input.answers);

  // --- Weighted Hybrid Model ---
  // With document: 70% letter + 30% answers
  // Without document: 100% answers
  let finalScore: number;
  let weightingMode: string;

  if (hasDocument) {
    finalScore = Math.round(letterScore * 0.7 + answersScore * 0.3);
    weightingMode = '70% Letter + 30% Answers';
  } else {
    finalScore = answersScore;
    weightingMode = '100% Answers (no document)';
  }

  const allFlags = agents.flatMap(a => a.flags);
  let criticalOverride = false;
  const answers = input.answers;

  // --- Safety Override Rules ---
  // Even if letter looks legitimate, critical user answers force minimum risk

  // Rule 1: Payment before selection → floor 85
  const paymentBeforeSelection = answers.payment === 'yes_before';
  if (paymentBeforeSelection) {
    finalScore = Math.max(finalScore, 85);
    criticalOverride = true;
  }

  // Rule 2: Payment after selection → floor 60
  if (answers.payment === 'yes_after') {
    finalScore = Math.max(finalScore, 60);
    criticalOverride = true;
  }

  // Rule 3: Payment + urgency → floor 90
  const urgencyAgent = agents.find(a => a.name === 'Urgency & Manipulation');
  if (paymentBeforeSelection && urgencyAgent && urgencyAgent.score >= 35) {
    finalScore = Math.max(finalScore, 90);
    allFlags.push('Critical: Payment demand combined with urgency tactics — high probability scam');
    criticalOverride = true;
  }

  // Rule 4: No interview + informal comms → floor 75
  if (answers.selection_process === 'no_process' &&
      (answers.communication === 'whatsapp_only' || answers.communication === 'avoided_formal')) {
    finalScore = Math.max(finalScore, 75);
    criticalOverride = true;
  }

  // Rule 5: Unrealistic stipend → floor 60
  if (answers.stipend === 'unrealistic') {
    finalScore = Math.max(finalScore, 60);
    criticalOverride = true;
  }

  // Rule 6: Multiple critical answers should never be LOW
  if (classified.criticalCount >= 3) {
    finalScore = Math.max(finalScore, 65);
    criticalOverride = true;
  } else if (classified.criticalCount >= 2) {
    finalScore = Math.max(finalScore, 50);
  }

  // Rule 7: Multiple suspicious answers → at least medium
  if (classified.suspiciousCount >= 3) {
    finalScore = Math.max(finalScore, 45);
  }
  if (classified.suspiciousCount >= 2 && classified.criticalCount >= 1) {
    finalScore = Math.max(finalScore, 55);
  }

  finalScore = Math.min(finalScore, 100);

  // Risk classification with balanced thresholds
  let riskLevel: 'low' | 'medium' | 'high' = 'low';
  if (finalScore >= 70) riskLevel = 'high';
  else if (finalScore >= 40) riskLevel = 'medium';

  if (criticalOverride) {
    allFlags.push('⚠️ Safety Override Triggered — critical risk indicators detected');
  }

  // Confidence based on data quality
  let confidence: 'High' | 'Medium' | 'Low' = 'Medium';
  if (hasDocument && input.extractedText.trim().length > 100) {
    confidence = 'High';
  } else if (!hasDocument) {
    confidence = 'Low';
  }

  // Debug logging
  const companyLegitimacy = input.extractedText.trim().length > 30
    ? calculateLegitimacyScore(input.extractedText)
    : null;

  const debugLog: DebugLog = {
    extractedCompanyName: companyLegitimacy?.companyName ?? null,
    companyMatchResult: companyLegitimacy?.details ?? 'No document to analyze',
    emailDomainValidation: companyLegitimacy?.emailDomain
      ? `Domain: ${companyLegitimacy.emailDomain}, Match: ${companyLegitimacy.emailMatchScore.toFixed(2)}`
      : 'No email found',
    extractedTextLength: input.extractedText.trim().length,
    letterScore,
    answersScore,
    finalScore,
    riskLevel,
    hasDocument,
    weightingMode,
    answerClassifications: classified.classifications,
  };

  // Log to console for debugging
  console.log('=== InternSheld Debug Log ===');
  console.table(debugLog);
  console.log('Answer Classifications:', classified.classifications);
  console.log('Agent Scores:', agents.map(a => `${a.name}: ${a.score}`));
  console.log('============================');

  return {
    finalScore,
    riskLevel,
    confidence,
    agents,
    allFlags,
    criticalOverride,
    debugLog,
    documentValid: docValidation.valid,
    documentMessage: docValidation.message,
  };
}
