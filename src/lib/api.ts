const API_BASE = 'http://localhost:8000';

export type ApiAnalysisResult = {
  basic_info: {
    company_name: string;
    role: string;
    location: string;
    duration: string;
    stipend: string;
    [key: string]: string;
  };
  risk_assessment: {
    score: number;
    level: 'low' | 'medium' | 'high';
  };
  flags: {
    red_flags: string[];
    green_flags: string[];
  };
  recommendations: string[];
  company_research: {
    summary: string;
  };
  verdict: string;
};

export async function analyzeInternship(listingText: string): Promise<ApiAnalysisResult> {
  const response = await fetch(`${API_BASE}/analyze`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ listing_text: listingText }),
  });

  if (!response.ok) {
    throw new Error(`API request failed (${response.status})`);
  }

  const data = await response.json();
  return data.analysis ?? data;
}
