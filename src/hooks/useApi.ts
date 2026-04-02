import { useState } from 'react';
import { analyzeInternship, ApiAnalysisResult } from '@/lib/api';

export function useApi() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<ApiAnalysisResult | null>(null);

  const analyze = async (input: string, type: 'text' | 'file' = 'text') => {
    setLoading(true);
    setError(null);
    try {
      const res = await analyzeInternship(input);
      setResult(res);
      return res;
    } catch (err: any) {
      const msg = err.message || 'Failed to connect to backend';
      setError(msg);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const clearResult = () => {
    setResult(null);
    setError(null);
  };

  return { loading, error, result, analyze, clearResult };
}
