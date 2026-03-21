import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { questions } from '@/lib/quiz-data';
import { ChevronRight, ChevronLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';

type Props = {
  onComplete: (answers: Record<string, string>) => void;
};

const QuizStepper = ({ onComplete }: Props) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});

  const question = questions[currentIndex];
  const progress = ((currentIndex + 1) / questions.length) * 100;
  const isAnswered = !!answers[question.id];
  const isLast = currentIndex === questions.length - 1;

  const handleSelect = (value: string) => {
    setAnswers(prev => ({ ...prev, [question.id]: value }));
  };

  const handleNext = () => {
    if (isLast) {
      onComplete(answers);
    } else {
      setCurrentIndex(prev => prev + 1);
    }
  };

  const handleBack = () => {
    if (currentIndex > 0) setCurrentIndex(prev => prev - 1);
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-4 py-8 bg-grid">
      {/* Progress */}
      <div className="w-full max-w-2xl mb-8">
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm text-muted-foreground font-body">
            Question {currentIndex + 1} of {questions.length}
          </span>
          <span className="text-sm font-medium text-primary font-heading">
            {question.category}
          </span>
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

      {/* Question Card */}
      <AnimatePresence mode="wait">
        <motion.div
          key={question.id}
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -40 }}
          transition={{ duration: 0.3 }}
          className="w-full max-w-2xl"
        >
          <div className="rounded-xl border border-border bg-card p-8">
            <div className="text-4xl mb-4">{question.categoryIcon}</div>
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
      </AnimatePresence>

      {/* Navigation */}
      <div className="flex gap-4 mt-8 w-full max-w-2xl">
        <Button
          variant="outline"
          onClick={handleBack}
          disabled={currentIndex === 0}
          className="flex-1"
        >
          <ChevronLeft className="w-4 h-4 mr-1" />
          Back
        </Button>
        <Button
          onClick={handleNext}
          disabled={!isAnswered}
          className="flex-1 bg-primary text-primary-foreground hover:bg-primary/90"
        >
          {isLast ? 'See Results' : 'Next'}
          {!isLast && <ChevronRight className="w-4 h-4 ml-1" />}
        </Button>
      </div>
    </div>
  );
};

export default QuizStepper;
