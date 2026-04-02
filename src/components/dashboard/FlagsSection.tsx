import { motion } from 'framer-motion';
import { AlertTriangle, CheckCircle, Lightbulb } from 'lucide-react';
import { ApiAnalysisResult } from '@/lib/api';

type Props = { result: ApiAnalysisResult };

const FlagsSection = ({ result }: Props) => {
  const redFlags = result.flags?.red_flags ?? [];
  const greenFlags = result.flags?.green_flags ?? [];
  const recommendations = result.recommendations ?? [];

  return (
    <div className="space-y-4">
      {/* Red Flags */}
      {redFlags.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="rounded-xl border border-risk-high/30 bg-risk-high/5 p-6"
        >
          <h3 className="text-lg font-heading font-semibold text-risk-high mb-3 flex items-center gap-2">
            <AlertTriangle className="w-5 h-5" />
            Red Flags ({redFlags.length})
          </h3>
          <div className="space-y-2">
            {redFlags.map((flag, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -15 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.4 + i * 0.05 }}
                className="flex items-start gap-2 text-sm text-foreground font-body p-2 rounded-lg bg-risk-high/5"
              >
                <span className="text-risk-high mt-0.5">•</span>
                <span>{flag}</span>
              </motion.div>
            ))}
          </div>
        </motion.div>
      )}

      {/* Green Flags */}
      {greenFlags.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="rounded-xl border border-risk-low/30 bg-risk-low/5 p-6"
        >
          <h3 className="text-lg font-heading font-semibold text-risk-low mb-3 flex items-center gap-2">
            <CheckCircle className="w-5 h-5" />
            Green Flags ({greenFlags.length})
          </h3>
          <div className="space-y-2">
            {greenFlags.map((flag, i) => (
              <div key={i} className="flex items-start gap-2 text-sm text-foreground font-body p-2 rounded-lg bg-risk-low/5">
                <span className="text-risk-low mt-0.5">✓</span>
                <span>{flag}</span>
              </div>
            ))}
          </div>
        </motion.div>
      )}

      {/* Recommendations */}
      {recommendations.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="rounded-xl border border-primary/30 bg-primary/5 p-6"
        >
          <h3 className="text-lg font-heading font-semibold text-primary mb-3 flex items-center gap-2">
            <Lightbulb className="w-5 h-5" />
            Recommendations
          </h3>
          <ul className="space-y-2">
            {recommendations.map((rec, i) => (
              <li key={i} className="text-sm text-muted-foreground font-body flex items-start gap-2">
                <span className="text-primary mt-0.5">→</span>
                <span>{rec}</span>
              </li>
            ))}
          </ul>
        </motion.div>
      )}
    </div>
  );
};

export default FlagsSection;
