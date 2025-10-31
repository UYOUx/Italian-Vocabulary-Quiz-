
import React, { useState, useCallback, useMemo } from 'react';
import { QuizQuestion } from './types';
import { generateQuizQuestions, generateAudio } from './services/geminiService';
import { playAudio } from './utils/audio';
import Quiz from './components/Quiz';
import StartScreen from './components/StartScreen';
import ResultsScreen from './components/ResultsScreen';
import { Loader, Volume2, XCircle, CheckCircle } from 'lucide-react';

type GameState = 'start' | 'loading-quiz' | 'quiz' | 'finished';

export default function App() {
  const [gameState, setGameState] = useState<GameState>('start');
  const [quizData, setQuizData] = useState<QuizQuestion[]>([]);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [showResult, setShowResult] = useState(false);
  const [score, setScore] = useState(0);
  const [error, setError] = useState<string | null>(null);
  const [isAudioLoading, setIsAudioLoading] = useState(false);

  const currentQuestion = useMemo(() => quizData[currentQuestionIndex], [quizData, currentQuestionIndex]);

  const startQuiz = useCallback(async () => {
    setGameState('loading-quiz');
    setError(null);
    try {
      const questions = await generateQuizQuestions();
      setQuizData(questions);
      setCurrentQuestionIndex(0);
      setScore(0);
      setSelectedAnswer(null);
      setShowResult(false);
      setGameState('quiz');
    } catch (err) {
      setError('Failed to generate the quiz. Please try again.');
      setGameState('start');
    }
  }, []);

  const playPronunciation = useCallback(async (text: string) => {
    setIsAudioLoading(true);
    try {
      const audioBase64 = await generateAudio(text);
      await playAudio(audioBase64);
    } catch (err) {
      console.error('Failed to play audio:', err);
      setError('Could not play pronunciation.');
    } finally {
      setIsAudioLoading(false);
    }
  }, []);

  const handleAnswerSelect = useCallback((answer: string) => {
    if (showResult) return;

    setSelectedAnswer(answer);
    setShowResult(true);
    if (answer === currentQuestion.correctItalianWord) {
      setScore(prev => prev + 1);
    }
    playPronunciation(currentQuestion.correctItalianWord);
  }, [showResult, currentQuestion, playPronunciation]);

  const handleNextQuestion = () => {
    if (currentQuestionIndex < quizData.length - 1) {
      setCurrentQuestionIndex(prev => prev + 1);
      setSelectedAnswer(null);
      setShowResult(false);
      setError(null);
    } else {
      setGameState('finished');
    }
  };

  const restartQuiz = () => {
    setGameState('start');
    setQuizData([]);
  };

  const renderContent = () => {
    switch (gameState) {
      case 'start':
        return <StartScreen onStart={startQuiz} error={error} />;
      case 'loading-quiz':
        return (
          <div className="flex flex-col items-center justify-center h-full">
            <Loader className="animate-spin h-12 w-12 text-sky-400 mb-4" />
            <p className="text-lg text-slate-300">Generating your quiz...</p>
          </div>
        );
      case 'quiz':
        return (
          <Quiz
            question={currentQuestion}
            questionNumber={currentQuestionIndex + 1}
            totalQuestions={quizData.length}
            selectedAnswer={selectedAnswer}
            showResult={showResult}
            isAudioLoading={isAudioLoading}
            onAnswerSelect={handleAnswerSelect}
            onNextQuestion={handleNextQuestion}
          />
        );
      case 'finished':
        return <ResultsScreen score={score} totalQuestions={quizData.length} onRestart={restartQuiz} />;
      default:
        return null;
    }
  };

  return (
    <main className="min-h-screen bg-slate-900 flex flex-col items-center justify-center p-4 font-sans">
      <div className="w-full max-w-2xl mx-auto">
        <div className="bg-slate-800 border border-slate-700 rounded-2xl shadow-2xl p-6 md:p-10 text-center">
          <h1 className="text-3xl md:text-4xl font-bold text-sky-400 mb-2">Italian Vocabulary Quiz</h1>
          <p className="text-slate-400 mb-8">Test your knowledge from English to Italian</p>
          {renderContent()}
        </div>
      </div>
    </main>
  );
}
