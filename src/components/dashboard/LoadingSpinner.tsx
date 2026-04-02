import { motion } from 'framer-motion';
import { Bot, Zap } from 'lucide-react';

const agents = ['Urgency & Manipulation', 'Company Reputation', 'Financial Risk', 'Legitimacy & Hiring'];

const LoadingSpinner = () => (
  <div className="rounded-xl border border-border bg-card p-8 text-center">
    <motion.div
      animate={{ rotate: 360 }}
      transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
      className="mx-auto mb-6 w-fit"
    >
      <Bot className="w-12 h-12 text-primary" />
    </motion.div>
    <h2 className="text-xl font-heading font-semibold text-foreground mb-4">
      Analyzing with AI Agents…
    </h2>
    <div className="space-y-3 max-w-sm mx-auto">
      {agents.map((name, i) => (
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
  </div>
);

export default LoadingSpinner;
