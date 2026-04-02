import { useState, useRef } from 'react';
import { Bot, Upload, FileText, X, Send } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { extractTextFromFile } from '@/lib/text-extractor';

type Props = {
  onAnalyze: (text: string, type: 'text' | 'file') => void;
  loading: boolean;
};

const AnalysisInput = ({ onAnalyze, loading }: Props) => {
  const [text, setText] = useState('');
  const [file, setFile] = useState<File | null>(null);
  const fileRef = useRef<HTMLInputElement>(null);

  const handleSubmit = async () => {
    if (file) {
      try {
        const extracted = await extractTextFromFile(file);
        if (extracted && extracted.length > 10) {
          onAnalyze(extracted, 'file');
          return;
        }
      } catch {}
    }
    if (text.trim()) {
      onAnalyze(text.trim(), 'text');
    }
  };

  const canSubmit = !loading && (text.trim().length > 0 || file !== null);

  return (
    <div className="rounded-xl border border-border bg-card p-5">
      <h3 className="text-sm font-heading font-semibold text-foreground mb-3 flex items-center gap-2">
        <Bot className="w-4 h-4 text-primary" />
        Analyze Internship
      </h3>

      <textarea
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Paste the internship listing, job description, or offer letter text here..."
        className="w-full h-32 rounded-lg border border-border bg-secondary/30 p-3 text-sm text-foreground font-body placeholder:text-muted-foreground resize-none focus:outline-none focus:border-primary/50 transition-colors"
        disabled={loading}
      />

      {/* File Upload */}
      <input
        ref={fileRef}
        type="file"
        accept=".pdf,.txt,.md,text/*,application/pdf"
        onChange={(e) => e.target.files?.[0] && setFile(e.target.files[0])}
        className="hidden"
      />

      {!file ? (
        <button
          onClick={() => fileRef.current?.click()}
          className="w-full mt-3 border border-dashed border-border rounded-lg p-4 flex items-center justify-center gap-2 text-sm text-muted-foreground hover:border-primary/50 hover:text-foreground transition-colors"
          disabled={loading}
        >
          <Upload className="w-4 h-4" />
          Upload document (PDF, TXT)
        </button>
      ) : (
        <div className="mt-3 border border-primary/30 bg-primary/5 rounded-lg p-3 flex items-center gap-3">
          <FileText className="w-5 h-5 text-primary flex-shrink-0" />
          <div className="flex-1 min-w-0">
            <p className="text-sm text-foreground font-body truncate">{file.name}</p>
            <p className="text-xs text-muted-foreground">{(file.size / 1024).toFixed(1)} KB</p>
          </div>
          <button onClick={() => setFile(null)} className="text-muted-foreground hover:text-foreground">
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      <Button
        onClick={handleSubmit}
        disabled={!canSubmit}
        className="w-full mt-4 bg-primary text-primary-foreground hover:bg-primary/90 glow-primary font-heading"
      >
        {loading ? (
          <>
            <Bot className="w-4 h-4 mr-2 animate-spin" />
            Analyzing…
          </>
        ) : (
          <>
            <Send className="w-4 h-4 mr-2" />
            Analyze Risk
          </>
        )}
      </Button>
    </div>
  );
};

export default AnalysisInput;
