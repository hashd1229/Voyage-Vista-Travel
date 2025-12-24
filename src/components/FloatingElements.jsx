import React from 'react';
import { Plane, Compass, Map, Globe, Anchor, Camera, Mountain, Palmtree } from 'lucide-react';

const floatingItems = [
  { Icon: Plane, size: 32, top: '15%', left: '8%', duration: 20, delay: 0, rotate: 45 },
  { Icon: Compass, size: 28, top: '25%', right: '12%', duration: 25, delay: 2, rotate: 0 },
  { Icon: Globe, size: 36, top: '60%', left: '5%', duration: 22, delay: 4, rotate: 0 },
  { Icon: Map, size: 24, top: '45%', right: '8%', duration: 18, delay: 1, rotate: -15 },
  { Icon: Anchor, size: 26, top: '75%', left: '15%', duration: 24, delay: 3, rotate: 0 },
  { Icon: Camera, size: 22, top: '35%', left: '3%', duration: 21, delay: 5, rotate: 10 },
  { Icon: Mountain, size: 30, top: '85%', right: '10%', duration: 23, delay: 2, rotate: 0 },
  { Icon: Palmtree, size: 28, top: '10%', right: '5%', duration: 19, delay: 4, rotate: 0 },
];

export default function FloatingElements({ scrollY, isDark = true }) {
  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      {floatingItems.map((item, index) => {
        const { Icon, size, top, left, right, duration, delay, rotate } = item;
        const parallaxY = scrollY * (0.02 + index * 0.01);
        const parallaxX = Math.sin(scrollY * 0.002 + index) * 20;
        
        return (
          <div
            key={index}
            className="absolute"
            style={{
              top,
              left,
              right,
              transform: `translate(${parallaxX}px, ${-parallaxY}px) rotate(${rotate}deg)`,
              animation: `float-${index % 3} ${duration}s ease-in-out infinite`,
              animationDelay: `${delay}s`,
            }}
          >
            <div 
              className={`relative transition-colors duration-500 ${
                isDark ? 'text-white/10' : 'text-indigo-500/15'
              }`}
            >
              <Icon size={size} strokeWidth={1.5} />
              {/* Glow effect */}
              <div 
                className={`absolute inset-0 blur-md transition-colors duration-500 ${
                  isDark ? 'text-purple-400/20' : 'text-indigo-400/20'
                }`}
              >
                <Icon size={size} strokeWidth={1.5} />
              </div>
            </div>
          </div>
        );
      })}
      
      <style>{`
        @keyframes float-0 {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          25% { transform: translateY(-20px) rotate(5deg); }
          50% { transform: translateY(-10px) rotate(-5deg); }
          75% { transform: translateY(-25px) rotate(3deg); }
        }
        @keyframes float-1 {
          0%, 100% { transform: translateY(0px); }
          33% { transform: translateY(-30px); }
          66% { transform: translateY(-15px); }
        }
        @keyframes float-2 {
          0%, 100% { transform: translateY(0px) scale(1); }
          50% { transform: translateY(-20px) scale(1.05); }
        }
      `}</style>
    </div>
  );
}
