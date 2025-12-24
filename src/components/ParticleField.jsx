import React, { useEffect, useRef, useState } from 'react';

const PARTICLE_COUNT = 50;

function createParticle(width, height) {
  return {
    x: Math.random() * width,
    y: Math.random() * height,
    size: Math.random() * 3 + 1,
    speedX: (Math.random() - 0.5) * 0.5,
    speedY: -Math.random() * 0.5 - 0.2,
    opacity: Math.random() * 0.5 + 0.2,
    hue: Math.random() * 60 + 220, // Blue to purple range
    twinkleSpeed: Math.random() * 0.02 + 0.01,
    twinkleOffset: Math.random() * Math.PI * 2,
  };
}

export default function ParticleField({ isDark = true }) {
  const canvasRef = useRef(null);
  const particlesRef = useRef([]);
  const animationRef = useRef(null);
  const [dimensions, setDimensions] = useState({ width: 0, height: 0 });

  useEffect(() => {
    const updateDimensions = () => {
      setDimensions({
        width: window.innerWidth,
        height: window.innerHeight,
      });
    };

    updateDimensions();
    window.addEventListener('resize', updateDimensions);
    return () => window.removeEventListener('resize', updateDimensions);
  }, []);

  useEffect(() => {
    if (!dimensions.width || !dimensions.height) return;

    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    
    // Initialize particles
    particlesRef.current = Array.from({ length: PARTICLE_COUNT }, () => 
      createParticle(dimensions.width, dimensions.height)
    );

    let time = 0;

    const animate = () => {
      ctx.clearRect(0, 0, dimensions.width, dimensions.height);
      time += 0.016;

      particlesRef.current.forEach((particle, index) => {
        // Update position
        particle.x += particle.speedX;
        particle.y += particle.speedY;

        // Wrap around screen
        if (particle.y < -10) {
          particle.y = dimensions.height + 10;
          particle.x = Math.random() * dimensions.width;
        }
        if (particle.x < -10) particle.x = dimensions.width + 10;
        if (particle.x > dimensions.width + 10) particle.x = -10;

        // Twinkle effect
        const twinkle = Math.sin(time * particle.twinkleSpeed * 60 + particle.twinkleOffset) * 0.3 + 0.7;
        const currentOpacity = particle.opacity * twinkle * (isDark ? 1 : 0.6);

        // Draw particle
        const gradient = ctx.createRadialGradient(
          particle.x, particle.y, 0,
          particle.x, particle.y, particle.size * 2
        );
        
        const baseColor = isDark 
          ? `hsla(${particle.hue}, 70%, 70%, ${currentOpacity})`
          : `hsla(${particle.hue}, 60%, 50%, ${currentOpacity * 0.8})`;
        
        gradient.addColorStop(0, baseColor);
        gradient.addColorStop(0.5, baseColor.replace(currentOpacity, currentOpacity * 0.5));
        gradient.addColorStop(1, 'transparent');

        ctx.beginPath();
        ctx.arc(particle.x, particle.y, particle.size * 2, 0, Math.PI * 2);
        ctx.fillStyle = gradient;
        ctx.fill();

        // Draw star shape for some particles
        if (index % 5 === 0) {
          ctx.save();
          ctx.translate(particle.x, particle.y);
          ctx.rotate(time * 0.5);
          
          ctx.beginPath();
          for (let i = 0; i < 4; i++) {
            const angle = (i / 4) * Math.PI * 2;
            const length = particle.size * 3;
            ctx.moveTo(0, 0);
            ctx.lineTo(Math.cos(angle) * length, Math.sin(angle) * length);
          }
          ctx.strokeStyle = baseColor.replace(currentOpacity, currentOpacity * 0.3);
          ctx.lineWidth = 0.5;
          ctx.stroke();
          
          ctx.restore();
        }
      });

      animationRef.current = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, [dimensions, isDark]);

  return (
    <canvas
      ref={canvasRef}
      width={dimensions.width}
      height={dimensions.height}
      className="fixed inset-0 pointer-events-none z-1"
      style={{ opacity: isDark ? 0.8 : 0.5 }}
    />
  );
}
