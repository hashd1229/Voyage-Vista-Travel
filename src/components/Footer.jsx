import React from 'react';
import { Plane, Facebook, Instagram, Twitter, Linkedin, Mail, Phone, MapPin, ArrowUp, ExternalLink } from 'lucide-react';

export default function Footer() {
  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const quickLinks = [
    { label: 'Home', sectionId: 'home' },
    { label: 'Destinations', sectionId: 'destinations' },
    { label: 'Packages', sectionId: 'packages' },
    { label: 'About Us', sectionId: 'about' },
    { label: 'Contact', sectionId: 'contact' },
  ];

  const supportLinks = [
    { label: 'Help Center', href: '#', isExternal: false },
    { label: 'FAQs', href: '#', isExternal: false },
    { label: 'Privacy Policy', href: '#', isExternal: false },
    { label: 'Terms of Service', href: '#', isExternal: false },
    { label: 'Cancellation Policy', href: '#', isExternal: false },
  ];

  const socialLinks = [
    { icon: Facebook, label: 'Facebook', href: 'https://facebook.com', color: 'hover:text-blue-400' },
    { icon: Instagram, label: 'Instagram', href: 'https://instagram.com', color: 'hover:text-pink-400' },
    { icon: Twitter, label: 'Twitter', href: 'https://twitter.com', color: 'hover:text-sky-400' },
    { icon: Linkedin, label: 'LinkedIn', href: 'https://linkedin.com', color: 'hover:text-blue-500' },
  ];

  return (
    <footer className="relative mt-20 border-t border-white/10 w-full bg-linear-to-b from-transparent to-black/20">
      <div className="w-full px-4 sm:px-6 lg:px-12 xl:px-20 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand Column */}
          <div className="lg:col-span-1">
            <button 
              onClick={scrollToTop}
              className="flex items-center space-x-3 mb-6 group"
            >
              <div className="p-2 bg-linear-to-r from-blue-500 to-purple-500 rounded-xl group-hover:scale-110 transition-transform">
                <Plane className="w-8 h-8 text-white" />
              </div>
              <span className="text-2xl font-black bg-linear-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
                Voyage Vista
              </span>
            </button>
            <p className="text-white/60 leading-relaxed mb-6">
              Your gateway to unforgettable adventures around the world. Discover, explore, and create memories that last a lifetime.
            </p>
            
            {/* Contact Info */}
            <div className="space-y-3">
              <a href="mailto:hello@voyagevista.com" className="flex items-center gap-3 text-white/60 hover:text-white transition-colors group">
                <Mail className="w-4 h-4 text-purple-400 group-hover:scale-110 transition-transform" />
                <span>hello@voyagevista.com</span>
              </a>
              <a href="tel:+1234567890" className="flex items-center gap-3 text-white/60 hover:text-white transition-colors group">
                <Phone className="w-4 h-4 text-purple-400 group-hover:scale-110 transition-transform" />
                <span>+94 81 593 4567</span>
              </a>
              <div className="flex items-center gap-3 text-white/60">
                <MapPin className="w-4 h-4 text-purple-400" />
                <span>43 Voyage Vista Lane, Kandy</span>
              </div>
            </div>
          </div>
          
          {/* Quick Links Column */}
          <div>
            <h4 className="text-white font-bold mb-6 flex items-center gap-2">
              <span className="w-8 h-0.5 bg-linear-to-r from-blue-500 to-purple-500 rounded-full" />
              Quick Links
            </h4>
            <ul className="space-y-3">
              {quickLinks.map((link, idx) => (
                <li key={idx}>
                  <button 
                    onClick={() => scrollToSection(link.sectionId)}
                    className="text-white/60 hover:text-white transition-all flex items-center space-x-2 group w-full text-left"
                  >
                    <span className="w-0 h-0.5 bg-linear-to-r from-blue-500 to-purple-500 group-hover:w-4 transition-all duration-300" />
                    <span className="group-hover:translate-x-1 transition-transform">{link.label}</span>
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Support Column */}
          <div>
            <h4 className="text-white font-bold mb-6 flex items-center gap-2">
              <span className="w-8 h-0.5 bg-linear-to-r from-purple-500 to-pink-500 rounded-full" />
              Support
            </h4>
            <ul className="space-y-3">
              {supportLinks.map((link, idx) => (
                <li key={idx}>
                  <a 
                    href={link.href}
                    className="text-white/60 hover:text-white transition-all flex items-center space-x-2 group"
                  >
                    <span className="w-0 h-0.5 bg-linear-to-r from-purple-500 to-pink-500 group-hover:w-4 transition-all duration-300" />
                    <span className="group-hover:translate-x-1 transition-transform">{link.label}</span>
                    {link.isExternal && <ExternalLink className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Social & Newsletter Column */}
          <div>
            <h4 className="text-white font-bold mb-6 flex items-center gap-2">
              <span className="w-8 h-0.5 bg-linear-to-r from-pink-500 to-red-500 rounded-full" />
              Connect With Us
            </h4>
            
            {/* Social Links */}
            <div className="flex gap-3 mb-8">
              {socialLinks.map((social, idx) => (
                <a
                  key={idx}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`p-3 bg-white/10 backdrop-blur-sm rounded-xl border border-white/10 text-white/70 ${social.color} hover:border-white/30 hover:scale-110 transition-all`}
                  title={social.label}
                >
                  <social.icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>
        </div>
        
        {/* Bottom Bar */}
        <div className="border-t border-white/10 mt-12 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-white/40 text-sm">
            © 2025 Voyage Vista. All rights reserved. Made with ❤️ for travelers
          </p>
          
          {/* Back to Top Button */}
          <button
            onClick={scrollToTop}
            className="flex items-center gap-2 px-4 py-2 bg-white/10 hover:bg-white/20 rounded-full text-white/60 hover:text-white transition-all group"
          >
            <span className="text-sm">Back to top</span>
            <ArrowUp className="w-4 h-4 group-hover:-translate-y-1 transition-transform" />
          </button>
        </div>
      </div>
    </footer>
  );
}