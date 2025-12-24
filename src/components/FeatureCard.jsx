import React from 'react';

export default function FeatureCard({ feature }) {
  const Icon = feature.icon;
  
  return (
    <div className="relative group cursor-pointer">
      <div className="absolute inset-0 bg-gradient-blue-purple rounded-3xl blur-xl group-hover:blur-2xl transition-all opacity-0 group-hover:opacity-100" />
      <div className="relative bg-white/5 backdrop-blur-xl p-8 rounded-3xl border border-white/10 group-hover:border-white/30 transition-all transform group-hover:-translate-y-2">
        <div className="bg-gradient-blue-purple w-16 h-16 rounded-2xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
          <Icon className={`w-8 h-8 ${feature.color}`} />
        </div>
        <h3 className="text-white font-bold text-xl mb-2">{feature.title}</h3>
        <p className="text-white/60">{feature.desc}</p>
      </div>
    </div>
  );
}