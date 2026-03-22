import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Shield, ShieldAlert, ShieldCheck, RotateCcw, AlertTriangle, ChevronDown, ChevronUp, Bot, Zap } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { FullAnalysisResult } from '@/lib/agents/types';

type Props = {
  result: FullAnalysisResult;
  onRestart: () => void;
};

const riskConfig = {
  low: {
    label: 'Low Risk',
    description: 'This internship appears to be legitimate. You can proceed with reasonable confidence!',
    icon: ShieldCheck,
    colorClass: 'text-risk-low',
    bgClass: 'bg-risk-low/10',
    borderClass: 'border-risk-low/30',
    glowStyle: '0 0 40px hsl(120 100% 45% / 0.3)',
  },
  medium: {
    label: 'Medium Risk',
    description: 'Some yellow flags detected. We recommend doing more research before committing.',
    icon: Shield,
    colorClass: 'text-risk-medium',
    bgClass: 'bg-risk-medium/10',
    borderClass: 'border-risk-medium/30',
    glowStyle: '0 0 40px hsl(38 100% 50% / 0.3)',
  },
  high: {
    label: 'High Risk',
    description: 'Significant red flags detected. This internship shows signs of being a scam — proceed with extreme caution.',
    icon: ShieldAlert,
    colorClass: 'text-risk-high',
    bgClass: 'bg-risk-high/10',
    borderClass: 'border-risk-high/30',
    glowStyle: '0 0 40px hsl(0 85% 40% / 0.3)',
  },
};

const AnalysisResults = ({ result, onRestart }: Props) => {
  const config = riskConfig[result.riskLevel];
  const Icon = config.icon;
  const [showAgents, setShowAgents] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 2200);
    return () => clearTimeout(timer);
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center px-4 bg-grid">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-center"
        >
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
            className="mx-auto mb-6"
          >
            <Bot className="w-16 h-16 text-primary" />
          </motion.div>
          <h2 className="text-2xl font-heading font-semibold text-foreground mb-3">
            Analyzing with AI Agents…
          </h2>
          <div className="space-y-3 max-w-sm mx-auto">
            {['Urgency & Manipulation', 'Company Reputation', 'Financial Risk', 'Legitimacy & Hiring'].map((name, i) => (
              <motion.div
                key={name}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.4 }}
                className="flex items-center gap-3 text-sm text-muted-foreground font-body"
              >
                <motion.div
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ delay: i * 0.4 + 0.2, duration: 0.5 }}
                >
                  <Zap className="w-4 h-4 text-primary" />
                </motion.div>
                <span>{name} Agent</span>
                <motion.span
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: i * 0.4 + 0.6 }}
                  className="text-primary ml-auto"
                >
                  ✓
                </motion.span>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    );
  }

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
          className={`rounded-xl border ${config.borderClass} ${config.bgClass} p-8 text-center mb-6`}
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
                animate={{ strokeDashoffset: 2 * Math.PI * 52 * (1 - result.finalScore / 100) }}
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
                {result.finalScore}
              </motion.span>
            </div>
          </div>
          <p className="text-sm text-muted-foreground">
            Risk Score — Confidence: <span className="text-primary font-medium">{result.confidence}</span>
            {result.debugLog.weightingMode && (
              <span className="block mt-1 text-xs text-muted-foreground/70">
                ({result.debugLog.weightingMode})
              </span>
            )}
          </p>
          {result.documentMessage && (
            <p className="text-xs text-muted-foreground/70 mt-2 italic">{result.documentMessage}</p>
          )}
        </div>

        {/* Detected Flags */}
        {result.allFlags.length > 0 && (
          <div className="rounded-xl border border-border bg-card p-6 mb-6">
            <h2 className="text-lg font-heading font-semibold text-foreground mb-4 flex items-center gap-2">
              <AlertTriangle className="w-5 h-5 text-risk-medium" />
              Detected Risk Flags
            </h2>
            <div className="space-y-2">
              {result.allFlags.map((flag, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.3 + i * 0.08 }}
                  className="flex items-start gap-3 p-3 rounded-lg bg-secondary/50"
                >
                  <span className="text-risk-high mt-0.5">•</span>
                  <span className="text-sm font-body text-foreground">{flag}</span>
                </motion.div>
              ))}
            </div>
          </div>
        )}

        {/* Agent Breakdown Toggle */}
        <button
          onClick={() => setShowAgents(!showAgents)}
          className="w-full rounded-xl border border-border bg-card p-4 mb-6 flex items-center justify-between hover:bg-secondary/30 transition-colors"
        >
          <span className="text-sm font-heading font-semibold text-foreground flex items-center gap-2">
            <Bot className="w-4 h-4 text-primary" />
            Agent-wise Breakdown
          </span>
          {showAgents ? (
            <ChevronUp className="w-4 h-4 text-muted-foreground" />
          ) : (
            <ChevronDown className="w-4 h-4 text-muted-foreground" />
          )}
        </button>

        {showAgents && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            className="rounded-xl border border-border bg-card p-6 mb-6"
          >
            <div className="space-y-6">
              {result.agents.map((agent, i) => {
                const agentColor = agent.score >= 75 ? 'text-risk-high' : agent.score >= 50 ? 'text-risk-medium' : 'text-risk-low';
                const barColor = agent.score >= 75 ? 'bg-risk-high' : agent.score >= 50 ? 'bg-risk-medium' : 'bg-risk-low';
                return (
                  <motion.div
                    key={agent.name}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.1 }}
                  >
                    <div className="flex items-center justify-between mb-1.5">
                      <span className="text-sm font-body text-foreground">
                        {agent.icon} {agent.name}
                      </span>
                      <span className={`text-sm font-heading font-semibold ${agentColor}`}>
                        {agent.score}/100
                      </span>
                    </div>
                    <div className="h-2 w-full rounded-full bg-secondary overflow-hidden mb-2">
                      <motion.div
                        className={`h-full rounded-full ${barColor}`}
                        initial={{ width: 0 }}
                        animate={{ width: `${agent.score}%` }}
                        transition={{ duration: 0.8, delay: 0.2 + i * 0.1 }}
                      />
                    </div>
                    {agent.flags.length > 0 && (
                      <div className="pl-4 space-y-1">
                        {agent.flags.map((flag, fi) => (
                          <p key={fi} className="text-xs text-muted-foreground">→ {flag}</p>
                        ))}
                      </div>
                    )}
                  </motion.div>
                );
              })}
            </div>
          </motion.div>
        )}

        <Button
          onClick={onRestart}
          variant="outline"
          className="w-full border-primary/30 text-primary hover:bg-primary/10"
        >
          <RotateCcw className="w-4 h-4 mr-2" />
          Analyze Another Internship
        </Button>
      </motion.div>
    </div>
  );
};

export default AnalysisResults;
