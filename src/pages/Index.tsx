import { useState } from 'react';
import HeroSection from '@/components/HeroSection';
import AnalysisForm from '@/components/AnalysisForm';
import AnalysisResults from '@/components/AnalysisResults';
import { analyzeRisk } from '@/lib/agents/aggregator';
import { FullAnalysisResult } from '@/lib/agents/types';

type View = 'hero' | 'form' | 'results';

const Index = () => {
  const [view, setView] = useState<View>('hero');
  const [result, setResult] = useState<FullAnalysisResult | null>(null);

  const handleFormComplete = (answers: Record<string, string>, extractedText: string) => {
    const res = analyzeRisk({ answers, extractedText });
    setResult(res);
    setView('results');
  };

  const handleRestart = () => {
    setResult(null);
    setView('hero');
  };

  if (view === 'form') return <AnalysisForm onComplete={handleFormComplete} />;
  if (view === 'results' && result) return <AnalysisResults result={result} onRestart={handleRestart} />;
  return <HeroSection onStart={() => setView('form')} />;
};

export default Index;
