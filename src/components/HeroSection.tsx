import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Phone, Calendar, Star, Shield, ArrowRight, Activity, MapPin } from 'lucide-react';
import { CLINIC_INFO } from '../data';
import { getLiveClinicStatus, LiveClinicStatus } from '../utils';

// Import image dynamically
const dentalHeroUrl = "/src/assets/images/dental_clinic_hero_1779603754625.png";

interface HeroSectionProps {
  onOpenBooking: () => void;
}

export default function HeroSection({ onOpenBooking }: HeroSectionProps) {
  const [liveStatus, setLiveStatus] = useState<LiveClinicStatus>({
    isOpen: true,
    message: "Checking Clinic Hours...",
    badgeColor: "bg-slate-100 text-slate-500 border-slate-200"
  });

  useEffect(() => {
    // Set initially
    setLiveStatus(getLiveClinicStatus());
    // Update every minute
    const interval = setInterval(() => {
      setLiveStatus(getLiveClinicStatus());
    }, 60000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative pt-24 md:pt-32 pb-16 md:pb-24 overflow-hidden bg-slate-50">
      {/* Absolute blur backdrops */}
      <div className="absolute top-1/4 -left-12 w-72 h-72 bg-teal-100/40 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-1/4 -right-12 w-72 h-72 bg-emerald-100/30 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Text content (Left Column) */}
          <div className="lg:col-span-7 space-y-6 text-left">
            {/* Live Timing Indicator & Google Map Authority Badges */}
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 text-xs font-semibold rounded-full bg-teal-50 text-teal-700 border border-teal-100">
                <Star className="w-3.5 h-3.5 fill-current text-teal-600" />
                <span>4.9 Star Rated Clinic</span>
              </span>
              
              {/* Pulsating Open Now badge */}
              <span className={`inline-flex items-center gap-1.5 px-3 py-1 text-xs font-semibold rounded-full border ${liveStatus.badgeColor}`}>
                <span className={`w-1.5 h-1.5 rounded-full ${liveStatus.isOpen ? 'bg-emerald-500 animate-pulse' : 'bg-amber-400'}`}></span>
                {liveStatus.message}
              </span>
            </div>

            {/* Principal Headings */}
            <div className="space-y-4">
              <span className="text-xs uppercase tracking-[0.2em] font-bold text-brand-sage block">
                {CLINIC_INFO.hindiName} · ESTABLISHED 2014
              </span>
              <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-normal tracking-tight text-slate-900 leading-[1.15]">
                Empowering your family with exceptional, <span className="italic font-serif text-brand-sage">painless dental care.</span>
              </h1>
              <p className="text-base sm:text-lg text-slate-600 max-w-2xl font-light leading-relaxed">
                Experience a new standard of oral health in a space designed for tranquility and clinical excellence on <strong className="font-semibold text-slate-800">Bajirao Road, Pune</strong>.
              </p>
            </div>

            {/* Quick credentials blocks list */}
            <div className="flex flex-wrap items-center gap-4 text-xs font-medium text-slate-400 pt-1">
              <div className="flex items-center gap-1.5">
                <Shield className="w-4 h-4 text-brand-sage" />
                <span className="uppercase tracking-widest text-[10px]">100% Autoclaved Sterilization</span>
              </div>
              <div className="hidden sm:inline-block h-3 w-px bg-slate-200"></div>
              <div className="flex items-center gap-1.5">
                <MapPin className="w-4 h-4 text-brand-sage" />
                <span className="uppercase tracking-widest text-[10px]">Behind Shaniwar Wada</span>
              </div>
            </div>

            {/* CTAs Action Box */}
            <div className="flex flex-col sm:flex-row gap-3 pt-3">
              {/* PRINCIPAL CALL BUTTON */}
              <a
                id="hero-call-now-cta"
                href={`tel:${CLINIC_INFO.phoneRaw}`}
                className="flex items-center justify-between gap-5 px-8 py-4.5 text-xs font-display uppercase tracking-[0.18em] font-bold text-white bg-brand-charcoal hover:bg-brand-charcoal/90 rounded-full shadow-lg shadow-brand-charcoal/10 active:scale-[0.98] transition-all sm:min-w-[280px]"
              >
                <span>Call {CLINIC_INFO.phone}</span>
                <span className="text-base font-semibold">→</span>
              </a>

              {/* REQUEST CALLBACK / SLOT MODAL BUTTON */}
              <button
                id="hero-book-callback-cta"
                onClick={onOpenBooking}
                className="flex items-center justify-center gap-2 px-8 py-4.5 text-xs font-display uppercase tracking-[0.18em] font-semibold text-brand-charcoal bg-white/90 hover:bg-white rounded-full shadow-sm cursor-pointer border border-brand-charcoal/10 hover:border-brand-charcoal/20 active:scale-[0.98] transition-all"
              >
                <Calendar className="w-4 h-4 text-brand-sage shrink-0" />
                <span>Request Appointment</span>
              </button>
            </div>

            {/* Real-time Whatsapp CTA */}
            <div className="pt-2">
              <p className="text-xs text-slate-500 font-light">
                Prefer texting?{" "}
                <a
                  id="hero-whatsapp-text-link"
                  href={CLINIC_INFO.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-brand-sage hover:opacity-80 font-bold uppercase tracking-wider text-[10px] inline-flex items-center gap-1"
                >
                  Chat on WhatsApp
                  <ArrowRight className="w-3 h-3" />
                </a>
              </p>
            </div>
          </div>

          {/* Interactive Image Display & Quick Cards (Right Column) */}
          <div className="lg:col-span-5 relative mt-6 lg:mt-0">
            {/* Visual Frame */}
            <div className="relative mx-auto max-w-[430px] lg:max-w-none">
              
              {/* Thin stylish frame outline */}
              <div className="absolute -inset-2.5 border border-brand-charcoal/5 rounded-[170px] pointer-events-none"></div>

              {/* Generated Image Wrapper */}
              <div className="relative bg-[#E5E2D9] rounded-[160px] p-3 shadow-xl border border-brand-charcoal/10 overflow-hidden group">
                <img
                  src={dentalHeroUrl}
                  alt="Pune-Dentaland Clinic Interior"
                  referrerPolicy="no-referrer"
                  className="rounded-[150px] w-full h-auto object-cover max-h-[350px] lg:max-h-[390px] shadow-sm transform group-hover:scale-103 transition-transform duration-700"
                />

                {/* Patient Safety Seal overlay badge */}
                <div className="absolute top-6 left-12 px-4 py-2 bg-brand-charcoal/95 backdrop-blur-sm rounded-full text-white flex items-center gap-2 border border-white/5 shadow-lg">
                  <div className="w-2 h-2 rounded-full bg-brand-sage animate-ping"></div>
                  <span className="text-[9px] font-bold tracking-[0.15em] uppercase">ISO Certified Clinical Care</span>
                </div>
              </div>

              {/* Doctor's Note small absolute card */}
              <div className="absolute -bottom-6 -left-4 sm:-left-8 bg-white p-5 rounded-2xl shadow-xl border border-brand-charcoal/10 max-w-[210px] flex gap-3 items-center">
                <div className="w-10 h-10 rounded-full bg-brand-sage/10 flex items-center justify-center text-brand-sage ring-4 ring-brand-sage/5">
                  <Activity className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-serif font-black italic text-brand-sage text-sm">4.9 Star Quality</h4>
                  <p className="text-[10px] text-slate-500 leading-tight mt-0.5">Approved by 73+ verified Google Patient Reviews</p>
                </div>
              </div>

              {/* LGBTQ Friendliness Overlay pill */}
              <div className="absolute -top-4 -right-2 bg-brand-charcoal text-white px-4 py-2 rounded-full text-[9px] font-bold tracking-[0.15em] uppercase shadow-md flex items-center gap-1.5 border border-brand-charcoal/15">
                <span>🏳️‍🌈</span>
                <span>LGBTQ+ SAFE SPACE</span>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
