import { motion } from 'framer-motion';
import { Shield, ShieldAlert, ShieldCheck } from 'lucide-react';
import { ApiAnalysisResult } from '@/lib/api';

const riskConfig = {
  low: {
    label: 'Low Risk',
    icon: ShieldCheck,
    colorClass: 'text-risk-low',
    bgClass: 'bg-risk-low/10',
    borderClass: 'border-risk-low/30',
    glowStyle: '0 0 40px hsl(120 100% 45% / 0.3)',
  },
  medium: {
    label: 'Medium Risk',
    icon: Shield,
    colorClass: 'text-risk-medium',
    bgClass: 'bg-risk-medium/10',
    borderClass: 'border-risk-medium/30',
    glowStyle: '0 0 40px hsl(38 100% 50% / 0.3)',
  },
  high: {
    label: 'High Risk',
    icon: ShieldAlert,
    colorClass: 'text-risk-high',
    bgClass: 'bg-risk-high/10',
    borderClass: 'border-risk-high/30',
    glowStyle: '0 0 40px hsl(0 85% 40% / 0.3)',
  },
};

type Props = { result: ApiAnalysisResult };

const RiskResultCard = ({ result }: Props) => {
  const level = result.risk_assessment?.level || 'medium';
  const score = result.risk_assessment?.score ?? 50;
  const config = riskConfig[level];
  const Icon = config.icon;

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className={`rounded-xl border ${config.borderClass} ${config.bgClass} p-8 text-center`}
      style={{ boxShadow: config.glowStyle }}
    >
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: 0.2, type: 'spring', stiffness: 200 }}
      >
        <Icon className={`w-16 h-16 mx-auto mb-3 ${config.colorClass}`} />
      </motion.div>

      <h2 className={`text-3xl font-heading font-bold mb-4 ${config.colorClass}`}>
        {config.label}
      </h2>

      {/* Score Circle */}
      <div className="relative w-28 h-28 mx-auto mb-3">
        <svg className="w-full h-full -rotate-90" viewBox="0 0 120 120">
          <circle cx="60" cy="60" r="52" fill="none" stroke="hsl(var(--border))" strokeWidth="8" />
          <motion.circle
            cx="60" cy="60" r="52" fill="none"
            stroke="currentColor"
            strokeWidth="8"
            strokeLinecap="round"
            strokeDasharray={`${2 * Math.PI * 52}`}
            initial={{ strokeDashoffset: 2 * Math.PI * 52 }}
            animate={{ strokeDashoffset: 2 * Math.PI * 52 * (1 - score / 100) }}
            transition={{ duration: 1.2, ease: 'easeOut', delay: 0.3 }}
            className={config.colorClass}
          />
        </svg>
        <div className="absolute inset-0 flex items-center justify-center">
          <motion.span
            className={`text-2xl font-heading font-bold ${config.colorClass}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
          >
            {score}
          </motion.span>
        </div>
      </div>
      <p className="text-sm text-muted-foreground font-body">Risk Score</p>
    </motion.div>
  );
};

export default RiskResultCard;
