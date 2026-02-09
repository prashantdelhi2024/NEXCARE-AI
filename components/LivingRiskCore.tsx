import React, { useEffect, useState } from 'react';

interface LivingRiskCoreProps {
  score: number; // 0-100
  status: 'idle' | 'analyzing' | 'complete';
  size?: 'sm' | 'lg';
}

const LivingRiskCore: React.FC<LivingRiskCoreProps> = ({ score, status, size = 'lg' }) => {
  const [color, setColor] = useState('bg-blue-500');
  const [shadowColor, setShadowColor] = useState('shadow-blue-500/50');
  const [pulseSpeed, setPulseSpeed] = useState('animate-heartbeat');

  // Morph visual state based on score and status
  useEffect(() => {
    if (status === 'idle') {
      setColor('bg-slate-600');
      setShadowColor('shadow-slate-500/30');
      setPulseSpeed('duration-[4000ms]');
      return;
    }

    if (status === 'analyzing') {
      setColor('bg-indigo-500');
      setShadowColor('shadow-indigo-500/50');
      setPulseSpeed('animate-bounce duration-[1000ms]'); // Erratic movement during thinking
      return;
    }

    // Status is complete, map score to color and speed
    if (score < 30) {
      setColor('bg-emerald-500');
      setShadowColor('shadow-emerald-500/50');
      setPulseSpeed('duration-[3000ms]'); // Slow, calm
    } else if (score < 60) {
      setColor('bg-amber-400');
      setShadowColor('shadow-amber-400/50');
      setPulseSpeed('duration-[1500ms]'); // Moderate
    } else {
      setColor('bg-rose-600');
      setShadowColor('shadow-rose-600/50');
      setPulseSpeed('duration-[800ms]'); // Fast, urgent
    }
  }, [score, status]);

  const containerSize = size === 'lg' ? 'w-64 h-64' : 'w-24 h-24';
  const coreSize = size === 'lg' ? 'w-48 h-48' : 'w-16 h-16';

  return (
    <div className={`relative flex items-center justify-center ${containerSize} transition-all duration-1000 ease-in-out`}>
      {/* Outer Glow / Uncertainty Field */}
      <div 
        className={`absolute inset-0 rounded-full blur-2xl opacity-40 transition-colors duration-1000 ${color.replace('bg-', 'bg-opacity-40 bg-')}`} 
      />
      
      {/* Middle Ring - Flowing Energy */}
      <div 
        className={`absolute inset-4 rounded-full border-2 border-dashed border-white/20 animate-flow-slow`}
      />

      {/* The Core Orb */}
      <div 
        className={`
          relative rounded-full 
          ${coreSize} 
          ${color} 
          ${shadowColor} shadow-[0_0_60px_rgba(0,0,0,0)]
          flex items-center justify-center
          text-white font-bold
          transition-all duration-1000
          animate-heartbeat
        `}
        style={{
            animationDuration: status === 'analyzing' ? '0.5s' : score > 60 ? '1s' : '3s'
        }}
      >
        <div className="text-center z-10">
            {status === 'analyzing' && (
                <span className="text-xs uppercase tracking-widest opacity-80 animate-pulse">Scanning</span>
            )}
            {status === 'complete' && (
                <div className="flex flex-col items-center">
                    <span className={`block font-light ${size === 'lg' ? 'text-sm' : 'text-[10px]'}`}>RISK INDEX</span>
                    <span className={`block leading-none ${size === 'lg' ? 'text-6xl' : 'text-xl'}`}>{score}</span>
                </div>
            )}
             {status === 'idle' && (
                <span className="text-xs uppercase tracking-widest opacity-60">Ready</span>
            )}
        </div>
        
        {/* Inner Glint */}
        <div className="absolute top-4 right-8 w-8 h-4 bg-white/20 rounded-full blur-md transform -rotate-45" />
      </div>
    </div>
  );
};

export default LivingRiskCore;