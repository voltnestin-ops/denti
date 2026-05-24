import React, { useState, useEffect } from 'react';
import { Menu, X, Phone, Heart, Star, MapPin } from 'lucide-react';
import { CLINIC_INFO } from '../data';

interface HeaderProps {
  onOpenBooking: () => void;
}

export default function Header({ onOpenBooking }: HeaderProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    setIsOpen(false);
    const element = document.getElementById(id);
    if (element) {
      const headerOffset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <header className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${scrolled ? 'bg-white shadow-md py-3' : 'bg-white/95 backdrop-blur-md py-4'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          {/* Logo Brand Frame */}
          <div className="flex flex-col cursor-pointer" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
            <div className="flex items-center gap-2.5">
              <div className="w-10 h-10 rounded-full bg-brand-charcoal flex items-center justify-center text-white font-serif font-semibold text-sm shadow-md">
                P D
              </div>
              <div>
                <span className="font-display font-medium text-base md:text-lg tracking-[0.1em] uppercase text-slate-900 block leading-tight">
                  Pune Dentaland
                </span>
                <span className="text-[9px] text-slate-400 font-semibold block uppercase tracking-[0.16em] -mt-0.5 font-sans">
                  Dental Clinic & Implant Center
                </span>
              </div>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-6 text-xs uppercase tracking-widest font-bold text-slate-500">
            <button onClick={() => scrollToSection('services')} className="hover:text-brand-sage transition-colors cursor-pointer">Services</button>
            <button onClick={() => scrollToSection('about')} className="hover:text-brand-sage transition-colors cursor-pointer">About Care</button>
            <button onClick={() => scrollToSection('estimator')} className="px-2.5 py-0.5 rounded bg-brand-sage/10 text-brand-sage hover:bg-brand-sage/20 transition-all cursor-pointer flex items-center gap-1 font-extrabold text-[10px] tracking-wider">
              Smile Estimator
            </button>
            <button onClick={() => scrollToSection('reviews')} className="hover:text-brand-sage transition-colors cursor-pointer">Reviews</button>
            <button onClick={() => scrollToSection('location')} className="hover:text-brand-sage transition-colors cursor-pointer">Hours</button>
          </nav>

          {/* Action buttons (Google Rating Badge & Booking) */}
          <div className="hidden lg:flex items-center gap-4">
            {/* Quick rating snippet */}
            <div className="flex items-center gap-2 px-3 py-1.5 bg-brand-cream/60 rounded-full border border-brand-charcoal/5">
              <div className="flex items-center text-amber-500">
                <Star className="w-3.5 h-3.5 fill-current" />
                <span className="text-xs font-semibold ml-1 text-slate-800">{CLINIC_INFO.googleRating}</span>
              </div>
              <span className="text-[10px] text-slate-400 font-light">({CLINIC_INFO.reviewsCount} Pune reviews)</span>
            </div>

            <a
              id="header-call-btn"
              href={`tel:${CLINIC_INFO.phoneRaw}`}
              className="flex items-center gap-2 px-5 py-2.5 text-xs font-display uppercase tracking-[0.15em] font-bold text-brand-sage bg-brand-sage/10 hover:bg-brand-sage/20 rounded-full transition-colors"
            >
              <Phone className="w-3.5 h-3.5" />
              <span>Call: {CLINIC_INFO.phone}</span>
            </a>

            <button
              id="header-book-btn"
              onClick={onOpenBooking}
              className="px-5 py-2.5 text-xs font-display uppercase tracking-[0.15em] font-bold text-white bg-brand-charcoal hover:bg-brand-charcoal/90 rounded-full shadow-sm cursor-pointer transition-all text-center"
            >
              Book Callback
            </button>
          </div>

          {/* Mobile Right Action Bar */}
          <div className="flex md:hidden items-center gap-2">
            {/* Click to call immediate link */}
            <a
              id="mobile-header-call-btn"
              href={`tel:${CLINIC_INFO.phoneRaw}`}
              className="p-2.5 rounded-xl bg-brand-50 text-brand-600 hover:bg-brand-100 transition-all active:scale-95"
              aria-label="Call clinic"
            >
              <Phone className="w-4 h-4" />
            </a>

            <button
              id="mobile-navigation-toggle"
              onClick={() => setIsOpen(!isOpen)}
              className="p-2.5 rounded-xl text-slate-600 hover:bg-slate-50 transition-colors"
              aria-label="Toggle menu"
            >
              {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      {isOpen && (
        <div id="mobile-nav-panel" className="md:hidden bg-white border-t border-slate-100 shadow-xl px-4 py-6 space-y-4 absolute top-full left-0 right-0 z-50 animate-fade-in">
          <div className="grid grid-cols-2 gap-3 pb-3">
            <button
              onClick={() => { setIsOpen(false); scrollToSection('services'); }}
              className="p-3 text-left rounded-xl bg-slate-50 hover:bg-slate-100 duration-200 transition-all"
            >
              <span className="text-xs font-semibold text-slate-800 block">Treatments</span>
              <span className="text-[10px] text-slate-400 block">RCT, Implants, Braces</span>
            </button>
            <button
              onClick={() => { setIsOpen(false); scrollToSection('estimator'); }}
              className="p-3 text-left rounded-xl bg-teal-50 border border-teal-100 hover:bg-teal-100 duration-200 transition-all text-teal-900"
            >
              <span className="text-xs font-semibold text-teal-800 block">Smile Estimator</span>
              <span className="text-[10px] text-teal-600 block">Check Cost Range</span>
            </button>
            <button
              onClick={() => { setIsOpen(false); scrollToSection('about'); }}
              className="p-3 text-left rounded-xl bg-slate-50 hover:bg-slate-100 duration-200 transition-all"
            >
              <span className="text-xs font-semibold text-slate-800 block">About Clinic</span>
              <span className="text-[10px] text-slate-400 block">Dr. Info & Hygiene</span>
            </button>
            <button
              onClick={() => { setIsOpen(false); scrollToSection('location'); }}
              className="p-3 text-left rounded-xl bg-slate-50 hover:bg-slate-100 duration-200 transition-all"
            >
              <span className="text-xs font-semibold text-slate-800 block">Hours & Map</span>
              <span className="text-[10px] text-slate-400 block">Directions to Shaniwar Wada</span>
            </button>
          </div>

          <div className="space-y-2 pt-2 border-t border-slate-100">
            <button
              id="mobile-drawer-book-btn"
              onClick={() => { setIsOpen(false); onOpenBooking(); }}
              className="w-full py-3 text-center text-xs font-display uppercase tracking-widest font-bold text-white bg-brand-charcoal rounded-full shadow-sm"
            >
              Book Callback Request
            </button>
            <a
              id="mobile-drawer-whatsapp-btn"
              href={CLINIC_INFO.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-3 text-center text-sm font-medium text-emerald-800 bg-emerald-50 rounded-xl hover:bg-emerald-100 inline-flex items-center justify-center gap-2 transition-all border border-emerald-100"
            >
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
              Ping us on WhatsApp
            </a>
          </div>

          {/* Local landmarks brief */}
          <div className="flex items-center justify-center gap-1.5 text-[10px] text-slate-400 pt-2 text-center pb-1">
            <MapPin className="w-3.5 h-3.5 text-brand-500" />
            <span>Roshani Palace, Bajirao Rd, near Shaniwar Wada, Pune</span>
          </div>
        </div>
      )}
    </header>
  );
}
