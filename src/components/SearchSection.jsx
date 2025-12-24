import React, { useState, useRef, useEffect } from 'react';
import { Search, MapPin, Calendar, Users, Star, X, Clock } from 'lucide-react';
import destinations from '../data/destinations';

// Extended destination data for search
const allDestinations = [
  ...destinations,
  { name: 'Tokyo, Japan', price: '$1,499', rating: 4.9, days: 8, image: 'https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=800&h=600&fit=crop' },
  { name: 'New York, USA', price: '$1,299', rating: 4.7, days: 5, image: 'https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?w=800&h=600&fit=crop' },
  { name: 'Maldives', price: '$2,199', rating: 4.9, days: 6, image: 'https://images.unsplash.com/photo-1514282401047-d79a71a590e8?w=800&h=600&fit=crop' },
  { name: 'Rome, Italy', price: '$1,399', rating: 4.8, days: 7, image: 'https://images.unsplash.com/photo-1552832230-c0197dd311b5?w=800&h=600&fit=crop' },
  { name: 'Sydney, Australia', price: '$1,899', rating: 4.8, days: 10, image: 'https://images.unsplash.com/photo-1506973035872-a4ec16b8e8d9?w=800&h=600&fit=crop' },
  { name: 'London, UK', price: '$1,599', rating: 4.7, days: 6, image: 'https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?w=800&h=600&fit=crop' },
  { name: 'Barcelona, Spain', price: '$1,199', rating: 4.8, days: 5, image: 'https://images.unsplash.com/photo-1583422409516-2895a77efded?w=800&h=600&fit=crop' },
];

const popularSearches = ['Beach', 'Mountains', 'City', 'Adventure', 'Romantic'];

export default function SearchSection() {
  const [searchQuery, setSearchQuery] = useState('');
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [selectedDestination, setSelectedDestination] = useState(null);
  const [checkIn, setCheckIn] = useState('');
  const [checkOut, setCheckOut] = useState('');
  const [guests, setGuests] = useState('2');
  const [recentSearches, setRecentSearches] = useState(['Bali, Indonesia', 'Paris, France']);
  const searchRef = useRef(null);
  const inputRef = useRef(null);

  // Filter destinations based on search query
  const filteredDestinations = allDestinations.filter(dest =>
    dest.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (searchRef.current && !searchRef.current.contains(event.target)) {
        setIsDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSelectDestination = (dest) => {
    setSelectedDestination(dest);
    setSearchQuery(dest.name);
    setIsDropdownOpen(false);
    
    // Add to recent searches
    if (!recentSearches.includes(dest.name)) {
      setRecentSearches(prev => [dest.name, ...prev.slice(0, 2)]);
    }
  };

  const handleClearSearch = () => {
    setSearchQuery('');
    setSelectedDestination(null);
    inputRef.current?.focus();
  };

  const handleSearch = () => {
    if (selectedDestination || searchQuery) {
      console.log('Searching for:', {
        destination: selectedDestination?.name || searchQuery,
        checkIn,
        checkOut,
        guests
      });
      // Here you would typically navigate or filter results
    }
  };

  return (
    <section className="relative py-20 w-full">
      <div className="max-w-screen-2xl mx-auto px-4 sm:px-6 lg:px-12 xl:px-20">
        <div className="relative bg-white/10 backdrop-blur-2xl rounded-3xl shadow-2xl p-8 border border-white/20 overflow-hidden">
          <div className="absolute inset-0 bg-linear-to-r from-blue-500/10 via-purple-500/10 to-pink-500/10" />
          
          <div className="relative grid md:grid-cols-4 gap-6">
            {/* Destination Search with Autocomplete */}
            <div className="group relative" ref={searchRef}>
              <label className="text-white/90 text-sm font-semibold mb-3 flex items-center gap-2">
                <MapPin className="w-4 h-4 text-purple-400" />
                Destination
              </label>
              <div className="relative">
                <input
                  ref={inputRef}
                  type="text"
                  value={searchQuery}
                  onChange={(e) => {
                    setSearchQuery(e.target.value);
                    setIsDropdownOpen(true);
                    if (e.target.value !== selectedDestination?.name) {
                      setSelectedDestination(null);
                    }
                  }}
                  onFocus={() => setIsDropdownOpen(true)}
                  placeholder="Where would you like to go?"
                  className="w-full bg-white/10 backdrop-blur-sm text-white placeholder-white/50 border-2 border-white/20 rounded-xl pl-4 pr-10 py-4 focus:outline-none focus:border-purple-400 focus:ring-2 focus:ring-purple-400/20 transition-all group-hover:bg-white/15"
                />
                {searchQuery && (
                  <button
                    onClick={handleClearSearch}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-white/50 hover:text-white transition-colors"
                  >
                    <X className="w-5 h-5" />
                  </button>
                )}
                {!searchQuery && (
                  <Search className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-white/30" />
                )}
              </div>

              {/* Autocomplete Dropdown */}
              {isDropdownOpen && (
                <div className="absolute top-full left-0 right-0 mt-2 bg-slate-900/95 backdrop-blur-xl rounded-2xl border border-white/20 shadow-2xl overflow-hidden z-50 max-h-96 overflow-y-auto">
                  {/* Recent Searches */}
                  {!searchQuery && recentSearches.length > 0 && (
                    <div className="p-3 border-b border-white/10">
                      <p className="text-white/50 text-xs font-semibold uppercase tracking-wider mb-2 flex items-center gap-2">
                        <Clock className="w-3 h-3" />
                        Recent Searches
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {recentSearches.map((search, idx) => (
                          <button
                            key={idx}
                            onClick={() => {
                              setSearchQuery(search);
                              const dest = allDestinations.find(d => d.name === search);
                              if (dest) setSelectedDestination(dest);
                            }}
                            className="px-3 py-1.5 bg-white/10 hover:bg-white/20 rounded-full text-white/80 text-sm transition-colors"
                          >
                            {search}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Popular Searches */}
                  {!searchQuery && (
                    <div className="p-3 border-b border-white/10">
                      <p className="text-white/50 text-xs font-semibold uppercase tracking-wider mb-2">
                        Popular Categories
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {popularSearches.map((tag, idx) => (
                          <button
                            key={idx}
                            onClick={() => setSearchQuery(tag)}
                            className="px-3 py-1.5 bg-linear-to-r from-purple-500/20 to-pink-500/20 hover:from-purple-500/30 hover:to-pink-500/30 rounded-full text-white/90 text-sm transition-all border border-purple-500/30"
                          >
                            {tag}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Destination Results */}
                  <div className="py-2">
                    {filteredDestinations.length > 0 ? (
                      filteredDestinations.slice(0, 5).map((dest, idx) => (
                        <button
                          key={idx}
                          onClick={() => handleSelectDestination(dest)}
                          className="w-full px-4 py-3 flex items-center gap-4 hover:bg-white/10 transition-colors group/item"
                        >
                          <div className="w-14 h-14 rounded-xl overflow-hidden shrink-0 ring-2 ring-transparent group-hover/item:ring-purple-400 transition-all">
                            <img
                              src={dest.image}
                              alt={dest.name}
                              className="w-full h-full object-cover"
                            />
                          </div>
                          <div className="flex-1 text-left">
                            <p className="text-white font-medium">{dest.name}</p>
                            <div className="flex items-center gap-3 text-sm text-white/60">
                              <span className="flex items-center gap-1">
                                <Star className="w-3 h-3 text-yellow-400 fill-yellow-400" />
                                {dest.rating}
                              </span>
                              <span>{dest.days} days</span>
                              <span className="text-purple-400 font-semibold">{dest.price}</span>
                            </div>
                          </div>
                          <MapPin className="w-5 h-5 text-white/30 group-hover/item:text-purple-400 transition-colors" />
                        </button>
                      ))
                    ) : (
                      <div className="px-4 py-6 text-center">
                        <p className="text-white/50">No destinations found</p>
                        <p className="text-white/30 text-sm mt-1">Try searching for a city or country</p>
                      </div>
                    )}
                  </div>

                  {/* View All Link */}
                  {filteredDestinations.length > 5 && (
                    <div className="p-3 border-t border-white/10 text-center">
                      <button className="text-purple-400 hover:text-purple-300 text-sm font-medium transition-colors">
                        View all {filteredDestinations.length} destinations →
                      </button>
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Check In Date */}
            <div className="group">
              <label className="text-white/90 text-sm font-semibold mb-3 flex items-center gap-2">
                <Calendar className="w-4 h-4 text-purple-400" />
                Check In
              </label>
              <input
                type="date"
                value={checkIn}
                onChange={(e) => setCheckIn(e.target.value)}
                min={new Date().toISOString().split('T')[0]}
                className="w-full bg-white/10 backdrop-blur-sm text-white border-2 border-white/20 rounded-xl px-4 py-4 focus:outline-none focus:border-purple-400 focus:ring-2 focus:ring-purple-400/20 transition-all group-hover:bg-white/15 scheme-dark"
              />
            </div>

            {/* Check Out Date */}
            <div className="group">
              <label className="text-white/90 text-sm font-semibold mb-3 flex items-center gap-2">
                <Calendar className="w-4 h-4 text-purple-400" />
                Check Out
              </label>
              <input
                type="date"
                value={checkOut}
                onChange={(e) => setCheckOut(e.target.value)}
                min={checkIn || new Date().toISOString().split('T')[0]}
                className="w-full bg-white/10 backdrop-blur-sm text-white border-2 border-white/20 rounded-xl px-4 py-4 focus:outline-none focus:border-purple-400 focus:ring-2 focus:ring-purple-400/20 transition-all group-hover:bg-white/15 scheme-dark"
              />
            </div>

            {/* Guests */}
            <div className="group">
              <label className="text-white/90 text-sm font-semibold mb-3 flex items-center gap-2">
                <Users className="w-4 h-4 text-purple-400" />
                Guests
              </label>
              <select
                value={guests}
                onChange={(e) => setGuests(e.target.value)}
                className="w-full bg-white/10 backdrop-blur-sm text-white border-2 border-white/20 rounded-xl px-4 py-4 focus:outline-none focus:border-purple-400 focus:ring-2 focus:ring-purple-400/20 transition-all group-hover:bg-white/15 appearance-none cursor-pointer"
              >
                <option value="1" className="bg-slate-900">1 Guest</option>
                <option value="2" className="bg-slate-900">2 Guests</option>
                <option value="3" className="bg-slate-900">3 Guests</option>
                <option value="4" className="bg-slate-900">4 Guests</option>
                <option value="5+" className="bg-slate-900">5+ Guests</option>
              </select>
            </div>
          </div>

          {/* Selected Destination Preview */}
          {selectedDestination && (
            <div className="relative mt-6 p-4 bg-linear-to-r from-purple-500/20 to-pink-500/20 rounded-xl border border-purple-500/30 flex items-center gap-4 animate-fade-in">
              <img
                src={selectedDestination.image}
                alt={selectedDestination.name}
                className="w-16 h-16 rounded-lg object-cover"
              />
              <div className="flex-1">
                <p className="text-white font-semibold">{selectedDestination.name}</p>
                <div className="flex items-center gap-4 text-sm text-white/70">
                  <span className="flex items-center gap-1">
                    <Star className="w-4 h-4 text-yellow-400 fill-yellow-400" />
                    {selectedDestination.rating} rating
                  </span>
                  <span>{selectedDestination.days} days trip</span>
                  <span className="text-purple-400 font-bold">{selectedDestination.price}</span>
                </div>
              </div>
              <button
                onClick={handleClearSearch}
                className="p-2 hover:bg-white/10 rounded-lg transition-colors"
              >
                <X className="w-5 h-5 text-white/50 hover:text-white" />
              </button>
            </div>
          )}

          {/* Search Button */}
          <button
            onClick={handleSearch}
            className="relative w-full mt-8 bg-linear-to-r from-blue-500 via-purple-500 to-pink-500 text-white px-6 py-5 rounded-xl font-bold flex items-center justify-center space-x-3 group overflow-hidden shadow-2xl shadow-purple-500/50 hover:shadow-purple-500/70 transition-all duration-300 hover:scale-[1.01]"
          >
            <span className="relative z-10 flex items-center space-x-3">
              <Search className="w-6 h-6 group-hover:rotate-12 transition-transform" />
              <span className="text-lg">Search Adventures</span>
            </span>
            <div className="absolute inset-0 bg-linear-to-r from-pink-500 via-purple-500 to-blue-500 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
          </button>
        </div>
      </div>
    </section>
  );
}