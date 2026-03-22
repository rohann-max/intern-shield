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

  const payment = input.answers.payment;
  if (payment === 'yes_before') {
    score += 90;
    flags.push('Payment required BEFORE selection — major red flag');
  } else if (payment === 'yes_after') {
    score += 45;
    flags.push('Payment required after selection — suspicious');
  }

  const stipend = input.answers.stipend;
  if (stipend === 'unrealistic') {
    score += 35;
    flags.push('Unrealistic earning promises');
  } else if (stipend === 'commission') {
    score += 20;
    flags.push('Performance/commission-based pay — common in scams');
  } else if (stipend === 'unpaid') {
    score += 10;
    flags.push('Unpaid internship — verify legitimacy');
  }

  const paymentFound = PAYMENT_KEYWORDS.filter(kw => text.includes(kw));
  if (paymentFound.length >= 2) {
    score = Math.max(score, 60);
    flags.push(`Multiple payment-related terms found: "${paymentFound.slice(0, 2).join('", "')}"`);
  } else if (paymentFound.length === 1) {
    score = Math.max(score, 40);
    flags.push(`Payment-related term found: "${paymentFound[0]}"`);
  }

  const unrealistic = UNREALISTIC_KEYWORDS.filter(kw => text.includes(kw));
  if (unrealistic.length >= 2) {
    score += 25;
    flags.push('Multiple unrealistic earning claims in document');
  } else if (unrealistic.length === 1) {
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
