
import React from 'react';
import { LearningPath, LearningModule, UserProfile } from '../types';

interface DashboardProps {
  path: LearningPath;
  onSelectModule: (m: LearningModule) => void;
  user: UserProfile;
}

const Dashboard: React.FC<DashboardProps> = ({ path, onSelectModule, user }) => {
  const modules = path?.modules || [];

  return (
    <div className="py-6">
      <div className="mb-10">
        <h1 className="text-3xl font-extrabold text-primary mb-2">Learning: {path?.topic || 'Curriculum'}</h1>
        <p className="text-slate-500">Master this topic through {modules.length} interactive modules.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
        <div className="md:col-span-3 space-y-6">
          {modules.map((module, idx) => (
            <div 
              key={module.id || idx} 
              className={`relative group bg-white border border-slate-200 rounded-2xl p-6 shadow-sm hover:shadow-md transition-all cursor-pointer flex gap-6 items-start ${user.completedModules.includes(module.id) ? 'bg-slate-50 opacity-80' : ''}`}
              onClick={() => onSelectModule(module)}
            >
              <div className={`w-12 h-12 rounded-xl flex items-center justify-center font-bold text-xl shrink-0 ${user.completedModules.includes(module.id) ? 'bg-success text-white' : 'bg-primary/10 text-primary'}`}>
                {user.completedModules.includes(module.id) ? (
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
                ) : idx + 1}
              </div>

              <div className="flex-1">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="text-xl font-bold text-slate-800 group-hover:text-primary transition-colors">{module.title || 'Untitled Module'}</h3>
                  <span className="text-sm font-medium text-slate-400 px-3 py-1 bg-slate-50 rounded-full border border-slate-100 whitespace-nowrap">{module.duration || '10 min'}</span>
                </div>
                <p className="text-slate-600 line-clamp-2 mb-4">{(module.content || '').substring(0, 150)}...</p>
                
                <div className="flex gap-2">
                    <span className="text-xs font-bold uppercase tracking-wider text-secondary px-2 py-1 bg-secondary/10 rounded-md">Interactive Sim</span>
                    <span className="text-xs font-bold uppercase tracking-wider text-accent px-2 py-1 bg-accent/10 rounded-md">Quiz Included</span>
                </div>
              </div>

              <div className="self-center opacity-0 group-hover:opacity-100 transition-opacity">
                <div className="p-3 bg-secondary text-white rounded-xl shadow-lg shadow-secondary/20">
                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14"></path><path d="m12 5 7 7-7 7"></path></svg>
                </div>
              </div>
            </div>
          ))}
          {modules.length === 0 && (
            <div className="text-center py-20 bg-white rounded-3xl border border-dashed border-slate-200">
               <p className="text-slate-400">No modules generated for this path yet.</p>
            </div>
          )}
        </div>

        <div className="space-y-6">
            <div className="bg-gradient-to-br from-primary to-primary/80 rounded-2xl p-6 text-white shadow-xl">
                <div className="flex items-center justify-between mb-4">
                    <h4 className="font-bold text-lg">My Progress</h4>
                    <span className="bg-white/20 px-2 py-0.5 rounded text-xs">Level {user.level}</span>
                </div>
                <div className="text-4xl font-extrabold mb-1">{user.xp} XP</div>
                <div className="w-full h-2 bg-white/20 rounded-full mb-6 overflow-hidden">
                    <div className="h-full bg-secondary" style={{ width: `${(user.xp % 500) / 5}%` }}></div>
                </div>
                <div className="flex justify-between text-sm opacity-80">
                    <span>{500 - (user.xp % 500)} XP to Next Level</span>
                    <span>{user.completedModules.length}/{modules.length} Modules</span>
                </div>
            </div>

            <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">
                <h4 className="font-bold text-slate-800 mb-4 flex items-center gap-2">
                    <span className="text-accent">🔥</span> Learning Streak
                </h4>
                <div className="text-2xl font-bold text-slate-900 mb-2">{user.streak} Days</div>
                <div className="grid grid-cols-7 gap-1">
                    {[1, 1, 1, 1, 1, 0, 0].map((active, i) => (
                        <div key={i} className={`h-8 rounded ${active ? 'bg-accent' : 'bg-slate-100'}`}></div>
                    ))}
                </div>
                <p className="text-xs text-slate-500 mt-3">Learn today to keep the streak alive!</p>
            </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
