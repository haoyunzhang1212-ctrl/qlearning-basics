
import React, { useState } from 'react';

interface LandingProps {
  onStart: (query: string) => void;
}

const Landing: React.FC<LandingProps> = ({ onStart }) => {
  const [query, setQuery] = useState('');
  
  const suggestedTopics = [
    { title: "Quantum Entanglement", color: "bg-blue-100 text-blue-700" },
    { title: "Big O Notation", color: "bg-cyan-100 text-cyan-700" },
    { title: "CRISPR Gene Editing", color: "bg-orange-100 text-orange-700" },
    { title: "Neural Networks", color: "bg-purple-100 text-purple-700" },
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) onStart(query);
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-[70vh] text-center max-w-3xl mx-auto py-12">
      <div className="mb-6 p-3 bg-secondary/10 rounded-2xl">
        <span className="text-secondary font-bold text-sm tracking-widest uppercase">AI-Powered STEM Platform</span>
      </div>
      
      <h1 className="text-5xl md:text-6xl font-extrabold text-primary mb-6 leading-tight">
        What do you want to <br/><span className="text-secondary underline decoration-secondary/30">understand</span> today?
      </h1>
      
      <p className="text-lg text-slate-600 mb-10 max-w-2xl">
        Generate personalized, interactive learning paths for any complex STEM topic. 
        Go from curious to expert in minutes, not hours.
      </p>

      <form onSubmit={handleSubmit} className="w-full relative group">
        <input 
          type="text" 
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="e.g. How do airplanes fly? or Explain special relativity"
          className="w-full p-6 pr-20 bg-white border-2 border-slate-200 rounded-3xl text-xl shadow-xl focus:outline-none focus:border-secondary transition-all"
        />
        <button 
          type="submit"
          className="absolute right-4 top-1/2 -translate-y-1/2 p-3 bg-primary text-white rounded-2xl hover:bg-primary/90 transition-transform active:scale-95 shadow-lg group-hover:scale-105"
        >
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>
        </button>
      </form>

      <div className="mt-12 w-full">
        <p className="text-sm font-medium text-slate-400 uppercase tracking-widest mb-4">Popular Explorations</p>
        <div className="flex flex-wrap justify-center gap-3">
          {suggestedTopics.map(topic => (
            <button 
              key={topic.title}
              onClick={() => onStart(topic.title)}
              className={`px-5 py-2.5 rounded-full font-semibold transition-all hover:scale-105 active:scale-95 ${topic.color}`}
            >
              {topic.title}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Landing;
