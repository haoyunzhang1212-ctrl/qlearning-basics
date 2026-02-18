
import React, { useState, useEffect } from 'react';
import { AppState, UserProfile, LearningPath, LearningModule } from './types';
import Landing from './components/Landing';
import Onboarding from './components/Onboarding';
import Navigation from './components/Navigation';
import LearningModuleView from './components/LearningModule';
import KnowledgeGraph from './components/KnowledgeGraph';
import Dashboard from './components/Dashboard';
import Library from './components/Library';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<AppState>(AppState.LANDING);
  const [user, setUser] = useState<UserProfile>({
    xp: 1250,
    level: 8,
    streak: 12,
    completedModules: [],
    history: ['Quantum Mechanics', 'Neural Networks', 'Calculus Fundamentals']
  });
  
  const [path, setPath] = useState<LearningPath | null>(null);
  const [activeModule, setActiveModule] = useState<LearningModule | null>(null);

  const startOnboarding = (query: string) => {
    setUser(prev => {
        const newHistory = [query, ...prev.history.filter(h => h !== query)].slice(0, 10);
        return { ...prev, history: newHistory };
    });
    setCurrentView(AppState.ONBOARDING);
  };

  const completeOnboarding = (p: LearningPath) => {
    setPath(p);
    setCurrentView(AppState.DASHBOARD);
  };

  const selectModule = (m: LearningModule) => {
    setActiveModule(m);
    setCurrentView(AppState.LEARNING);
  };

  const addXP = (amount: number, moduleId?: string) => {
    setUser(prev => ({
        ...prev,
        xp: prev.xp + amount,
        level: Math.floor((prev.xp + amount) / 500) + 1,
        completedModules: moduleId ? [...new Set([...prev.completedModules, moduleId])] : prev.completedModules
    }));
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans">
      <Navigation 
        user={user} 
        onHome={() => setCurrentView(path ? AppState.DASHBOARD : AppState.LANDING)} 
        onExplore={() => setCurrentView(AppState.KNOWLEDGE_MAP)}
        onLibrary={() => setCurrentView(AppState.LIBRARY)}
      />
      
      <main className="flex-1 container mx-auto px-4 py-8 max-w-5xl">
        {currentView === AppState.LANDING && (
          <Landing onStart={startOnboarding} />
        )}
        
        {currentView === AppState.ONBOARDING && (
          <Onboarding 
            query={user.history[0]} 
            onComplete={completeOnboarding} 
          />
        )}
        
        {currentView === AppState.DASHBOARD && path && (
          <Dashboard 
            path={path} 
            onSelectModule={selectModule} 
            user={user}
          />
        )}
        
        {currentView === AppState.LEARNING && activeModule && (
          <LearningModuleView 
            module={activeModule} 
            onComplete={(xp) => {
                addXP(xp, activeModule.id);
                setCurrentView(AppState.DASHBOARD);
            }} 
            onBack={() => setCurrentView(AppState.DASHBOARD)}
          />
        )}

        {currentView === AppState.KNOWLEDGE_MAP && (
          <KnowledgeGraph onSelectTopic={startOnboarding} />
        )}

        {currentView === AppState.LIBRARY && (
          <Library 
            user={user} 
            onSelectTopic={startOnboarding} 
          />
        )}
      </main>

      <footer className="bg-white border-t border-slate-200 py-4 px-6 text-sm text-slate-500 flex justify-between items-center sticky bottom-0 z-40">
        <div className="flex items-center gap-4">
            <span className="flex items-center gap-1"><span className="text-accent font-bold">🔥</span> {user.streak} day streak</span>
            <span className="flex items-center gap-1"><span className="text-secondary font-bold">✨</span> Level {user.level}</span>
        </div>
        <div className="hidden sm:block">QLearning AI v1.2 • Flash Speed Active</div>
      </footer>
    </div>
  );
};

export default App;
