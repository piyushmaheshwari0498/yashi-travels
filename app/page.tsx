'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { 
  Plane, 
  Globe, 
  FileCheck, 
  Briefcase, 
  ShieldCheck, 
  Hotel, 
  Phone, 
  Mail, 
  Instagram, 
  Send, 
  CheckCircle2, 
  X, 
  Copy, 
  ExternalLink,
  MessageSquare,
  Compass,
  Star,
  UserCheck
} from 'lucide-react';
import { reviewsData, Review } from '@/data/reviews';

export default function LandingPage() {
  // Form State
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

  // Review Modal State
  const [selectedReview, setSelectedReview] = useState<Review | null>(null);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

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
      } else {
        alert(result.error || 'Failed to send inquiry. Please try again or WhatsApp us directly.');
      }
    } catch (err) {
      console.error(err);
      alert('Error connecting to server. Please try again or contact us on WhatsApp.');
    } finally {
      setLoading(false);
    }
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedCsv(true);
    setTimeout(() => setCopiedCsv(false), 2500);
  };

  const generateWhatsAppLink = () => {
    const text = `Hi Ekta Mehta, I am interested in travel services with Yashi Travels!%0A%0A*Name:* ${formData.fullName || 'Inquirer'}%0A*Service:* ${formData.service}%0A*Destination:* ${formData.destination || 'N/A'}%0A*Travel Date:* ${formData.travelDate || 'N/A'}%0A*Phone:* ${formData.phone || 'N/A'}`;
    return `https://wa.me/919409438186?text=${text}`;
  };

  return (
    <div className="min-h-screen bg-brand-sand font-sans text-brand-dark flex flex-col selection:bg-brand-gold selection:text-white">
      
      {/* GLASS NAVIGATION BAR */}
      <header className="sticky top-0 z-40 glass-nav transition-all duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          {/* Logo Branding */}
          <a href="#" className="flex items-center space-x-3 group">
            <div className="w-11 h-11 rounded-full bg-gradient-to-tr from-brand-teal via-teal-500 to-brand-gold p-0.5 shadow-md group-hover:scale-105 transition-transform">
              <div className="w-full h-full bg-white rounded-full flex items-center justify-center">
                <Compass className="w-6 h-6 text-brand-teal" />
              </div>
            </div>
            <div>
              <span className="font-script text-3xl sm:text-4xl text-brand-teal leading-none block font-bold drop-shadow-sm">
                Yashi Travels
              </span>
              <span className="text-[10px] tracking-widest uppercase font-semibold text-brand-gold block -mt-1">
                By Ekta Mehta
              </span>
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8 text-sm font-medium">
            <a href="#services" className="hover:text-brand-teal transition-colors">Services</a>
            <a href="#reviews" className="hover:text-brand-teal transition-colors flex items-center space-x-1">
              <span>Instagram Reviews</span>
              <span className="bg-gradient-to-r from-purple-500 to-pink-500 text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full">New</span>
            </a>
            <a href="#about" className="hover:text-brand-teal transition-colors">About Us</a>
            <a href="#contact" className="hover:text-brand-teal transition-colors">Contact</a>
          </nav>

          {/* Quick CTA Buttons */}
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
              href="#inquire-form" 
              className="btn-gold px-4 sm:px-5 py-2.5 rounded-full text-xs font-semibold uppercase tracking-wider shadow"
            >
              Get Quote
            </a>
          </div>
        </div>
      </header>

      {/* HERO SECTION */}
      <section className="relative overflow-hidden pt-12 pb-20 md:pt-20 md:pb-32 map-bg">
        {/* Background Decorative Elements */}
        <div className="absolute top-10 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-brand-teal/5 rounded-full blur-3xl -z-10"></div>
        <div className="absolute bottom-0 right-10 w-96 h-96 bg-brand-gold/10 rounded-full blur-3xl -z-10"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          
          {/* Logo Badge Overlay */}
          <div className="inline-flex items-center space-x-2 bg-white/80 backdrop-blur-md border border-brand-teal/20 px-4 py-1.5 rounded-full shadow-sm mb-6">
            <Globe className="w-4 h-4 text-brand-teal animate-spin-slow" />
            <span className="text-xs font-semibold text-brand-teal uppercase tracking-widest">
              Passport • Visa • Flights • Packages • Hotels
            </span>
          </div>

          <h1 className="text-4xl sm:text-6xl md:text-7xl font-serif-luxury font-bold text-brand-dark tracking-tight leading-tight max-w-4xl mx-auto">
            Crafting Extraordinary Travels With <span className="text-brand-teal italic font-normal">Personal Care</span>
          </h1>

          <p className="mt-6 text-lg sm:text-xl text-gray-600 max-w-2xl mx-auto font-light leading-relaxed">
            Welcome to <strong className="text-brand-dark font-medium">Yashi Travels</strong>, managed personally by <strong className="text-brand-teal font-medium">Ekta Mehta</strong>. We make international & domestic holidays, passport filings, visas, and flight bookings seamless and memorable.
          </p>

          {/* Action CTAs */}
          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
            <a 
              href="#inquire-form" 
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

          {/* Quick Info Badges */}
          <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto">
            <div className="bg-white/70 backdrop-blur p-4 rounded-2xl border border-gray-200/60 shadow-sm text-center">
              <span className="text-2xl font-bold text-brand-teal block">100%</span>
              <span className="text-xs text-gray-500 font-medium uppercase tracking-wider mt-1 block">Visa Assistance</span>
            </div>
            <div className="bg-white/70 backdrop-blur p-4 rounded-2xl border border-gray-200/60 shadow-sm text-center">
              <span className="text-2xl font-bold text-brand-gold block">Fast</span>
              <span className="text-xs text-gray-500 font-medium uppercase tracking-wider mt-1 block">Passport Support</span>
            </div>
            <div className="bg-white/70 backdrop-blur p-4 rounded-2xl border border-gray-200/60 shadow-sm text-center">
              <span className="text-2xl font-bold text-brand-teal block">Best Rate</span>
              <span className="text-xs text-gray-500 font-medium uppercase tracking-wider mt-1 block">Flights & Hotels</span>
            </div>
            <div className="bg-white/70 backdrop-blur p-4 rounded-2xl border border-gray-200/60 shadow-sm text-center">
              <span className="text-2xl font-bold text-brand-gold block">5★ Rated</span>
              <span className="text-xs text-gray-500 font-medium uppercase tracking-wider mt-1 block">Instagram Reviews</span>
            </div>
          </div>

        </div>
      </section>

      {/* SERVICES SECTION */}
      <section id="services" className="py-20 bg-white border-y border-brand-teal/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-xs font-bold uppercase tracking-widest text-brand-gold block mb-2">Our Core Expertise</span>
            <h2 className="text-3xl sm:text-4xl font-serif-luxury font-bold text-brand-dark">
              Comprehensive Travel & Documentation Services
            </h2>
            <div className="w-16 h-1 bg-gradient-to-r from-brand-teal to-brand-gold mx-auto mt-4 rounded-full"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            
            {/* Service 1: Passport Making */}
            <div className="p-8 rounded-3xl bg-brand-sand/60 border border-brand-teal/15 hover:border-brand-teal hover:shadow-xl transition-all duration-300 group">
              <div className="w-14 h-14 rounded-2xl bg-brand-teal-light text-brand-teal flex items-center justify-center mb-6 group-hover:bg-brand-teal group-hover:text-white transition-colors">
                <FileCheck className="w-7 h-7" />
              </div>
              <h3 className="text-xl font-bold text-brand-dark mb-3">Passport Making & Renewal</h3>
              <p className="text-sm text-gray-600 leading-relaxed font-light">
                Complete guidance for fresh passport applications, renewals, address changes, and urgent Tatkal filings with error-free documentation.
              </p>
            </div>

            {/* Service 2: Visa Services */}
            <div className="p-8 rounded-3xl bg-brand-sand/60 border border-brand-gold/20 hover:border-brand-gold hover:shadow-xl transition-all duration-300 group">
              <div className="w-14 h-14 rounded-2xl bg-brand-gold-light text-brand-gold-dark flex items-center justify-center mb-6 group-hover:bg-brand-gold group-hover:text-white transition-colors">
                <Globe className="w-7 h-7" />
              </div>
              <h3 className="text-xl font-bold text-brand-dark mb-3">Visa Assistance</h3>
              <p className="text-sm text-gray-600 leading-relaxed font-light">
                Hassle-free tourist, business, and visit visas for Dubai, Schengen countries, USA, UK, Southeast Asia, Australia, and worldwide.
              </p>
            </div>

            {/* Service 3: Flights */}
            <div className="p-8 rounded-3xl bg-brand-sand/60 border border-brand-teal/15 hover:border-brand-teal hover:shadow-xl transition-all duration-300 group">
              <div className="w-14 h-14 rounded-2xl bg-brand-teal-light text-brand-teal flex items-center justify-center mb-6 group-hover:bg-brand-teal group-hover:text-white transition-colors">
                <Plane className="w-7 h-7" />
              </div>
              <h3 className="text-xl font-bold text-brand-dark mb-3">Domestic & International Flights</h3>
              <p className="text-sm text-gray-600 leading-relaxed font-light">
                Exclusive flight deals with flexible baggage allowances, seat selection, and instant ticket issue for domestic & international routes.
              </p>
            </div>

            {/* Service 4: Customized Travel Packages */}
            <div className="p-8 rounded-3xl bg-brand-sand/60 border border-brand-gold/20 hover:border-brand-gold hover:shadow-xl transition-all duration-300 group">
              <div className="w-14 h-14 rounded-2xl bg-brand-gold-light text-brand-gold-dark flex items-center justify-center mb-6 group-hover:bg-brand-gold group-hover:text-white transition-colors">
                <Briefcase className="w-7 h-7" />
              </div>
              <h3 className="text-xl font-bold text-brand-dark mb-3">Customized Travel Packages</h3>
              <p className="text-sm text-gray-600 leading-relaxed font-light">
                Handcrafted holiday itineraries tailored to your budget—honeymoons, family vacations, adventure trips, and corporate retreats.
              </p>
            </div>

            {/* Service 5: Travel Insurance */}
            <div className="p-8 rounded-3xl bg-brand-sand/60 border border-brand-teal/15 hover:border-brand-teal hover:shadow-xl transition-all duration-300 group">
              <div className="w-14 h-14 rounded-2xl bg-brand-teal-light text-brand-teal flex items-center justify-center mb-6 group-hover:bg-brand-teal group-hover:text-white transition-colors">
                <ShieldCheck className="w-7 h-7" />
              </div>
              <h3 className="text-xl font-bold text-brand-dark mb-3">Travel Insurance</h3>
              <p className="text-sm text-gray-600 leading-relaxed font-light">
                Comprehensive overseas medical, baggage loss, flight cancellation, and emergency travel insurance coverage for complete peace of mind.
              </p>
            </div>

            {/* Service 6: Hotel Recommendation & Booking */}
            <div className="p-8 rounded-3xl bg-brand-sand/60 border border-brand-gold/20 hover:border-brand-gold hover:shadow-xl transition-all duration-300 group">
              <div className="w-14 h-14 rounded-2xl bg-brand-gold-light text-brand-gold-dark flex items-center justify-center mb-6 group-hover:bg-brand-gold group-hover:text-white transition-colors">
                <Hotel className="w-7 h-7" />
              </div>
              <h3 className="text-xl font-bold text-brand-dark mb-3">Hotel Recommendation & Booking</h3>
              <p className="text-sm text-gray-600 leading-relaxed font-light">
                Handpicked 3-star to 5-star luxury resorts, beachfront villas, boutique stays, and budget-friendly hotels with verified reviews.
              </p>
            </div>

          </div>

        </div>
      </section>

      {/* REVIEWS SECTION (INSTAGRAM SCREENSHOTS GALLERY) */}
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

          {/* Grid of Reviews */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {reviewsData.map((review) => (
              <div 
                key={review.id}
                onClick={() => setSelectedReview(review)}
                className="bg-white rounded-2xl overflow-hidden border border-gray-200/80 hover:border-brand-teal/40 hover:shadow-xl transition-all duration-300 cursor-pointer flex flex-col group"
              >
                {/* Screenshot Container */}
                <div className="relative h-64 w-full bg-gray-100 overflow-hidden">
                  <img 
                    src={review.screenshotUrl} 
                    alt={`Review from ${review.customerName}`}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-4">
                    <span className="text-white text-xs font-semibold flex items-center space-x-1">
                      <span>Click to view screenshot</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </span>
                  </div>
                  <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm px-2.5 py-1 rounded-full text-xs font-bold text-brand-teal shadow-sm flex items-center space-x-1">
                    <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                    <span>{review.rating}.0</span>
                  </div>
                </div>

                {/* Review Details */}
                <div className="p-5 flex-1 flex flex-col justify-between">
                  <div>
                    <span className="text-[10px] font-bold text-brand-gold uppercase tracking-wider block mb-1">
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
                  {review.date && (
                    <span className="text-[10px] text-gray-400 font-medium mt-4 block border-t pt-2">
                      Trip Date: {review.date}
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* Code Update Tip Notice for Website Owner */}
          <div className="mt-10 p-4 rounded-2xl bg-white border border-brand-teal/20 text-xs text-gray-600 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 rounded-full bg-brand-teal-light text-brand-teal flex items-center justify-center shrink-0">
                <Instagram className="w-4 h-4" />
              </div>
              <p>
                <strong>Developer Note:</strong> You can easily add or replace Instagram review screenshots anytime by placing image files in <code className="bg-gray-100 px-1.5 py-0.5 rounded text-brand-teal">public/reviews/</code> and updating the array in <code className="bg-gray-100 px-1.5 py-0.5 rounded text-brand-teal">data/reviews.ts</code>.
              </p>
            </div>
          </div>

        </div>
      </section>

      {/* REVIEW LIGHTBOX MODAL */}
      {selectedReview && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-lg w-full overflow-hidden shadow-2xl relative animate-in fade-in zoom-in duration-200">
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

      {/* INQUIRY & CONTACT FORM SECTION (EXCEL & EMAIL ENABLED) */}
      <section id="inquire-form" className="py-20 bg-white border-t border-brand-teal/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            
            {/* Left Column: Business Details & Contact Card */}
            <div className="lg:col-span-5 space-y-8">
              <div>
                <span className="text-xs font-bold uppercase tracking-widest text-brand-gold block mb-2">Let's Connect</span>
                <h2 className="text-3xl sm:text-4xl font-serif-luxury font-bold text-brand-dark">
                  Plan Your Dream Journey With Ekta Mehta
                </h2>
                <p className="mt-4 text-sm text-gray-600 leading-relaxed font-light">
                  Fill in your travel details to get tailored quotes for visas, flight tickets, passport assistance, or customized international vacation packages.
                </p>
              </div>

              {/* Direct Business Contact Info */}
              <div className="bg-brand-sand/80 p-6 rounded-3xl border border-brand-teal/20 space-y-6">
                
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

              {/* Quick WhatsApp Banner */}
              <div className="p-6 rounded-3xl bg-gradient-to-r from-teal-600 to-emerald-600 text-white shadow-lg flex items-center justify-between">
                <div>
                  <h4 className="font-bold text-base">Prefer Instant Messaging?</h4>
                  <p className="text-xs opacity-90 font-light mt-0.5">Chat directly with Ekta Mehta on WhatsApp</p>
                </div>
                <a 
                  href="https://wa.me/919409438186" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="bg-white text-teal-800 px-4 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider hover:bg-gray-100 transition-colors shadow shrink-0"
                >
                  WhatsApp Now
                </a>
              </div>

            </div>

            {/* Right Column: Inquiry Form */}
            <div className="lg:col-span-7 bg-brand-sand/50 p-8 sm:p-10 rounded-3xl border border-gray-200/80 shadow-sm relative">
              
              <h3 className="text-2xl font-serif-luxury font-bold text-brand-dark mb-2">
                Send Travel Inquiry
              </h3>
              <p className="text-xs text-gray-500 mb-8">
                All submissions are automatically logged and forwarded so our team can follow up with you promptly.
              </p>

              <form onSubmit={handleSubmit} className="space-y-6">
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {/* Full Name */}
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

                  {/* Business Mobile Number */}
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
                  {/* Email */}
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

                  {/* Service Selection */}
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
                  {/* Destination */}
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

                  {/* Expected Travel Date */}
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

                {/* Message */}
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 mb-2">
                    Additional Details / Specific Requirements
                  </label>
                  <textarea 
                    name="message" 
                    rows={4}
                    value={formData.message}
                    onChange={handleInputChange}
                    placeholder="Tell us about passenger count, budget preference, or specific dates..."
                    className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-brand-teal focus:border-brand-teal outline-none transition-all text-sm bg-white"
                  ></textarea>
                </div>

                {/* Submit Button */}
                <button 
                  type="submit" 
                  disabled={loading}
                  className="w-full btn-teal py-4 rounded-xl font-semibold text-sm uppercase tracking-wider shadow-lg flex items-center justify-center space-x-2"
                >
                  {loading ? (
                    <span>Submitting Inquiry...</span>
                  ) : (
                    <>
                      <span>Submit Inquiry & Get Quote</span>
                      <Send className="w-4 h-4" />
                    </>
                  )}
                </button>

              </form>

            </div>

          </div>

        </div>
      </section>

      {/* SUCCESS CONFIRMATION MODAL & EXCEL COPY MODAL */}
      {successResponse && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-lg w-full p-8 shadow-2xl relative animate-in fade-in zoom-in duration-200">
            
            <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto mb-4">
              <CheckCircle2 className="w-10 h-10" />
            </div>

            <h3 className="text-2xl font-serif-luxury font-bold text-center text-brand-dark mb-2">
              Inquiry Received!
            </h3>
            <p className="text-sm text-gray-600 text-center mb-6">
              Thank you! Ekta Mehta and the Yashi Travels team will review your inquiry and contact you shortly.
            </p>

            {/* Quick WhatsApp Action */}
            <div className="bg-teal-50 border border-teal-200 p-4 rounded-2xl mb-6">
              <span className="text-xs font-bold text-teal-800 uppercase tracking-wider block mb-1">
                Want a faster response?
              </span>
              <p className="text-xs text-teal-700 mb-3">
                Send your submitted details directly to Ekta Mehta on WhatsApp with 1 click:
              </p>
              <a 
                href={generateWhatsAppLink()} 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-full bg-teal-600 text-white py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider flex items-center justify-center space-x-2 hover:bg-teal-700 transition-colors"
              >
                <MessageSquare className="w-4 h-4" />
                <span>Send to WhatsApp Now</span>
              </a>
            </div>

            {/* Excel Row Copy Block for Business Management */}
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
                  <span>{copiedCsv ? 'Copied to Clipboard!' : 'Copy Row for Excel'}</span>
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
            
            {/* Col 1: Brand Info */}
            <div className="md:col-span-2">
              <span className="font-script text-4xl text-brand-gold block font-bold mb-2">
                Yashi Travels
              </span>
              <p className="text-xs text-gray-400 max-w-md leading-relaxed font-light mb-6">
                Your premier travel partner for hassle-free visa processing, fast-track passport making, custom domestic & international holiday packages, flight bookings, and travel insurance.
              </p>
              <div className="flex items-center space-x-4">
                <a href="https://instagram.com/YASHI_TRAVELS" target="_blank" rel="noopener noreferrer" className="w-9 h-9 rounded-full bg-white/10 hover:bg-pink-600 flex items-center justify-center transition-colors">
                  <Instagram className="w-4 h-4" />
                </a>
                <a href="mailto:yashi.travels25@gmail.com" className="w-9 h-9 rounded-full bg-white/10 hover:bg-brand-teal flex items-center justify-center transition-colors">
                  <Mail className="w-4 h-4" />
                </a>
                <a href="https://wa.me/919409438186" target="_blank" rel="noopener noreferrer" className="w-9 h-9 rounded-full bg-white/10 hover:bg-emerald-600 flex items-center justify-center transition-colors">
                  <MessageSquare className="w-4 h-4" />
                </a>
              </div>
            </div>

            {/* Col 2: Quick Links */}
            <div>
              <h4 className="text-xs font-bold uppercase tracking-widest text-brand-gold mb-4">Quick Links</h4>
              <ul className="space-y-2.5 text-xs text-gray-300 font-light">
                <li><a href="#services" className="hover:text-brand-gold">Passport & Visa Services</a></li>
                <li><a href="#services" className="hover:text-brand-gold">Flight & Hotel Bookings</a></li>
                <li><a href="#services" className="hover:text-brand-gold">Travel Packages & Insurance</a></li>
                <li><a href="#reviews" className="hover:text-brand-gold">Instagram Reviews</a></li>
                <li><a href="#inquire-form" className="hover:text-brand-gold">Get a Free Quote</a></li>
              </ul>
            </div>

            {/* Col 3: Contact Summary */}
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
            <p className="mt-2 sm:mt-0">Designed for Vercel & GitHub Deployment</p>
          </div>

        </div>
      </footer>

      {/* FLOATING WHATSAPP BUTTON */}
      <a 
        href="https://wa.me/919409438186" 
        target="_blank" 
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full bg-emerald-500 text-white shadow-2xl hover:bg-emerald-600 flex items-center justify-center transition-all hover:scale-110 group"
        title="Chat on WhatsApp"
      >
        <MessageSquare className="w-7 h-7" />
        <span className="absolute right-16 bg-gray-900 text-white text-xs font-medium px-3 py-1.5 rounded-xl shadow-lg whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity">
          Chat with Ekta Mehta
        </span>
      </a>

    </div>
  );
}
