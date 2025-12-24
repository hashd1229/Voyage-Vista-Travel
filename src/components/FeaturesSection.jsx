import React, { useState } from 'react';
import { Globe, Compass, Sparkles, Heart, ArrowRight, Users, MapPin, Star, Shield } from 'lucide-react';

export default function FeaturesSection() {
  const [activeFeature, setActiveFeature] = useState(null);

  const features = [
    { 
      icon: Globe, 
      title: 'Global Reach', 
      desc: '120+ countries', 
      color: 'text-blue-400',
      gradient: 'from-blue-500 to-cyan-500',
      bgGlow: 'bg-blue-500/20',
      stats: '500K+ Travelers',
      details: 'Access to exclusive destinations across every continent',
      action: 'Explore Destinations'
    },
    { 
      icon: Compass, 
      title: 'Expert Guides', 
      desc: 'Local experts', 
      color: 'text-purple-400',
      gradient: 'from-purple-500 to-violet-500',
      bgGlow: 'bg-purple-500/20',
      stats: '2,000+ Guides',
      details: 'Certified professionals with deep local knowledge',
      action: 'Meet Our Guides'
    },
    { 
      icon: Sparkles, 
      title: 'Luxury Travel', 
      desc: 'Premium experiences', 
      color: 'text-pink-400',
      gradient: 'from-pink-500 to-rose-500',
      bgGlow: 'bg-pink-500/20',
      stats: '5-Star Service',
      details: 'Handpicked luxury accommodations & experiences',
      action: 'View Packages'
    },
    { 
      icon: Heart, 
      title: 'Best Memories', 
      desc: 'Lifetime moments', 
      color: 'text-red-400',
      gradient: 'from-red-500 to-orange-500',
      bgGlow: 'bg-red-500/20',
      stats: '98% Satisfaction',
      details: 'Creating unforgettable experiences since 2010',
      action: 'Read Stories'
    }
  ];

  return (
    <section className="relative py-20 w-full overflow-hidden">
      {/* Background Glow Effect */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl" />
        <div className="absolute top-1/2 right-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl" />
      </div>

      <div className="w-full px-4 sm:px-6 lg:px-12 xl:px-20 relative">
        {/* Section Header */}
        <div className="text-center mb-12">
          <span className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 backdrop-blur-sm rounded-full text-white/80 text-sm font-medium border border-white/20 mb-4">
            <Shield className="w-4 h-4 text-green-400" />
            Why Choose Us
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Travel with <span className="text-transparent bg-clip-text bg-linear-to-r from-blue-400 via-purple-400 to-pink-400">Confidence</span>
          </h2>
          <p className="text-white/60 max-w-2xl mx-auto">
            Experience world-class service backed by years of expertise and thousands of happy travelers
          </p>
        </div>

        {/* Feature Cards Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, idx) => (
            <FeatureButton 
              key={idx} 
              feature={feature} 
              index={idx}
              isActive={activeFeature === idx}
              onHover={() => setActiveFeature(idx)}
              onLeave={() => setActiveFeature(null)}
            />
          ))}
        </div>

        {/* Bottom Stats Bar */}
        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { icon: Users, value: '500K+', label: 'Happy Travelers' },
            { icon: MapPin, value: '120+', label: 'Destinations' },
            { icon: Star, value: '4.9', label: 'Average Rating' },
            { icon: Shield, value: '100%', label: 'Secure Booking' },
          ].map((stat, idx) => (
            <div key={idx} className="flex items-center justify-center gap-3 p-4 bg-white/5 backdrop-blur-sm rounded-2xl border border-white/10 hover:border-white/20 transition-all group">
              <stat.icon className="w-5 h-5 text-purple-400 group-hover:scale-110 transition-transform" />
              <div>
                <p className="text-white font-bold text-lg">{stat.value}</p>
                <p className="text-white/50 text-xs">{stat.label}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function FeatureButton({ feature, index, isActive, onHover, onLeave }) {
  const Icon = feature.icon;
  
  return (
    <div 
      className="relative group cursor-pointer"
      onMouseEnter={onHover}
      onMouseLeave={onLeave}
      style={{ animationDelay: `${index * 100}ms` }}
    >
      {/* Glow Effect */}
      <div className={`absolute inset-0 bg-linear-to-r ${feature.gradient} rounded-3xl blur-xl transition-all duration-500 ${isActive ? 'opacity-60 scale-105' : 'opacity-0'}`} />
      
      {/* Card */}
      <div className={`relative bg-white/5 backdrop-blur-xl p-6 rounded-3xl border transition-all duration-500 transform ${isActive ? 'border-white/40 -translate-y-3 bg-white/10' : 'border-white/10 hover:border-white/20'}`}>
        {/* Icon with animated background */}
        <div className={`relative w-16 h-16 rounded-2xl flex items-center justify-center mb-5 overflow-hidden transition-all duration-500 ${isActive ? 'scale-110' : 'group-hover:scale-105'}`}>
          <div className={`absolute inset-0 bg-linear-to-br ${feature.gradient} opacity-80`} />
          <div className={`absolute inset-0 ${feature.bgGlow} animate-pulse`} />
          <Icon className={`w-8 h-8 text-white relative z-10 ${isActive ? 'animate-bounce' : ''}`} />
        </div>

        {/* Content */}
        <h3 className="text-white font-bold text-xl mb-1">{feature.title}</h3>
        <p className="text-white/50 text-sm mb-3">{feature.desc}</p>
        
        {/* Stats Badge */}
        <div className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-semibold mb-4 transition-all ${isActive ? 'bg-white/20 text-white' : 'bg-white/10 text-white/70'}`}>
          <span className={`w-2 h-2 rounded-full bg-linear-to-r ${feature.gradient}`} />
          {feature.stats}
        </div>

        {/* Expandable Details */}
        <div className={`overflow-hidden transition-all duration-500 ${isActive ? 'max-h-32 opacity-100' : 'max-h-0 opacity-0'}`}>
          <p className="text-white/60 text-sm mb-4 leading-relaxed">
            {feature.details}
          </p>
          <button className={`w-full flex items-center justify-center gap-2 py-3 rounded-xl bg-linear-to-r ${feature.gradient} text-white font-semibold text-sm hover:shadow-lg hover:shadow-purple-500/25 transition-all group/btn`}>
            {feature.action}
            <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
          </button>
        </div>

        {/* Hover indicator */}
        <div className={`flex items-center justify-between mt-3 transition-all duration-300 ${isActive ? 'opacity-0 h-0' : 'opacity-100'}`}>
          <span className="text-white/40 text-xs">Hover for details</span>
          <ArrowRight className={`w-4 h-4 transition-all duration-300 ${isActive ? 'text-white translate-x-1' : 'text-white/30'}`} />
        </div>
      </div>
    </div>
  );
}