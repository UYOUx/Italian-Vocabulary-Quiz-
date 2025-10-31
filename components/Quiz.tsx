
import React from 'react';
import { QuizQuestion } from '../types';
import { Loader, Volume2, CheckCircle, XCircle } from 'lucide-react';

interface QuizProps {
  question: QuizQuestion;
  questionNumber: number;
  totalQuestions: number;
  selectedAnswer: string | null;
  showResult: boolean;
  isAudioLoading: boolean;
  onAnswerSelect: (answer: string) => void;
  onNextQuestion: () => void;
}

const Quiz: React.FC<QuizProps> = ({
  question,
  questionNumber,
  totalQuestions,
  selectedAnswer,
  showResult,
  isAudioLoading,
  onAnswerSelect,
  onNextQuestion,
}) => {
  const getButtonClass = (option: string) => {
    if (!showResult) {
      return 'bg-slate-700 hover:bg-sky-600';
    }
    if (option === question.correctItalianWord) {
      return 'bg-green-600';
    }
    if (option === selectedAnswer) {
      return 'bg-red-600';
    }
    return 'bg-slate-700 opacity-50';
  };

  return (
    <div className="flex flex-col items-center w-full">
      <div className="w-full mb-6">
        <p className="text-slate-400">
          Question {questionNumber} of {totalQuestions}
        </p>
      </div>
      <p className="text-slate-300 text-lg mb-2">Translate this word into Italian:</p>
      <h2 className="text-4xl md:text-5xl font-bold mb-8 capitalize">{question.englishWord}</h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 w-full mb-8">
        {question.options.map((option) => (
          <button
            key={option}
            onClick={() => onAnswerSelect(option)}
            disabled={showResult}
            className={`w-full p-4 rounded-lg text-lg font-semibold transition-all duration-300 transform disabled:cursor-not-allowed ${getButtonClass(
              option
            )}`}
          >
            {option}
          </button>
        ))}
      </div>

      {showResult && (
        <div className="flex flex-col items-center w-full animate-fade-in">
          <div className="w-full text-center bg-slate-700/50 p-4 rounded-lg mb-6">
            <h3 className="text-xl font-bold mb-2 flex items-center justify-center gap-2">
              Correct Answer: {question.correctItalianWord}
              {isAudioLoading ? (
                <Loader className="animate-spin h-5 w-5" />
              ) : (
                <Volume2 className="h-5 w-5" />
              )}
            </h3>
            {selectedAnswer === question.correctItalianWord ? (
              <p className="text-green-400 flex items-center justify-center gap-2"><CheckCircle size={20} /> You got it right!</p>
            ) : (
              <p className="text-red-400 flex items-center justify-center gap-2"><XCircle size={20} /> Not quite. Keep practicing!</p>
            )}
          </div>
          <button
            onClick={onNextQuestion}
            className="w-full md:w-auto px-8 py-3 bg-sky-600 hover:bg-sky-500 rounded-lg font-bold text-lg transition-colors"
          >
            {questionNumber === totalQuestions ? 'Finish Quiz' : 'Next Question'}
          </button>
        </div>
      )}
    </div>
  );
};

export default Quiz;
