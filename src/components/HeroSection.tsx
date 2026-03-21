import { motion } from 'framer-motion';
import { Shield, ArrowRight, Bot, Cpu, FileSearch } from 'lucide-react';
import { Button } from '@/components/ui/button';

type Props = {
  onStart: () => void;
};

const HeroSection = ({ onStart }: Props) => {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-4 bg-grid relative overflow-hidden">
      {/* Glow effects */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full bg-primary/5 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 rounded-full bg-accent/5 blur-[120px] pointer-events-none" />

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-center max-w-3xl relative z-10"
      >
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.2, type: 'spring', stiffness: 200 }}
          className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-4 py-2 mb-8"
        >
          <Bot className="w-5 h-5 text-primary" />
          <span className="text-sm font-body text-primary">AI-Powered Scam Detection</span>
        </motion.div>

        <h1 className="text-5xl md:text-7xl font-heading font-bold mb-6 leading-tight">
          <span className="text-foreground">Intern</span>
          <span className="text-gradient">Sheld</span>
        </h1>

        <p className="text-lg md:text-xl text-muted-foreground font-body mb-4 max-w-xl mx-auto">
          AI-powered internship risk analyzer. Answer 6 questions, upload your offer letter, and let our multi-agent system detect scams.
        </p>

        <p className="text-sm text-muted-foreground/70 font-body mb-10">
          4 independent AI agents analyze urgency tactics, reputation, financial risks & legitimacy.
        </p>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
        >
          <Button
            onClick={onStart}
            size="lg"
            className="bg-primary text-primary-foreground hover:bg-primary/90 glow-primary font-heading text-base px-8 py-6"
          >
            Start Analysis
            <ArrowRight className="w-5 h-5 ml-2" />
          </Button>
        </motion.div>

        {/* Features */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.7 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-6 mt-16"
        >
          {[
            { icon: Shield, label: '4 AI Agents' },
            { icon: FileSearch, label: 'Document Analysis' },
            { icon: Cpu, label: 'Instant Results' },
          ].map(({ icon: FeatureIcon, label }) => (
            <div key={label} className="flex items-center gap-2 text-muted-foreground">
              <FeatureIcon className="w-4 h-4 text-primary" />
              <span className="text-sm font-body">{label}</span>
            </div>
          ))}
        </motion.div>
      </motion.div>
    </div>
  );
};

export default HeroSection;
