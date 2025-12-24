import React, { useState } from 'react';
import { 
  Mail, Phone, MapPin, Send, Clock, Globe,
  MessageCircle, Headphones, CheckCircle, Sparkles
} from 'lucide-react';

const contactMethods = [
  {
    icon: Phone,
    title: 'Call Us',
    info: '+94 81 593 4567',
    subInfo: 'Mon-Fri 9am-6pm EST',
    color: 'from-green-500 to-emerald-500',
    hoverBg: 'group-hover:bg-green-500/20'
  },
  {
    icon: Mail,
    title: 'Email Us',
    info: 'hello@voyagevista.com',
    subInfo: 'We reply within 24hrs',
    color: 'from-blue-500 to-cyan-500',
    hoverBg: 'group-hover:bg-blue-500/20'
  },
  {
    icon: MapPin,
    title: 'Visit Us',
    info: '43 Voyage Vista Lane',
    subInfo: 'Kandy, Sri Lanka',
    color: 'from-purple-500 to-pink-500',
    hoverBg: 'group-hover:bg-purple-500/20'
  },
  {
    icon: Clock,
    title: 'Working Hours',
    info: 'Mon - Sat: 9AM - 8PM',
    subInfo: 'Sunday: 10AM - 6PM',
    color: 'from-orange-500 to-amber-500',
    hoverBg: 'group-hover:bg-orange-500/20'
  }
];

export default function ContactSection() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [focusedField, setFocusedField] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate form submission
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
      setFormData({ name: '', email: '', subject: '', message: '' });
      
      setTimeout(() => setIsSubmitted(false), 5000);
    }, 2000);
  };

  const handleChange = (e) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  return (
    <section id="contact" className="relative py-24 overflow-hidden">
      {/* Decorative background elements */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-200 h-200 bg-pink-500/5 rounded-full blur-3xl" />
      
      <div className="max-w-screen-2xl mx-auto px-4 sm:px-6 lg:px-12 xl:px-20 relative z-10">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md px-6 py-2 rounded-full border border-white/20 mb-6">
            <MessageCircle className="w-4 h-4 text-blue-400" />
            <span className="text-white/90 font-semibold">Get In Touch</span>
          </div>
          <h2 className="text-5xl md:text-6xl font-black text-white mb-6">
            Let's Plan Your
            <span className="block text-gradient-blue-purple-pink">Dream Adventure</span>
          </h2>
          <p className="text-xl text-white/60 max-w-2xl mx-auto">
            Have questions? We'd love to hear from you. Send us a message and we'll respond as soon as possible.
          </p>
        </div>

        {/* Contact Methods Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {contactMethods.map((method, idx) => (
            <div 
              key={idx}
              className={`group relative bg-white/5 backdrop-blur-xl rounded-2xl p-6 border border-white/10 hover:border-white/30 transition-all duration-300 hover:-translate-y-2 cursor-pointer overflow-hidden`}
            >
              <div className={`absolute inset-0 ${method.hoverBg} transition-colors duration-300`} />
              <div className="relative z-10">
                <div className={`inline-flex p-4 bg-linear-to-r ${method.color} rounded-xl mb-4 group-hover:scale-110 transition-transform shadow-lg`}>
                  <method.icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-lg font-bold text-white mb-1">{method.title}</h3>
                <p className="text-white/90 font-medium">{method.info}</p>
                <p className="text-white/50 text-sm mt-1">{method.subInfo}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Main Contact Area */}
        <div className="grid lg:grid-cols-5 gap-8">
          {/* Contact Form */}
          <div className="lg:col-span-3">
            <div className="relative bg-white/5 backdrop-blur-2xl rounded-3xl p-8 md:p-10 border border-white/10 overflow-hidden">
              {/* Form background decoration */}
              <div className="absolute top-0 right-0 w-64 h-64 bg-purple-500/10 rounded-full blur-3xl" />
              <div className="absolute bottom-0 left-0 w-64 h-64 bg-blue-500/10 rounded-full blur-3xl" />
              
              <div className="relative z-10">
                <div className="flex items-center gap-3 mb-8">
                  <div className="p-3 bg-linear-to-r from-blue-500 to-purple-500 rounded-xl">
                    <Send className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold text-white">Send Us a Message</h3>
                    <p className="text-white/60 text-sm">Fill out the form and we'll get back to you</p>
                  </div>
                </div>

                {isSubmitted ? (
                  <div className="flex flex-col items-center justify-center py-16 text-center">
                    <div className="w-20 h-20 bg-linear-to-r from-green-500 to-emerald-500 rounded-full flex items-center justify-center mb-6 animate-bounce">
                      <CheckCircle className="w-10 h-10 text-white" />
                    </div>
                    <h4 className="text-2xl font-bold text-white mb-2">Message Sent!</h4>
                    <p className="text-white/60">Thank you for reaching out. We'll get back to you soon!</p>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid md:grid-cols-2 gap-6">
                      <div className="relative">
                        <label className="text-white/80 text-sm font-medium mb-2 block">Your Name</label>
                        <input
                          type="text"
                          name="name"
                          value={formData.name}
                          onChange={handleChange}
                          onFocus={() => setFocusedField('name')}
                          onBlur={() => setFocusedField(null)}
                          required
                          className={`w-full bg-white/5 border-2 ${focusedField === 'name' ? 'border-purple-500' : 'border-white/10'} rounded-xl px-4 py-4 text-white placeholder-white/40 focus:outline-none transition-all`}
                          placeholder="John Doe"
                        />
                      </div>
                      <div className="relative">
                        <label className="text-white/80 text-sm font-medium mb-2 block">Email Address</label>
                        <input
                          type="email"
                          name="email"
                          value={formData.email}
                          onChange={handleChange}
                          onFocus={() => setFocusedField('email')}
                          onBlur={() => setFocusedField(null)}
                          required
                          className={`w-full bg-white/5 border-2 ${focusedField === 'email' ? 'border-purple-500' : 'border-white/10'} rounded-xl px-4 py-4 text-white placeholder-white/40 focus:outline-none transition-all`}
                          placeholder="john@example.com"
                        />
                      </div>
                    </div>

                    <div className="relative">
                      <label className="text-white/80 text-sm font-medium mb-2 block">Subject</label>
                      <input
                        type="text"
                        name="subject"
                        value={formData.subject}
                        onChange={handleChange}
                        onFocus={() => setFocusedField('subject')}
                        onBlur={() => setFocusedField(null)}
                        required
                        className={`w-full bg-white/5 border-2 ${focusedField === 'subject' ? 'border-purple-500' : 'border-white/10'} rounded-xl px-4 py-4 text-white placeholder-white/40 focus:outline-none transition-all`}
                        placeholder="How can we help you?"
                      />
                    </div>

                    <div className="relative">
                      <label className="text-white/80 text-sm font-medium mb-2 block">Your Message</label>
                      <textarea
                        name="message"
                        value={formData.message}
                        onChange={handleChange}
                        onFocus={() => setFocusedField('message')}
                        onBlur={() => setFocusedField(null)}
                        required
                        rows={5}
                        className={`w-full bg-white/5 border-2 ${focusedField === 'message' ? 'border-purple-500' : 'border-white/10'} rounded-xl px-4 py-4 text-white placeholder-white/40 focus:outline-none transition-all resize-none`}
                        placeholder="Tell us about your dream trip..."
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="relative w-full bg-linear-to-r from-blue-500 via-purple-500 to-pink-500 text-white py-4 rounded-xl font-bold overflow-hidden group disabled:opacity-70 disabled:cursor-not-allowed"
                    >
                      <span className="relative z-10 flex items-center justify-center gap-2">
                        {isSubmitting ? (
                          <>
                            <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                            Sending...
                          </>
                        ) : (
                          <>
                            <Send className="w-5 h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                            Send Message
                          </>
                        )}
                      </span>
                      <div className="absolute inset-0 bg-linear-to-r from-pink-500 via-purple-500 to-blue-500 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>

          {/* Side Panel */}
          <div className="lg:col-span-2 space-y-6">
            {/* Quick Support Card */}
            <div className="relative bg-linear-to-br from-blue-500/20 via-purple-500/20 to-pink-500/20 backdrop-blur-2xl rounded-3xl p-8 border border-white/20 overflow-hidden">
              <div className="absolute top-4 right-4">
                <Sparkles className="w-8 h-8 text-yellow-400 animate-pulse" />
              </div>
              
              <div className="flex items-center gap-4 mb-6">
                <div className="p-4 bg-linear-to-r from-blue-500 to-purple-500 rounded-2xl">
                  <Headphones className="w-8 h-8 text-white" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-white">24/7 Support</h3>
                  <p className="text-white/60 text-sm">We're here to help anytime</p>
                </div>
              </div>
              
              <p className="text-white/70 mb-6">
                Need immediate assistance? Our travel experts are available around the clock to help you plan the perfect trip.
              </p>
              
              <button className="w-full bg-white/10 hover:bg-white/20 backdrop-blur-sm text-white py-3 rounded-xl font-semibold border border-white/20 transition-all hover:scale-105 flex items-center justify-center gap-2">
                <Phone className="w-5 h-5" />
                Start Live Chat
              </button>
            </div>

            {/* Map Preview Card */}
            <div className="relative bg-white/5 backdrop-blur-2xl rounded-3xl overflow-hidden border border-white/10">
              <div className="h-48 bg-linear-to-br from-slate-800 to-slate-900 relative">
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center">
                    <Globe className="w-16 h-16 text-purple-400/50 mx-auto mb-2 animate-pulse" />
                    <p className="text-white/40 text-sm">Interactive Map</p>
                  </div>
                </div>
                {/* Map pin animation */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
                  <div className="relative">
                    <div className="absolute inset-0 bg-red-500 rounded-full animate-ping opacity-30" />
                    <MapPin className="w-8 h-8 text-red-500 relative z-10" />
                  </div>
                </div>
              </div>
              <div className="p-6">
                <h4 className="text-white font-bold mb-1">Our Headquarters</h4>
                <p className="text-white/60 text-sm"> Travel Avenue, Suite 456</p>
                <p className="text-white/60 text-sm">New York, NY 10001, USA</p>
                
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
