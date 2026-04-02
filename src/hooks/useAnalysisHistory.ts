import { useState, useEffect } from 'react';
import { ApiAnalysisResult } from '@/lib/api';

export type HistoryItem = {
  id: string;
  timestamp: number;
  companyName: string;
  riskLevel: string;
  score: number;
  fullData: ApiAnalysisResult;
};

const STORAGE_KEY = 'internshield-history';

export function useAnalysisHistory() {
  const [history, setHistory] = useState<HistoryItem[]>([]);

  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) setHistory(JSON.parse(stored));
    } catch {}
  }, []);

  const save = (items: HistoryItem[]) => {
    setHistory(items);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  };

  const addAnalysis = (result: ApiAnalysisResult) => {
    const item: HistoryItem = {
      id: crypto.randomUUID(),
      timestamp: Date.now(),
      companyName: result.basic_info?.company_name || 'Unknown',
      riskLevel: result.risk_assessment?.level || 'medium',
      score: result.risk_assessment?.score ?? 50,
      fullData: result,
    };
    save([item, ...history].slice(0, 20));
  };

  const clearHistory = () => save([]);

  return { history, addAnalysis, clearHistory };
}
