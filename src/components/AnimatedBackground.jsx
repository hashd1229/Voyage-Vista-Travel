import React from 'react';

export default function AnimatedBackground({ scrollY, isDark = true }) {
  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none">
      <div 
        className={`absolute w-96 h-96 rounded-full blur-3xl transition-colors duration-500 ${
          isDark ? 'bg-blue-500/20' : 'bg-blue-400/30'
        }`}
        style={{
          top: '10%',
          left: '5%',
          transform: `translate(${scrollY * 0.1}px, ${scrollY * 0.05}px)`
        }}
      />
      <div 
        className={`absolute w-96 h-96 rounded-full blur-3xl transition-colors duration-500 ${
          isDark ? 'bg-purple-500/20' : 'bg-purple-400/30'
        }`}
        style={{
          top: '50%',
          right: '10%',
          transform: `translate(${-scrollY * 0.08}px, ${scrollY * 0.06}px)`
        }}
      />
      <div 
        className={`absolute w-96 h-96 rounded-full blur-3xl transition-colors duration-500 ${
          isDark ? 'bg-pink-500/20' : 'bg-pink-400/30'
        }`}
        style={{
          bottom: '10%',
          left: '50%',
          transform: `translate(${scrollY * 0.06}px, ${-scrollY * 0.04}px)`
        }}
      />
      {/* Extra light mode gradient orbs */}
      {!isDark && (
        <>
          <div 
            className="absolute w-80 h-80 bg-cyan-300/20 rounded-full blur-3xl"
            style={{
              top: '30%',
              right: '30%',
              transform: `translate(${scrollY * 0.05}px, ${scrollY * 0.03}px)`
            }}
          />
          <div 
            className="absolute w-72 h-72 bg-indigo-300/25 rounded-full blur-3xl"
            style={{
              bottom: '30%',
              left: '20%',
              transform: `translate(${-scrollY * 0.04}px, ${scrollY * 0.05}px)`
            }}
          />
        </>
      )}
    </div>
  );
}