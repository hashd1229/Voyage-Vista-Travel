import React from 'react';
import { Star, Calendar, ArrowRight, Heart } from 'lucide-react';

export default function DestinationCard({ dest, idx, activeCard, setActiveCard, isWishlisted, onToggleWishlist }) {
  return (
    <div 
      className="relative group cursor-pointer"
      onMouseEnter={() => setActiveCard(idx)}
      onMouseLeave={() => setActiveCard(null)}
    >
      <div className={`absolute inset-0 bg-linear-to-r ${dest.color} rounded-3xl blur-xl opacity-0 group-hover:opacity-60 transition-all duration-500`} />
      
      <div className="relative bg-white/5 backdrop-blur-xl rounded-3xl overflow-hidden border border-white/10 group-hover:border-white/30 transition-all transform group-hover:-translate-y-4 group-hover:scale-105 duration-500">
        <div className="relative overflow-hidden h-64">
          <img 
            src={dest.image}
            alt={dest.name}
            className="w-full h-full object-cover group-hover:scale-125 transition-transform duration-700"
          />
          <div className="absolute inset-0 bg-linear-to-t from-black/80 via-black/20 to-transparent" />
          
          {/* Price tag */}
          <div className="absolute top-4 right-4 bg-white/20 backdrop-blur-md px-4 py-2 rounded-full border border-white/30">
            <span className="text-white font-bold">{dest.price}</span>
          </div>

          {/* Wishlist button */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              onToggleWishlist(dest.name);
            }}
            className="absolute top-4 left-4 w-10 h-10 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center border border-white/30 hover:bg-white/30 transition-all hover:scale-110"
          >
            <Heart 
              className={`w-5 h-5 transition-all duration-300 ${
                isWishlisted 
                  ? 'text-red-500 fill-red-500 scale-110' 
                  : 'text-white hover:text-red-400'
              }`} 
            />
          </button>

          <div className="absolute inset-0 flex items-end p-6 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
            <button className={`w-full bg-linear-to-r ${dest.color} text-white py-3 rounded-xl font-semibold flex items-center justify-center space-x-2 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500`}>
              <span>Explore Now</span>
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>
        </div>
        
        <div className="p-6">
          <h3 className="text-white font-bold text-xl mb-3">{dest.name}</h3>
          <div className="flex items-center justify-between text-white/60">
            <div className="flex items-center space-x-2">
              <Star className="w-5 h-5 fill-yellow-400 text-yellow-400" />
              <span className="font-semibold">{dest.rating}</span>
            </div>
            <div className="flex items-center space-x-2">
              <Calendar className="w-5 h-5" />
              <span>{dest.days} Days</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}