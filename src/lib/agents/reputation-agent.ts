import { AgentResult, AnalysisInput } from './types';
import { calculateLegitimacyScore } from './fuzzy-match';

const NEGATIVE_KEYWORDS = [
  'scam', 'fraud', 'fake', 'cheating', 'illegal', 'ponzi',
  'pyramid', 'mlm', 'multi-level', 'network marketing',
  'complaint', 'blacklisted', 'warning',
];

export function runReputationAgent(input: AnalysisInput): AgentResult {
  const flags: string[] = [];
  let score = 0;
  const text = input.extractedText.toLowerCase();

  // Fuzzy legitimacy scoring (replaces binary matching)
  if (text.length > 30) {
    const legitimacy = calculateLegitimacyScore(input.extractedText);

    // Convert legitimacy (0-100, higher=legit) to risk (0-100, higher=risky)
    const legitimacyRisk = 100 - legitimacy.score;

    if (legitimacy.score >= 70) {
      score += Math.round(legitimacyRisk * 0.3); // Low penalty
      flags.push(`Company legitimacy: ${legitimacy.details}`);
    } else if (legitimacy.score >= 45) {
      score += Math.round(legitimacyRisk * 0.5); // Medium penalty
      flags.push(`Company legitimacy: ${legitimacy.details}`);
    } else {
      score += Math.round(legitimacyRisk * 0.7); // High penalty
      flags.push('Weak company legitimacy — no strong verification signals found');
    }

    if (legitimacy.emailMatchScore < 0) {
      score += 15;
      flags.push('Free email domain used instead of official company email');
    }
  }

  // Negative keyword detection
  const negatives = NEGATIVE_KEYWORDS.filter(kw => text.includes(kw));
  if (negatives.length >= 3) {
    score += 55;
    flags.push('Strong negative reputation signals detected');
  } else if (negatives.length >= 2) {
    score += 35;
    flags.push('Multiple negative reputation signals detected');
  } else if (negatives.length === 1) {
    score += 20;
    flags.push(`Negative keyword found: "${negatives[0]}"`);
  }

  // Source-based scoring
  const source = input.answers.source;
  if (source === 'whatsapp_telegram') {
    score += 22;
    flags.push('Discovered through informal/unverified channels');
  } else if (source === 'instagram_ads') {
    score += 18;
    flags.push('Discovered through social media ads');
  } else if (source === 'referral') {
    score += 8;
    flags.push('Referral source — verify independently');
  } else if (source === 'linkedin_jobsite') {
    score += 3;
  }

  if (!text.trim()) {
    score += 10;
    flags.push('No document provided for reputation analysis');
  }

  return {
    name: 'Company Reputation',
    score: Math.min(score, 100),
    flags,
    icon: '🌐',
  };
}
