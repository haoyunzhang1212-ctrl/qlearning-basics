
import React from 'react';
import { UserProfile } from '../types';

interface NavigationProps {
  user: UserProfile;
  onHome: () => void;
  onExplore: () => void;
  onLibrary: () => void;
}

const Navigation: React.FC<NavigationProps> = ({ user, onHome, onExplore, onLibrary }) => {
  return (
    <nav className="bg-white border-b border-slate-200 sticky top-0 z-50">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <div 
          className="flex items-center gap-2 cursor-pointer" 
          onClick={onHome}
        >
          <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center text-white font-bold italic">Q</div>
          <span className="text-xl font-bold tracking-tight text-primary">QLearning</span>
        </div>

        <div className="hidden md:flex items-center gap-8 text-slate-600 font-medium">
          <button onClick={onHome} className="hover:text-primary transition-colors">Path</button>
          <button onClick={onExplore} className="hover:text-primary transition-colors">Knowledge Map</button>
          <button onClick={onLibrary} className="hover:text-primary transition-colors">Library</button>
        </div>

        <div className="flex items-center gap-4">
          <div className="flex flex-col items-end">
            <span className="text-sm font-bold text-slate-800">{user.xp} XP</span>
            <div className="w-24 h-1.5 bg-slate-100 rounded-full overflow-hidden">
                <div className="h-full bg-secondary" style={{ width: `${(user.xp % 500) / 5}%` }}></div>
            </div>
          </div>
          <div className="w-10 h-10 bg-slate-200 rounded-full border-2 border-white shadow-sm overflow-hidden flex items-center justify-center text-slate-400">
             <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navigation;
