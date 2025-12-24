import React, { useState, useEffect } from 'react';

export default function CursorTrail() {
  const [trails, setTrails] = useState([]);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePos({ x: e.clientX, y: e.clientY });
      
      const newTrail = {
        id: Date.now(),
        x: e.clientX,
        y: e.clientY,
      };
      
      setTrails(prev => [...prev.slice(-12), newTrail]);
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  // Clean up old trails
  useEffect(() => {
    const interval = setInterval(() => {
      setTrails(prev => prev.slice(-8));
    }, 50);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-[9999]">
      {/* Main cursor glow */}
      <div
        className="absolute w-8 h-8 rounded-full pointer-events-none transition-transform duration-75"
        style={{
          left: mousePos.x - 16,
          top: mousePos.y - 16,
          background: 'radial-gradient(circle, rgba(139, 92, 246, 0.6) 0%, rgba(236, 72, 153, 0.4) 50%, transparent 70%)',
          filter: 'blur(2px)',
        }}
      />
      
      {/* Trail particles */}
      {trails.map((trail, index) => {
        const opacity = (index + 1) / trails.length * 0.6;
        const scale = (index + 1) / trails.length * 0.8;
        const hue = (index * 20) % 60 + 250; // Purple to pink range
        
        return (
          <div
            key={trail.id}
            className="absolute rounded-full pointer-events-none"
            style={{
              left: trail.x - 6 * scale,
              top: trail.y - 6 * scale,
              width: 12 * scale,
              height: 12 * scale,
              background: `radial-gradient(circle, hsla(${hue}, 80%, 60%, ${opacity}) 0%, transparent 70%)`,
              filter: 'blur(1px)',
              transition: 'opacity 0.3s ease-out',
            }}
          />
        );
      })}
      
      {/* Sparkle effect at cursor */}
      <div
        className="absolute w-4 h-4 pointer-events-none"
        style={{
          left: mousePos.x - 8,
          top: mousePos.y - 8,
        }}
      >
        <div className="absolute inset-0 animate-ping">
          <div 
            className="w-full h-full rounded-full"
            style={{
              background: 'radial-gradient(circle, rgba(255, 255, 255, 0.8) 0%, transparent 70%)',
            }}
          />
        </div>
      </div>
    </div>
  );
}
