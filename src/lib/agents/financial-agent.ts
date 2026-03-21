import { AgentResult, AnalysisInput } from './types';

const PAYMENT_KEYWORDS = [
  'registration fee', 'deposit', 'training charges', 'processing fee',
  'security deposit', 'advance payment', 'pay to join', 'enrollment fee',
  'membership fee', 'kit charges', 'material cost', 'onboarding fee',
];

const UNREALISTIC_KEYWORDS = [
  'earn lakhs', 'earn thousands', 'guaranteed income', 'high returns',
  'unlimited earning', 'passive income', 'easy money', 'get rich',
  'daily earnings', 'weekly payout', 'commission-based',
];

export function runFinancialAgent(input: AnalysisInput): AgentResult {
  const flags: string[] = [];
  let score = 0;
  const text = input.extractedText.toLowerCase();

  // Check payment requirement from answers
  const payment = input.answers.payment;
  if (payment === 'yes_before') {
    score += 45;
    flags.push('Payment required BEFORE selection — major red flag');
  } else if (payment === 'yes_after') {
    score += 30;
    flags.push('Payment required after selection');
  }

  // Check stipend structure
  const stipend = input.answers.stipend;
  if (stipend === 'unrealistic') {
    score += 30;
    flags.push('Unrealistic earning promises');
  } else if (stipend === 'commission') {
    score += 20;
    flags.push('Performance/commission-based pay — common in scams');
  }

  // Check document for payment keywords
  const paymentFound = PAYMENT_KEYWORDS.filter(kw => text.includes(kw));
  if (paymentFound.length > 0) {
    score += 20;
    flags.push(`Payment-related terms found: "${paymentFound[0]}"`);
  }

  // Check for unrealistic earning claims
  const unrealistic = UNREALISTIC_KEYWORDS.filter(kw => text.includes(kw));
  if (unrealistic.length > 0) {
    score += 15;
    flags.push('Unrealistic earning claims in document');
  }

  return {
    name: 'Financial Risk',
    score: Math.min(score, 100),
    flags,
    icon: '💸',
  };
}
