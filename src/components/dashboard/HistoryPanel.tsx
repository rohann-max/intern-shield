import { Clock, Trash2 } from 'lucide-react';
import { HistoryItem } from '@/hooks/useAnalysisHistory';
import { Button } from '@/components/ui/button';

type Props = {
  history: HistoryItem[];
  onSelectAnalysis: (item: HistoryItem) => void;
  onClearHistory: () => void;
};

const riskBadge = {
  low: 'bg-risk-low/20 text-risk-low',
  medium: 'bg-risk-medium/20 text-risk-medium',
  high: 'bg-risk-high/20 text-risk-high',
};

const HistoryPanel = ({ history, onSelectAnalysis, onClearHistory }: Props) => {
  if (history.length === 0) return null;

  return (
    <div className="rounded-xl border border-border bg-card p-4">
      <div className="flex items-center justify-between mb-3">
        <h3 className="text-sm font-heading font-semibold text-foreground flex items-center gap-2">
          <Clock className="w-4 h-4 text-primary" />
          History
        </h3>
        <Button
          variant="ghost"
          size="sm"
          onClick={onClearHistory}
          className="text-muted-foreground hover:text-destructive h-7 px-2"
        >
          <Trash2 className="w-3 h-3" />
        </Button>
      </div>
      <div className="space-y-2 max-h-60 overflow-y-auto">
        {history.map((item) => (
          <button
            key={item.id}
            onClick={() => onSelectAnalysis(item)}
            className="w-full text-left p-3 rounded-lg bg-secondary/50 hover:bg-secondary transition-colors"
          >
            <div className="flex items-center justify-between">
              <span className="text-sm text-foreground font-body truncate flex-1 mr-2">
                {item.companyName}
              </span>
              <span className={`text-xs px-2 py-0.5 rounded-full font-heading font-medium ${riskBadge[item.riskLevel as keyof typeof riskBadge] || riskBadge.medium}`}>
                {item.riskLevel}
              </span>
            </div>
            <p className="text-xs text-muted-foreground mt-1">
              {new Date(item.timestamp).toLocaleDateString()}
            </p>
          </button>
        ))}
      </div>
    </div>
  );
};

export default HistoryPanel;
