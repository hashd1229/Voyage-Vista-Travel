import React from 'react';

export default function FloatingStats() {
  const stats = [
    { value: '120+', label: 'Destinations' },
    { value: '50K+', label: 'Happy Travelers' },
    { value: '4.9★', label: 'Rating' }
  ];

  return (
    <div className="grid grid-cols-3 gap-6 pt-8">
      {stats.map((stat, idx) => (
        <div key={idx} className="relative group cursor-pointer">
          <div className="absolute inset-6 bg-gradient-blue-purple rounded-2xl blur-xl group-hover:blur-2xl transition-all" />
          <div className="relative bg-white/5 backdrop-blur-md p-4 rounded-2xl border border-white/10 group-hover:border-white/30 transition-all">
            <div className="text-3xl font-black bg-gradient-blue-purple bg-clip-text text-transparent">
              {stat.value}
            </div>
            <div className="text-white/60 text-sm mt-1">{stat.label}</div>
          </div>
        </div>
      ))}
    </div>
  );
}