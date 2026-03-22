import { AgentResult, AnalysisInput } from './types';

const OFFICIAL_SIGNALS = [
  'offer letter', 'appointment letter', 'terms and conditions',
  'reporting manager', 'department', 'designation', 'joining date',
  'probation', 'working hours', 'company policy', 'hr department',
  '@gmail.com', '@yahoo.com', // negative — not official domains
];

const ROLE_SIGNALS = [
  'responsibilities', 'job description', 'deliverables', 'kpi',
  'objectives', 'scope of work', 'project', 'team',
];

export function runLegitimacyAgent(input: AnalysisInput): AgentResult {
  const flags: string[] = [];
  let score = 0;
  const text = input.extractedText.toLowerCase();

  // Check offer letter
  const offerLetter = input.answers.offer_letter;
  if (offerLetter === 'no') {
    score += 35;
    flags.push('No official offer letter received');
  } else if (offerLetter === 'informal') {
    score += 25;
    flags.push('Only informal message received, no proper documentation');
  }

  // Check communication channel
  const communication = input.answers.communication;
  if (communication === 'avoided_formal') {
    score += 35;
    flags.push('Recruiter avoided formal communication platforms');
  } else if (communication === 'whatsapp_only') {
    score += 30;
    flags.push('Communication only via WhatsApp/Telegram');
  } else if (communication === 'mixed') {
    score += 10;
    flags.push('Mixed communication channels used');
  }

  // Combined: no offer letter + informal communication = critical
  if ((offerLetter === 'no' || offerLetter === 'informal') &&
      (communication === 'whatsapp_only' || communication === 'avoided_formal')) {
    score = Math.max(score, 60);
    flags.push('No formal documentation combined with informal communication — highly suspicious');
  }

  // Check for free email domains in document
  if (text.includes('@gmail.com') || text.includes('@yahoo.com') || text.includes('@hotmail.com')) {
    score += 20;
    flags.push('Free email domain used instead of official company email');
  }

  // Check for role clarity in document
  if (text.length > 50) {
    const roleSignals = ROLE_SIGNALS.filter(kw => text.includes(kw));
    if (roleSignals.length === 0) {
      score += 20;
      flags.push('No clear role description found in document');
    }
  }

  // Check selection process
  const selection = input.answers.selection_process;
  if (selection === 'no_process') {
    score += 25;
    flags.push('No proper hiring process followed');
  }

  return {
    name: 'Legitimacy & Hiring',
    score: Math.min(score, 100),
    flags,
    icon: '📄',
  };
}
