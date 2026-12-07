
import React, { useEffect, useState } from 'react';

interface DynamicBackgroundProps {
  timeOfDay: 'day' | 'evening' | 'night';
}

const DynamicBackground: React.FC<DynamicBackgroundProps> = ({ timeOfDay }) => {
  const [particles, setParticles] = useState<Array<{ id: number; x: number; y: number; size: number; speed: number }>>([]);

  useEffect(() => {
    // Generate floating particles for ambient effect
    const newParticles = Array.from({ length: 20 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 4 + 2,
      speed: Math.random() * 0.5 + 0.1,
    }));
    setParticles(newParticles);

    // Animate particles
    const interval = setInterval(() => {
      setParticles(prev => 
        prev.map(particle => ({
          ...particle,
          y: particle.y <= 0 ? 100 : particle.y - particle.speed,
        }))
      );
    }, 100);

    return () => clearInterval(interval);
  }, []);

  const getBackgroundElements = () => {
    switch (timeOfDay) {
      case 'day':
        return (
          <>
            {/* Subtle cloud animations */}
            <div className="absolute top-10 left-10 w-32 h-16 bg-white/20 rounded-full animate-float-slow" />
            <div className="absolute top-20 right-20 w-24 h-12 bg-white/15 rounded-full animate-float-slower" />
            <div className="absolute top-32 left-1/3 w-28 h-14 bg-white/10 rounded-full animate-float" />
            
            {/* Sun rays effect */}
            <div className="absolute top-5 right-5 w-2 h-20 bg-gradient-to-b from-yellow-200/30 to-transparent transform rotate-12 animate-pulse" />
            <div className="absolute top-8 right-8 w-2 h-16 bg-gradient-to-b from-yellow-200/20 to-transparent transform rotate-45 animate-pulse delay-1000" />
          </>
        );
      case 'evening':
        return (
          <>
            {/* Sunset gradient overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-orange-200/10 via-transparent to-pink-200/5" />
            
            {/* Floating warm particles */}
            <div className="absolute top-1/4 left-1/4 w-3 h-3 bg-orange-300/40 rounded-full animate-bounce delay-500" />
            <div className="absolute top-1/3 right-1/3 w-2 h-2 bg-pink-300/40 rounded-full animate-bounce delay-1000" />
          </>
        );
      case 'night':
        return (
          <>
            {/* Stars */}
            <div className="absolute top-12 left-12 w-1 h-1 bg-white rounded-full animate-twinkle" />
            <div className="absolute top-24 right-32 w-1 h-1 bg-white rounded-full animate-twinkle delay-500" />
            <div className="absolute top-40 left-1/4 w-1 h-1 bg-white rounded-full animate-twinkle delay-1000" />
            <div className="absolute top-16 right-12 w-1 h-1 bg-blue-200 rounded-full animate-twinkle delay-1500" />
            
            {/* Moon glow */}
            <div className="absolute top-8 right-16 w-12 h-12 bg-blue-100/20 rounded-full blur-sm animate-pulse" />
          </>
        );
      default:
        return null;
    }
  };

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      {/* Base gradient background */}
      <div className={`absolute inset-0 transition-all duration-2000 ${
        timeOfDay === 'day' 
          ? 'bg-gradient-to-br from-sky-100/30 via-green-50/20 to-blue-100/30'
          : timeOfDay === 'evening'
          ? 'bg-gradient-to-br from-orange-100/20 via-pink-50/15 to-purple-100/20'
          : 'bg-gradient-to-br from-indigo-900/30 via-purple-800/20 to-blue-900/30'
      }`} />

      {/* Time-specific elements */}
      {getBackgroundElements()}

      {/* Floating eco particles */}
      {particles.map((particle) => (
        <div
          key={particle.id}
          className={`absolute rounded-full transition-all duration-1000 ${
            timeOfDay === 'day' ? 'bg-green-300/20' :
            timeOfDay === 'evening' ? 'bg-orange-300/20' :
            'bg-blue-300/20'
          }`}
          style={{
            left: `${particle.x}%`,
            top: `${particle.y}%`,
            width: `${particle.size}px`,
            height: `${particle.size}px`,
            transform: `translateY(${Math.sin(Date.now() * 0.001 + particle.id) * 10}px)`,
          }}
        />
      ))}

      {/* Subtle pattern overlay */}
      <div 
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23000000' fill-opacity='0.1'%3E%3Cpath d='M30 30c0-6.627-5.373-12-12-12s-12 5.373-12 12 5.373 12 12 12 12-5.373 12-12zm12 0c0-6.627-5.373-12-12-12s-12 5.373-12 12 5.373 12 12 12 12-5.373 12-12z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }}
      />
    </div>
  );
};

export default DynamicBackground;
