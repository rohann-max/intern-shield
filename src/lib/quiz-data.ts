export type QuestionOption = {
  label: string;
  value: string;
  score: number;
};

export type Question = {
  id: string;
  category: string;
  categoryIcon: string;
  question: string;
  description: string;
  options: QuestionOption[];
  weight: number;
};

export type RiskLevel = 'low' | 'medium' | 'high';

export type AssessmentResult = {
  totalScore: number;
  maxScore: number;
  percentage: number;
  riskLevel: RiskLevel;
  categoryScores: {
    category: string;
    icon: string;
    score: number;
    maxScore: number;
    percentage: number;
  }[];
};

export const questions: Question[] = [
  // Company Authenticity (weight: 0.25)
  {
    id: 'auth_website',
    category: 'Company Authenticity',
    categoryIcon: '🧠',
    question: 'Does the company have an active website?',
    description: 'A legitimate company usually has a professional, working website.',
    options: [
      { label: 'Yes, professional website', value: 'yes_pro', score: 10 },
      { label: 'Yes, but looks basic/outdated', value: 'yes_basic', score: 6 },
      { label: 'No website found', value: 'no', score: 0 },
    ],
    weight: 0.25,
  },
  {
    id: 'auth_linkedin',
    category: 'Company Authenticity',
    categoryIcon: '🧠',
    question: 'Does the company have a LinkedIn presence?',
    description: 'Check for verified employees, activity, and company posts.',
    options: [
      { label: 'Active LinkedIn with employees', value: 'active', score: 10 },
      { label: 'LinkedIn exists but inactive', value: 'inactive', score: 5 },
      { label: 'No LinkedIn presence', value: 'none', score: 0 },
    ],
    weight: 0.25,
  },
  // Financial Transparency (weight: 0.25)
  {
    id: 'fin_stipend',
    category: 'Financial Transparency',
    categoryIcon: '💸',
    question: 'Is the stipend/compensation clearly mentioned?',
    description: 'Transparent companies clearly state if the internship is paid or unpaid.',
    options: [
      { label: 'Paid with clear stipend amount', value: 'paid', score: 10 },
      { label: 'Clearly stated as unpaid', value: 'unpaid_clear', score: 7 },
      { label: 'Vague or no mention', value: 'vague', score: 3 },
    ],
    weight: 0.25,
  },
  {
    id: 'fin_payment',
    category: 'Financial Transparency',
    categoryIcon: '💸',
    question: 'Are you required to pay any upfront fee?',
    description: '"Pay to work" is one of the biggest red flags in internships.',
    options: [
      { label: 'No payment required', value: 'no_pay', score: 10 },
      { label: 'Small registration fee', value: 'small_fee', score: 3 },
      { label: 'Yes, significant payment required', value: 'pay', score: 0 },
    ],
    weight: 0.25,
  },
  // Role Clarity (weight: 0.20)
  {
    id: 'role_offer',
    category: 'Role Clarity & Documentation',
    categoryIcon: '📄',
    question: 'Have you received a formal offer letter?',
    description: 'A proper offer letter with defined terms protects both parties.',
    options: [
      { label: 'Yes, detailed offer letter', value: 'detailed', score: 10 },
      { label: 'Partial / informal confirmation', value: 'partial', score: 5 },
      { label: 'No documentation at all', value: 'none', score: 0 },
    ],
    weight: 0.20,
  },
  {
    id: 'role_clarity',
    category: 'Role Clarity & Documentation',
    categoryIcon: '📄',
    question: 'How well-defined is your role and responsibilities?',
    description: 'Vague roles can lead to exploitation or meaningless work.',
    options: [
      { label: 'Clear role, duration, and responsibilities', value: 'clear', score: 10 },
      { label: 'Partially defined', value: 'partial', score: 5 },
      { label: 'Very vague or undefined', value: 'vague', score: 0 },
    ],
    weight: 0.20,
  },
  // Learning & Skill Relevance (weight: 0.15)
  {
    id: 'learn_match',
    category: 'Learning & Skill Relevance',
    categoryIcon: '🧑‍💻',
    question: 'Does the internship match your field of study/interest?',
    description: 'A relevant internship adds real value to your career.',
    options: [
      { label: 'Perfectly aligned', value: 'perfect', score: 10 },
      { label: 'Somewhat related', value: 'somewhat', score: 6 },
      { label: 'Not related at all', value: 'unrelated', score: 2 },
    ],
    weight: 0.15,
  },
  {
    id: 'learn_tasks',
    category: 'Learning & Skill Relevance',
    categoryIcon: '🧑‍💻',
    question: 'What kind of work will you be doing?',
    description: 'Real projects and mentorship make internships worthwhile.',
    options: [
      { label: 'Real projects with mentorship', value: 'real', score: 10 },
      { label: 'Mix of real work and admin tasks', value: 'mixed', score: 6 },
      { label: 'Only repetitive/admin tasks', value: 'repetitive', score: 2 },
    ],
    weight: 0.15,
  },
  // Reputation (weight: 0.15)
  {
    id: 'rep_reviews',
    category: 'Reputation & Reviews',
    categoryIcon: '🌐',
    question: 'What do online reviews say about this company?',
    description: 'Check Glassdoor, Reddit, and social media for reviews.',
    options: [
      { label: 'Mostly positive reviews', value: 'positive', score: 10 },
      { label: 'Mixed or no reviews', value: 'mixed', score: 5 },
      { label: 'Negative reviews or scam complaints', value: 'negative', score: 0 },
    ],
    weight: 0.15,
  },
  {
    id: 'rep_complaints',
    category: 'Reputation & Reviews',
    categoryIcon: '🌐',
    question: 'Have you found any scam complaints about this company?',
    description: 'Search for the company name + "scam" or "fraud" online.',
    options: [
      { label: 'No complaints found', value: 'none', score: 10 },
      { label: 'A few minor complaints', value: 'minor', score: 4 },
      { label: 'Multiple scam/fraud complaints', value: 'scam', score: 0 },
    ],
    weight: 0.15,
  },
];

export function calculateRisk(answers: Record<string, string>): AssessmentResult {
  const categories = [...new Set(questions.map(q => q.category))];
  
  const categoryScores = categories.map(cat => {
    const catQuestions = questions.filter(q => q.category === cat);
    const icon = catQuestions[0].categoryIcon;
    let totalScore = 0;
    let maxScore = 0;

    catQuestions.forEach(q => {
      const answer = answers[q.id];
      const option = q.options.find(o => o.value === answer);
      totalScore += (option?.score ?? 0) * q.weight;
      maxScore += 10 * q.weight;
    });

    return {
      category: cat,
      icon,
      score: totalScore,
      maxScore,
      percentage: maxScore > 0 ? Math.round((totalScore / maxScore) * 100) : 0,
    };
  });

  const totalScore = categoryScores.reduce((sum, c) => sum + c.score, 0);
  const maxScore = categoryScores.reduce((sum, c) => sum + c.maxScore, 0);
  const percentage = maxScore > 0 ? Math.round((totalScore / maxScore) * 100) : 0;

  let riskLevel: RiskLevel = 'high';
  if (percentage >= 80) riskLevel = 'low';
  else if (percentage >= 50) riskLevel = 'medium';

  return { totalScore, maxScore, percentage, riskLevel, categoryScores };
}
