import React from 'react';
import DestinationCard from './DestinationCard';
import destinations from '../data/destinations';

export default function DestinationsSection({ activeCard, setActiveCard, wishlist, onToggleWishlist }) {
  return (
    <section id="destinations" className="relative py-20 w-full">
      <div className="w-full px-4 sm:px-6 lg:px-12 xl:px-20">
        <div className="text-center mb-16">
          <div className="inline-block bg-white/10 backdrop-blur-md px-6 py-2 rounded-full border border-white/20 mb-6">
            <span className="text-white/90 font-semibold">Popular Destinations</span>
          </div>
          <h2 className="text-5xl font-black text-white mb-4">
            Discover Amazing
            <span className="block text-gradient-blue-purple bg-clip-text text-transparent">
              Places to Visit
            </span>
          </h2>
          <p className="text-xl text-white/60 max-w-2xl mx-auto">
            Handpicked destinations that will take your breath away
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {destinations.map((dest, idx) => (
            <DestinationCard 
              key={idx}
              dest={dest}
              idx={idx}
              activeCard={activeCard}
              setActiveCard={setActiveCard}
              isWishlisted={wishlist.includes(dest.name)}
              onToggleWishlist={onToggleWishlist}
            />
          ))}
        </div>
      </div>
    </section>
  );
}