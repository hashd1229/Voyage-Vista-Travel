import React from 'react';
import { Sparkles, ArrowRight, MapPin } from 'lucide-react';
import FloatingStats from './FloatingStats';

export default function HeroSection({ scrollY, cursorPos, onBookNow }) {
  return (
    <section id="home" className="relative pt-32 min-h-screen flex items-center w-full">
      <div className="w-full px-4 sm:px-6 lg:px-12 xl:px-20 py-20">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <div className="space-y-8 relative z-10">
            <div className="inline-flex items-center space-x-2 bg-white/10 backdrop-blur-md px-4 py-2 rounded-full border border-white/20 animate-pulse">
              <Sparkles className="w-4 h-4 text-yellow-400" />
              <span className="text-white/90 text-sm font-medium">Trending Destination 2025</span>
            </div>

            <h1 className="text-6xl md:text-7xl font-black text-white leading-tight">
              Explore the
              <span className="block text-gradient-blue-purple-pink animate-gradient">
                  World Beyond
              </span>
            </h1>
            
            <p className="text-xl text-white/70 leading-relaxed">
              Embark on extraordinary journeys to breathtaking destinations. Create memories that transcend time and space.
            </p>

            <div className="flex flex-wrap gap-4">
              <button 
                onClick={onBookNow}
                className="relative bg-gradient-blue-purple-pink text-white px-10 py-5 rounded-full font-bold overflow-hidden group shadow-2xl shadow-purple-500/50"
              >
                <span className="relative z-10 flex items-center space-x-2">
                  <span>Start Your Journey</span>
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-2 transition-transform" />
                </span>
              <div className="absolute inset-0 bg-gradient-pink-purple-blue opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              </button>
              
              <button 
                onClick={() => document.getElementById('destinations')?.scrollIntoView({ behavior: 'smooth' })}
                className="relative bg-white/10 backdrop-blur-md text-white px-10 py-5 rounded-full font-bold border-2 border-white/20 hover:bg-white/20 transition-all hover:scale-105"
              >
                Explore More
              </button>
            </div>
            
            <FloatingStats />
          </div>

          <HeroImage cursorPos={cursorPos} />
        </div>
      </div>
    </section>
  );
}

function HeroImage({ cursorPos }) {
  return (
    <div className="relative max-w-md mx-auto lg:max-w-lg">
      <div 
        className="relative rounded-3xl overflow-hidden shadow-2xl transform hover:scale-105 transition-transform duration-700"
        style={{
          transform: `perspective(1000px) rotateY(${(cursorPos.x - window.innerWidth / 2) / 50}deg) rotateX(${-(cursorPos.y - window.innerHeight / 2) / 50}deg)`
        }}
      >
        <div className="absolute inset-0 bg-gradient-blue-purple opacity-30 z-10" />
        <img 
          src="https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=800&h=1000&fit=crop"
          alt="Travel"
          className="w-full h-auto max-h-135 object-cover"
        />
        
        <div 
          onClick={() => document.getElementById('destinations')?.scrollIntoView({ behavior: 'smooth' })}
          className="absolute bottom-8 left-8 right-8 z-20 bg-white/10 backdrop-blur-xl p-6 rounded-2xl border border-white/20 transform hover:scale-105 transition-transform cursor-pointer hover:bg-white/20"
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="bg-gradient-blue-purple p-4 rounded-xl">
                <MapPin className="w-6 h-6 text-white" />
              </div>
              <div>
                <div className="font-bold text-white text-lg">Discover Now</div>
                <div className="text-white/70 text-sm">120+ Amazing Places</div>
              </div>
            </div>
            <ArrowRight className="w-6 h-6 text-white group-hover:translate-x-1 transition-transform" />
          </div>
        </div>
      </div>

      <div className="absolute -top-6 -right-6 w-24 h-24 bg-gradient-pink-purple animate-pulse rounded-full blur-2xl" />
      <div className="absolute -bottom-6 -left-6 w-32 h-32 bg-gradient-blue-cyan animate-pulse rounded-full blur-2xl" />
    </div>
  );
}