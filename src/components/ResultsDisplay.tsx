import { motion } from 'framer-motion';
import { AssessmentResult } from '@/lib/quiz-data';
import { Shield, ShieldAlert, ShieldCheck, RotateCcw } from 'lucide-react';
import { Button } from '@/components/ui/button';

type Props = {
  result: AssessmentResult;
  onRestart: () => void;
};

const riskConfig = {
  low: {
    label: 'Low Risk',
    description: 'This internship appears to be legitimate and well-structured. You can proceed with confidence!',
    icon: ShieldCheck,
    colorClass: 'text-risk-low',
    bgClass: 'bg-risk-low/10',
    borderClass: 'border-risk-low/30',
    glowStyle: '0 0 40px hsl(120 100% 45% / 0.3)',
  },
  medium: {
    label: 'Medium Risk',
    description: 'There are some yellow flags. We recommend doing more research before committing.',
    icon: Shield,
    colorClass: 'text-risk-medium',
    bgClass: 'bg-risk-medium/10',
    borderClass: 'border-risk-medium/30',
    glowStyle: '0 0 40px hsl(38 100% 50% / 0.3)',
  },
  high: {
    label: 'High Risk',
    description: 'This internship shows significant red flags. We strongly advise caution — consider avoiding it.',
    icon: ShieldAlert,
    colorClass: 'text-risk-high',
    bgClass: 'bg-risk-high/10',
    borderClass: 'border-risk-high/30',
    glowStyle: '0 0 40px hsl(0 85% 40% / 0.3)',
  },
};

const ResultsDisplay = ({ result, onRestart }: Props) => {
  const config = riskConfig[result.riskLevel];
  const Icon = config.icon;

  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-4 py-12 bg-grid">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-2xl"
      >
        {/* Main Score Card */}
        <div
          className={`rounded-xl border ${config.borderClass} ${config.bgClass} p-8 text-center mb-8`}
          style={{ boxShadow: config.glowStyle }}
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2, type: 'spring', stiffness: 200 }}
          >
            <Icon className={`w-20 h-20 mx-auto mb-4 ${config.colorClass}`} />
          </motion.div>

          <h1 className={`text-4xl font-heading font-bold mb-2 ${config.colorClass}`}>
            {config.label}
          </h1>
          <p className="text-muted-foreground font-body mb-6 max-w-md mx-auto">
            {config.description}
          </p>

          {/* Score Circle */}
          <div className="relative w-32 h-32 mx-auto mb-4">
            <svg className="w-full h-full -rotate-90" viewBox="0 0 120 120">
              <circle cx="60" cy="60" r="52" fill="none" stroke="hsl(var(--border))" strokeWidth="8" />
              <motion.circle
                cx="60" cy="60" r="52" fill="none"
                stroke="currentColor"
                strokeWidth="8"
                strokeLinecap="round"
                strokeDasharray={`${2 * Math.PI * 52}`}
                initial={{ strokeDashoffset: 2 * Math.PI * 52 }}
                animate={{ strokeDashoffset: 2 * Math.PI * 52 * (1 - result.percentage / 100) }}
                transition={{ duration: 1.2, ease: 'easeOut', delay: 0.3 }}
                className={config.colorClass}
              />
            </svg>
            <div className="absolute inset-0 flex items-center justify-center">
              <motion.span
                className={`text-3xl font-heading font-bold ${config.colorClass}`}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.8 }}
              >
                {result.percentage}%
              </motion.span>
            </div>
          </div>
          <p className="text-sm text-muted-foreground">Safety Score</p>
        </div>

        {/* Category Breakdown */}
        <div className="rounded-xl border border-border bg-card p-6 mb-8">
          <h2 className="text-lg font-heading font-semibold text-foreground mb-6">
            Category Breakdown
          </h2>
          <div className="space-y-5">
            {result.categoryScores.map((cat, i) => (
              <motion.div
                key={cat.category}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.4 + i * 0.1 }}
              >
                <div className="flex items-center justify-between mb-1.5">
                  <span className="text-sm font-body text-foreground">
                    {cat.icon} {cat.category}
                  </span>
                  <span className={`text-sm font-heading font-semibold ${
                    cat.percentage >= 80 ? 'text-risk-low' :
                    cat.percentage >= 50 ? 'text-risk-medium' : 'text-risk-high'
                  }`}>
                    {cat.percentage}%
                  </span>
                </div>
                <div className="h-2 w-full rounded-full bg-secondary overflow-hidden">
                  <motion.div
                    className={`h-full rounded-full ${
                      cat.percentage >= 80 ? 'bg-risk-low' :
                      cat.percentage >= 50 ? 'bg-risk-medium' : 'bg-risk-high'
                    }`}
                    initial={{ width: 0 }}
                    animate={{ width: `${cat.percentage}%` }}
                    transition={{ duration: 0.8, delay: 0.5 + i * 0.1 }}
                  />
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        <Button
          onClick={onRestart}
          variant="outline"
          className="w-full border-primary/30 text-primary hover:bg-primary/10"
        >
          <RotateCcw className="w-4 h-4 mr-2" />
          Assess Another Internship
        </Button>
      </motion.div>
    </div>
  );
};

export default ResultsDisplay;
