import React from 'react';
import { Phone, Calendar, Navigation, MessageCircle } from 'lucide-react';
import { CLINIC_INFO } from '../data';

interface MobileQuickBarProps {
  onOpenBooking: () => void;
}

export default function MobileQuickBar({ onOpenBooking }: MobileQuickBarProps) {
  return (
    <div className="md:hidden fixed bottom-4 left-4 right-4 z-30 bg-white/95 backdrop-blur-md border border-brand-charcoal/10 py-3.5 px-4 flex justify-between gap-2.5 shadow-xl rounded-full">
      
      {/* DIRECT CALL BUTTON */}
      <a
        id="quickbar-call-link"
        href={`tel:${CLINIC_INFO.phoneRaw}`}
        className="flex-1 py-3 bg-brand-charcoal rounded-full hover:bg-brand-charcoal/90 text-white font-display font-bold text-[10px] uppercase tracking-wider flex items-center justify-center gap-1.5 shadow-md active:scale-95 transition-all text-center"
      >
        <Phone className="w-3.5 h-3.5" />
        <span>Call Doctor</span>
      </a>

      {/* REQUEST CALLBACK BUTTON */}
      <button
        id="quickbar-book-btn"
        onClick={onOpenBooking}
        className="flex-1 py-3 bg-brand-sage rounded-full hover:bg-brand-sage/90 text-white font-display font-semibold text-[10px] uppercase tracking-wider flex items-center justify-center gap-1.5 active:scale-95 transition-all text-center cursor-pointer"
      >
        <Calendar className="w-3.5 h-3.5 text-brand-cream" />
        <span>Book Slot</span>
      </button>

      {/* D-MAPS DIRECTIONS LINK */}
      <a
        id="quickbar-directions-link"
        href={CLINIC_INFO.googleMapsLink}
        target="_blank"
        rel="noopener noreferrer"
        className="px-3 py-3 bg-slate-100 hover:bg-slate-200 border border-slate-200 rounded-full text-slate-700 flex items-center justify-center active:scale-95 transition-all"
        title="Directions to Pune-Dentaland"
      >
        <Navigation className="w-3.75 h-3.75 text-brand-sage" />
      </a>

      {/* WHATSAPP TRIGGER */}
      <a
        id="quickbar-whatsapp-link"
        href={CLINIC_INFO.whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="px-3 py-3 bg-emerald-50 hover:bg-emerald-100 border border-emerald-100 rounded-full text-emerald-700 flex items-center justify-center active:scale-95 transition-all"
        title="Chat on WhatsApp"
      >
        <MessageCircle className="w-3.75 h-3.75 text-emerald-600 fill-current" />
      </a>

    </div>
  );
}
