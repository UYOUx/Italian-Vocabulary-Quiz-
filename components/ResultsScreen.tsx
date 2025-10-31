
import React from 'react';

interface ResultsScreenProps {
  score: number;
  totalQuestions: number;
  onRestart: () => void;
}

const ResultsScreen: React.FC<ResultsScreenProps> = ({ score, totalQuestions, onRestart }) => {
  const percentage = Math.round((score / totalQuestions) * 100);
  let feedback = '';
  if (percentage >= 80) {
    feedback = "Eccellente! You're an Italian pro!";
  } else if (percentage >= 50) {
    feedback = 'Bravo! Good job, keep practicing!';
  } else {
    feedback = "Don't worry, practice makes perfect. Keep it up!";
  }

  return (
    <div className="flex flex-col items-center animate-fade-in">
      <h2 className="text-3xl font-bold mb-4">Quiz Complete!</h2>
      <p className="text-5xl font-bold mb-4">
        {score} / {totalQuestions}
      </p>
      <p className="text-2xl text-sky-300 mb-6">{feedback}</p>
      <button
        onClick={onRestart}
        className="bg-sky-600 hover:bg-sky-500 text-white font-bold text-xl py-4 px-10 rounded-lg transition-transform transform hover:scale-105"
      >
        Play Again
      </button>
    </div>
  );
};

export default ResultsScreen;
