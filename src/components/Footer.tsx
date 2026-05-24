import React from 'react';
import { Star, Shield, Heart, MapPin, Phone } from 'lucide-react';
import { CLINIC_INFO } from '../data';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-slate-900 text-slate-400 py-14 pb-24 md:pb-14 border-t border-slate-800 text-left">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 items-start">
          
          {/* Brand block (5 Columns) */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-2">
              <div className="w-9 h-9 rounded-xl bg-teal-600 flex items-center justify-center text-white font-bold text-sm">
                PD
              </div>
              <div>
                <h4 className="font-display font-black text-white text-base tracking-tight">PUNE-DENTALAND</h4>
                <span className="text-[9px] uppercase tracking-wider font-semibold text-teal-500 block -mt-1">Dental Clinic & Implant Center</span>
              </div>
            </div>

            <p className="text-xs text-slate-400 font-light leading-relaxed max-w-sm">
              Providing globally certified dental services opposite historic landmarks in Shaniwar Peth. Specializing in single-day crowns, laser-root canals, titanium implants, and pediatric scaling.
            </p>

            {/* Quality badge array */}
            <div className="flex flex-wrap items-center gap-3 pt-2 text-[10px] text-slate-500 font-semibold uppercase">
              <div className="flex items-center gap-1 bg-slate-800 px-2.5 py-1 rounded">
                <Shield className="w-3 h-3 text-teal-400" />
                <span>Class-B Sterile</span>
              </div>
              <div className="flex items-center gap-1 bg-slate-800 px-2.5 py-1 rounded">
                <span>🏳️‍🌈</span>
                <span>LGBTQ+ Welcoming</span>
              </div>
            </div>
          </div>

          {/* Quick links block (3 Columns) */}
          <div className="md:col-span-3 space-y-3">
            <h5 className="text-white text-xs font-bold uppercase tracking-wider">Helpful Channels</h5>
            <ul className="space-y-2 text-xs font-light">
              <li>
                <a href={`tel:${CLINIC_INFO.phoneRaw}`} className="hover:text-white transition-colors duration-200">
                  Call Desk: {CLINIC_INFO.phone}
                </a>
              </li>
              <li>
                <a href={CLINIC_INFO.whatsappUrl} target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors duration-200 text-emerald-400 font-medium">
                  WhatsApp Support
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-white transition-colors duration-200">
                  Treatment Fees Guide
                </a>
              </li>
              <li>
                <a href="#estimator" className="hover:text-white transition-colors duration-200">
                  Interactive Smile Calculator
                </a>
              </li>
            </ul>
          </div>

          {/* Contact details block (4 Columns) */}
          <div className="md:col-span-4 space-y-3">
            <h5 className="text-white text-xs font-bold uppercase tracking-wider">Clinic & Milestone Tips</h5>
            <div className="space-y-2.5 text-xs font-light">
              <div className="flex items-start gap-2 text-slate-400">
                <MapPin className="w-4 h-4 text-teal-500 shrink-0 mt-0.5" />
                <span>
                  Shop No 8, Roshani Palace, Bajirao Road, near Dakshinmukhi Maruti Temple, Shaniwar Peth, Pune, MH 411002
                </span>
              </div>
              
              <div className="flex items-start gap-2 text-slate-450">
                <Phone className="w-4 h-4 text-teal-500 shrink-0 mt-0.5" />
                <span>075593 56392 / +91-7559356392</span>
              </div>

              {/* Patient checklist review score */}
              <div className="p-3 bg-slate-800 rounded-lg flex items-center justify-between text-[11px] text-slate-400">
                <div className="flex items-center gap-1.5 text-amber-500">
                  <Star className="w-3.5 h-3.5 fill-current" />
                  <span className="font-semibold text-slate-200">{CLINIC_INFO.googleRating} Reviews Rating</span>
                </div>
                <span>73+ Patients</span>
              </div>
            </div>
          </div>

        </div>

        {/* Outer credit frame */}
        <div className="mt-12 pt-8 border-t border-slate-800 text-xs text-slate-500 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p>© {currentYear} Pune-Dentaland Clinic. All Patient records are secure and fully private.</p>
          
          <div className="flex items-center gap-4 text-[11px]">
            <span>Ground Floor (Disabled Access)</span>
            <span className="w-1 h-1 bg-slate-700 rounded-full"></span>
            <span>Pune, Maharashtra</span>
          </div>
        </div>

      </div>
    </footer>
  );
}
