import { AgentResult, AnalysisInput } from './types';

const ROLE_SIGNALS = [
  'responsibilities', 'job description', 'deliverables', 'kpi',
  'objectives', 'scope of work', 'project', 'team', 'duration',
  'reporting to', 'department', 'designation', 'role',
];

export function runLegitimacyAgent(input: AnalysisInput): AgentResult {
  const flags: string[] = [];
  let score = 0;
  const text = input.extractedText.toLowerCase();

  // Offer letter
  const offerLetter = input.answers.offer_letter;
  if (offerLetter === 'no') {
    score += 30;
    flags.push('No official offer letter received');
  } else if (offerLetter === 'informal') {
    score += 18;
    flags.push('Only informal message received, no proper documentation');
  }

  // Communication channel
  const communication = input.answers.communication;
  if (communication === 'avoided_formal') {
    score += 30;
    flags.push('Recruiter avoided formal communication platforms');
  } else if (communication === 'whatsapp_only') {
    score += 25;
    flags.push('Communication only via WhatsApp/Telegram');
  } else if (communication === 'mixed') {
    score += 10;
    flags.push('Mixed communication channels used');
  }

  // Combined: no documentation + informal communication → floor 60
  if ((offerLetter === 'no' || offerLetter === 'informal') &&
      (communication === 'whatsapp_only' || communication === 'avoided_formal')) {
    score = Math.max(score, 60);
    flags.push('No formal documentation combined with informal communication — suspicious');
  }

  // Free email in document
  if (text.includes('@gmail.com') || text.includes('@yahoo.com') || text.includes('@hotmail.com')) {
    score += 12;
    flags.push('Free email domain used instead of official company email');
  }

  // Role clarity from document
  if (text.length > 50) {
    const roleSignals = ROLE_SIGNALS.filter(kw => text.includes(kw));
    if (roleSignals.length === 0) {
      score += 15;
      flags.push('No clear role description found in document');
    } else if (roleSignals.length >= 3) {
      // Positive signal — reduce score slightly
      score = Math.max(score - 10, 0);
    }
  }

  // Selection process
  const selection = input.answers.selection_process;
  if (selection === 'no_process') {
    score += 20;
    flags.push('No proper hiring process followed');
  } else if (selection === 'basic_questions') {
    score += 8;
    flags.push('Basic selection process only');
  }

  return {
    name: 'Legitimacy & Hiring',
    score: Math.min(score, 100),
    flags,
    icon: '📄',
  };
}
