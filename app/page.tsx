'use client';

import React, { useState } from 'react';
import { 
  Plane, Globe, FileCheck, Briefcase, ShieldCheck, Hotel, Phone, Mail, 
  Instagram, Send, CheckCircle2, X, Copy, ExternalLink, MessageSquare, Compass, Star, UserCheck, Award, HeartHandshake
} from 'lucide-react';
import { reviewsData, Review } from '@/data/reviews';

export default function LandingPage() {
  const [formData, setFormData] = useState({
    fullName: '',
    phone: '',
    email: '',
    service: 'Travel Package',
    destination: '',
    travelDate: '',
    message: ''
  });

  const [loading, setLoading] = useState(false);
  const [successResponse, setSuccessResponse] = useState<any>(null);
  const [copiedCsv, setCopiedCsv] = useState(false);
  const [selectedReview, setSelectedReview] = useState<Review | null>(null);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.fullName.trim() || !formData.phone.trim()) {
      alert('Please fill in your Full Name and Mobile/WhatsApp Number.');
      return;
    }

    setLoading(true);

    // Direct WhatsApp message containing all actual entered details
    const waText = `Hi Ekta Mehta, I am interested in travel services with Yashi Travels!%0A%0A*Name:* ${encodeURIComponent(formData.fullName)}%0A*Phone:* ${encodeURIComponent(formData.phone)}%0A*Email:* ${encodeURIComponent(formData.email || 'N/A')}%0A*Service:* ${encodeURIComponent(formData.service)}%0A*Destination:* ${encodeURIComponent(formData.destination || 'N/A')}%0A*Travel Date:* ${encodeURIComponent(formData.travelDate || 'N/A')}%0A*Message/Details:* ${encodeURIComponent(formData.message || 'None')}`;
    
    const waUrl = `https://wa.me/919409438186?text=${waText}`;

    // Open WhatsApp directly without extra confirmation
    window.open(waUrl, '_blank');

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });

      const result = await res.json();
      if (res.ok) {
        setSuccessResponse(result);
        setFormData({
          fullName: '',
          phone: '',
          email: '',
          service: 'Travel Package',
          destination: '',
          travelDate: '',
          message: ''
        });
      }
    } catch (err) {
      console.error('Error logging lead:', err);
    } finally {
      setLoading(false);
    }
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedCsv(true);
    setTimeout(() => setCopiedCsv(false), 2500);
  };

  return (
    <div className="min-h-screen bg-brand-sand font-sans text-brand-dark flex flex-col selection:bg-brand-gold selection:text-white">
      
      {/* NAVIGATION BAR */}
      <header className="sticky top-0 z-40 glass-nav transition-all duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          
          <a href="#" className="flex items-center space-x-3 group">
            <div className="relative w-44 h-14 overflow-hidden flex items-center justify-start">
              <img 
                src="/logo.svg" 
                alt="Yashi Travels Logo" 
                className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-300"
              />
            </div>
          </a>

          <nav className="hidden md:flex items-center space-x-8 text-sm font-medium">
            <a href="#services" className="hover:text-brand-teal transition-colors">Services</a>
            <a href="#reviews" className="hover:text-brand-teal transition-colors flex items-center space-x-1">
              <span>Instagram Reviews</span>
              <span className="bg-gradient-to-r from-purple-500 to-pink-500 text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full">New</span>
            </a>
            <a href="#about" className="hover:text-brand-teal transition-colors">About Us</a>
            <a href="#contact" className="hover:text-brand-teal transition-colors">Contact</a>
          </nav>

          <div className="flex items-center space-x-3">
            <a 
              href="https://wa.me/919409438186" 
              target="_blank" 
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center space-x-2 btn-teal px-4 py-2.5 rounded-full text-xs font-semibold uppercase tracking-wider shadow"
            >
              <MessageSquare className="w-4 h-4" />
              <span>WhatsApp Us</span>
            </a>
            <a 
              href="#contact" 
              className="btn-gold px-4 sm:px-5 py-2.5 rounded-full text-xs font-semibold uppercase tracking-wider shadow"
            >
              Get Quote
            </a>
          </div>

        </div>
      </header>

      {/* HERO SECTION */}
      <section className="relative overflow-hidden pt-10 pb-16 md:pt-16 md:pb-28 map-bg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          
          <div className="max-w-md mx-auto mb-6 px-4">
            <img 
              src="/logo.svg" 
              alt="Yashi Travels Banner Logo" 
              className="w-full h-auto max-h-48 object-contain mx-auto filter drop-shadow-md"
            />
          </div>

          <div className="inline-flex items-center space-x-2 bg-white/90 border border-brand-teal/20 px-4 py-1.5 rounded-full shadow-sm mb-6">
            <Globe className="w-4 h-4 text-brand-teal" />
            <span className="text-xs font-semibold text-brand-teal uppercase tracking-widest">
              Passport • Visa • Flights • Packages • Hotels
            </span>
          </div>

          <h1 className="text-3xl sm:text-5xl md:text-6xl font-serif-luxury font-bold text-brand-dark tracking-tight leading-tight max-w-4xl mx-auto">
            Crafting Extraordinary Travels With <span className="text-brand-teal italic font-normal">Personal Care</span>
          </h1>

          <p className="mt-6 text-base sm:text-lg text-gray-600 max-w-2xl mx-auto font-light leading-relaxed">
            Welcome to <strong className="text-brand-dark font-medium">Yashi Travels</strong>, managed personally by <strong className="text-brand-teal font-medium">Ekta Mehta</strong>. We specialize in hassle-free visa processing, fast-track passport filings, customized domestic & international holidays, and flight bookings.
          </p>

          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
            <a 
              href="#contact" 
              className="w-full sm:w-auto btn-gold px-8 py-4 rounded-full font-medium text-sm tracking-wide shadow-lg flex items-center justify-center space-x-2"
            >
              <span>Plan Your Trip Now</span>
              <Plane className="w-4 h-4" />
            </a>
            <a 
              href="#reviews" 
              className="w-full sm:w-auto bg-white border border-brand-teal/30 hover:border-brand-teal text-brand-teal px-8 py-4 rounded-full font-medium text-sm tracking-wide shadow-sm hover:shadow transition-all flex items-center justify-center space-x-2"
            >
              <Instagram className="w-4 h-4 text-pink-600" />
              <span>See Instagram Reviews</span>
            </a>
          </div>

        </div>
      </section>

      {/* SERVICES SECTION */}
      <section id="services" className="py-20 bg-white border-y border-brand-teal/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-xs font-bold uppercase tracking-widest text-brand-gold block mb-2">Our Core Services</span>
            <h2 className="text-3xl sm:text-4xl font-serif-luxury font-bold text-brand-dark">
              Comprehensive Travel & Documentation Solutions
            </h2>
            <div className="w-16 h-1 bg-gradient-to-r from-brand-teal to-brand-gold mx-auto mt-4 rounded-full"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="p-8 rounded-3xl bg-brand-sand/60 border border-brand-teal/15 hover:border-brand-teal hover:shadow-xl transition-all duration-300 group">
              <div className="w-14 h-14 rounded-2xl bg-brand-teal-light text-brand-teal flex items-center justify-center mb-6 group-hover:bg-brand-teal group-hover:text-white transition-colors">
                <FileCheck className="w-7 h-7" />
              </div>
              <h3 className="text-xl font-bold text-brand-dark mb-3">Passport Making & Renewal</h3>
              <p className="text-sm text-gray-600 leading-relaxed font-light">
                Complete documentation guidance for fresh passports, renewals, address changes, and Tatkal applications with zero hassle.
              </p>
            </div>

            <div className="p-8 rounded-3xl bg-brand-sand/60 border border-brand-gold/20 hover:border-brand-gold hover:shadow-xl transition-all duration-300 group">
              <div className="w-14 h-14 rounded-2xl bg-brand-gold-light text-brand-gold-dark flex items-center justify-center mb-6 group-hover:bg-brand-gold group-hover:text-white transition-colors">
                <Globe className="w-7 h-7" />
              </div>
              <h3 className="text-xl font-bold text-brand-dark mb-3">Visa Assistance</h3>
              <p className="text-sm text-gray-600 leading-relaxed font-light">
                Expert visa filing & processing for Dubai, Schengen countries, USA, UK, Southeast Asia, Australia, and worldwide destinations.
              </p>
            </div>

            <div className="p-8 rounded-3xl bg-brand-sand/60 border border-brand-teal/15 hover:border-brand-teal hover:shadow-xl transition-all duration-300 group">
              <div className="w-14 h-14 rounded-2xl bg-brand-teal-light text-brand-teal flex items-center justify-center mb-6 group-hover:bg-brand-teal group-hover:text-white transition-colors">
                <Plane className="w-7 h-7" />
              </div>
              <h3 className="text-xl font-bold text-brand-dark mb-3">Domestic & International Flights</h3>
              <p className="text-sm text-gray-600 leading-relaxed font-light">
                Best fare flight bookings, group deals, extra baggage assistance, and instant seat selection for domestic & international trips.
              </p>
            </div>

            <div className="p-8 rounded-3xl bg-brand-sand/60 border border-brand-gold/20 hover:border-brand-gold hover:shadow-xl transition-all duration-300 group">
              <div className="w-14 h-14 rounded-2xl bg-brand-gold-light text-brand-gold-dark flex items-center justify-center mb-6 group-hover:bg-brand-gold group-hover:text-white transition-colors">
                <Briefcase className="w-7 h-7" />
              </div>
              <h3 className="text-xl font-bold text-brand-dark mb-3">Customized Travel Packages</h3>
              <p className="text-sm text-gray-600 leading-relaxed font-light">
                Handcrafted itineraries tailored to your dates & budget—honeymoons, family vacations, adventure trips, and luxury getaways.
              </p>
            </div>

            <div className="p-8 rounded-3xl bg-brand-sand/60 border border-brand-teal/15 hover:border-brand-teal hover:shadow-xl transition-all duration-300 group">
              <div className="w-14 h-14 rounded-2xl bg-brand-teal-light text-brand-teal flex items-center justify-center mb-6 group-hover:bg-brand-teal group-hover:text-white transition-colors">
                <ShieldCheck className="w-7 h-7" />
              </div>
              <h3 className="text-xl font-bold text-brand-dark mb-3">Travel Insurance</h3>
              <p className="text-sm text-gray-600 leading-relaxed font-light">
                Comprehensive overseas medical insurance, luggage loss protection, flight delay, and trip cancellation coverage.
              </p>
            </div>

            <div className="p-8 rounded-3xl bg-brand-sand/60 border border-brand-gold/20 hover:border-brand-gold hover:shadow-xl transition-all duration-300 group">
              <div className="w-14 h-14 rounded-2xl bg-brand-gold-light text-brand-gold-dark flex items-center justify-center mb-6 group-hover:bg-brand-gold group-hover:text-white transition-colors">
                <Hotel className="w-7 h-7" />
              </div>
              <h3 className="text-xl font-bold text-brand-dark mb-3">Hotel Recommendation & Booking</h3>
              <p className="text-sm text-gray-600 leading-relaxed font-light">
                Handpicked 3-star to 5-star luxury resorts, boutique stays, beachfront villas, and budget stays worldwide.
              </p>
            </div>
          </div>

        </div>
      </section>

      {/* REVIEWS SECTION */}
      <section id="reviews" className="py-20 bg-brand-sand">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
            <div>
              <div className="inline-flex items-center space-x-2 text-pink-600 text-xs font-bold uppercase tracking-widest mb-2">
                <Instagram className="w-4 h-4" />
                <span>Instagram Customer Stories</span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-serif-luxury font-bold text-brand-dark">
                Loved By Travelers Worldwide
              </h2>
            </div>
            <a 
              href="https://instagram.com/YASHI_TRAVELS" 
              target="_blank" 
              rel="noopener noreferrer"
              className="mt-4 md:mt-0 inline-flex items-center space-x-2 text-xs font-bold uppercase tracking-wider text-brand-teal hover:text-brand-teal-dark"
            >
              <span>Follow @YASHI_TRAVELS</span>
              <ExternalLink className="w-4 h-4" />
            </a>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {reviewsData.map((review) => (
              <div 
                key={review.id}
                onClick={() => setSelectedReview(review)}
                className="bg-white rounded-2xl overflow-hidden border border-gray-200/80 hover:border-brand-teal/40 hover:shadow-xl transition-all duration-300 cursor-pointer flex flex-col group"
              >
                <div className="relative h-64 w-full bg-gray-100 overflow-hidden">
                  <img 
                    src={review.screenshotUrl} 
                    alt={`Review from ${review.customerName}`}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-3 right-3 bg-white/90 px-2.5 py-1 rounded-full text-xs font-bold text-brand-teal shadow-sm flex items-center space-x-1">
                    <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                    <span>{review.rating}.0</span>
                  </div>
                </div>

                <div className="p-5 flex-1 flex flex-col justify-between">
                  <div>
                    <span className="text-[10px] font-bold text-brand-gold uppercase block mb-1">
                      {review.tripDetails}
                    </span>
                    <h4 className="font-bold text-brand-dark text-base">{review.customerName}</h4>
                    {review.instagramHandle && (
                      <span className="text-xs text-pink-600 font-medium block mb-3">
                        {review.instagramHandle}
                      </span>
                    )}
                    <p className="text-xs text-gray-600 italic line-clamp-3">
                      "{review.caption}"
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* LIGHTBOX MODAL */}
      {selectedReview && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-lg w-full overflow-hidden shadow-2xl relative">
            <button 
              onClick={() => setSelectedReview(null)}
              className="absolute top-4 right-4 z-10 w-9 h-9 rounded-full bg-black/50 text-white hover:bg-black flex items-center justify-center transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="relative h-80 sm:h-96 w-full bg-gray-900">
              <img 
                src={selectedReview.screenshotUrl} 
                alt="Instagram Review Screenshot"
                className="w-full h-full object-contain"
              />
            </div>

            <div className="p-6">
              <div className="flex items-center justify-between mb-2">
                <h3 className="font-bold text-lg text-brand-dark">{selectedReview.customerName}</h3>
                <span className="text-xs font-bold text-pink-600">{selectedReview.instagramHandle}</span>
              </div>
              <span className="text-xs font-semibold text-brand-gold uppercase tracking-wider block mb-3">
                {selectedReview.tripDetails}
              </span>
              <p className="text-sm text-gray-700 leading-relaxed italic bg-brand-sand p-3 rounded-xl border">
                "{selectedReview.caption}"
              </p>
            </div>
          </div>
        </div>
      )}

      {/* ABOUT US SECTION (#about) */}
      <section id="about" className="py-20 bg-white border-t border-brand-teal/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            <div className="lg:col-span-5 text-center">
              <div className="bg-gradient-to-tr from-brand-teal/10 via-brand-gold/10 to-brand-sand p-8 rounded-3xl border border-brand-teal/20 relative shadow-sm">
                <img 
                  src="/logo.svg" 
                  alt="Yashi Travels Official Logo" 
                  className="w-full max-w-xs h-auto mx-auto object-contain mb-6 filter drop-shadow"
                />
                <div className="bg-white p-4 rounded-2xl border text-center shadow-sm">
                  <span className="text-xs font-bold uppercase tracking-widest text-brand-gold block">Founder & Proprietor</span>
                  <h3 className="text-xl font-bold text-brand-dark mt-1">EKTA MEHTA</h3>
                  <p className="text-xs text-gray-500 mt-0.5">Personalized Travel Management</p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 space-y-6">
              <span className="text-xs font-bold uppercase tracking-widest text-brand-gold block">About Yashi Travels</span>
              <h2 className="text-3xl sm:text-4xl font-serif-luxury font-bold text-brand-dark">
                Your Trusted Partner For Unforgettable Journeys
              </h2>

              <p className="text-sm text-gray-600 leading-relaxed font-light">
                At <strong className="text-brand-dark font-medium">Yashi Travels</strong>, we believe every trip should be seamless, stress-free, and custom-tailored to your unique preferences. Led by <strong className="text-brand-teal font-medium">Ekta Mehta</strong>, our boutique travel agency provides end-to-end guidance for passport applications, visa approvals, international flight bookings, and luxury holiday packages.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                <div className="flex items-start space-x-3 p-4 rounded-2xl bg-brand-sand border">
                  <Award className="w-6 h-6 text-brand-gold shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-bold text-sm text-brand-dark">Personalized Care</h4>
                    <p className="text-xs text-gray-500 mt-1">Direct assistance from Ekta Mehta for every step of your travel plan.</p>
                  </div>
                </div>

                <div className="flex items-start space-x-3 p-4 rounded-2xl bg-brand-sand border">
                  <HeartHandshake className="w-6 h-6 text-brand-teal shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-bold text-sm text-brand-dark">Transparent Pricing</h4>
                    <p className="text-xs text-gray-500 mt-1">Clear guidance with no hidden charges or last-minute surprises.</p>
                  </div>
                </div>
              </div>

            </div>

          </div>
        </div>
      </section>

      {/* CONTACT & INQUIRY FORM SECTION (#contact) */}
      <section id="contact" className="py-20 bg-brand-sand border-t border-brand-teal/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            
            <div className="lg:col-span-5 space-y-8">
              <div>
                <span className="text-xs font-bold uppercase tracking-widest text-brand-gold block mb-2">Get In Touch</span>
                <h2 className="text-3xl sm:text-4xl font-serif-luxury font-bold text-brand-dark">
                  Let's Discuss Your Next Trip
                </h2>
                <p className="mt-4 text-sm text-gray-600 leading-relaxed font-light">
                  Submit your travel requirements below to open a direct WhatsApp chat with Ekta Mehta, or call us directly.
                </p>
              </div>

              <div className="bg-white p-6 rounded-3xl border border-brand-teal/20 space-y-6 shadow-sm">
                <div className="flex items-start space-x-4">
                  <div className="w-10 h-10 rounded-2xl bg-brand-teal text-white flex items-center justify-center shrink-0 mt-1">
                    <UserCheck className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold uppercase tracking-wider text-brand-gold">Travel Consultant</h4>
                    <p className="font-bold text-brand-dark text-base">EKTA MEHTA</p>
                    <p className="text-xs text-gray-500">Proprietor, Yashi Travels</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="w-10 h-10 rounded-2xl bg-brand-teal-light text-brand-teal flex items-center justify-center shrink-0 mt-1">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold uppercase tracking-wider text-brand-gold">Direct Phone Numbers</h4>
                    <p className="text-sm font-semibold text-brand-dark">
                      <a href="tel:+919409438186" className="hover:text-brand-teal">+91 94094 38186</a>
                    </p>
                    <p className="text-sm font-semibold text-brand-dark">
                      <a href="tel:+918128841707" className="hover:text-brand-teal">+91 81288 41707</a>
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="w-10 h-10 rounded-2xl bg-brand-teal-light text-brand-teal flex items-center justify-center shrink-0 mt-1">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold uppercase tracking-wider text-brand-gold">Official Email</h4>
                    <p className="text-sm font-semibold text-brand-dark">
                      <a href="mailto:yashi.travels25@gmail.com" className="hover:text-brand-teal">yashi.travels25@gmail.com</a>
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="w-10 h-10 rounded-2xl bg-pink-100 text-pink-600 flex items-center justify-center shrink-0 mt-1">
                    <Instagram className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold uppercase tracking-wider text-brand-gold">Social Media</h4>
                    <p className="text-sm font-semibold text-brand-dark">
                      <a href="https://instagram.com/YASHI_TRAVELS" target="_blank" rel="noopener noreferrer" className="hover:text-pink-600">
                        @YASHI_TRAVELS
                      </a>
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 bg-white p-8 sm:p-10 rounded-3xl border border-gray-200/80 shadow-md relative">
              <h3 className="text-2xl font-serif-luxury font-bold text-brand-dark mb-2">
                Send Travel Inquiry
              </h3>
              <p className="text-xs text-gray-500 mb-8">
                Submitting this form directly opens WhatsApp with your complete information typed out so you can send it instantly to Ekta Mehta!
              </p>

              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 mb-2">
                      Full Name <span className="text-red-500">*</span>
                    </label>
                    <input 
                      type="text" 
                      name="fullName" 
                      required
                      value={formData.fullName}
                      onChange={handleInputChange}
                      placeholder="e.g. Ramesh Patel"
                      className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-brand-teal focus:border-brand-teal outline-none transition-all text-sm bg-white"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 mb-2">
                      Mobile / WhatsApp Number <span className="text-red-500">*</span>
                    </label>
                    <input 
                      type="tel" 
                      name="phone" 
                      required
                      value={formData.phone}
                      onChange={handleInputChange}
                      placeholder="e.g. 9828111896"
                      className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-brand-teal focus:border-brand-teal outline-none transition-all text-sm bg-white"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 mb-2">
                      Email Address
                    </label>
                    <input 
                      type="email" 
                      name="email" 
                      value={formData.email}
                      onChange={handleInputChange}
                      placeholder="name@example.com"
                      className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-brand-teal focus:border-brand-teal outline-none transition-all text-sm bg-white"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 mb-2">
                      Service Requested <span className="text-red-500">*</span>
                    </label>
                    <select 
                      name="service"
                      value={formData.service}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-brand-teal focus:border-brand-teal outline-none transition-all text-sm bg-white"
                    >
                      <option value="Travel Package">Holiday / Travel Package</option>
                      <option value="Visa Assistance">Visa Assistance</option>
                      <option value="Passport Making">Passport Making / Renewal</option>
                      <option value="Flight Booking">Domestic / International Flight</option>
                      <option value="Travel Insurance">Travel Insurance</option>
                      <option value="Hotel Booking">Hotel Recommendation & Booking</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 mb-2">
                      Destination / Country
                    </label>
                    <input 
                      type="text" 
                      name="destination" 
                      value={formData.destination}
                      onChange={handleInputChange}
                      placeholder="e.g. Bali, Dubai, Europe, Goa"
                      className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-brand-teal focus:border-brand-teal outline-none transition-all text-sm bg-white"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 mb-2">
                      Expected Travel Date
                    </label>
                    <input 
                      type="date" 
                      name="travelDate" 
                      value={formData.travelDate}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-brand-teal focus:border-brand-teal outline-none transition-all text-sm bg-white text-gray-700"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 mb-2">
                    Additional Details / Specific Requirements
                  </label>
                  <textarea 
                    name="message" 
                    rows={4}
                    value={formData.message}
                    onChange={handleInputChange}
                    placeholder="Tell us about passenger count, budget preference, or specific travel dates..."
                    className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-brand-teal focus:border-brand-teal outline-none transition-all text-sm bg-white"
                  ></textarea>
                </div>

                <button 
                  type="submit" 
                  disabled={loading}
                  className="w-full bg-emerald-600 hover:bg-emerald-700 text-white py-4 rounded-xl font-semibold text-sm uppercase tracking-wider shadow-lg flex items-center justify-center space-x-2 transition-all"
                >
                  <MessageSquare className="w-5 h-5" />
                  <span>Send Inquiry via WhatsApp</span>
                </button>
              </form>

            </div>

          </div>
        </div>
      </section>

      {/* SUCCESS MODAL & EXCEL COPY ROW */}
      {successResponse && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-lg w-full p-8 shadow-2xl relative">
            
            <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto mb-4">
              <CheckCircle2 className="w-10 h-10" />
            </div>

            <h3 className="text-2xl font-serif-luxury font-bold text-center text-brand-dark mb-2">
              Inquiry Sent To WhatsApp!
            </h3>
            <p className="text-sm text-gray-600 text-center mb-6">
              WhatsApp has been opened with your complete details. Your inquiry was also automatically saved for Excel tracking.
            </p>

            <div className="border-t pt-4">
              <div className="flex items-center justify-between mb-2">
                <span className="text-[11px] font-bold text-gray-500 uppercase tracking-wider">
                  Excel / Google Sheets Copy Row
                </span>
                <button 
                  onClick={() => copyToClipboard(successResponse.data.excelCsvRow)}
                  className="text-xs text-brand-teal font-semibold flex items-center space-x-1 hover:underline"
                >
                  <Copy className="w-3.5 h-3.5" />
                  <span>{copiedCsv ? 'Copied!' : 'Copy Row for Excel'}</span>
                </button>
              </div>
              <div className="bg-gray-100 p-2.5 rounded-xl border text-[11px] text-gray-600 font-mono break-all max-h-24 overflow-y-auto">
                {successResponse.data.excelCsvRow}
              </div>
            </div>

            <button 
              onClick={() => setSuccessResponse(null)}
              className="mt-6 w-full btn-gold py-3 rounded-xl font-semibold text-xs uppercase tracking-wider"
            >
              Close Window
            </button>

          </div>
        </div>
      )}

      {/* FOOTER */}
      <footer className="bg-brand-dark text-white pt-16 pb-12 border-t border-brand-gold/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-12">
            <div className="md:col-span-2">
              <div className="w-48 h-16 mb-4">
                <img 
                  src="/logo.svg" 
                  alt="Yashi Travels Footer Logo" 
                  className="w-full h-full object-contain filter invert brightness-200"
                />
              </div>
              <p className="text-xs text-gray-400 max-w-md leading-relaxed font-light mb-6">
                Your premier travel partner for hassle-free visa processing, fast-track passport making, custom domestic & international holiday packages, flight bookings, and travel insurance.
              </p>
            </div>

            <div>
              <h4 className="text-xs font-bold uppercase tracking-widest text-brand-gold mb-4">Quick Links</h4>
              <ul className="space-y-2.5 text-xs text-gray-300 font-light">
                <li><a href="#services" className="hover:text-brand-gold">Passport & Visa Services</a></li>
                <li><a href="#services" className="hover:text-brand-gold">Flight & Hotel Bookings</a></li>
                <li><a href="#reviews" className="hover:text-brand-gold">Instagram Reviews</a></li>
                <li><a href="#about" className="hover:text-brand-gold">About Us</a></li>
                <li><a href="#contact" className="hover:text-brand-gold">Contact & Quote</a></li>
              </ul>
            </div>

            <div>
              <h4 className="text-xs font-bold uppercase tracking-widest text-brand-gold mb-4">Direct Contact</h4>
              <div className="space-y-2 text-xs text-gray-300 font-light">
                <p><strong className="text-white font-medium">EKTA MEHTA</strong></p>
                <p>+91 94094 38186</p>
                <p>+91 81288 41707</p>
                <p className="text-gray-400">yashi.travels25@gmail.com</p>
                <p className="text-[11px] text-brand-gold pt-2">@YASHI_TRAVELS</p>
              </div>
            </div>
          </div>

          <div className="border-t border-white/10 pt-8 flex flex-col sm:flex-row items-center justify-between text-[11px] text-gray-500">
            <p>© {new Date().getFullYear()} Yashi Travels. All rights reserved.</p>
          </div>
        </div>
      </footer>

      {/* FLOATING WHATSAPP BUTTON */}
      <a 
        href="https://wa.me/919409438186" 
        target="_blank" 
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full bg-emerald-500 text-white shadow-2xl hover:bg-emerald-600 flex items-center justify-center transition-all hover:scale-110"
        title="Chat on WhatsApp"
      >
        <MessageSquare className="w-7 h-7" />
      </a>

    </div>
  );
}