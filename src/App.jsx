// src/App.jsx
import React, { useState, useEffect } from 'react';
import Navigation from './components/Navigation';
import HeroSection from './components/HeroSection';
import SearchSection from './components/SearchSection';
import FeaturesSection from './components/FeaturesSection';
import DestinationsSection from './components/DestinationsSection';
import PackagesSection from './components/PackagesSection';
import GallerySection from './components/GallerySection';
import AboutSection from './components/AboutSection';
import ContactSection from './components/ContactSection';
import TestimonialsSection from './components/TestimonialsSection';
import NewsletterSection from './components/NewsletterSection';
import Footer from './components/Footer';
import AnimatedBackground from './components/AnimatedBackground';
import BackToTop from './components/BackToTop';
import ThemeToggle from './components/ThemeToggle';
import WishlistPanel from './components/WishlistPanel';
import CursorTrail from './components/CursorTrail';
import ScrollProgress from './components/ScrollProgress';
import FloatingElements from './components/FloatingElements';
import ParticleField from './components/ParticleField';
import BookingModal from './components/BookingModal';
import destinations from './data/destinations';
import { Heart } from 'lucide-react';

export default function VoyageVista() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrollY, setScrollY] = useState(0);
  const [activeCard, setActiveCard] = useState(null);
  const [cursorPos, setCursorPos] = useState({ x: 0, y: 0 });
  const [isDark, setIsDark] = useState(true);
  const [wishlist, setWishlist] = useState([]);
  const [isWishlistOpen, setIsWishlistOpen] = useState(false);
  const [isBookingOpen, setIsBookingOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    const handleMouseMove = (e) => setCursorPos({ x: e.clientX, y: e.clientY });
    
    window.addEventListener('scroll', handleScroll);
    window.addEventListener('mousemove', handleMouseMove);
    
    // Load wishlist from localStorage
    const savedWishlist = localStorage.getItem('voyageVistaWishlist');
    if (savedWishlist) {
      setWishlist(JSON.parse(savedWishlist));
    }
    
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  // Save wishlist to localStorage
  useEffect(() => {
    localStorage.setItem('voyageVistaWishlist', JSON.stringify(wishlist));
  }, [wishlist]);

  const toggleWishlist = (destName) => {
    setWishlist(prev => 
      prev.includes(destName) 
        ? prev.filter(name => name !== destName)
        : [...prev, destName]
    );
  };

  return (
    <div className={`min-h-screen overflow-hidden relative transition-all duration-500 ${isDark ? 'dark bg-gradient-slate-purple-slate' : 'light bg-gradient-light'}`}>
      {/* Visual Effects */}
      <ScrollProgress />
      <CursorTrail />
      <ParticleField isDark={isDark} />
      <FloatingElements scrollY={scrollY} isDark={isDark} />
      <AnimatedBackground scrollY={scrollY} isDark={isDark} />
      
      <Navigation 
        isMenuOpen={isMenuOpen} 
        setIsMenuOpen={setIsMenuOpen} 
        isDark={isDark}
        onBookNow={() => setIsBookingOpen(true)}
      />
      
      {/* Theme Toggle */}
      <ThemeToggle isDark={isDark} setIsDark={setIsDark} />
      
      {/* Wishlist Toggle Button */}
      <button
        onClick={() => setIsWishlistOpen(true)}
        className={`fixed top-24 right-24 z-50 p-3 backdrop-blur-xl rounded-full border transition-all hover:scale-110 group shadow-lg ${
          isDark 
            ? 'bg-white/10 border-white/20 hover:bg-white/20' 
            : 'bg-indigo-500/20 border-indigo-300/30 hover:bg-indigo-500/30'
        }`}
      >
        <Heart className={`w-6 h-6 ${wishlist.length > 0 ? 'text-red-400 fill-red-400' : 'text-white'}`} />
        {wishlist.length > 0 && (
          <span className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 rounded-full text-white text-xs flex items-center justify-center font-bold">
            {wishlist.length}
          </span>
        )}
      </button>
      
      <main>
        <HeroSection scrollY={scrollY} cursorPos={cursorPos} onBookNow={() => setIsBookingOpen(true)} />
        <SearchSection />
        <FeaturesSection />
        <DestinationsSection 
          activeCard={activeCard} 
          setActiveCard={setActiveCard}
          wishlist={wishlist}
          onToggleWishlist={toggleWishlist}
        />
        <PackagesSection />
        <GallerySection />
        <AboutSection onBookNow={() => setIsBookingOpen(true)} />
        <ContactSection />
        <TestimonialsSection />
        <NewsletterSection />
      </main>
      
      <Footer />
      
      {/* Back to Top Button */}
      <BackToTop />
      
      {/* Wishlist Panel */}
      <WishlistPanel 
        isOpen={isWishlistOpen}
        onClose={() => setIsWishlistOpen(false)}
        wishlist={wishlist}
        onRemove={toggleWishlist}
        destinations={destinations}
      />
      
      {/* Booking Modal */}
      <BookingModal 
        isOpen={isBookingOpen}
        onClose={() => setIsBookingOpen(false)}
        isDark={isDark}
      />
    </div>
  );
}