import { AgentResult, AnalysisInput } from './types';

const PAYMENT_KEYWORDS = [
  'registration fee', 'deposit', 'training charges', 'processing fee',
  'security deposit', 'advance payment', 'pay to join', 'enrollment fee',
  'membership fee', 'kit charges', 'material cost', 'onboarding fee',
  'certificate fee', 'course fee', 'joining fee',
];

const UNREALISTIC_KEYWORDS = [
  'earn lakhs', 'earn thousands', 'guaranteed income', 'high returns',
  'unlimited earning', 'passive income', 'easy money', 'get rich',
  'daily earnings', 'weekly payout', 'commission-based', 'no experience needed',
  'work from home earn', 'earn from phone',
];

export function runFinancialAgent(input: AnalysisInput): AgentResult {
  const flags: string[] = [];
  let score = 0;
  const text = input.extractedText.toLowerCase();

  // User answer: payment
  const payment = input.answers.payment;
  if (payment === 'yes_before') {
    score += 90;
    flags.push('Payment required BEFORE selection — major red flag');
  } else if (payment === 'yes_after') {
    score += 50;
    flags.push('Payment required after selection — suspicious');
  }

  // User answer: stipend
  const stipend = input.answers.stipend;
  if (stipend === 'unrealistic') {
    score += 40;
    flags.push('Unrealistic earning promises');
  } else if (stipend === 'commission') {
    score += 20;
    flags.push('Performance/commission-based pay — common in scams');
  } else if (stipend === 'unpaid_clear') {
    score += 5;
  }

  // Document: payment keywords
  const paymentFound = PAYMENT_KEYWORDS.filter(kw => text.includes(kw));
  if (paymentFound.length >= 2) {
    score = Math.max(score, 70);
    flags.push(`Multiple payment-related terms found: "${paymentFound.slice(0, 2).join('", "')}"`);
  } else if (paymentFound.length === 1) {
    score = Math.max(score, 45);
    flags.push(`Payment-related term found: "${paymentFound[0]}"`);
  }

  // Document: unrealistic earning keywords
  const unrealistic = UNREALISTIC_KEYWORDS.filter(kw => text.includes(kw));
  if (unrealistic.length >= 2) {
    score += 30;
    flags.push('Multiple unrealistic earning claims in document');
  } else if (unrealistic.length === 1) {
    score += 18;
    flags.push('Unrealistic earning claims in document');
  }

  return {
    name: 'Financial Risk',
    score: Math.min(score, 100),
    flags,
    icon: '💸',
  };
}
