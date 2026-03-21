import { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronRight, ChevronLeft, Upload, FileText, X, Bot } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { extractTextFromFile } from '@/lib/text-extractor';

type QuestionDef = {
  id: string;
  question: string;
  description: string;
  icon: string;
  options: { label: string; value: string }[];
};

const QUESTIONS: QuestionDef[] = [
  {
    id: 'source',
    question: 'Where did you first come across this internship?',
    description: 'The source of discovery can indicate legitimacy.',
    icon: '🔍',
    options: [
      { label: 'College/University portal', value: 'college_portal' },
      { label: 'LinkedIn / Job site', value: 'linkedin_jobsite' },
      { label: 'Referral', value: 'referral' },
      { label: 'Instagram / Ads', value: 'instagram_ads' },
      { label: 'WhatsApp / Telegram / Unknown', value: 'whatsapp_telegram' },
    ],
  },
  {
    id: 'payment',
    question: 'Were you asked to pay any money at any stage?',
    description: '"Pay to work" is one of the biggest red flags.',
    icon: '💰',
    options: [
      { label: 'No', value: 'no' },
      { label: 'Yes (before selection)', value: 'yes_before' },
      { label: 'Yes (after selection)', value: 'yes_after' },
    ],
  },
  {
    id: 'communication',
    question: 'Where did most communication with the recruiter happen?',
    description: 'Legitimate companies use formal communication channels.',
    icon: '💬',
    options: [
      { label: 'Official email / LinkedIn', value: 'official' },
      { label: 'Mixed', value: 'mixed' },
      { label: 'WhatsApp / Telegram only', value: 'whatsapp_only' },
      { label: 'They avoided formal platforms', value: 'avoided_formal' },
    ],
  },
  {
    id: 'offer_letter',
    question: 'Did you receive an official offer letter?',
    description: 'A proper offer letter protects both parties.',
    icon: '📄',
    options: [
      { label: 'Yes', value: 'yes' },
      { label: 'No', value: 'no' },
      { label: 'Only informal message', value: 'informal' },
    ],
  },
  {
    id: 'stipend',
    question: 'How was the stipend or earning structure described?',
    description: 'Transparency about compensation matters.',
    icon: '💸',
    options: [
      { label: 'Fixed stipend clearly mentioned', value: 'fixed' },
      { label: 'Unpaid but clearly stated', value: 'unpaid_clear' },
      { label: 'Performance-based / commission', value: 'commission' },
      { label: 'Unrealistic earnings promised', value: 'unrealistic' },
    ],
  },
  {
    id: 'selection_process',
    question: 'Did you go through a proper selection process?',
    description: 'Real internships have structured hiring processes.',
    icon: '🎯',
    options: [
      { label: 'Yes (interview + evaluation)', value: 'proper' },
      { label: 'Basic questions only', value: 'basic_questions' },
      { label: 'No process (direct selection)', value: 'no_process' },
    ],
  },
];

type Props = {
  onComplete: (answers: Record<string, string>, extractedText: string) => void;
};

const AnalysisForm = ({ onComplete }: Props) => {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [file, setFile] = useState<File | null>(null);
  const [extracting, setExtracting] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const totalSteps = QUESTIONS.length + 1; // +1 for file upload step
  const isFileStep = step === QUESTIONS.length;
  const progress = ((step + 1) / totalSteps) * 100;

  const question = !isFileStep ? QUESTIONS[step] : null;
  const isAnswered = question ? !!answers[question.id] : true;

  const handleSelect = (value: string) => {
    if (question) {
      setAnswers(prev => ({ ...prev, [question.id]: value }));
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const f = e.target.files?.[0];
    if (f) setFile(f);
  };

  const handleNext = async () => {
    if (step < QUESTIONS.length) {
      setStep(prev => prev + 1);
    } else {
      // Final step — extract text and complete
      setExtracting(true);
      let text = '';
      if (file) {
        try {
          text = await extractTextFromFile(file);
        } catch {
          text = '';
        }
      }
      onComplete(answers, text);
    }
  };

  const handleBack = () => {
    if (step > 0) setStep(prev => prev - 1);
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-4 py-8 bg-grid">
      {/* Progress */}
      <div className="w-full max-w-2xl mb-8">
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm text-muted-foreground font-body">
            Step {step + 1} of {totalSteps}
          </span>
          {question && (
            <span className="text-sm font-medium text-primary font-heading">
              {question.icon} Question {step + 1}
            </span>
          )}
          {isFileStep && (
            <span className="text-sm font-medium text-accent font-heading">
              📎 Document Upload
            </span>
          )}
        </div>
        <div className="h-1.5 w-full rounded-full bg-secondary overflow-hidden">
          <motion.div
            className="h-full rounded-full bg-gradient-to-r from-primary to-accent"
            initial={{ width: 0 }}
            animate={{ width: `${progress}%` }}
            transition={{ duration: 0.4, ease: 'easeOut' }}
          />
        </div>
      </div>

      {/* Content */}
      <AnimatePresence mode="wait">
        {!isFileStep && question ? (
          <motion.div
            key={question.id}
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -40 }}
            transition={{ duration: 0.3 }}
            className="w-full max-w-2xl"
          >
            <div className="rounded-xl border border-border bg-card p-8">
              <div className="text-4xl mb-4">{question.icon}</div>
              <h2 className="text-2xl font-heading font-semibold text-foreground mb-2">
                {question.question}
              </h2>
              <p className="text-muted-foreground mb-8 font-body">
                {question.description}
              </p>
              <div className="space-y-3">
                {question.options.map(option => {
                  const isSelected = answers[question.id] === option.value;
                  return (
                    <button
                      key={option.value}
                      onClick={() => handleSelect(option.value)}
                      className={`w-full text-left p-4 rounded-lg border transition-all duration-200 font-body ${
                        isSelected
                          ? 'border-primary bg-primary/10 text-foreground glow-primary'
                          : 'border-border bg-secondary/50 text-muted-foreground hover:border-primary/50 hover:bg-secondary'
                      }`}
                    >
                      {option.label}
                    </button>
                  );
                })}
              </div>
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="file-upload"
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -40 }}
            transition={{ duration: 0.3 }}
            className="w-full max-w-2xl"
          >
            <div className="rounded-xl border border-border bg-card p-8">
              <div className="text-4xl mb-4">📎</div>
              <h2 className="text-2xl font-heading font-semibold text-foreground mb-2">
                Upload Internship Document
              </h2>
              <p className="text-muted-foreground mb-2 font-body">
                Upload the offer letter, internship description, or any related document for deeper AI analysis.
              </p>
              <p className="text-sm text-muted-foreground/70 mb-8 font-body">
                Supported formats: PDF, TXT. This step is optional but improves analysis accuracy.
              </p>

              <input
                ref={fileInputRef}
                type="file"
                accept=".pdf,.txt,.md,text/*,application/pdf"
                onChange={handleFileChange}
                className="hidden"
              />

              {!file ? (
                <button
                  onClick={() => fileInputRef.current?.click()}
                  className="w-full border-2 border-dashed border-border rounded-xl p-12 flex flex-col items-center gap-4 hover:border-primary/50 hover:bg-secondary/30 transition-all"
                >
                  <Upload className="w-12 h-12 text-muted-foreground" />
                  <span className="text-muted-foreground font-body">
                    Click to upload or drag & drop
                  </span>
                  <span className="text-xs text-muted-foreground/60">
                    PDF, TXT up to 10MB
                  </span>
                </button>
              ) : (
                <div className="border border-primary/30 bg-primary/5 rounded-xl p-6 flex items-center gap-4">
                  <FileText className="w-10 h-10 text-primary flex-shrink-0" />
                  <div className="flex-1 min-w-0">
                    <p className="text-foreground font-body font-medium truncate">{file.name}</p>
                    <p className="text-sm text-muted-foreground">
                      {(file.size / 1024).toFixed(1)} KB
                    </p>
                  </div>
                  <button
                    onClick={() => setFile(null)}
                    className="text-muted-foreground hover:text-foreground transition-colors"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Navigation */}
      <div className="flex gap-4 mt-8 w-full max-w-2xl">
        <Button
          variant="outline"
          onClick={handleBack}
          disabled={step === 0}
          className="flex-1"
        >
          <ChevronLeft className="w-4 h-4 mr-1" />
          Back
        </Button>
        <Button
          onClick={handleNext}
          disabled={!isFileStep && !isAnswered}
          className="flex-1 bg-primary text-primary-foreground hover:bg-primary/90"
        >
          {extracting ? (
            <>
              <Bot className="w-4 h-4 mr-1 animate-spin" />
              Analyzing...
            </>
          ) : isFileStep ? (
            <>
              <Bot className="w-4 h-4 mr-1" />
              Analyze Risk
            </>
          ) : (
            <>
              Next
              <ChevronRight className="w-4 h-4 ml-1" />
            </>
          )}
        </Button>
      </div>
    </div>
  );
};

export default AnalysisForm;
