import React from 'react';
import { Heart } from 'lucide-react';

export default function WishlistButton({ isWishlisted, onToggle, size = 'md' }) {
  const sizeClasses = {
    sm: 'w-8 h-8',
    md: 'w-10 h-10',
    lg: 'w-12 h-12'
  };

  const iconSizes = {
    sm: 'w-4 h-4',
    md: 'w-5 h-5',
    lg: 'w-6 h-6'
  };

  return (
    <button
      onClick={(e) => {
        e.stopPropagation();
        onToggle();
      }}
      className={`${sizeClasses[size]} bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center border border-white/30 hover:bg-white/30 transition-all hover:scale-110 group`}
    >
      <Heart 
        className={`${iconSizes[size]} transition-all duration-300 ${
          isWishlisted 
            ? 'text-red-500 fill-red-500 scale-110' 
            : 'text-white group-hover:text-red-400'
        }`} 
      />
    </button>
  );
}
