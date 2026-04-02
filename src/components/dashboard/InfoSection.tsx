import { motion } from 'framer-motion';
import { Building2 } from 'lucide-react';

type Props = {
  info: Record<string, string> | undefined;
};

const InfoSection = ({ info }: Props) => {
  if (!info || Object.keys(info).length === 0) return null;

  const entries = Object.entries(info).filter(([_, v]) => v && v !== 'N/A' && v !== 'Unknown');
  if (entries.length === 0) return null;

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.2 }}
      className="rounded-xl border border-border bg-card p-6"
    >
      <h3 className="text-lg font-heading font-semibold text-foreground mb-4 flex items-center gap-2">
        <Building2 className="w-5 h-5 text-primary" />
        Basic Information
      </h3>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {entries.map(([key, value]) => (
          <div key={key} className="p-3 rounded-lg bg-secondary/50">
            <p className="text-xs text-muted-foreground font-body capitalize">
              {key.replace(/_/g, ' ')}
            </p>
            <p className="text-sm text-foreground font-body font-medium">{value}</p>
          </div>
        ))}
      </div>
    </motion.div>
  );
};

export default InfoSection;
