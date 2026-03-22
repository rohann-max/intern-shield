// Simple fuzzy matching utilities for company name validation

/**
 * Normalize a string for comparison: lowercase, remove special chars, trim
 */
function normalize(str: string): string {
  return str
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

/**
 * Levenshtein distance between two strings
 */
function levenshtein(a: string, b: string): number {
  const m = a.length;
  const n = b.length;
  const dp: number[][] = Array.from({ length: m + 1 }, () => Array(n + 1).fill(0));

  for (let i = 0; i <= m; i++) dp[i][0] = i;
  for (let j = 0; j <= n; j++) dp[0][j] = j;

  for (let i = 1; i <= m; i++) {
    for (let j = 1; j <= n; j++) {
      dp[i][j] = a[i - 1] === b[j - 1]
        ? dp[i - 1][j - 1]
        : 1 + Math.min(dp[i - 1][j], dp[i][j - 1], dp[i - 1][j - 1]);
    }
  }
  return dp[m][n];
}

/**
 * Fuzzy similarity score between two strings (0-1, 1 = exact match)
 */
export function fuzzySimilarity(a: string, b: string): number {
  const na = normalize(a);
  const nb = normalize(b);
  if (!na || !nb) return 0;
  if (na === nb) return 1;

  // Check if one contains the other
  if (na.includes(nb) || nb.includes(na)) return 0.85;

  // Check word overlap
  const wordsA = new Set(na.split(' '));
  const wordsB = new Set(nb.split(' '));
  const intersection = [...wordsA].filter(w => wordsB.has(w));
  const wordOverlap = intersection.length / Math.max(wordsA.size, wordsB.size);
  if (wordOverlap >= 0.5) return 0.6 + wordOverlap * 0.3;

  // Levenshtein-based similarity
  const maxLen = Math.max(na.length, nb.length);
  const dist = levenshtein(na, nb);
  const levSim = 1 - dist / maxLen;

  return Math.max(levSim, wordOverlap * 0.5);
}

/**
 * Extract possible company name from text
 */
export function extractCompanyName(text: string): string | null {
  const patterns = [
    /(?:from|at|by|company[:\s]*|organization[:\s]*|firm[:\s]*)\s*([A-Z][A-Za-z0-9\s&.,'-]{2,40})/,
    /([A-Z][A-Za-z0-9]+(?:\s+[A-Z][A-Za-z0-9]+){0,4})\s+(?:pvt|private|ltd|limited|llp|inc|corp|llc)/i,
    /(?:offer\s+(?:letter|from)|internship\s+(?:at|with))\s+([A-Z][A-Za-z0-9\s&.,'-]{2,40})/i,
  ];

  for (const pattern of patterns) {
    const match = text.match(pattern);
    if (match?.[1]) {
      return match[1].trim().replace(/[.,]+$/, '');
    }
  }
  return null;
}

/**
 * Extract email domain from text
 */
export function extractEmailDomain(text: string): string | null {
  const emailMatch = text.match(/[a-zA-Z0-9._%+-]+@([a-zA-Z0-9.-]+\.[a-zA-Z]{2,})/);
  return emailMatch?.[1]?.toLowerCase() ?? null;
}

/**
 * Check if an email domain matches a company name (fuzzy)
 */
export function emailMatchesCompany(emailDomain: string | null, companyName: string | null): number {
  if (!emailDomain || !companyName) return 0;

  const freeProviders = ['gmail.com', 'yahoo.com', 'hotmail.com', 'outlook.com', 'protonmail.com', 'mail.com'];
  if (freeProviders.includes(emailDomain.toLowerCase())) return -0.3; // Penalty for free email

  const domainBase = emailDomain.split('.')[0].toLowerCase();
  const companyNorm = normalize(companyName);

  if (companyNorm.includes(domainBase) || domainBase.includes(companyNorm.split(' ')[0])) {
    return 0.8; // Strong match
  }

  const sim = fuzzySimilarity(domainBase, companyNorm.split(' ')[0]);
  return sim >= 0.5 ? 0.5 : 0;
}

/**
 * Check for website/LinkedIn presence signals in text
 */
export function detectPresenceSignals(text: string): {
  hasWebsite: boolean;
  hasLinkedIn: boolean;
  hasAddress: boolean;
  score: number;
} {
  const lower = text.toLowerCase();
  const hasWebsite = /(?:www\.|https?:\/\/|\.com|\.in|\.org|\.net|\.co)/.test(lower);
  const hasLinkedIn = lower.includes('linkedin.com') || lower.includes('linkedin');
  const hasAddress = /(?:address|office|location|floor|building|street|road|city)/i.test(lower);

  let score = 0;
  if (hasWebsite) score += 0.3;
  if (hasLinkedIn) score += 0.3;
  if (hasAddress) score += 0.2;

  return { hasWebsite, hasLinkedIn, hasAddress, score: Math.min(score, 1) };
}

/**
 * Calculate overall company legitimacy score (0-100, higher = more legitimate)
 */
export function calculateLegitimacyScore(text: string): {
  score: number;
  companyName: string | null;
  emailDomain: string | null;
  emailMatchScore: number;
  presenceScore: number;
  details: string;
} {
  const companyName = extractCompanyName(text);
  const emailDomain = extractEmailDomain(text);
  const emailMatch = emailMatchesCompany(emailDomain, companyName);
  const presence = detectPresenceSignals(text);

  // Build legitimacy score (0-100, higher = more legit)
  let score = 30; // base

  // Company name found
  if (companyName) score += 15;

  // Email domain analysis
  if (emailMatch > 0.5) score += 25; // Email matches company
  else if (emailMatch > 0) score += 10;
  else if (emailMatch < 0) score -= 15; // Free email penalty

  // Presence signals
  score += presence.score * 30;

  score = Math.max(0, Math.min(100, Math.round(score)));

  let details = '';
  if (score >= 70) details = 'Strong legitimacy signals';
  else if (score >= 45) details = 'Partial legitimacy signals';
  else details = 'Weak or no legitimacy signals';

  return {
    score,
    companyName,
    emailDomain,
    emailMatchScore: emailMatch,
    presenceScore: presence.score,
    details,
  };
}
