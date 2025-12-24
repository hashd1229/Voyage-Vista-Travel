import React, { useState } from 'react';
import { Mail, Send, CheckCircle, Loader2, Plane } from 'lucide-react';

export default function NewsletterSection() {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState('idle'); // idle, loading, success, error
  const [message, setMessage] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!email || !email.includes('@')) {
      setStatus('error');
      setMessage('Please enter a valid email address');
      return;
    }

    setStatus('loading');
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    setStatus('success');
    setMessage('Welcome aboard! Check your inbox for travel inspiration.');
    setEmail('');
    
    // Reset after 5 seconds
    setTimeout(() => {
      setStatus('idle');
      setMessage('');
    }, 5000);
  };

  return (
    <section className="relative py-20">
      <div className="max-w-screen-2xl mx-auto px-4 sm:px-6 lg:px-12 xl:px-20">
        <div className="relative bg-linear-to-r from-blue-600/20 via-purple-600/20 to-pink-600/20 backdrop-blur-2xl rounded-3xl p-8 md:p-16 border border-white/20 overflow-hidden">
          {/* Background decorations */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-purple-500/20 rounded-full blur-3xl" />
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-blue-500/20 rounded-full blur-3xl" />
          
          <div className="absolute top-8 right-8 opacity-10">
            <Plane className="w-32 h-32 text-white transform rotate-45" />
          </div>

          <div className="relative max-w-2xl mx-auto text-center">
            <div className="inline-flex items-center space-x-2 bg-white/10 backdrop-blur-md px-4 py-2 rounded-full border border-white/20 mb-6">
              <Mail className="w-4 h-4 text-purple-400" />
              <span className="text-white/90 text-sm font-medium">Stay Updated</span>
            </div>

            <h2 className="text-4xl md:text-5xl font-black text-white mb-4">
              Get Travel Tips &
              <span className="block text-gradient-blue-purple-pink">Exclusive Deals</span>
            </h2>
            
            <p className="text-lg text-white/60 mb-8">
              Subscribe to our newsletter and be the first to know about amazing destinations, 
              special offers, and travel inspiration.
            </p>

            <form onSubmit={handleSubmit} className="relative">
              <div className="flex flex-col sm:flex-row gap-4">
                <div className="relative flex-1">
                  <Mail className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-white/40" />
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email address"
                    disabled={status === 'loading' || status === 'success'}
                    className="w-full bg-white/10 backdrop-blur-sm text-white placeholder-white/40 border-2 border-white/20 rounded-xl pl-12 pr-4 py-4 focus:outline-none focus:border-purple-400 transition-all disabled:opacity-50"
                  />
                </div>
                
                <button
                  type="submit"
                  disabled={status === 'loading' || status === 'success'}
                  className="relative bg-pink-500 hover:bg-red-500 text-white px-8 py-4 rounded-xl font-bold flex items-center justify-center space-x-2 group overflow-hidden shadow-2xl shadow-pink-500/30 disabled:opacity-70 hover:shadow-red-500/50 transition-all hover:scale-105"
                >
                  {status === 'loading' ? (
                    <Loader2 className="w-5 h-5 animate-spin" />
                  ) : status === 'success' ? (
                    <CheckCircle className="w-5 h-5" />
                  ) : (
                    <>
                      <span>Subscribe</span>
                      <Send className="w-5 h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform " />
                    </>
                  )}
                </button>
              </div>

              {message && (
                <div className={`mt-4 p-3 rounded-lg ${
                  status === 'success' 
                    ? 'bg-green-500/20 text-green-300 border border-green-500/30' 
                    : 'bg-red-500/20 text-red-300 border border-red-500/30'
                }`}>
                  {message}
                </div>
              )}
            </form>

            <p className="mt-6 text-white/40 text-sm">
              🔒 We respect your privacy. Unsubscribe at any time.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
