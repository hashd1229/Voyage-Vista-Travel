import React, { useState, useEffect, useRef } from 'react';
import { 
  Globe, Users, Award, Compass, Heart, 
  MapPin, Plane, Camera, Mountain, Star,
  CheckCircle, ArrowRight, Play, Pause,
  Target, Shield, Zap, Coffee
} from 'lucide-react';

// Animated counter hook
function useCounter(end, duration = 2000, startOnView = true) {
  const [count, setCount] = useState(0);
  const [hasStarted, setHasStarted] = useState(!startOnView);
  const ref = useRef(null);

  useEffect(() => {
    if (!startOnView) return;
    
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setHasStarted(true);
          observer.disconnect();
        }
      },
      { threshold: 0.5 }
    );

    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [startOnView]);

  useEffect(() => {
    if (!hasStarted) return;
    
    let startTime;
    const animate = (currentTime) => {
      if (!startTime) startTime = currentTime;
      const progress = Math.min((currentTime - startTime) / duration, 1);
      setCount(Math.floor(progress * end));
      if (progress < 1) requestAnimationFrame(animate);
    };
    requestAnimationFrame(animate);
  }, [end, duration, hasStarted]);

  return { count, ref };
}

// Team member data
const teamMembers = [
  {
    name: 'Elena Rodriguez',
    role: 'Founder & CEO',
    image: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400&h=400&fit=crop',
    bio: 'Travel enthusiast with 15+ years of experience exploring 80+ countries.',
    social: { instagram: '#', linkedin: '#' }
  },
  {
    name: 'Marcus Chen',
    role: 'Head of Adventures',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop',
    bio: 'Former mountaineer who has conquered peaks across 6 continents.',
    social: { instagram: '#', linkedin: '#' }
  },
  {
    name: 'Sophia Williams',
    role: 'Creative Director',
    image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=400&fit=crop',
    bio: 'Award-winning photographer capturing moments around the globe.',
    social: { instagram: '#', linkedin: '#' }
  },
  {
    name: 'James Park',
    role: 'Operations Lead',
    image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=400&fit=crop',
    bio: 'Expert in logistics, ensuring every trip runs smoothly.',
    social: { instagram: '#', linkedin: '#' }
  }
];

// Timeline data
const milestones = [
  { year: '2015', title: 'The Beginning', desc: 'Started with just 3 passionate travelers and a dream' },
  { year: '2017', title: 'Going Global', desc: 'Expanded to 25 countries with local partnerships' },
  { year: '2019', title: 'Award Winner', desc: 'Recognized as Best Travel Agency by World Travel Awards' },
  { year: '2021', title: 'Tech Innovation', desc: 'Launched AI-powered personalized trip planning' },
  { year: '2024', title: 'Community First', desc: '50,000+ happy travelers and counting' }
];

// Values data
const values = [
  { icon: Heart, title: 'Passion', desc: 'We love what we do and it shows in every experience', color: 'from-pink-500 to-rose-500' },
  { icon: Shield, title: 'Trust', desc: 'Your safety and satisfaction are our top priorities', color: 'from-blue-500 to-cyan-500' },
  { icon: Zap, title: 'Innovation', desc: 'Constantly evolving to provide cutting-edge experiences', color: 'from-yellow-500 to-orange-500' },
  { icon: Target, title: 'Excellence', desc: 'Striving for perfection in every detail', color: 'from-purple-500 to-violet-500' }
];

export default function AboutSection({ onBookNow }) {
  const [activeTeamMember, setActiveTeamMember] = useState(null);
  const [isVideoPlaying, setIsVideoPlaying] = useState(false);
  const [activeMilestone, setActiveMilestone] = useState(2);

  const stats = [
    { icon: Globe, value: 120, suffix: '+', label: 'Countries' },
    { icon: Users, value: 50, suffix: 'K+', label: 'Happy Travelers' },
    { icon: Award, value: 35, suffix: '+', label: 'Awards Won' },
    { icon: Coffee, value: 10, suffix: '+', label: 'Years Experience' }
  ];

  return (
    <section id="about" className="relative py-24 overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-purple-500/20 rounded-full blur-3xl animate-pulse" />
      <div className="absolute bottom-20 right-10 w-96 h-96 bg-blue-500/20 rounded-full blur-3xl animate-pulse" />
      
      <div className="max-w-screen-2xl mx-auto px-4 sm:px-6 lg:px-12 xl:px-20 relative z-10">
        
        {/* Hero Section */}
        <div className="text-center mb-20">
          <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md px-6 py-2 rounded-full border border-white/20 mb-6">
            <Compass className="w-4 h-4 text-blue-400 animate-spin" style={{ animationDuration: '8s' }} />
            <span className="text-white/90 font-semibold">About Voyage Vista</span>
          </div>
          <h2 className="text-5xl md:text-6xl font-black text-white mb-6">
            Crafting Dreams Into
            <span className="block text-gradient-blue-purple-pink">Unforgettable Journeys</span>
          </h2>
          <p className="text-xl text-white/60 max-w-3xl mx-auto leading-relaxed">
            We're not just a travel company—we're dreamweavers, adventure architects, 
            and memory makers. Every journey we craft is a masterpiece waiting to unfold.
          </p>
        </div>

        {/* Video/Story Section */}
        <div className="relative mb-24">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="relative group">
              <div className="relative rounded-3xl overflow-hidden shadow-2xl shadow-purple-500/20">
                <img 
                  src="https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=800&h=600&fit=crop"
                  alt="Our Story"
                  className="w-full h-96 object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-linear-to-t from-black/60 via-transparent to-transparent" />
                
                {/* Play button */}
                <button 
                  onClick={() => setIsVideoPlaying(!isVideoPlaying)}
                  className="absolute inset-0 flex items-center justify-center"
                >
                  <div className="relative">
                    <div className="absolute inset-0 bg-white/30 rounded-full blur-xl animate-ping" />
                    <div className="relative w-20 h-20 bg-linear-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center hover:scale-110 transition-transform shadow-2xl">
                      {isVideoPlaying ? (
                        <Pause className="w-8 h-8 text-white" />
                      ) : (
                        <Play className="w-8 h-8 text-white ml-1" />
                      )}
                    </div>
                  </div>
                </button>
              </div>
              
              {/* Floating badge */}
              <div className="absolute -bottom-6 -right-6 bg-linear-to-r from-blue-500 to-purple-500 p-4 rounded-2xl shadow-2xl">
                <div className="text-white text-center">
                  <div className="text-3xl font-black">10+</div>
                  <div className="text-sm opacity-80">Years of Excellence</div>
                </div>
              </div>
            </div>

            <div className="space-y-6">
              <h3 className="text-4xl font-bold text-white">
                Our Story Began With a
                <span className="text-gradient-blue-purple-pink block">Simple Question</span>
              </h3>
              <p className="text-white/70 text-lg leading-relaxed">
                "What if travel could be more than just visiting places?" In 2015, our founders 
                set out to redefine what it means to explore the world. We believed that every 
                journey should tell a story, create connections, and transform lives.
              </p>
              <p className="text-white/70 text-lg leading-relaxed">
                Today, we've helped over 50,000 travelers discover their own extraordinary 
                stories across 120+ countries. But for us, this is just the beginning.
              </p>
              
              <div className="flex flex-wrap gap-4 pt-4">
                {['Personalized Trips', 'Local Experts', '24/7 Support', 'Eco-Friendly'].map((item, idx) => (
                  <div key={idx} className="flex items-center gap-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full border border-white/20">
                    <CheckCircle className="w-4 h-4 text-green-400" />
                    <span className="text-white/90 text-sm">{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Animated Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-24">
          {stats.map((stat, idx) => {
            const { count, ref } = useCounter(stat.value);
            return (
              <div 
                key={idx} 
                ref={ref}
                className="relative group"
              >
                <div className="absolute inset-0 bg-linear-to-r from-blue-500/20 to-purple-500/20 rounded-2xl blur-xl group-hover:blur-2xl transition-all" />
                <div className="relative bg-white/10 backdrop-blur-xl p-8 rounded-2xl border border-white/20 text-center hover:border-purple-500/50 transition-all hover:-translate-y-2">
                  <div className="inline-flex p-4 bg-linear-to-r from-blue-500 to-purple-500 rounded-xl mb-4">
                    <stat.icon className="w-8 h-8 text-white" />
                  </div>
                  <div className="text-4xl font-black text-white mb-2">
                    {count}{stat.suffix}
                  </div>
                  <div className="text-white/60">{stat.label}</div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Values Section */}
        <div className="mb-24">
          <div className="text-center mb-12">
            <h3 className="text-4xl font-bold text-white mb-4">
              Our Core <span className="text-gradient-blue-purple-pink">Values</span>
            </h3>
            <p className="text-white/60 max-w-2xl mx-auto">
              The principles that guide every journey we create
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, idx) => (
              <div 
                key={idx}
                className="group relative"
              >
                <div className={`absolute inset-0 bg-linear-to-r ${value.color} rounded-2xl blur-xl opacity-0 group-hover:opacity-30 transition-opacity`} />
                <div className="relative bg-white/5 backdrop-blur-xl p-8 rounded-2xl border border-white/10 hover:border-white/30 transition-all h-full">
                  <div className={`inline-flex p-4 bg-linear-to-r ${value.color} rounded-xl mb-4 group-hover:scale-110 transition-transform`}>
                    <value.icon className="w-6 h-6 text-white" />
                  </div>
                  <h4 className="text-xl font-bold text-white mb-2">{value.title}</h4>
                  <p className="text-white/60">{value.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Timeline Section */}
        <div className="mb-24">
          <div className="text-center mb-12">
            <h3 className="text-4xl font-bold text-white mb-4">
              Our <span className="text-gradient-blue-purple-pink">Journey</span>
            </h3>
            <p className="text-white/60 max-w-2xl mx-auto">
              A decade of crafting unforgettable travel experiences
            </p>
          </div>

          {/* Timeline */}
          <div className="relative">
            {/* Timeline line */}
            <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-1 bg-linear-to-b from-blue-500 via-purple-500 to-pink-500 rounded-full hidden md:block" />
            
            <div className="space-y-12">
              {milestones.map((milestone, idx) => (
                <div 
                  key={idx}
                  className={`relative flex items-center ${idx % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'} flex-col md:gap-8`}
                  onMouseEnter={() => setActiveMilestone(idx)}
                >
                  <div className={`flex-1 ${idx % 2 === 0 ? 'md:text-right' : 'md:text-left'} text-center md:text-inherit`}>
                    <div 
                      className={`inline-block bg-white/10 backdrop-blur-xl p-6 rounded-2xl border transition-all ${
                        activeMilestone === idx 
                          ? 'border-purple-500 shadow-lg shadow-purple-500/20 scale-105' 
                          : 'border-white/20'
                      }`}
                    >
                      <div className="text-3xl font-black text-gradient-blue-purple-pink mb-2">
                        {milestone.year}
                      </div>
                      <h4 className="text-xl font-bold text-white mb-2">{milestone.title}</h4>
                      <p className="text-white/60">{milestone.desc}</p>
                    </div>
                  </div>
                  
                  {/* Center dot */}
                  <div className={`relative z-10 w-6 h-6 rounded-full border-4 transition-all ${
                    activeMilestone === idx 
                      ? 'bg-purple-500 border-white scale-150' 
                      : 'bg-white/20 border-white/40'
                  }`}>
                    {activeMilestone === idx && (
                      <div className="absolute inset-0 bg-purple-500 rounded-full animate-ping" />
                    )}
                  </div>
                  
                  <div className="flex-1 hidden md:block" />
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Team Section */}
        <div className="mb-24">
          <div className="text-center mb-12">
            <h3 className="text-4xl font-bold text-white mb-4">
              Meet Our <span className="text-gradient-blue-purple-pink">Dream Team</span>
            </h3>
            <p className="text-white/60 max-w-2xl mx-auto">
              Passionate explorers dedicated to making your travel dreams come true
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {teamMembers.map((member, idx) => (
              <div 
                key={idx}
                className="group relative"
                onMouseEnter={() => setActiveTeamMember(idx)}
                onMouseLeave={() => setActiveTeamMember(null)}
              >
                <div className="relative bg-white/5 backdrop-blur-xl rounded-3xl overflow-hidden border border-white/10 hover:border-purple-500/50 transition-all">
                  <div className="relative h-72 overflow-hidden">
                    <img 
                      src={member.image}
                      alt={member.name}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-linear-to-t from-slate-900 via-transparent to-transparent" />
                    
                    {/* Hover overlay */}
                    <div className={`absolute inset-0 bg-linear-to-t from-purple-900/90 via-purple-900/50 to-transparent flex items-end p-6 transition-opacity ${
                      activeTeamMember === idx ? 'opacity-100' : 'opacity-0'
                    }`}>
                      <p className="text-white/90 text-sm">{member.bio}</p>
                    </div>
                  </div>
                  
                  <div className="p-6 text-center">
                    <h4 className="text-xl font-bold text-white mb-1">{member.name}</h4>
                    <p className="text-purple-400 text-sm">{member.role}</p>
                  </div>
                  
                  {/* Decorative corner */}
                  <div className="absolute top-4 right-4 w-12 h-12 border-t-2 border-r-2 border-purple-500/50 rounded-tr-2xl opacity-0 group-hover:opacity-100 transition-opacity" />
                  <div className="absolute bottom-4 left-4 w-12 h-12 border-b-2 border-l-2 border-blue-500/50 rounded-bl-2xl opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Call to Action */}
        <div className="relative">
          <div className="absolute inset-0 bg-linear-to-r from-blue-500/20 via-purple-500/20 to-pink-500/20 rounded-3xl blur-xl" />
          <div className="relative bg-white/10 backdrop-blur-2xl rounded-3xl p-12 border border-white/20 text-center overflow-hidden">
            {/* Animated background elements */}
            <div className="absolute top-0 left-0 w-full h-full overflow-hidden">
              <div className="absolute -top-12 -left-12 w-48 h-48 bg-blue-500/20 rounded-full blur-3xl animate-pulse" />
              <div className="absolute -bottom-12 -right-12 w-48 h-48 bg-purple-500/20 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
            </div>
            
            <div className="relative z-10">
              <div className="inline-flex items-center gap-2 mb-6">
                <Plane className="w-8 h-8 text-blue-400" />
                <Star className="w-6 h-6 text-yellow-400 animate-pulse" />
                <Mountain className="w-8 h-8 text-purple-400" />
              </div>
              
              <h3 className="text-4xl md:text-5xl font-black text-white mb-4">
                Ready to Start Your
                <span className="block text-gradient-blue-purple-pink">Adventure?</span>
              </h3>
              
              <p className="text-xl text-white/70 max-w-2xl mx-auto mb-8">
                Join thousands of travelers who have discovered extraordinary experiences with Voyage Vista
              </p>
              
              <div className="flex flex-wrap justify-center gap-4">
                <button 
                  onClick={onBookNow}
                  className="group relative bg-linear-to-r from-blue-500 via-purple-500 to-pink-500 text-white px-10 py-4 rounded-full font-bold overflow-hidden shadow-2xl shadow-purple-500/30 hover:shadow-purple-500/50 transition-shadow"
                >
                  <span className="relative z-10 flex items-center gap-2">
                    Start Planning
                    <ArrowRight className="w-5 h-5 group-hover:translate-x-2 transition-transform" />
                  </span>
                </button>
                
                <button 
                  onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
                  className="bg-white/10 backdrop-blur-sm text-white px-10 py-4 rounded-full font-bold border-2 border-white/20 hover:bg-white/20 transition-all hover:scale-105"
                >
                  Contact Us
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
