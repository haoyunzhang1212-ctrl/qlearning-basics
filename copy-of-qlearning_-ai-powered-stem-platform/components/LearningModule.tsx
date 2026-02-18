
import React, { useState, useEffect } from 'react';
import { LearningModule, LearningStep } from '../types';
import Simulation from './Simulation';
import Quiz from './Quiz';

interface LearningModuleProps {
  module: LearningModule;
  onComplete: (xp: number) => void;
  onBack: () => void;
}

const LearningModuleView: React.FC<LearningModuleProps> = ({ module, onComplete, onBack }) => {
  const [currentStep, setCurrentStep] = useState(0);
  const [isFinalQuiz, setIsFinalQuiz] = useState(false);
  const [revealedSteps, setRevealedSteps] = useState<number[]>([0]);
  
  const [selectedCheckpointOption, setSelectedCheckpointOption] = useState<number | null>(null);
  const [isCheckpointAnswered, setIsCheckpointAnswered] = useState(false);

  const steps = module?.steps || [];
  
  useEffect(() => {
    setSelectedCheckpointOption(null);
    setIsCheckpointAnswered(false);
  }, [currentStep]);

  const handleNext = () => {
    if (currentStep < steps.length - 1) {
      const next = currentStep + 1;
      setCurrentStep(next);
      if (!revealedSteps.includes(next)) {
        setRevealedSteps([...revealedSteps, next]);
      }
    } else {
      setIsFinalQuiz(true);
    }
  };

  const handleCheckpointSelect = (index: number) => {
    if (isCheckpointAnswered) return;
    setSelectedCheckpointOption(index);
    setIsCheckpointAnswered(true);
  };

  const currentStepData = steps[currentStep];

  if (!currentStepData && !isFinalQuiz) {
      return (
          <div className="flex items-center justify-center min-h-[50vh]">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
          </div>
      );
  }

  // Final Quiz View - Full width centered layout, no simulation sidebar
  if (isFinalQuiz) {
    return (
      <div className="max-w-3xl mx-auto py-12 px-4 animate-in fade-in slide-in-from-bottom-4 duration-500">
        <button 
          onClick={() => setIsFinalQuiz(false)} 
          className="mb-8 flex items-center gap-2 text-sm font-bold text-slate-400 hover:text-primary transition-colors"
        >
          <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="m15 18-6-6 6-6"/></svg>
          Back to Lessons
        </button>
        <Quiz 
          questions={module?.finalQuiz || []} 
          onComplete={() => onComplete(250)} 
        />
      </div>
    );
  }

  // Lesson View - 2 Column Layout
  return (
    <div className="max-w-6xl mx-auto min-h-[80vh] flex flex-col md:flex-row gap-12 py-12 px-4 animate-in fade-in duration-300">
      {/* Simulation Side */}
      <div className="md:w-1/2 md:sticky md:top-24 h-fit">
        <div className="space-y-6">
          <Simulation 
            type={currentStepData.simulationType} 
            config={currentStepData.simulationConfig}
            stepIndex={currentStep}
          />
          {currentStepData.interactionHint && (
            <div className="flex items-center gap-3 p-4 bg-secondary/5 border border-secondary/10 rounded-2xl text-secondary text-sm font-medium">
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M15 14l-2 2-2-2"/><path d="M12 11v5"/><circle cx="12" cy="12" r="10"/></svg>
              {currentStepData.interactionHint}
            </div>
          )}
        </div>
      </div>

      {/* Content Side */}
      <div className="md:w-1/2 flex flex-col">
        <div className="space-y-12">
          <div className="flex items-center gap-4 text-xs font-black text-slate-400 uppercase tracking-widest">
              <button onClick={onBack} className="hover:text-primary transition-colors">Path</button>
              <span>/</span>
              <span className="text-primary truncate">{module.title}</span>
          </div>

          <div className="space-y-6">
            <h1 className="text-3xl font-black text-slate-900 leading-tight">
              Step {currentStep + 1} of {steps.length}
            </h1>
            
            <div className="prose prose-slate prose-lg text-slate-700 leading-relaxed font-serif">
              {currentStepData.text}
            </div>

            {currentStepData.checkpoint && (
              <div className="p-6 bg-slate-50 rounded-3xl border border-slate-100 transition-all duration-500">
                 <h5 className="text-xs font-black text-slate-400 uppercase tracking-widest mb-4">Quick Check</h5>
                 <p className="font-bold text-slate-800 mb-4">{currentStepData.checkpoint.question}</p>
                 <div className="space-y-2">
                   {(currentStepData.checkpoint.options || []).map((opt, i) => {
                     const isCorrect = i === currentStepData.checkpoint?.correctAnswer;
                     const isSelected = selectedCheckpointOption === i;
                     
                     let buttonStyle = "border-slate-200 hover:border-primary hover:bg-white";
                     if (isCheckpointAnswered) {
                       if (isCorrect) buttonStyle = "border-success bg-success/5 text-success-700 shadow-sm";
                       else if (isSelected) buttonStyle = "border-error bg-error/5 text-error-700";
                       else buttonStyle = "border-slate-100 opacity-50 grayscale";
                     } else if (isSelected) {
                       buttonStyle = "border-primary bg-primary/5";
                     }

                     return (
                       <button 
                          key={i} 
                          disabled={isCheckpointAnswered}
                          onClick={() => handleCheckpointSelect(i)}
                          className={`w-full text-left p-4 rounded-xl border transition-all text-sm font-medium flex items-center justify-between ${buttonStyle}`}
                       >
                         {opt}
                         {isCheckpointAnswered && isCorrect && (
                           <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className="text-success"><polyline points="20 6 9 17 4 12"></polyline></svg>
                         )}
                       </button>
                     );
                   })}
                 </div>
                 
                 {isCheckpointAnswered && (
                   <div className="mt-4 p-4 rounded-xl bg-white/50 text-xs text-slate-600 border border-slate-100 animate-in fade-in slide-in-from-top-2">
                      <span className="font-black uppercase tracking-tighter text-slate-400 mr-2">Explanation:</span>
                      {currentStepData.checkpoint.explanation}
                   </div>
                 )}
              </div>
            )}
          </div>

          <div className="pt-8 flex items-center justify-between sticky bottom-0 bg-slate-50/80 backdrop-blur py-4 z-10">
            <div className="flex gap-1.5">
              {steps.map((_, i) => (
                <div key={i} className={`h-1.5 rounded-full transition-all duration-500 ${i === currentStep ? 'w-8 bg-primary' : 'w-2 bg-slate-200'}`}></div>
              ))}
            </div>
            <button 
              onClick={handleNext}
              disabled={currentStepData.checkpoint && !isCheckpointAnswered}
              className={`px-8 py-3 rounded-2xl font-bold shadow-xl transition-all flex items-center gap-2 ${
                currentStepData.checkpoint && !isCheckpointAnswered 
                ? 'bg-slate-200 text-slate-400 cursor-not-allowed shadow-none' 
                : 'bg-primary text-white shadow-primary/20 hover:scale-105 active:scale-95'
              }`}
            >
              {currentStep < steps.length - 1 ? 'Continue' : 'Start Final Quiz'}
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14"></path><path d="m12 5 7 7-7 7"></path></svg>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LearningModuleView;
