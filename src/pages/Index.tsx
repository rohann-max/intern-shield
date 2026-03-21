import { useState } from 'react';
import HeroSection from '@/components/HeroSection';
import QuizStepper from '@/components/QuizStepper';
import ResultsDisplay from '@/components/ResultsDisplay';
import { calculateRisk, AssessmentResult } from '@/lib/quiz-data';

type View = 'hero' | 'quiz' | 'results';

const Index = () => {
  const [view, setView] = useState<View>('hero');
  const [result, setResult] = useState<AssessmentResult | null>(null);

  const handleQuizComplete = (answers: Record<string, string>) => {
    const res = calculateRisk(answers);
    setResult(res);
    setView('results');
  };

  const handleRestart = () => {
    setResult(null);
    setView('hero');
  };

  if (view === 'quiz') return <QuizStepper onComplete={handleQuizComplete} />;
  if (view === 'results' && result) return <ResultsDisplay result={result} onRestart={handleRestart} />;
  return <HeroSection onStart={() => setView('quiz')} />;
};

export default Index;
