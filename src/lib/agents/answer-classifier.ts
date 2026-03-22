import { AnswerClassification, ClassifiedAnswers } from './types';

// Classify each answer as safe, suspicious, or critical
const ANSWER_RISK: Record<string, Record<string, AnswerClassification>> = {
  source: {
    college_portal: 'safe',
    linkedin_jobsite: 'safe',
    referral: 'suspicious',
    instagram_ads: 'suspicious',
    whatsapp_telegram: 'critical',
  },
  payment: {
    no: 'safe',
    yes_after: 'critical',
    yes_before: 'critical',
  },
  communication: {
    official: 'safe',
    mixed: 'suspicious',
    whatsapp_only: 'critical',
    avoided_formal: 'critical',
  },
  offer_letter: {
    yes: 'safe',
    informal: 'suspicious',
    no: 'critical',
  },
  stipend: {
    fixed: 'safe',
    unpaid_clear: 'safe',
    commission: 'suspicious',
    unrealistic: 'critical',
  },
  selection_process: {
    proper: 'safe',
    basic_questions: 'suspicious',
    no_process: 'critical',
  },
};

export function classifyAnswers(answers: Record<string, string>): ClassifiedAnswers {
  const classifications: Record<string, AnswerClassification> = {};
  let safeCount = 0;
  let suspiciousCount = 0;
  let criticalCount = 0;

  for (const [key, value] of Object.entries(answers)) {
    const mapping = ANSWER_RISK[key];
    const classification = mapping?.[value] ?? 'suspicious';
    classifications[key] = classification;

    if (classification === 'safe') safeCount++;
    else if (classification === 'suspicious') suspiciousCount++;
    else criticalCount++;
  }

  return { classifications, safeCount, suspiciousCount, criticalCount };
}

// Compute a single 0-100 risk score from user answers only
export function computeAnswersScore(answers: Record<string, string>): number {
  const classified = classifyAnswers(answers);
  const total = classified.safeCount + classified.suspiciousCount + classified.criticalCount;
  if (total === 0) return 0;

  // Weighted: safe=0, suspicious=40, critical=90
  const rawScore =
    (classified.safeCount * 0 +
      classified.suspiciousCount * 40 +
      classified.criticalCount * 90) /
    total;

  return Math.round(Math.min(rawScore, 100));
}
