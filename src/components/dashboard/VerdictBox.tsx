import { motion } from 'framer-motion';
import { Scale, Search } from 'lucide-react';
import { ApiAnalysisResult } from '@/lib/api';

type Props = { result: ApiAnalysisResult };

const VerdictBox = ({ result }: Props) => {
  const verdict = result.verdict;
  const companySummary = result.company_research?.summary;

  if (!verdict && !companySummary) return null;

  return (
    <div className="space-y-4">
      {verdict && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.25 }}
          className="rounded-xl border border-border bg-card p-6"
        >
          <h3 className="text-lg font-heading font-semibold text-foreground mb-3 flex items-center gap-2">
            <Scale className="w-5 h-5 text-primary" />
            Verdict
          </h3>
          <p className="text-sm text-muted-foreground font-body leading-relaxed">{verdict}</p>
        </motion.div>
      )}

      {companySummary && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35 }}
          className="rounded-xl border border-border bg-card p-6"
        >
          <h3 className="text-lg font-heading font-semibold text-foreground mb-3 flex items-center gap-2">
            <Search className="w-5 h-5 text-primary" />
            Company Research
          </h3>
          <p className="text-sm text-muted-foreground font-body leading-relaxed">{companySummary}</p>
        </motion.div>
      )}
    </div>
  );
};

export default VerdictBox;
