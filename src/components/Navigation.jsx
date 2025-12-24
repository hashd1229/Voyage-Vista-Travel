import React from 'react';
import { Plane, X, Menu } from 'lucide-react';

export default function Navigation({ isMenuOpen, setIsMenuOpen, isDark = true, onBookNow }) {
  return (
    <nav className={`fixed w-full backdrop-blur-xl shadow-2xl z-50 border-b transition-all duration-500 ${
      isDark 
        ? 'bg-slate-900/80 border-white/10' 
        : 'bg-white/80 border-indigo-200/50'
    }`}>
      <div className="w-full px-4 sm:px-6 lg:px-12 xl:px-20">
        <div className="flex justify-between items-center h-20">
          <div className="flex items-center space-x-3 group">
            <div className="relative">
              <Plane className={`w-10 h-10 transform group-hover:rotate-45 transition-transform duration-500 ${
                isDark ? 'text-blue-400' : 'text-indigo-600'
              }`} />
              <div className={`absolute inset-0 rounded-full blur-xl transition-all ${
                isDark ? 'bg-blue-400/20 group-hover:bg-blue-400/40' : 'bg-indigo-400/20 group-hover:bg-indigo-400/40'
              }`} />
            </div>
            <span className="text-3xl font-black text-gradient-blue-purple-pink">
                Voyage Vista
            </span>
          </div>

          <div className="hidden md:flex items-center gap-8">
            {['Home', 'Destinations', 'Packages', 'About', 'Contact'].map((item, idx) => (
              <a 
                key={idx}
                href={`#${item.toLowerCase()}`} 
                className={`transition relative group text-base font-medium ${
                  isDark 
                    ? 'text-white/80 hover:text-pink-400' 
                    : 'text-slate-700 hover:text-indigo-600'
                }`}
              >
                {item}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-blue-purple group-hover:w-full transition-all duration-300" />
              </a>
            ))}
            <button 
              onClick={onBookNow}
              className={`relative bg-gradient-blue-purple px-8 py-3 rounded-full font-semibold overflow-hidden group ml-2 ${
              isDark ? 'text-white' : 'text-white'
            }`}>
              <span className="relative z-10 text-white/80 hover:text-blue-800">Book Now</span>
              <div className="absolute inset-0 bg-gradient-purple-pink opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </button>
          </div>

          <button 
            className={`md:hidden ${isDark ? 'text-white' : 'text-slate-700'}`}
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X className="w-7 h-7" /> : <Menu className="w-7 h-7" />}
          </button>
        </div>
      </div>

      {isMenuOpen && (
        <div className={`md:hidden backdrop-blur-xl border-t transition-all duration-500 ${
          isDark 
            ? 'bg-slate-900/95 border-white/10' 
            : 'bg-white/95 border-indigo-200/50'
        }`}>
          <div className="px-4 py-6 space-y-4">
            {['Home', 'Destinations', 'Packages', 'About', 'Contact'].map((item, idx) => (
              <a 
                key={idx}
                href={`#${item.toLowerCase()}`} 
                className={`block transition py-2 ${
                  isDark 
                    ? 'text-white/80 hover:text-white' 
                    : 'text-slate-700 hover:text-indigo-600'
                }`}
              >
                {item}
              </a>
            ))}
            <button 
              onClick={onBookNow}
              className="w-full bg-gradient-blue-purple text-white px-8 py-3 rounded-full font-semibold"
            >
              Book Now
            </button>
          </div>
        </div>
      )}
    </nav>
  );
}