import React, { useState, useEffect } from 'react';
import { Star, ChevronLeft, ChevronRight, Quote } from 'lucide-react';

const testimonials = [
  {
    id: 1,
    name: 'Sarah Johnson',
    location: 'New York, USA',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop',
    rating: 5,
    text: 'Voyage Vista made our honeymoon absolutely magical! The attention to detail and personalized recommendations exceeded all our expectations.',
    trip: 'Santorini, Greece'
  },
  {
    id: 2,
    name: 'Michael Chen',
    location: 'Toronto, Canada',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop',
    rating: 5,
    text: 'The best travel experience I\'ve ever had. Their local guides in Bali were incredibly knowledgeable and friendly.',
    trip: 'Bali, Indonesia'
  },
  {
    id: 3,
    name: 'Emma Williams',
    location: 'London, UK',
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop',
    rating: 5,
    text: 'From booking to the actual trip, everything was seamless. I\'ve already booked my next adventure with them!',
    trip: 'Paris, France'
  },
  {
    id: 4,
    name: 'David Park',
    location: 'Seoul, Korea',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop',
    rating: 5,
    text: 'Outstanding service and unbeatable prices. The Dubai package was worth every penny!',
    trip: 'Dubai, UAE'
  }
];

export default function TestimonialsSection() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  useEffect(() => {
    if (!isAutoPlaying) return;
    
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % testimonials.length);
    }, 5000);

    return () => clearInterval(interval);
  }, [isAutoPlaying]);

  const goToPrevious = () => {
    setIsAutoPlaying(false);
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  const goToNext = () => {
    setIsAutoPlaying(false);
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  return (
    <section className="relative py-20 overflow-hidden">
      <div className="max-w-screen-2xl mx-auto px-4 sm:px-6 lg:px-12 xl:px-20">
        <div className="text-center mb-16">
          <div className="inline-block bg-white/10 backdrop-blur-md px-6 py-2 rounded-full border border-white/20 mb-6">
            <span className="text-white/90 font-semibold">Testimonials</span>
          </div>
          <h2 className="text-5xl font-black text-white mb-4">
            What Our Travelers
            <span className="block text-gradient-blue-purple-pink">Say About Us</span>
          </h2>
          <p className="text-xl text-white/60 max-w-2xl mx-auto">
            Real stories from real adventurers who explored with Voyage Vista
          </p>
        </div>

        <div className="relative">
          {/* Main testimonial card */}
          <div className="relative bg-white/10 backdrop-blur-2xl rounded-3xl p-8 md:p-12 border border-white/20 max-w-4xl mx-auto overflow-hidden">
            <div className="absolute top-8 right-8 opacity-20">
              <Quote className="w-24 h-24 text-purple-400" />
            </div>

            <div className="flex flex-col md:flex-row items-center gap-8">
            <div className="relative shrink-0">
              <div className="w-24 h-24 md:w-32 md:h-32 rounded-full overflow-hidden border-4 border-purple-400/50 shadow-2xl shadow-purple-500/30">
                <img
                  src={testimonials[currentIndex].avatar}
                  alt={testimonials[currentIndex].name}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute -bottom-2 -right-2 bg-linear-to-r from-blue-500 to-purple-500 rounded-full p-2">
                <Star className="w-4 h-4 text-white fill-white" />
              </div>
            </div>

            <div className="flex-1 text-center md:text-left">
                <div className="flex justify-center md:justify-start gap-1 mb-4">
                  {[...Array(testimonials[currentIndex].rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 text-yellow-400 fill-yellow-400" />
                  ))}
                </div>

                <p className="text-white/90 text-lg md:text-xl leading-relaxed mb-6 italic">
                  "{testimonials[currentIndex].text}"
                </p>

                <div>
                  <h4 className="text-white font-bold text-xl">{testimonials[currentIndex].name}</h4>
                  <p className="text-white/60">{testimonials[currentIndex].location}</p>
                  <p className="text-purple-400 text-sm mt-1">Trip to {testimonials[currentIndex].trip}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Navigation buttons */}
          <div className="flex justify-center items-center gap-4 mt-8">
            <button
              onClick={goToPrevious}
              className="p-3 rounded-full bg-white/10 hover:bg-white/20 border border-white/20 transition-all hover:scale-110"
            >
              <ChevronLeft className="w-6 h-6 text-white" />
            </button>

            <div className="flex gap-2">
              {testimonials.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => {
                    setIsAutoPlaying(false);
                    setCurrentIndex(idx);
                  }}
                  className={`w-3 h-3 rounded-full transition-all ${
                    idx === currentIndex
                      ? 'bg-linear-to-r from-blue-500 to-purple-500 w-8'
                      : 'bg-white/30 hover:bg-white/50'
                  }`}
                />
              ))}
            </div>

            <button
              onClick={goToNext}
              className="p-3 rounded-full bg-white/10 hover:bg-white/20 border border-white/20 transition-all hover:scale-110"
            >
              <ChevronRight className="w-6 h-6 text-white" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
