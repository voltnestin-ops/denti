import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  ShieldCheck,
  Zap,
  Sparkles,
  Droplets,
  Heart,
  Smile,
  ChevronRight,
  Info,
  Clock,
  ShieldAlert,
  X,
  PhoneCall
} from 'lucide-react';
import { DentalService } from '../types';
import { DENTAL_SERVICES, CLINIC_INFO } from '../data';
import { formatRupee } from '../utils';

interface ServicesPanelProps {
  onSelectServiceForBooking: (serviceTitle: string) => void;
}

export default function ServicesPanel({ onSelectServiceForBooking }: ServicesPanelProps) {
  const [selectedService, setSelectedService] = useState<DentalService | null>(null);

  // Custom icon mapper matching dataset ids
  const renderServiceIcon = (id: string, className: string) => {
    switch (id) {
      case 'implants':
        return <ShieldCheck className={className} />;
      case 'rct':
        return <Zap className={className} />;
      case 'aligners':
        return <Smile className={className} />;
      case 'cosmetics':
        return <Sparkles className={className} />;
      case 'hygiene':
        return <Droplets className={className} />;
      case 'pediatric':
        return <Heart className={className} />;
      default:
        return <Info className={className} />;
    }
  };

  return (
    <section id="services" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Core Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <span className="text-xs font-bold text-teal-600 uppercase tracking-widest block">Our Clinical Offerings</span>
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Specialized Treatments Designed For Comfort
          </h2>
          <p className="text-sm sm:text-base text-slate-500 font-light">
            We use advanced digital scanning, rotary file networks, and premium sterilization to make your dental procedures swift, precise, and entirely pain-free.
          </p>
        </div>

        {/* Dynamic Treatment Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {DENTAL_SERVICES.map((service, index) => (
            <motion.div
              id={`service-card-${service.id}`}
              key={service.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ delay: index * 0.05 }}
              onClick={() => setSelectedService(service)}
              className="group relative bg-slate-50 border border-slate-100 rounded-2xl p-6 hover:bg-white hover:border-teal-100 hover:shadow-xl hover:shadow-teal-900/5 duration-300 transition-all cursor-pointer flex flex-col justify-between"
            >
              <div>
                {/* Icon box */}
                <div className="w-12 h-12 rounded-xl bg-teal-50 text-teal-600 group-hover:bg-teal-600 group-hover:text-white transition-all duration-300 flex items-center justify-center mb-6">
                  {renderServiceIcon(service.id, "w-6 h-6")}
                </div>

                {/* Local name indicators */}
                <div className="space-y-1 mb-3">
                  <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">
                    {service.hindiTitle}
                  </span>
                  <h3 className="font-display font-bold text-lg text-slate-900 group-hover:text-teal-700 transition-colors">
                    {service.title}
                  </h3>
                </div>

                <p className="text-xs text-slate-600 font-light leading-relaxed mb-6">
                  {service.description}
                </p>
              </div>

              {/* Bottom tag stats and action Link */}
              <div className="flex items-center justify-between pt-4 border-t border-slate-100 text-xs">
                <div>
                  <span className="text-slate-400 block text-[10px] uppercase tracking-wider font-medium">Starting from</span>
                  <span className="font-semibold text-slate-800">{formatRupee(service.startingPrice)}</span>
                </div>
                
                <span className="text-teal-600 hover:text-teal-700 font-medium inline-flex items-center gap-1 group-hover:translate-x-1 duration-200 transition-all">
                  <span>View Details</span>
                  <ChevronRight className="w-4 h-4" />
                </span>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Dynamic Detail Overlay Dialog */}
        <AnimatePresence>
          {selectedService && (
            <div id="service-overlay-backdrop" className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-sm">
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ type: "spring", damping: 20 }}
                className="bg-white rounded-3xl w-full max-w-lg overflow-hidden shadow-2xl relative"
              >
                {/* Brand Banner color strip */}
                <div className="bg-brand-600 p-6 text-white relative">
                  <button
                    id="close-slider-btn"
                    onClick={() => setSelectedService(null)}
                    className="absolute top-4 right-4 p-1.5 rounded-full bg-black/10 text-white hover:bg-black/20 duration-150 transition"
                  >
                    <X className="w-4 h-4" />
                  </button>

                  <span className="text-[9px] bg-white/20 px-2 py-0.5 rounded uppercase tracking-wider font-bold">
                    {selectedService.hindiTitle}
                  </span>
                  <h3 className="font-display font-black text-xl md:text-2xl mt-2">
                    {selectedService.title}
                  </h3>
                  <p className="text-xs text-teal-100 mt-1">
                    Carefully curated treatment details for local Pune residents
                  </p>
                </div>

                <div className="p-6 space-y-6 max-h-[70vh] overflow-y-auto no-scrollbar">
                  
                  {/* Detailed Description */}
                  <div className="space-y-2">
                    <h4 className="text-xs uppercase font-bold tracking-wider text-slate-400">Treatment Overview</h4>
                    <p className="text-xs text-slate-600 leading-relaxed font-light">
                      {selectedService.fullDetails}
                    </p>
                  </div>

                  {/* Pricing and time indicators */}
                  <div className="grid grid-cols-2 gap-4 p-4 bg-slate-50 rounded-2xl border border-slate-100">
                    <div>
                      <span className="text-[10px] uppercase font-semibold text-slate-400 block">Starting Fee</span>
                      <span className="text-lg font-bold text-teal-700">{formatRupee(selectedService.startingPrice)}</span>
                      <span className="text-[10px] text-slate-400 block mt-0.5">*Includes basic materials</span>
                    </div>
                    <div>
                      <span className="text-[10px] uppercase font-semibold text-slate-400 block text-left">Time required</span>
                      <span className="text-sm font-semibold text-slate-800 text-left block flex items-center gap-1 mt-1">
                        <Clock className="w-3.5 h-3.5 text-slate-400" />
                        {selectedService.averageTime}
                      </span>
                    </div>
                  </div>

                  {/* Highlights and Patient Benefits list */}
                  <div className="space-y-3">
                    <h4 className="text-xs uppercase font-bold tracking-wider text-slate-400">Key Patient Benefits</h4>
                    <ul className="space-y-2">
                      {selectedService.benefits.map((benefit, bIdx) => (
                        <li key={bIdx} className="flex items-start gap-2.5 text-xs text-slate-600">
                          <span className="w-4 h-4 rounded-full bg-teal-50 text-teal-600 flex items-center justify-center shrink-0 mt-0.5">
                            ✓
                          </span>
                          <span>{benefit}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Pain management indicator */}
                  <div className="p-3 bg-brand-50/50 rounded-xl border border-brand-100 flex gap-2.5 items-center">
                    <ShieldAlert className="w-4 h-4 text-brand-600 shrink-0" />
                    <span className="text-[10px] text-brand-800">
                      <strong>Pain Management:</strong> {selectedService.painLevel}
                    </span>
                  </div>

                  {/* Action Row */}
                  <div className="flex gap-2.5 pt-2">
                    {/* Booking Request link */}
                    <button
                      id="drawer-booking-trigger"
                      onClick={() => {
                        onSelectServiceForBooking(selectedService.title);
                        setSelectedService(null);
                      }}
                      className="flex-1 py-3 text-center text-xs font-display font-bold text-white bg-brand-600 rounded-xl hover:bg-brand-700 duration-150 transition-colors shadow-md shadow-brand-500/10 hover:shadow-brand-500/20 active:scale-[0.98] cursor-pointer"
                    >
                      Book Free Consultation
                    </button>
                    
                    {/* Direct dial doctor */}
                    <a
                      id="drawer-direct-call"
                      href={`tel:${CLINIC_INFO.phoneRaw}`}
                      className="px-4 py-3 bg-slate-100 border border-slate-200 rounded-xl hover:bg-slate-200 flex items-center justify-center text-slate-700 transition-colors"
                      title="Call Clinic Coordinator"
                    >
                      <PhoneCall className="w-4 h-4 text-brand-600 animate-pulse" />
                    </a>
                  </div>

                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
}
