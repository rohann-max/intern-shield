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

  // Check for negative keywords — stronger scoring
  const negatives = NEGATIVE_KEYWORDS.filter(kw => text.includes(kw));
  if (negatives.length >= 3) {
    score += 70;
    flags.push('Strong negative reputation signals detected');
  } else if (negatives.length >= 2) {
    score += 55;
    flags.push('Multiple negative reputation signals detected');
  } else if (negatives.length === 1) {
    score += 30;
    flags.push(`Negative keyword found: "${negatives[0]}"`);
  }

  // Check for legitimate signals
  const positives = LEGITIMATE_SIGNALS.filter(kw => text.includes(kw));
  if (positives.length === 0 && text.length > 50) {
    score += 30;
    flags.push('No company registration or legitimacy signals found');
  }

  // Check source credibility
  const source = input.answers.source;
  if (source === 'college_portal') {
    // Low risk — no penalty
  } else if (source === 'linkedin_jobsite') {
    score += 5;
  } else if (source === 'instagram_ads') {
    score += 20;
    flags.push('Discovered through social media ads');
  } else if (source === 'whatsapp_telegram') {
    score += 25;
    flags.push('Discovered through informal/unverified channels');
  }

  // No text uploaded → weaker analysis
  if (!text.trim()) {
    score += 15;
    flags.push('No document provided for reputation analysis');
  }

  return {
    name: 'Company Reputation',
    score: Math.min(score, 100),
    flags,
    icon: '🌐',
  };
}
