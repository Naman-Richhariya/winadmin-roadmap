import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle, XCircle, ChevronRight, Trophy } from 'lucide-react';
import { Button } from '@/components/ui/button';
import type { QuizQuestion } from '@/data/types';

interface QuizComponentProps {
  questions: QuizQuestion[];
  onComplete: (score: number, passed: boolean) => void;
  passingScore?: number;
}

export default function QuizComponent({ questions, onComplete, passingScore = 70 }: QuizComponentProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<string | number | null>(null);
  const [showExplanation, setShowExplanation] = useState(false);
  const [answers, setAnswers] = useState<Array<{ correct: boolean }>>([]);
  const [finished, setFinished] = useState(false);

  const current = questions[currentIndex];
  const isLastQuestion = currentIndex === questions.length - 1;
  const isAnswered = selectedAnswer !== null;

  const isCorrect =
    selectedAnswer !== null &&
    (typeof current.correctAnswer === 'number'
      ? selectedAnswer === current.options?.[current.correctAnswer as number]
      : selectedAnswer === current.correctAnswer);

  function handleSelect(option: string) {
    if (isAnswered) return;
    setSelectedAnswer(option);
    setShowExplanation(true);
  }

  function handleNext() {
    setAnswers((prev) => [...prev, { correct: !!isCorrect }]);
    if (isLastQuestion) {
      const total = answers.length + 1;
      const correct = answers.filter((a) => a.correct).length + (isCorrect ? 1 : 0);
      const score = Math.round((correct / total) * 100);
      setFinished(true);
      onComplete(score, score >= passingScore);
    } else {
      setCurrentIndex((i) => i + 1);
      setSelectedAnswer(null);
      setShowExplanation(false);
    }
  }

  if (finished) {
    const correct = answers.filter((a) => a.correct).length;
    const total = questions.length;
    const score = Math.round((correct / total) * 100);
    const passed = score >= passingScore;

    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="flex flex-col items-center gap-6 py-8 text-center"
      >
        <div className={`w-24 h-24 rounded-full flex items-center justify-center ${passed ? 'bg-emerald-500/20 border-2 border-emerald-500' : 'bg-red-500/20 border-2 border-red-500'}`}>
          {passed
            ? <Trophy size={40} className="text-emerald-400" />
            : <XCircle size={40} className="text-red-400" />}
        </div>
        <div>
          <h3 className={`text-3xl font-bold ${passed ? 'text-emerald-400' : 'text-red-400'}`}>{score}%</h3>
          <p className="text-white/60 mt-1">{correct} of {total} correct</p>
          <p className={`font-semibold mt-2 ${passed ? 'text-emerald-300' : 'text-red-300'}`}>
            {passed ? '🎉 Quiz Passed! Badge unlocked.' : `Need ${passingScore}% to pass. Try again!`}
          </p>
        </div>
        {!passed && (
          <Button variant="outline" onClick={() => {
            setCurrentIndex(0);
            setSelectedAnswer(null);
            setShowExplanation(false);
            setAnswers([]);
            setFinished(false);
          }}>
            Retry Quiz
          </Button>
        )}
      </motion.div>
    );
  }

  const correctOption = typeof current.correctAnswer === 'number'
    ? current.options?.[current.correctAnswer as number]
    : current.correctAnswer;

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <span className="text-sm text-white/50 font-mono">Question {currentIndex + 1} / {questions.length}</span>
        <div className="flex gap-1">
          {questions.map((_, i) => (
            <div
              key={i}
              className={`h-1.5 w-6 rounded-full transition-colors ${
                i < answers.length
                  ? answers[i].correct ? 'bg-emerald-500' : 'bg-red-500'
                  : i === currentIndex
                  ? 'bg-blue-400'
                  : 'bg-white/10'
              }`}
            />
          ))}
        </div>
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={currentIndex}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          className="space-y-4"
        >
          <p className="text-white font-medium text-base leading-relaxed">{current.question}</p>

          <div className="space-y-2">
            {current.options?.map((option, i) => {
              const isSelected = selectedAnswer === option;
              const isCorrectOption = option === correctOption;

              let variantClass = 'border-white/10 bg-white/5 hover:bg-white/10 hover:border-white/20';
              if (isAnswered) {
                if (isCorrectOption) variantClass = 'border-emerald-500 bg-emerald-500/20';
                else if (isSelected && !isCorrectOption) variantClass = 'border-red-500 bg-red-500/20';
                else variantClass = 'border-white/5 bg-white/2 opacity-50';
              }

              return (
                <motion.button
                  key={i}
                  whileHover={!isAnswered ? { x: 4 } : {}}
                  onClick={() => handleSelect(option)}
                  disabled={isAnswered}
                  className={`w-full text-left px-4 py-3 rounded-lg border text-sm transition-all flex items-center justify-between gap-3 ${variantClass}`}
                >
                  <span className="text-white/90">{option}</span>
                  {isAnswered && isCorrectOption && <CheckCircle size={16} className="text-emerald-400 flex-shrink-0" />}
                  {isAnswered && isSelected && !isCorrectOption && <XCircle size={16} className="text-red-400 flex-shrink-0" />}
                </motion.button>
              );
            })}
          </div>
        </motion.div>
      </AnimatePresence>

      <AnimatePresence>
        {showExplanation && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className={`rounded-lg p-4 text-sm border-l-4 ${
              isCorrect ? 'bg-emerald-500/10 border-emerald-500' : 'bg-amber-500/10 border-amber-500'
            }`}
          >
            <p className={`font-semibold mb-1 ${isCorrect ? 'text-emerald-300' : 'text-amber-300'}`}>
              {isCorrect ? '✓ Correct!' : '✗ Not quite.'}
            </p>
            <p className="text-white/70">{current.explanation}</p>
          </motion.div>
        )}
      </AnimatePresence>

      {isAnswered && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
          <Button onClick={handleNext} className="w-full">
            {isLastQuestion ? 'See Results' : 'Next Question'}
            <ChevronRight size={16} />
          </Button>
        </motion.div>
      )}
    </div>
  );
}
