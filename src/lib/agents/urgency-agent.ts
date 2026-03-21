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

  // Check text for urgency keywords
  const foundKeywords = URGENCY_KEYWORDS.filter(kw => text.includes(kw));
  if (foundKeywords.length >= 3) {
    score += 40;
    flags.push('Multiple urgency tactics detected in document');
  } else if (foundKeywords.length >= 1) {
    score += 20;
    flags.push('Urgency language found: "' + foundKeywords[0] + '"');
  }

  // Check selection process
  const selection = input.answers.selection_process;
  if (selection === 'no_process') {
    score += 35;
    flags.push('No proper selection process — direct selection');
  } else if (selection === 'basic_questions') {
    score += 15;
    flags.push('Minimal selection process');
  }

  // Check source
  const source = input.answers.source;
  if (source === 'whatsapp_telegram') {
    score += 25;
    flags.push('Found via WhatsApp/Telegram — common scam channel');
  } else if (source === 'instagram_ads') {
    score += 15;
    flags.push('Found via social media ads');
  }

  return {
    name: 'Urgency & Manipulation',
    score: Math.min(score, 100),
    flags,
    icon: '⚡',
  };
}
