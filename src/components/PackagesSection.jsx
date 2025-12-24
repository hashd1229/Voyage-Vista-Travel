import React, { useState } from 'react';
import { Check, Star, Sparkles, Clock, Users, MapPin, ArrowRight, X, Plus, Minus, Calendar, Hotel, Utensils, Plane, Camera, Heart } from 'lucide-react';

const packages = [
  {
    id: 1,
    name: 'Explorer',
    price: 599,
    duration: '3 Days',
    description: 'Perfect for a quick getaway',
    popular: false,
    gradient: 'from-blue-500 to-cyan-500',
    features: [
      'Airport transfers',
      '3-star hotel accommodation',
      'Breakfast included',
      'City tour guide',
      '24/7 support'
    ]
  },
  {
    id: 2,
    name: 'Adventure',
    price: 1299,
    duration: '7 Days',
    description: 'Our most popular package',
    popular: true,
    gradient: 'from-purple-500 to-pink-500',
    features: [
      'All Explorer features',
      '4-star hotel accommodation',
      'All meals included',
      'Adventure activities',
      'Professional photographer',
      'Spa & wellness access',
      'Premium travel insurance'
    ]
  },
  {
    id: 3,
    name: 'Luxury',
    price: 2499,
    duration: '10 Days',
    description: 'The ultimate experience',
    popular: false,
    gradient: 'from-amber-500 to-orange-500',
    features: [
      'All Adventure features',
      '5-star luxury resort',
      'Private villa option',
      'Personal concierge',
      'Private yacht tour',
      'Michelin dining experience',
      'First-class flights',
      'VIP airport lounge'
    ]
  }
];

export default function PackagesSection() {
  const [selectedPackage, setSelectedPackage] = useState(null);
  const [hoveredPackage, setHoveredPackage] = useState(null);
  const [showCustomModal, setShowCustomModal] = useState(false);
  const [customPackage, setCustomPackage] = useState({
    destination: '',
    duration: 5,
    guests: 2,
    hotelType: '4-star',
    meals: 'breakfast',
    activities: [],
    extras: []
  });
  const [customSubmitted, setCustomSubmitted] = useState(false);

  const activityOptions = [
    { id: 'city-tour', name: 'City Tour', price: 50, icon: MapPin },
    { id: 'adventure', name: 'Adventure Sports', price: 120, icon: Star },
    { id: 'photography', name: 'Photo Session', price: 80, icon: Camera },
    { id: 'spa', name: 'Spa & Wellness', price: 100, icon: Heart },
  ];

  const extraOptions = [
    { id: 'insurance', name: 'Travel Insurance', price: 50 },
    { id: 'airport', name: 'Airport Transfer', price: 40 },
    { id: 'concierge', name: 'Personal Concierge', price: 150 },
    { id: 'first-class', name: 'First Class Upgrade', price: 300 },
  ];

  const toggleActivity = (id) => {
    setCustomPackage(prev => ({
      ...prev,
      activities: prev.activities.includes(id)
        ? prev.activities.filter(a => a !== id)
        : [...prev.activities, id]
    }));
  };

  const toggleExtra = (id) => {
    setCustomPackage(prev => ({
      ...prev,
      extras: prev.extras.includes(id)
        ? prev.extras.filter(e => e !== id)
        : [...prev.extras, id]
    }));
  };

  const calculateCustomPrice = () => {
    let base = 100 * customPackage.duration;
    
    // Hotel pricing
    if (customPackage.hotelType === '3-star') base += 50 * customPackage.duration;
    if (customPackage.hotelType === '4-star') base += 100 * customPackage.duration;
    if (customPackage.hotelType === '5-star') base += 200 * customPackage.duration;
    
    // Meals pricing
    if (customPackage.meals === 'breakfast') base += 20 * customPackage.duration;
    if (customPackage.meals === 'half-board') base += 50 * customPackage.duration;
    if (customPackage.meals === 'full-board') base += 80 * customPackage.duration;
    
    // Activities
    customPackage.activities.forEach(id => {
      const activity = activityOptions.find(a => a.id === id);
      if (activity) base += activity.price;
    });
    
    // Extras
    customPackage.extras.forEach(id => {
      const extra = extraOptions.find(e => e.id === id);
      if (extra) base += extra.price;
    });
    
    return base * customPackage.guests;
  };

  const handleCustomSubmit = () => {
    setCustomSubmitted(true);
    setTimeout(() => {
      setCustomSubmitted(false);
      setShowCustomModal(false);
      setCustomPackage({
        destination: '',
        duration: 5,
        guests: 2,
        hotelType: '4-star',
        meals: 'breakfast',
        activities: [],
        extras: []
      });
    }, 3000);
  };

  return (
    <section id="packages" className="relative py-20 w-full">
      <div className="w-full px-4 sm:px-6 lg:px-12 xl:px-20">
        <div className="text-center mb-16">
          <div className="inline-block bg-white/10 backdrop-blur-md px-6 py-2 rounded-full border border-white/20 mb-6">
            <span className="text-white/90 font-semibold">Travel Packages</span>
          </div>
          <h2 className="text-5xl font-black text-white mb-4">
            Choose Your Perfect
            <span className="block text-gradient-blue-purple-pink">Adventure Package</span>
          </h2>
          <p className="text-xl text-white/60 max-w-2xl mx-auto">
            Curated packages designed for every type of traveler
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {packages.map((pkg) => (
            <div
              key={pkg.id}
              className={`relative group ${pkg.popular ? 'md:-mt-4 md:mb-4' : ''}`}
              onMouseEnter={() => setHoveredPackage(pkg.id)}
              onMouseLeave={() => setHoveredPackage(null)}
            >
              {pkg.popular && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 z-10">
                  <div className="bg-linear-to-r from-purple-500 to-pink-500 text-white text-sm font-bold px-4 py-1 rounded-full flex items-center gap-1 shadow-lg shadow-purple-500/30">
                    <Sparkles className="w-4 h-4" />
                    Most Popular
                  </div>
                </div>
              )}

              <div className={`relative bg-white/10 backdrop-blur-2xl rounded-3xl p-8 border transition-all duration-500 overflow-hidden h-full flex flex-col ${
                pkg.popular 
                  ? 'border-purple-400/50 shadow-2xl shadow-purple-500/20' 
                  : 'border-white/20 hover:border-white/40'
              } ${hoveredPackage === pkg.id ? 'transform scale-105' : ''}`}>
                
                {/* Background glow */}
                <div className={`absolute inset-0 bg-linear-to-br ${pkg.gradient} opacity-5 group-hover:opacity-10 transition-opacity`} />

                <div className="relative">
                  <h3 className={`text-2xl font-bold bg-linear-to-r ${pkg.gradient} bg-clip-text text-transparent mb-2`}>
                    {pkg.name}
                  </h3>
                  <p className="text-white/60 text-sm mb-6">{pkg.description}</p>

                  <div className="flex items-baseline gap-2 mb-6">
                    <span className="text-5xl font-black text-white">${pkg.price}</span>
                    <span className="text-white/40">/person</span>
                  </div>

                  <div className="flex items-center gap-4 mb-8 text-white/60 text-sm">
                    <div className="flex items-center gap-1">
                      <Clock className="w-4 h-4" />
                      <span>{pkg.duration}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Users className="w-4 h-4" />
                      <span>2+ guests</span>
                    </div>
                  </div>

                  <div className="space-y-3 mb-8 flex-1">
                    {pkg.features.map((feature, idx) => (
                      <div key={idx} className="flex items-center gap-3">
                        <div className={`w-5 h-5 rounded-full bg-linear-to-r ${pkg.gradient} flex items-center justify-center shrink-0`}>
                          <Check className="w-3 h-3 text-white" />
                        </div>
                        <span className="text-white/80 text-sm">{feature}</span>
                      </div>
                    ))}
                  </div>

                  <button
                    onClick={() => setSelectedPackage(pkg.id)}
                    className={`w-full py-4 rounded-xl font-bold flex items-center justify-center gap-2 transition-all group/btn bg-white/10 text-white border border-white/20 hover:bg-white/20`}
                  >
                    <span>Select Package</span>
                    <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Custom package CTA */}
        <div className="mt-16 text-center">
          <p className="text-white/60 mb-4">Need something different?</p>
          <button 
            onClick={() => setShowCustomModal(true)}
            className="inline-flex items-center gap-2 text-purple-400 hover:text-purple-300 font-semibold transition-colors group"
          >
            <span>Create a Custom Package</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
      </div>

      {/* Selection Modal Overlay */}
      {selectedPackage && (
        <div 
          className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4"
          onClick={() => setSelectedPackage(null)}
        >
          <div 
            className="bg-slate-900/95 backdrop-blur-xl rounded-3xl p-8 max-w-md w-full border border-white/20 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="text-center">
              <div className="w-16 h-16 bg-linear-to-r from-green-400 to-emerald-500 rounded-full flex items-center justify-center mx-auto mb-6">
                <Check className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-2">Great Choice!</h3>
              <p className="text-white/60 mb-6">
                You selected the {packages.find(p => p.id === selectedPackage)?.name} package. 
                Our travel experts will contact you shortly.
              </p>
              <button
                onClick={() => setSelectedPackage(null)}
                className="w-full bg-linear-to-r from-blue-500 to-purple-500 text-white py-4 rounded-xl font-bold hover:shadow-lg hover:shadow-purple-500/30 transition-all"
              >
                Continue Exploring
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Custom Package Modal */}
      {showCustomModal && (
        <div 
          className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4"
          onClick={() => setShowCustomModal(false)}
        >
          <div 
            className="bg-slate-900/95 backdrop-blur-xl rounded-3xl p-6 max-w-2xl w-full border border-white/20 shadow-2xl max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            {customSubmitted ? (
              <div className="text-center py-8">
                <div className="w-20 h-20 bg-linear-to-r from-green-400 to-emerald-500 rounded-full flex items-center justify-center mx-auto mb-6 animate-bounce">
                  <Check className="w-10 h-10 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-white mb-2">Package Created!</h3>
                <p className="text-white/60">Your custom package has been saved. We'll contact you soon!</p>
              </div>
            ) : (
              <>
                {/* Header */}
                <div className="flex items-center justify-between mb-6">
                  <div>
                    <h3 className="text-2xl font-bold text-white">Create Your Package</h3>
                    <p className="text-white/60 text-sm">Customize every detail of your trip</p>
                  </div>
                  <button 
                    onClick={() => setShowCustomModal(false)}
                    className="p-2 hover:bg-white/10 rounded-full transition-colors"
                  >
                    <X className="w-6 h-6 text-white" />
                  </button>
                </div>

                {/* Destination */}
                <div className="mb-6">
                  <label className="block text-white/80 text-sm font-medium mb-2">
                    <MapPin className="w-4 h-4 inline mr-2" />
                    Destination
                  </label>
                  <input
                    type="text"
                    placeholder="Where do you want to go?"
                    value={customPackage.destination}
                    onChange={(e) => setCustomPackage(prev => ({ ...prev, destination: e.target.value }))}
                    className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-white/40 focus:outline-none focus:border-purple-500 transition-colors"
                  />
                </div>

                {/* Duration & Guests */}
                <div className="grid grid-cols-2 gap-4 mb-6">
                  <div>
                    <label className="block text-white/80 text-sm font-medium mb-2">
                      <Calendar className="w-4 h-4 inline mr-2" />
                      Duration (Days)
                    </label>
                    <div className="flex items-center gap-3">
                      <button
                        onClick={() => setCustomPackage(prev => ({ ...prev, duration: Math.max(1, prev.duration - 1) }))}
                        className="p-2 bg-white/10 rounded-lg hover:bg-white/20 transition-colors"
                      >
                        <Minus className="w-4 h-4 text-white" />
                      </button>
                      <span className="text-2xl font-bold text-white w-12 text-center">{customPackage.duration}</span>
                      <button
                        onClick={() => setCustomPackage(prev => ({ ...prev, duration: prev.duration + 1 }))}
                        className="p-2 bg-white/10 rounded-lg hover:bg-white/20 transition-colors"
                      >
                        <Plus className="w-4 h-4 text-white" />
                      </button>
                    </div>
                  </div>
                  <div>
                    <label className="block text-white/80 text-sm font-medium mb-2">
                      <Users className="w-4 h-4 inline mr-2" />
                      Guests
                    </label>
                    <div className="flex items-center gap-3">
                      <button
                        onClick={() => setCustomPackage(prev => ({ ...prev, guests: Math.max(1, prev.guests - 1) }))}
                        className="p-2 bg-white/10 rounded-lg hover:bg-white/20 transition-colors"
                      >
                        <Minus className="w-4 h-4 text-white" />
                      </button>
                      <span className="text-2xl font-bold text-white w-12 text-center">{customPackage.guests}</span>
                      <button
                        onClick={() => setCustomPackage(prev => ({ ...prev, guests: prev.guests + 1 }))}
                        className="p-2 bg-white/10 rounded-lg hover:bg-white/20 transition-colors"
                      >
                        <Plus className="w-4 h-4 text-white" />
                      </button>
                    </div>
                  </div>
                </div>

                {/* Hotel Type */}
                <div className="mb-6">
                  <label className="block text-white/80 text-sm font-medium mb-2">
                    <Hotel className="w-4 h-4 inline mr-2" />
                    Hotel Type
                  </label>
                  <div className="grid grid-cols-3 gap-2">
                    {['3-star', '4-star', '5-star'].map((type) => (
                      <button
                        key={type}
                        onClick={() => setCustomPackage(prev => ({ ...prev, hotelType: type }))}
                        className={`py-3 px-4 rounded-xl font-medium transition-all ${
                          customPackage.hotelType === type
                            ? 'bg-purple-500 text-white'
                            : 'bg-white/10 text-white/70 hover:bg-white/20'
                        }`}
                      >
                        {type}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Meals */}
                <div className="mb-6">
                  <label className="block text-white/80 text-sm font-medium mb-2">
                    <Utensils className="w-4 h-4 inline mr-2" />
                    Meal Plan
                  </label>
                  <div className="grid grid-cols-3 gap-2">
                    {[
                      { id: 'breakfast', name: 'Breakfast' },
                      { id: 'half-board', name: 'Half Board' },
                      { id: 'full-board', name: 'Full Board' }
                    ].map((meal) => (
                      <button
                        key={meal.id}
                        onClick={() => setCustomPackage(prev => ({ ...prev, meals: meal.id }))}
                        className={`py-3 px-4 rounded-xl font-medium transition-all ${
                          customPackage.meals === meal.id
                            ? 'bg-purple-500 text-white'
                            : 'bg-white/10 text-white/70 hover:bg-white/20'
                        }`}
                      >
                        {meal.name}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Activities */}
                <div className="mb-6">
                  <label className="block text-white/80 text-sm font-medium mb-2">
                    <Star className="w-4 h-4 inline mr-2" />
                    Activities
                  </label>
                  <div className="grid grid-cols-2 gap-2">
                    {activityOptions.map((activity) => {
                      const Icon = activity.icon;
                      return (
                        <button
                          key={activity.id}
                          onClick={() => toggleActivity(activity.id)}
                          className={`py-3 px-4 rounded-xl font-medium transition-all flex items-center gap-2 ${
                            customPackage.activities.includes(activity.id)
                              ? 'bg-purple-500 text-white'
                              : 'bg-white/10 text-white/70 hover:bg-white/20'
                          }`}
                        >
                          <Icon className="w-4 h-4" />
                          <span>{activity.name}</span>
                          <span className="ml-auto text-sm opacity-70">+${activity.price}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Extras */}
                <div className="mb-6">
                  <label className="block text-white/80 text-sm font-medium mb-2">
                    <Plane className="w-4 h-4 inline mr-2" />
                    Extras
                  </label>
                  <div className="grid grid-cols-2 gap-2">
                    {extraOptions.map((extra) => (
                      <button
                        key={extra.id}
                        onClick={() => toggleExtra(extra.id)}
                        className={`py-3 px-4 rounded-xl font-medium transition-all flex items-center justify-between ${
                          customPackage.extras.includes(extra.id)
                            ? 'bg-purple-500 text-white'
                            : 'bg-white/10 text-white/70 hover:bg-white/20'
                        }`}
                      >
                        <span>{extra.name}</span>
                        <span className="text-sm opacity-70">+${extra.price}</span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Price & Submit */}
                <div className="border-t border-white/10 pt-6">
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-white/60">Estimated Total</span>
                    <span className="text-3xl font-black text-gradient-blue-purple-pink">
                      ${calculateCustomPrice().toLocaleString()}
                    </span>
                  </div>
                  <button
                    onClick={handleCustomSubmit}
                    className="w-full bg-linear-to-r from-purple-500 to-pink-500 text-white py-4 rounded-xl font-bold hover:shadow-lg hover:shadow-purple-500/30 transition-all flex items-center justify-center gap-2"
                  >
                    <Sparkles className="w-5 h-5" />
                    Create My Package
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
