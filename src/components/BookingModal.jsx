import React, { useState } from 'react';
import { 
  X, Calendar, Users, MapPin, Plane, CreditCard, 
  Check, ChevronRight, ChevronLeft, Sparkles,
  Clock, Shield, Star
} from 'lucide-react';

const steps = ['Destination', 'Details', 'Payment', 'Confirm'];

const popularDestinations = [
  { name: 'Santorini, Greece', image: 'https://images.unsplash.com/photo-1613395877344-13d4a8e0d49e?w=300&h=200&fit=crop', price: 1299 },
  { name: 'Bali, Indonesia', image: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=300&h=200&fit=crop', price: 899 },
  { name: 'Paris, France', image: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=300&h=200&fit=crop', price: 1099 },
  { name: 'Tokyo, Japan', image: 'https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=300&h=200&fit=crop', price: 1499 },
  { name: 'Maldives', image: 'https://images.unsplash.com/photo-1514282401047-d79a71a590e8?w=300&h=200&fit=crop', price: 1899 },
  { name: 'Dubai, UAE', image: 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=300&h=200&fit=crop', price: 1199 },
];

export default function BookingModal({ isOpen, onClose, isDark = true }) {
  const [currentStep, setCurrentStep] = useState(0);
  const [bookingData, setBookingData] = useState({
    destination: null,
    checkIn: '',
    checkOut: '',
    guests: 2,
    name: '',
    email: '',
    phone: '',
    cardNumber: '',
    expiryDate: '',
    cvv: '',
  });
  const [isProcessing, setIsProcessing] = useState(false);
  const [isComplete, setIsComplete] = useState(false);

  if (!isOpen) return null;

  const handleNext = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(prev => prev + 1);
    }
  };

  const handleBack = () => {
    if (currentStep > 0) {
      setCurrentStep(prev => prev - 1);
    }
  };

  const handleSubmit = () => {
    setIsProcessing(true);
    setTimeout(() => {
      setIsProcessing(false);
      setIsComplete(true);
    }, 2000);
  };

  const handleClose = () => {
    setCurrentStep(0);
    setIsComplete(false);
    setBookingData({
      destination: null,
      checkIn: '',
      checkOut: '',
      guests: 2,
      name: '',
      email: '',
      phone: '',
      cardNumber: '',
      expiryDate: '',
      cvv: '',
    });
    onClose();
  };

  const selectDestination = (dest) => {
    setBookingData(prev => ({ ...prev, destination: dest }));
  };

  return (
    <div className="fixed inset-0 z-200 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
        onClick={handleClose}
      />
      
      {/* Modal */}
      <div className={`relative w-full max-w-4xl max-h-[90vh] overflow-hidden rounded-3xl shadow-2xl ${
        isDark ? 'bg-slate-900' : 'bg-white'
      }`}>
        {/* Header */}
        <div className="relative p-6 border-b border-white/10">
          <div className="absolute inset-0 bg-linear-to-r from-blue-500/20 via-purple-500/20 to-pink-500/20" />
          <div className="relative flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-linear-to-r from-blue-500 to-purple-500 rounded-xl">
                <Plane className="w-6 h-6 text-white" />
              </div>
              <div>
                <h2 className={`text-2xl font-bold ${isDark ? 'text-white' : 'text-slate-800'}`}>
                  Book Your Adventure
                </h2>
                <p className={`text-sm ${isDark ? 'text-white/60' : 'text-slate-500'}`}>
                  {isComplete ? 'Booking confirmed!' : `Step ${currentStep + 1} of ${steps.length}`}
                </p>
              </div>
            </div>
            <button
              onClick={handleClose}
              className={`p-2 rounded-full transition-colors ${
                isDark ? 'hover:bg-white/10' : 'hover:bg-slate-100'
              }`}
            >
              <X className={`w-6 h-6 ${isDark ? 'text-white' : 'text-slate-600'}`} />
            </button>
          </div>
          
          {/* Progress Steps */}
          {!isComplete && (
            <div className="relative mt-6 flex items-center justify-between">
              {steps.map((step, idx) => (
                <div key={idx} className="flex items-center">
                  <div className={`flex items-center justify-center w-10 h-10 rounded-full font-bold transition-all ${
                    idx < currentStep 
                      ? 'bg-green-500 text-white' 
                      : idx === currentStep 
                        ? 'bg-linear-to-r from-blue-500 to-purple-500 text-white' 
                        : isDark ? 'bg-white/10 text-white/50' : 'bg-slate-200 text-slate-400'
                  }`}>
                    {idx < currentStep ? <Check className="w-5 h-5" /> : idx + 1}
                  </div>
                  <span className={`ml-2 text-sm font-medium hidden sm:block ${
                    idx <= currentStep 
                      ? isDark ? 'text-white' : 'text-slate-800'
                      : isDark ? 'text-white/50' : 'text-slate-400'
                  }`}>
                    {step}
                  </span>
                  {idx < steps.length - 1 && (
                    <div className={`w-12 sm:w-20 h-1 mx-2 rounded-full ${
                      idx < currentStep 
                        ? 'bg-green-500' 
                        : isDark ? 'bg-white/10' : 'bg-slate-200'
                    }`} />
                  )}
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Content */}
        <div className="p-6 overflow-y-auto max-h-[60vh]">
          {isComplete ? (
            <SuccessView bookingData={bookingData} isDark={isDark} />
          ) : (
            <>
              {currentStep === 0 && (
                <DestinationStep 
                  destinations={popularDestinations}
                  selected={bookingData.destination}
                  onSelect={selectDestination}
                  isDark={isDark}
                />
              )}
              {currentStep === 1 && (
                <DetailsStep 
                  data={bookingData}
                  onChange={setBookingData}
                  isDark={isDark}
                />
              )}
              {currentStep === 2 && (
                <PaymentStep 
                  data={bookingData}
                  onChange={setBookingData}
                  isDark={isDark}
                />
              )}
              {currentStep === 3 && (
                <ConfirmStep 
                  data={bookingData}
                  isDark={isDark}
                />
              )}
            </>
          )}
        </div>

        {/* Footer */}
        {!isComplete && (
          <div className={`p-6 border-t ${isDark ? 'border-white/10' : 'border-slate-200'}`}>
            <div className="flex items-center justify-between">
              <button
                onClick={handleBack}
                disabled={currentStep === 0}
                className={`flex items-center gap-2 px-6 py-3 rounded-xl font-medium transition-all ${
                  currentStep === 0 
                    ? 'opacity-50 cursor-not-allowed' 
                    : isDark ? 'hover:bg-white/10' : 'hover:bg-slate-100'
                } ${isDark ? 'text-white' : 'text-slate-700'}`}
              >
                <ChevronLeft className="w-5 h-5" />
                Back
              </button>
              
              {currentStep < steps.length - 1 ? (
                <button
                  onClick={handleNext}
                  disabled={currentStep === 0 && !bookingData.destination}
                  className="flex items-center gap-2 px-8 py-3 bg-linear-to-r from-blue-500 via-purple-500 to-pink-500 text-white rounded-xl font-bold hover:shadow-lg hover:shadow-purple-500/30 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Continue
                  <ChevronRight className="w-5 h-5" />
                </button>
              ) : (
                <button
                  onClick={handleSubmit}
                  disabled={isProcessing}
                  className="flex items-center gap-2 px-8 py-3 bg-linear-to-r from-green-500 to-emerald-500 text-white rounded-xl font-bold hover:shadow-lg hover:shadow-green-500/30 transition-all disabled:opacity-70"
                >
                  {isProcessing ? (
                    <>
                      <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      Processing...
                    </>
                  ) : (
                    <>
                      <Check className="w-5 h-5" />
                      Confirm Booking
                    </>
                  )}
                </button>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

function DestinationStep({ destinations, selected, onSelect, isDark }) {
  return (
    <div>
      <h3 className={`text-xl font-bold mb-4 ${isDark ? 'text-white' : 'text-slate-800'}`}>
        Choose Your Destination
      </h3>
      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
        {destinations.map((dest, idx) => (
          <button
            key={idx}
            onClick={() => onSelect(dest)}
            className={`relative rounded-2xl overflow-hidden group transition-all ${
              selected?.name === dest.name 
                ? 'ring-4 ring-purple-500 scale-[1.02]' 
                : 'hover:scale-[1.02]'
            }`}
          >
            <img 
              src={dest.image} 
              alt={dest.name}
              className="w-full h-32 object-cover"
            />
            <div className="absolute inset-0 bg-linear-to-t from-black/80 via-black/20 to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-3">
              <p className="text-white font-bold text-sm">{dest.name}</p>
              <p className="text-white/80 text-xs">From ${dest.price}</p>
            </div>
            {selected?.name === dest.name && (
              <div className="absolute top-2 right-2 w-6 h-6 bg-purple-500 rounded-full flex items-center justify-center">
                <Check className="w-4 h-4 text-white" />
              </div>
            )}
          </button>
        ))}
      </div>
    </div>
  );
}

function DetailsStep({ data, onChange, isDark }) {
  const inputClass = `w-full px-4 py-3 rounded-xl border-2 transition-all focus:outline-none ${
    isDark 
      ? 'bg-white/5 border-white/10 text-white focus:border-purple-500' 
      : 'bg-slate-50 border-slate-200 text-slate-800 focus:border-purple-500'
  }`;

  return (
    <div className="space-y-6">
      <h3 className={`text-xl font-bold ${isDark ? 'text-white' : 'text-slate-800'}`}>
        Trip Details
      </h3>
      
      <div className="grid md:grid-cols-2 gap-4">
        <div>
          <label className={`block text-sm font-medium mb-2 ${isDark ? 'text-white/80' : 'text-slate-600'}`}>
            <Calendar className="w-4 h-4 inline mr-2" />
            Check-in Date
          </label>
          <input
            type="date"
            value={data.checkIn}
            onChange={(e) => onChange(prev => ({ ...prev, checkIn: e.target.value }))}
            className={inputClass}
          />
        </div>
        <div>
          <label className={`block text-sm font-medium mb-2 ${isDark ? 'text-white/80' : 'text-slate-600'}`}>
            <Calendar className="w-4 h-4 inline mr-2" />
            Check-out Date
          </label>
          <input
            type="date"
            value={data.checkOut}
            onChange={(e) => onChange(prev => ({ ...prev, checkOut: e.target.value }))}
            className={inputClass}
          />
        </div>
      </div>

      <div>
        <label className={`block text-sm font-medium mb-2 ${isDark ? 'text-white/80' : 'text-slate-600'}`}>
          <Users className="w-4 h-4 inline mr-2" />
          Number of Guests
        </label>
        <select
          value={data.guests}
          onChange={(e) => onChange(prev => ({ ...prev, guests: Number(e.target.value) }))}
          className={inputClass}
        >
          {[1,2,3,4,5,6].map(n => (
            <option key={n} value={n}>{n} Guest{n > 1 ? 's' : ''}</option>
          ))}
        </select>
      </div>

      <div className="grid md:grid-cols-2 gap-4">
        <div>
          <label className={`block text-sm font-medium mb-2 ${isDark ? 'text-white/80' : 'text-slate-600'}`}>
            Full Name
          </label>
          <input
            type="text"
            placeholder="John Doe"
            value={data.name}
            onChange={(e) => onChange(prev => ({ ...prev, name: e.target.value }))}
            className={inputClass}
          />
        </div>
        <div>
          <label className={`block text-sm font-medium mb-2 ${isDark ? 'text-white/80' : 'text-slate-600'}`}>
            Email
          </label>
          <input
            type="email"
            placeholder="john@example.com"
            value={data.email}
            onChange={(e) => onChange(prev => ({ ...prev, email: e.target.value }))}
            className={inputClass}
          />
        </div>
      </div>
    </div>
  );
}

function PaymentStep({ data, onChange, isDark }) {
  const inputClass = `w-full px-4 py-3 rounded-xl border-2 transition-all focus:outline-none ${
    isDark 
      ? 'bg-white/5 border-white/10 text-white focus:border-purple-500' 
      : 'bg-slate-50 border-slate-200 text-slate-800 focus:border-purple-500'
  }`;

  return (
    <div className="space-y-6">
      <h3 className={`text-xl font-bold ${isDark ? 'text-white' : 'text-slate-800'}`}>
        Payment Information
      </h3>
      
      <div className={`p-4 rounded-xl ${isDark ? 'bg-white/5' : 'bg-slate-50'} flex items-center gap-3`}>
        <Shield className="w-5 h-5 text-green-500" />
        <span className={`text-sm ${isDark ? 'text-white/70' : 'text-slate-600'}`}>
          Your payment is secured with 256-bit SSL encryption
        </span>
      </div>

      <div>
        <label className={`block text-sm font-medium mb-2 ${isDark ? 'text-white/80' : 'text-slate-600'}`}>
          <CreditCard className="w-4 h-4 inline mr-2" />
          Card Number
        </label>
        <input
          type="text"
          placeholder="1234 5678 9012 3456"
          value={data.cardNumber}
          onChange={(e) => onChange(prev => ({ ...prev, cardNumber: e.target.value }))}
          className={inputClass}
        />
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className={`block text-sm font-medium mb-2 ${isDark ? 'text-white/80' : 'text-slate-600'}`}>
            Expiry Date
          </label>
          <input
            type="text"
            placeholder="MM/YY"
            value={data.expiryDate}
            onChange={(e) => onChange(prev => ({ ...prev, expiryDate: e.target.value }))}
            className={inputClass}
          />
        </div>
        <div>
          <label className={`block text-sm font-medium mb-2 ${isDark ? 'text-white/80' : 'text-slate-600'}`}>
            CVV
          </label>
          <input
            type="text"
            placeholder="123"
            value={data.cvv}
            onChange={(e) => onChange(prev => ({ ...prev, cvv: e.target.value }))}
            className={inputClass}
          />
        </div>
      </div>
    </div>
  );
}

function ConfirmStep({ data, isDark }) {
  const totalPrice = data.destination ? data.destination.price * data.guests : 0;
  
  return (
    <div className="space-y-6">
      <h3 className={`text-xl font-bold ${isDark ? 'text-white' : 'text-slate-800'}`}>
        Review Your Booking
      </h3>
      
      <div className={`rounded-2xl overflow-hidden ${isDark ? 'bg-white/5' : 'bg-slate-50'}`}>
        {data.destination && (
          <img src={data.destination.image} alt={data.destination.name} className="w-full h-40 object-cover" />
        )}
        <div className="p-4 space-y-3">
          <div className="flex items-center justify-between">
            <span className={isDark ? 'text-white/60' : 'text-slate-500'}>Destination</span>
            <span className={`font-bold ${isDark ? 'text-white' : 'text-slate-800'}`}>
              {data.destination?.name || '-'}
            </span>
          </div>
          <div className="flex items-center justify-between">
            <span className={isDark ? 'text-white/60' : 'text-slate-500'}>Dates</span>
            <span className={`font-medium ${isDark ? 'text-white' : 'text-slate-800'}`}>
              {data.checkIn || '-'} → {data.checkOut || '-'}
            </span>
          </div>
          <div className="flex items-center justify-between">
            <span className={isDark ? 'text-white/60' : 'text-slate-500'}>Guests</span>
            <span className={`font-medium ${isDark ? 'text-white' : 'text-slate-800'}`}>
              {data.guests} Guest{data.guests > 1 ? 's' : ''}
            </span>
          </div>
          <div className={`pt-3 border-t ${isDark ? 'border-white/10' : 'border-slate-200'}`}>
            <div className="flex items-center justify-between">
              <span className={`text-lg font-bold ${isDark ? 'text-white' : 'text-slate-800'}`}>Total</span>
              <span className="text-2xl font-black text-gradient-blue-purple-pink">
                ${totalPrice.toLocaleString()}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function SuccessView({ bookingData, isDark }) {
  return (
    <div className="text-center py-8">
      <div className="relative inline-block mb-6">
        <div className="w-24 h-24 bg-linear-to-r from-green-500 to-emerald-500 rounded-full flex items-center justify-center animate-bounce">
          <Check className="w-12 h-12 text-white" />
        </div>
        <Sparkles className="absolute -top-2 -right-2 w-8 h-8 text-yellow-400 animate-pulse" />
      </div>
      
      <h3 className={`text-3xl font-black mb-2 ${isDark ? 'text-white' : 'text-slate-800'}`}>
        Booking Confirmed!
      </h3>
      <p className={`text-lg mb-6 ${isDark ? 'text-white/60' : 'text-slate-500'}`}>
        Your adventure to {bookingData.destination?.name} is booked
      </p>
      
      <div className={`inline-flex items-center gap-2 px-6 py-3 rounded-full ${isDark ? 'bg-white/10' : 'bg-slate-100'}`}>
        <Star className="w-5 h-5 text-yellow-400" />
        <span className={isDark ? 'text-white' : 'text-slate-700'}>
          Confirmation email sent!
        </span>
      </div>
    </div>
  );
}
