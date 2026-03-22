import { AgentResult, AnalysisInput } from './types';

const URGENCY_KEYWORDS = [
  'urgent', 'limited slots', 'apply immediately', 'act fast', 'hurry',
  'last chance', 'deadline today', 'offer expires', 'don\'t miss',
  'selected candidates only', 'exclusive opportunity', 'act now',
  'time-sensitive', 'few spots left', 'closing soon', 'immediate joining',
];

export function runUrgencyAgent(input: AnalysisInput): AgentResult {
  const flags: string[] = [];
  let score = 0;
  const text = input.extractedText.toLowerCase();

  const foundKeywords = URGENCY_KEYWORDS.filter(kw => text.includes(kw));
  if (foundKeywords.length >= 3) {
    score += 65;
    flags.push('Multiple urgency tactics detected in document');
  } else if (foundKeywords.length >= 1) {
    score += 35;
    flags.push('Urgency language found: "' + foundKeywords[0] + '"');
  }

  const selection = input.answers.selection_process;
  if (selection === 'no_process') {
    score += 35;
    flags.push('No proper selection process — direct selection');
  } else if (selection === 'basic_questions') {
    score += 18;
    flags.push('Minimal selection process');
  }

  const source = input.answers.source;
  if (source === 'whatsapp_telegram') {
    score += 25;
    flags.push('Found via WhatsApp/Telegram — common scam channel');
  } else if (source === 'instagram_ads') {
    score += 18;
    flags.push('Found via social media ads');
  } else if (source === 'referral') {
    score += 8;
    flags.push('Found via referral — verify source');
  }

  return {
    name: 'Urgency & Manipulation',
    score: Math.min(score, 100),
    flags,
    icon: '⚡',
  };
}
