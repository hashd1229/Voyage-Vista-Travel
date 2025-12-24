import React, { useState, useEffect } from 'react';

export default function ScrollProgress() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const updateProgress = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const scrollPercent = (scrollTop / docHeight) * 100;
      setProgress(Math.min(scrollPercent, 100));
    };

    window.addEventListener('scroll', updateProgress);
    updateProgress();
    
    return () => window.removeEventListener('scroll', updateProgress);
  }, []);

  return (
    <div className="fixed top-0 left-0 w-full h-1 z-[100] bg-black/20">
      {/* Progress bar */}
      <div
        className="h-full transition-all duration-150 ease-out relative overflow-hidden"
        style={{ width: `${progress}%` }}
      >
        {/* Gradient background */}
        <div className="absolute inset-0 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500" />
        
        {/* Animated shine effect */}
        <div 
          className="absolute inset-0 bg-gradient-to-r from-transparent via-white/40 to-transparent"
          style={{
            animation: 'shine 2s ease-in-out infinite',
            transform: 'skewX(-20deg)',
          }}
        />
        
        {/* Glow effect */}
        <div 
          className="absolute right-0 top-0 w-20 h-full"
          style={{
            background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.4))',
            filter: 'blur(4px)',
          }}
        />
      </div>
      
      {/* Progress indicator dot */}
      {progress > 0 && (
        <div
          className="absolute top-1/2 -translate-y-1/2 w-3 h-3 rounded-full bg-white shadow-lg shadow-purple-500/50 transition-all duration-150"
          style={{ left: `calc(${progress}% - 6px)` }}
        >
          <div className="absolute inset-0 rounded-full bg-white animate-ping opacity-50" />
        </div>
      )}
      
      <style>{`
        @keyframes shine {
          0% { transform: translateX(-200%) skewX(-20deg); }
          100% { transform: translateX(400%) skewX(-20deg); }
        }
      `}</style>
    </div>
  );
}
