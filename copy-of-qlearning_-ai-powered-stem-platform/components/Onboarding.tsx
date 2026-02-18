
import React, { useState, useEffect } from 'react';
import { generateLearningPath } from '../services/geminiService';
import { LearningPath } from '../types';

interface OnboardingProps {
  query: string;
  onComplete: (path: LearningPath) => void;
}

const STEM_FACTS = [
  "Did you know? Light travels 186,000 miles per second.",
  "Mathematics is the only universal language.",
  "Quantum particles can exist in two places at once.",
  "Your brain generates enough electricity to power a lightbulb.",
  "There are more trees on Earth than stars in the Milky Way."
];

const LOADING_MESSAGES = [
  "Analyzing concept prerequisites...",
  "Structuring interactive segments...",
  "Calibrating physics engine...",
  "Fine-tuning visual simulations...",
  "Ready in a flash!"
];

const Onboarding: React.FC<OnboardingProps> = ({ query, onComplete }) => {
  const [step, setStep] = useState(0);
  const [background, setBackground] = useState('');
  const [loading, setLoading] = useState(false);
  const [progress, setProgress] = useState(0);
  const [factIndex, setFactIndex] = useState(0);
  const [messageIndex, setMessageIndex] = useState(0);

  useEffect(() => {
    if (loading) {
      const factInterval = setInterval(() => {
        setFactIndex(prev => (prev + 1) % STEM_FACTS.length);
      }, 3500);
      const msgInterval = setInterval(() => {
        setMessageIndex(prev => (prev + 1) % LOADING_MESSAGES.length);
      }, 2000);
      return () => {
        clearInterval(factInterval);
        clearInterval(msgInterval);
      };
    }
  }, [loading]);

  const handleSelect = (val: string) => {
    setBackground(prev => prev + " " + val);
    if (step < questions.length - 1) {
      setStep(step + 1);
    } else {
      handleFinalize();
    }
  };

  const handleFinalize = async () => {
    setLoading(true);
    // Faster initial visual progress to give a sense of speed
    const interval = setInterval(() => {
      setProgress(p => {
        if (p < 80) return p + 4; // Fast start
        if (p < 98) return p + 0.5; // Slow down as we wait for API
        return p;
      });
    }, 100);

    try {
      const path = await generateLearningPath(query, background);
      clearInterval(interval);
      setProgress(100);
      setTimeout(() => onComplete(path), 400);
    } catch (error) {
      console.error(error);
      setLoading(false);
      clearInterval(interval);
      alert("Something went wrong. Let's try again!");
    }
  };

  const questions = [
    {
      id: 'prior',
      text: `How much do you already know about ${query}?`,
      options: [
        { label: "Nothing at all", value: "beginner" },
        { label: "I've heard the basics", value: "intermediate" },
        { label: "I'm quite familiar", value: "advanced" }
      ]
    },
    {
      id: 'math',
      text: "What's your math comfort level?",
      options: [
        { label: "Analogies only", value: "math-low" },
        { label: "Equations are fine", value: "math-medium" },
        { label: "Rigorous proofs", value: "math-high" }
      ]
    }
  ];

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] text-center max-w-lg mx-auto px-6">
        <div className="w-20 h-20 mb-10 relative">
           <div className="absolute inset-0 border-[6px] border-primary/10 rounded-full"></div>
           <div className="absolute inset-0 border-[6px] border-primary rounded-full border-t-transparent animate-spin"></div>
           <div className="absolute inset-0 flex items-center justify-center font-black text-primary text-sm">
             {Math.round(progress)}%
           </div>
        </div>

        <h2 className="text-2xl font-black text-slate-800 mb-2 animate-pulse">
            {LOADING_MESSAGES[messageIndex]}
        </h2>
        <div className="h-16 flex items-center justify-center">
            <p className="text-slate-500 italic text-sm transition-all duration-500">
                {STEM_FACTS[factIndex]}
            </p>
        </div>
        
        <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden mt-8 shadow-inner">
            <div className="h-full bg-primary transition-all duration-300 ease-out" style={{ width: `${progress}%` }}></div>
        </div>
        
        <div className="mt-12 flex items-center gap-2 px-4 py-2 bg-slate-50 border border-slate-100 rounded-full animate-bounce">
            <div className="w-2 h-2 bg-success rounded-full"></div>
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Flash Engine Active</span>
        </div>
      </div>
    );
  }

  const currentQ = questions[step];

  return (
    <div className="max-w-xl mx-auto py-12 px-4">
      <div className="flex justify-between items-center mb-12">
        <h2 className="text-slate-400 font-bold text-sm uppercase tracking-widest">Personalization • Step {step + 1}/2</h2>
        <div className="flex gap-1">
            <div className={`w-8 h-1.5 rounded-full ${step >= 0 ? 'bg-primary' : 'bg-slate-200'}`}></div>
            <div className={`w-8 h-1.5 rounded-full ${step >= 1 ? 'bg-primary' : 'bg-slate-200'}`}></div>
        </div>
      </div>

      <h1 className="text-4xl font-black text-slate-900 mb-10 leading-tight">
        {currentQ.text}
      </h1>

      <div className="space-y-4">
        {currentQ.options.map(opt => (
          <button
            key={opt.value}
            onClick={() => handleSelect(opt.value)}
            className="w-full p-6 text-left border-2 border-slate-100 rounded-3xl hover:border-primary hover:bg-primary/5 transition-all group flex justify-between items-center bg-white shadow-sm hover:shadow-md"
          >
            <span className="text-lg font-bold text-slate-700 group-hover:text-primary">{opt.label}</span>
            <div className="w-8 h-8 rounded-full border-2 border-slate-200 flex items-center justify-center group-hover:border-primary transition-colors bg-white">
                <div className="w-3 h-3 bg-primary rounded-full opacity-0 group-hover:opacity-100 transition-opacity"></div>
            </div>
          </button>
        ))}
      </div>

      <button 
        onClick={() => handleFinalize()} 
        className="mt-8 text-slate-400 hover:text-slate-600 font-bold text-xs uppercase tracking-widest transition-colors block w-full text-center"
      >
        Skip to Quick Path
      </button>
    </div>
  );
};

export default Onboarding;
