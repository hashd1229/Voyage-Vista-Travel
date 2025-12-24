import React from 'react';
import { Heart, X, MapPin, Calendar, Trash2 } from 'lucide-react';

export default function WishlistPanel({ isOpen, onClose, wishlist, onRemove, destinations }) {
  const wishlistItems = destinations.filter(dest => wishlist.includes(dest.name));

  return (
    <>
      {/* Overlay */}
      <div 
        className={`fixed inset-0 bg-black/60 backdrop-blur-sm z-50 transition-opacity duration-300 ${
          isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'
        }`}
        onClick={onClose}
      />
      
      {/* Panel */}
      <div 
        className={`fixed top-0 right-0 h-full w-full max-w-md bg-slate-900/95 backdrop-blur-xl z-50 transform transition-transform duration-500 ease-out border-l border-white/10 ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <div className="h-full flex flex-col">
          {/* Header */}
          <div className="p-6 border-b border-white/10">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-linear-to-r from-red-500 to-pink-500 rounded-full flex items-center justify-center">
                  <Heart className="w-5 h-5 text-white fill-white" />
                </div>
                <div>
                  <h2 className="text-xl font-bold text-white">My Wishlist</h2>
                  <p className="text-white/60 text-sm">{wishlistItems.length} destinations saved</p>
                </div>
              </div>
              <button
                onClick={onClose}
                className="p-2 rounded-full hover:bg-white/10 transition-colors"
              >
                <X className="w-6 h-6 text-white" />
              </button>
            </div>
          </div>

          {/* Content */}
          <div className="flex-1 overflow-y-auto p-6">
            {wishlistItems.length === 0 ? (
              <div className="text-center py-12">
                <div className="w-20 h-20 bg-white/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Heart className="w-10 h-10 text-white/40" />
                </div>
                <h3 className="text-white font-semibold mb-2">No saved destinations</h3>
                <p className="text-white/60 text-sm">
                  Click the heart icon on destinations to save them here
                </p>
              </div>
            ) : (
              <div className="space-y-4">
                {wishlistItems.map((item, idx) => (
                  <div 
                    key={idx}
                    className="bg-white/10 backdrop-blur-sm rounded-2xl overflow-hidden border border-white/20 group hover:border-white/40 transition-all"
                  >
                    <div className="flex">
                      <div className="w-24 h-24 shrink-0">
                        <img 
                          src={item.image} 
                          alt={item.name}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="flex-1 p-4">
                        <h4 className="text-white font-semibold mb-1">{item.name}</h4>
                        <div className="flex items-center gap-4 text-white/60 text-sm">
                          <div className="flex items-center gap-1">
                            <Calendar className="w-3 h-3" />
                            <span>{item.days} days</span>
                          </div>
                          <span className="text-purple-400 font-semibold">{item.price}</span>
                        </div>
                      </div>
                      <button
                        onClick={() => onRemove(item.name)}
                        className="p-4 text-white/40 hover:text-red-400 transition-colors"
                      >
                        <Trash2 className="w-5 h-5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Footer */}
          {wishlistItems.length > 0 && (
            <div className="p-6 border-t border-white/10">
              <button className="w-full bg-linear-to-r from-blue-500 via-purple-500 to-pink-500 text-white py-4 rounded-xl font-bold hover:shadow-lg hover:shadow-purple-500/30 transition-all">
                Plan Trip with {wishlistItems.length} Destinations
              </button>
            </div>
          )}
        </div>
      </div>
    </>
  );
}
