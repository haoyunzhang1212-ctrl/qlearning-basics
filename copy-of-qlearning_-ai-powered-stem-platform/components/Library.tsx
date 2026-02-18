
import React from 'react';
import { UserProfile } from '../types';

interface LibraryProps {
  user: UserProfile;
  onSelectTopic: (topic: string) => void;
}

const Library: React.FC<LibraryProps> = ({ user, onSelectTopic }) => {
  return (
    <div className="py-8 max-w-4xl mx-auto">
      <div className="flex justify-between items-end mb-10">
        <div>
          <h1 className="text-4xl font-black text-slate-900 mb-2">My Library</h1>
          <p className="text-slate-500">Pick up where you left off or explore previous concepts.</p>
        </div>
        <div className="flex gap-2">
            <div className="px-4 py-2 bg-white border border-slate-200 rounded-xl text-sm font-bold text-slate-600 flex items-center gap-2">
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="m19 21-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16z"/></svg>
                {user.history.length} Saved
            </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {user.history.map((topic, idx) => (
          <div 
            key={idx}
            onClick={() => onSelectTopic(topic)}
            className="group bg-white border border-slate-200 p-6 rounded-[2rem] shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all cursor-pointer relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-24 h-24 bg-primary/5 rounded-bl-[4rem] -mr-4 -mt-4 group-hover:bg-primary/10 transition-colors"></div>
            
            <div className="flex items-center gap-3 mb-4">
               <div className="w-10 h-10 rounded-xl bg-slate-100 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-all">
                  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1-2.5-2.5Z"/><path d="M8 7h6"/><path d="M8 11h8"/></svg>
               </div>
               <span className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400">Path #{idx + 1}</span>
            </div>

            <h3 className="text-xl font-bold text-slate-800 mb-2 group-hover:text-primary transition-colors">{topic}</h3>
            <p className="text-slate-500 text-sm mb-6 line-clamp-2">Explore the fundamental principles and interactive visual models of {topic.toLowerCase()}.</p>
            
            <div className="flex items-center justify-between pt-4 border-t border-slate-50">
                <div className="flex -space-x-2">
                    {[1, 2, 3].map(i => (
                        <div key={i} className="w-6 h-6 rounded-full bg-slate-200 border-2 border-white"></div>
                    ))}
                </div>
                <button className="text-primary font-bold text-sm flex items-center gap-1 group-hover:gap-2 transition-all">
                    Resume Learning
                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
                </button>
            </div>
          </div>
        ))}

        {user.history.length === 0 && (
           <div className="col-span-full py-20 bg-slate-50 border-2 border-dashed border-slate-200 rounded-[3rem] text-center">
              <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-4 text-slate-400">
                <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1-2.5-2.5Z"/></svg>
              </div>
              <h3 className="text-lg font-bold text-slate-700">Your library is empty</h3>
              <p className="text-slate-500">Generate your first learning path to see it here.</p>
           </div>
        )}
      </div>
    </div>
  );
};

export default Library;
