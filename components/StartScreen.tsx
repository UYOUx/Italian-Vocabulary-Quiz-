
import React from 'react';

interface StartScreenProps {
  onStart: () => void;
  error: string | null;
}

const StartScreen: React.FC<StartScreenProps> = ({ onStart, error }) => (
  <div className="flex flex-col items-center">
    <p className="text-lg text-slate-300 mb-8 max-w-md">
      Ready to test your Italian? Click the button below to start a 10-question quiz.
    </p>
    <button
      onClick={onStart}
      className="bg-sky-600 hover:bg-sky-500 text-white font-bold text-xl py-4 px-10 rounded-lg transition-transform transform hover:scale-105"
    >
      Start Quiz
    </button>
    {error && <p className="text-red-400 mt-4">{error}</p>}
  </div>
);

export default StartScreen;
