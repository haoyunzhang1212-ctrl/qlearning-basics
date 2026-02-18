
import React, { useState, useEffect, useRef } from 'react';

interface SimulationProps {
  type: 'physics' | 'math' | 'cs' | 'biology' | 'chemistry';
  config: any;
  stepIndex: number;
}

const Simulation: React.FC<SimulationProps> = ({ type, config, stepIndex }) => {
  const [state, setState] = useState<any>(config?.initialValues || { active: false, count: 0, scale: 1 });
  const [time, setTime] = useState(0);
  const requestRef = useRef<number>(0);

  useEffect(() => {
    const animate = () => {
      setTime(prev => prev + 0.05);
      requestRef.current = requestAnimationFrame(animate);
    };
    requestRef.current = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(requestRef.current);
  }, []);

  const handleInteraction = (action: string) => {
    setState((prev: any) => {
      if (action === 'toggle') return { ...prev, active: !prev.active };
      if (action === 'add') return { ...prev, count: prev.count + 1 };
      if (action === 'reset') return { ...prev, count: 0 };
      return prev;
    });
  };

  const renderPhysics = () => {
    const isActive = state.active;
    const offset = isActive ? Math.sin(time) * 40 : 0;
    
    return (
      <svg className="w-full h-64 bg-slate-900 rounded-2xl cursor-pointer" viewBox="0 0 400 200" onClick={() => handleInteraction('toggle')}>
        <defs>
          <filter id="glow">
            <feGaussianBlur stdDeviation="2.5" result="coloredBlur"/>
            <feMerge>
              <feMergeNode in="coloredBlur"/><feMergeNode in="SourceGraphic"/>
            </feMerge>
          </filter>
        </defs>
        <line x1="100" y1="100" x2="300" y2="100" stroke="#334155" strokeWidth="2" strokeDasharray="5,5" />
        <circle cx={200 + offset} cy="100" r="20" fill={isActive ? "#06B6D4" : "#1E3A8A"} filter={isActive ? "url(#glow)" : ""} className="transition-all duration-500" />
        <text x="200" y="160" textAnchor="middle" className="fill-slate-500 text-[10px] font-mono uppercase tracking-widest">
          {isActive ? "System in Motion" : "Click to Apply Force"}
        </text>
      </svg>
    );
  };

  const renderMath = () => {
    const points = [];
    const amplitude = 40 + (state.count * 10);
    for (let i = 0; i < 400; i += 2) {
      const x = i;
      const y = 100 + Math.sin(i * 0.05 + time) * amplitude;
      points.push(`${x},${y}`);
    }
    return (
      <svg className="w-full h-64 bg-slate-900 rounded-2xl cursor-pointer" viewBox="0 0 400 200" onClick={() => handleInteraction('add')}>
        <polyline points={points.join(' ')} fill="none" stroke="#F97316" strokeWidth="3" strokeLinecap="round" />
        <text x="200" y="180" textAnchor="middle" className="fill-slate-500 text-[10px] font-mono">
          Click to Increase Amplitude: {state.count}
        </text>
      </svg>
    );
  };

  const renderBiology = () => {
    const count = Math.min(state.count + 1, 8);
    return (
      <div className="w-full h-64 bg-slate-900 rounded-2xl p-8 flex flex-wrap items-center justify-center gap-4 cursor-pointer" onClick={() => handleInteraction('add')}>
        {Array.from({ length: count }).map((_, i) => (
          <div 
            key={i} 
            className="w-12 h-12 rounded-full bg-emerald-500/20 border-2 border-emerald-400 flex items-center justify-center animate-pulse shadow-[0_0_15px_rgba(52,211,153,0.3)]"
            style={{ transform: `scale(${1 + Math.sin(time + i) * 0.1})` }}
          >
            <div className="w-4 h-4 rounded-full bg-emerald-400" />
          </div>
        ))}
        <div className="absolute bottom-4 text-[10px] text-slate-500 font-mono uppercase">Click to trigger Cell Division</div>
      </div>
    );
  };

  return (
    <div className="relative group">
      <div className="absolute -inset-1 bg-gradient-to-r from-primary/20 to-secondary/20 rounded-[2rem] blur opacity-25 group-hover:opacity-100 transition duration-1000 group-hover:duration-200"></div>
      <div className="relative bg-white p-2 rounded-[2rem] border border-slate-100 shadow-xl overflow-hidden">
        {type === 'physics' && renderPhysics()}
        {type === 'math' && renderMath()}
        {type === 'biology' && renderBiology()}
        {(type === 'cs' || type === 'chemistry') && (
           <div className="h-64 bg-slate-900 flex items-center justify-center text-slate-500 font-mono text-xs">
              [ Interactive {type} model for Step {stepIndex + 1} ]
           </div>
        )}
      </div>
    </div>
  );
};

export default Simulation;
