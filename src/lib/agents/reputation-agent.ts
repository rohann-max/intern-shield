import { AgentResult, AnalysisInput } from './types';

const NEGATIVE_KEYWORDS = [
  'scam', 'fraud', 'fake', 'cheating', 'illegal', 'ponzi',
  'pyramid', 'mlm', 'multi-level', 'network marketing',
  'complaint', 'blacklisted', 'warning',
];

const LEGITIMATE_SIGNALS = [
  'established', 'founded', 'headquarters', 'office address',
  'registered', 'incorporated', 'pvt ltd', 'private limited',
  'llp', 'corporation', 'linkedin.com', 'glassdoor',
];

export function runReputationAgent(input: AnalysisInput): AgentResult {
  const flags: string[] = [];
  let score = 0;
  const text = input.extractedText.toLowerCase();

  const negatives = NEGATIVE_KEYWORDS.filter(kw => text.includes(kw));
  if (negatives.length >= 3) {
    score += 65;
    flags.push('Strong negative reputation signals detected');
  } else if (negatives.length >= 2) {
    score += 45;
    flags.push('Multiple negative reputation signals detected');
  } else if (negatives.length === 1) {
    score += 25;
    flags.push(`Negative keyword found: "${negatives[0]}"`);
  }

  const positives = LEGITIMATE_SIGNALS.filter(kw => text.includes(kw));
  if (positives.length === 0 && text.length > 50) {
    score += 25;
    flags.push('No company registration or legitimacy signals found');
  }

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
    score += 5;
  }

  if (!text.trim()) {
    score += 12;
    flags.push('No document provided for reputation analysis');
  }

  return {
    name: 'Company Reputation',
    score: Math.min(score, 100),
    flags,
    icon: '🌐',
  };
}
