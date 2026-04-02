import { useState } from 'react';
import { motion } from 'framer-motion';
import { Shield, AlertTriangle, Bot } from 'lucide-react';
import AnalysisInput from '@/components/dashboard/AnalysisInput';
import RiskResultCard from '@/components/dashboard/RiskResultCard';
import InfoSection from '@/components/dashboard/InfoSection';
import FlagsSection from '@/components/dashboard/FlagsSection';
import VerdictBox from '@/components/dashboard/VerdictBox';
import HistoryPanel from '@/components/dashboard/HistoryPanel';
import LoadingSpinner from '@/components/dashboard/LoadingSpinner';
import { useApi } from '@/hooks/useApi';
import { useAnalysisHistory } from '@/hooks/useAnalysisHistory';
import { ApiAnalysisResult } from '@/lib/api';

const Index = () => {
  const { loading, error, result, analyze, clearResult } = useApi();
  const { history, addAnalysis, clearHistory } = useAnalysisHistory();
  const [selectedFromHistory, setSelectedFromHistory] = useState<ApiAnalysisResult | null>(null);

  const handleAnalyze = async (input: string, type: 'text' | 'file') => {
    try {
      const response = await analyze(input, type);
      addAnalysis(response);
      setSelectedFromHistory(null);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } catch {
      // Error handled in hook
    }
  };

  const handleSelectHistory = (item: { fullData: ApiAnalysisResult }) => {
    setSelectedFromHistory(item.fullData);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const displayResult = selectedFromHistory || result;

  return (
    <div className="min-h-screen bg-grid py-8 px-4 relative overflow-hidden">
      {/* Glow effects */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full bg-primary/5 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 rounded-full bg-accent/5 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-10"
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-4 py-2 mb-4">
            <Bot className="w-5 h-5 text-primary" />
            <span className="text-sm font-body text-primary">AI-Powered Scam Detection</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-heading font-bold mb-3">
            <span className="text-foreground">Intern</span>
            <span className="text-gradient">Sheld</span>
          </h1>
          <p className="text-muted-foreground font-body max-w-xl mx-auto">
            🛡️ AI-powered internship scam detector. Analyze job postings to identify red flags and potential risks instantly.
          </p>
        </motion.div>

        {/* Main Content — Dashboard Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Left Column — Input & History */}
          <div className="lg:col-span-1 space-y-4">
            <div className="sticky top-6 space-y-4">
              <AnalysisInput onAnalyze={handleAnalyze} loading={loading} />
              <HistoryPanel
                history={history}
                onSelectAnalysis={handleSelectHistory}
                onClearHistory={clearHistory}
              />
            </div>
          </div>

          {/* Right Column — Results */}
          <div className="lg:col-span-3">
            {loading && <LoadingSpinner />}

            {error && (
              <div className="rounded-xl border border-destructive/30 bg-destructive/10 p-6 mb-6">
                <div className="flex items-start gap-3">
                  <AlertTriangle className="w-6 h-6 text-destructive flex-shrink-0 mt-0.5" />
                  <div>
                    <h3 className="font-heading font-bold text-foreground mb-1">Connection Error</h3>
                    <p className="text-sm text-muted-foreground font-body">{error}</p>
                    <p className="text-xs text-muted-foreground/70 mt-2 font-body">
                      💡 Make sure the backend is running on port 8000. Run: <code className="bg-secondary px-2 py-0.5 rounded font-mono">python main.py</code>
                    </p>
                  </div>
                </div>
              </div>
            )}

            {!loading && !displayResult && !error && (
              <div className="rounded-xl border-2 border-dashed border-border bg-card/50 p-12 text-center">
                <Shield className="w-12 h-12 text-primary mx-auto mb-4 opacity-40" />
                <h2 className="text-xl font-heading font-semibold text-foreground mb-2">
                  Start by entering internship details
                </h2>
                <p className="text-muted-foreground font-body text-sm">
                  Paste a job posting or upload a document to analyze it for potential risks and red flags.
                </p>
              </div>
            )}

            {!loading && displayResult && !error && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="space-y-5"
              >
                <RiskResultCard result={displayResult} />
                <InfoSection info={displayResult.basic_info} />
                <VerdictBox result={displayResult} />
                <FlagsSection result={displayResult} />

                <button
                  onClick={() => { clearResult(); setSelectedFromHistory(null); }}
                  className="w-full px-6 py-3 rounded-xl border border-border bg-secondary/50 hover:bg-secondary text-foreground font-heading font-medium transition-colors"
                >
                  🔄 Clear Results
                </button>
              </motion.div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Index;
