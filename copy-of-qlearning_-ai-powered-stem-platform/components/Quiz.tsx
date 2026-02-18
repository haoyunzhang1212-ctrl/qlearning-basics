
import React, { useState } from 'react';
import { QuizQuestion } from '../types';

interface QuizProps {
  questions: QuizQuestion[];
  onComplete: () => void;
}

const Quiz: React.FC<QuizProps> = ({ questions = [], onComplete }) => {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [score, setScore] = useState(0);
  const [isFinished, setIsFinished] = useState(false);

  const handleCheck = () => {
    if (selectedOption === null || !questions[currentIdx]) return;
    
    setIsAnswered(true);
    if (selectedOption === questions[currentIdx].correctAnswer) {
      setScore(score + 1);
    }
  };

  const handleNext = () => {
    if (currentIdx < questions.length - 1) {
      setCurrentIdx(currentIdx + 1);
      setSelectedOption(null);
      setIsAnswered(false);
    } else {
      setIsFinished(true);
    }
  };

  if (isFinished || questions.length === 0) {
    return (
      <div className="max-w-xl mx-auto py-20 text-center">
        <div className="w-24 h-24 bg-success/20 text-success rounded-full flex items-center justify-center mx-auto mb-8">
            <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline></svg>
        </div>
        <h2 className="text-4xl font-extrabold text-slate-800 mb-2">
            {questions.length === 0 ? "Module Ready!" : "Module Mastery!"}
        </h2>
        <p className="text-xl text-slate-500 mb-8">
            {questions.length === 0 ? "You've completed the learning steps." : `You scored ${score} out of ${questions.length} correct.`}
        </p>
        <div className="bg-slate-50 rounded-2xl p-6 mb-10 inline-block border border-slate-100">
            <span className="text-sm font-bold uppercase tracking-widest text-slate-400 block mb-1">XP Earned</span>
            <span className="text-4xl font-black text-primary">+150 XP</span>
        </div>
        <div>
            <button 
                onClick={onComplete}
                className="bg-primary text-white px-12 py-4 rounded-2xl font-bold text-lg hover:bg-primary/90 shadow-xl shadow-primary/20 transition-all active:scale-95"
            >
                Continue Path
            </button>
        </div>
      </div>
    );
  }

  const q = questions[currentIdx];
  if (!q) return null;

  return (
    <div className="max-w-2xl mx-auto py-12">
      <div className="mb-12">
        <div className="flex justify-between items-center mb-4">
            <span className="text-xs font-bold uppercase tracking-widest text-secondary bg-secondary/10 px-3 py-1 rounded-full">Practice Exercise</span>
            <span className="text-sm font-mono text-slate-400 font-bold">{currentIdx + 1} / {questions.length}</span>
        </div>
        <div className="w-full h-1.5 bg-slate-100 rounded-full overflow-hidden">
            <div className="h-full bg-secondary transition-all" style={{ width: `${((currentIdx + 1) / questions.length) * 100}%` }}></div>
        </div>
      </div>

      <h3 className="text-2xl font-bold text-slate-800 mb-8 leading-tight">{q.question}</h3>

      <div className="space-y-4 mb-10">
        {(q.options || []).map((opt, i) => (
          <button
            key={i}
            disabled={isAnswered}
            onClick={() => setSelectedOption(i)}
            className={`w-full p-6 text-left border-2 rounded-2xl transition-all flex items-center gap-4 ${
              selectedOption === i 
                ? isAnswered 
                    ? i === q.correctAnswer ? 'border-success bg-success/5' : 'border-error bg-error/5'
                    : 'border-primary bg-primary/5'
                : isAnswered && i === q.correctAnswer
                    ? 'border-success bg-success/5'
                    : 'border-slate-200 hover:border-slate-300'
            }`}
          >
            <div className={`w-8 h-8 rounded-full border-2 flex items-center justify-center font-bold text-sm shrink-0 transition-colors ${
                selectedOption === i 
                ? isAnswered 
                    ? i === q.correctAnswer ? 'bg-success border-success text-white' : 'bg-error border-error text-white'
                    : 'bg-primary border-primary text-white'
                : isAnswered && i === q.correctAnswer
                    ? 'bg-success border-success text-white'
                    : 'border-slate-200 text-slate-400'
            }`}>
                {String.fromCharCode(65 + i)}
            </div>
            <span className={`text-lg font-semibold ${selectedOption === i ? 'text-slate-900' : 'text-slate-600'}`}>{opt}</span>
            
            {isAnswered && i === q.correctAnswer && (
                <svg className="ml-auto text-success" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
            )}
          </button>
        ))}
      </div>

      {isAnswered && (
        <div className={`p-6 rounded-2xl mb-10 border ${selectedOption === q.correctAnswer ? 'bg-success/5 border-success/20' : 'bg-slate-50 border-slate-200'}`}>
            <h4 className={`font-bold mb-2 flex items-center gap-2 ${selectedOption === q.correctAnswer ? 'text-success' : 'text-slate-700'}`}>
                {selectedOption === q.correctAnswer ? (
                    <><svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline></svg> Excellent!</>
                ) : (
                    <><svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="16" x2="12" y2="12"></line><line x1="12" y1="8" x2="12.01" y2="8"></line></svg> Learning Opportunity</>
                )}
            </h4>
            <p className="text-slate-600 leading-relaxed">{q.explanation}</p>
        </div>
      )}

      <div className="flex justify-end">
        {!isAnswered ? (
            <button 
                onClick={handleCheck}
                disabled={selectedOption === null}
                className={`px-10 py-4 rounded-2xl font-bold text-lg shadow-xl transition-all active:scale-95 ${selectedOption === null ? 'bg-slate-200 text-slate-400 cursor-not-allowed' : 'bg-primary text-white shadow-primary/20 hover:bg-primary/90'}`}
            >
                Check Answer
            </button>
        ) : (
            <button 
                onClick={handleNext}
                className="px-10 py-4 bg-secondary text-white rounded-2xl font-bold text-lg shadow-xl shadow-secondary/20 hover:bg-secondary/90 transition-all active:scale-95 flex items-center gap-2"
            >
                {currentIdx < questions.length - 1 ? 'Next Question' : 'Finish Module'}
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14"></path><path d="m12 5 7 7-7 7"></path></svg>
            </button>
        )}
      </div>
    </div>
  );
};

export default Quiz;
