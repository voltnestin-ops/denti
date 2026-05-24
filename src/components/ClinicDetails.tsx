import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import {
  MapPin,
  Clock,
  Navigation,
  CheckCircle,
  Shield,
  Phone,
  Compass,
  ChevronRight,
  Info
} from 'lucide-react';
import { CLINIC_INFO } from '../data';
import { getLiveClinicStatus, LiveClinicStatus } from '../utils';

// Clinical consult scene url generated
const consultImageUrl = "/src/assets/images/dental_consultation_1779603774707.png";

export default function ClinicDetails() {
  const [currentDayIndex, setCurrentDayIndex] = useState<number>(1);
  const [liveStatus, setLiveStatus] = useState<LiveClinicStatus>({
    isOpen: true,
    message: "Checking Clinic Hours...",
    badgeColor: "bg-slate-100 text-slate-500 border-slate-200"
  });

  useEffect(() => {
    const d = new Date();
    // JS getDay is 0 for Sun, 1 for Mon...
    setCurrentDayIndex(d.getDay());
    setLiveStatus(getLiveClinicStatus());
  }, []);

  const weekdaySchedules = [
    { name: "Sunday", hours: "10:00 AM – 1:00 PM (Half-Day)", idx: 0 },
    { name: "Monday", hours: "10:00 AM – 2:00 PM | 5:00 PM – 9:00 PM", idx: 1 },
    { name: "Tuesday", hours: "10:00 AM – 2:00 PM | 5:00 PM – 9:00 PM", idx: 2 },
    { name: "Wednesday", hours: "10:00 AM – 2:00 PM | 5:00 PM – 9:00 PM", idx: 3 },
    { name: "Thursday", hours: "10:00 AM – 2:00 PM | 5:00 PM – 9:00 PM", idx: 4 },
    { name: "Friday", hours: "10:00 AM – 2:00 PM | 5:00 PM – 9:00 PM", idx: 5 },
    { name: "Saturday", hours: "10:00 AM – 2:00 PM | 5:00 PM – 9:00 PM", idx: 6 }
  ];

  return (
    <section id="location" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* About & Care Mission Block */}
        <div id="about" className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-24">
          
          {/* About Image Frame (5 Columns) */}
          <div className="lg:col-span-5 relative">
            <div className="relative mx-auto max-w-[400px] lg:max-w-none">
              {/* Decorative block */}
              <div className="absolute -bottom-4 -right-4 w-full h-full bg-teal-50 rounded-2xl -z-10"></div>
              
              <div className="bg-slate-50 p-3 rounded-2xl border border-slate-100 shadow-lg overflow-hidden">
                <img
                  src={consultImageUrl}
                  alt="Pune-Dentaland Doctor Consultation Room"
                  referrerPolicy="no-referrer"
                  className="rounded-xl w-full h-auto object-cover max-h-[350px] shadow-sm hover:scale-102 transition duration-300"
                />
              </div>

              {/* Patient Trust Callout */}
              <div className="absolute -top-4 -left-4 bg-teal-600 text-white p-3 rounded-xl shadow-lg border border-teal-500 text-left max-w-[150px]">
                <p className="font-display font-medium text-lg leading-tight">100%</p>
                <p className="text-[9px] text-teal-100 mt-0.5 uppercase tracking-wider font-semibold">Autoclaved instruments & disposable cup kits</p>
              </div>
            </div>
          </div>

          {/* About Care Information (7 Columns) */}
          <div className="lg:col-span-7 space-y-6 text-left">
            <span className="text-xs font-bold text-teal-600 uppercase tracking-widest block">Core Care Philosophy</span>
            <h3 className="font-display text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
              A Sanitized Dental Sanctuary Centered on Hygiene
            </h3>
            
            <p className="text-slate-600 text-xs sm:text-sm font-light leading-relaxed">
              At **Pune-Dentaland**, patient safety is our fundamental hallmark. We know that dental visits can bring nervousness. We've structured a spa-like, calming experience in Pune, featuring painless electronic needle injectors, rotary micro-motors, and high-definition clinical intraoral cameras.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="flex items-start gap-2.5">
                <Shield className="w-5 h-5 text-teal-600 shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-semibold text-xs text-slate-950">Strict Sterilization Checks</h4>
                  <p className="text-[11px] text-slate-500 leading-snug">Class-B steam autoclaves and sealed packaging prevent any biological cross-contamination.</p>
                </div>
              </div>
              <div className="flex items-start gap-2.5">
                <Compass className="w-5 h-5 text-teal-600 shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-semibold text-xs text-slate-950">LGBTQ+ Friendly Safe Space</h4>
                  <p className="text-[11px] text-slate-500 leading-snug">Proudly open to all with absolute respect, modern pronoun alignment, and dignified medical care.</p>
                </div>
              </div>
              <div className="flex items-start gap-2.5">
                <MapPin className="w-5 h-5 text-teal-600 shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-semibold text-xs text-slate-950">Prime Ground Floor Access</h4>
                  <p className="text-[11px] text-slate-500 leading-snug">Zero-step accessible entrance and extra-wide sliding doors making it wheelchair and stroller friendly.</p>
                </div>
              </div>
              <div className="flex items-start gap-2.5">
                <CheckCircle className="w-5 h-5 text-teal-600 shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-semibold text-xs text-slate-950">Affordable Dental Packages</h4>
                  <p className="text-[11px] text-slate-500 leading-snug">Transparent, competitive pricing with installment pathways to handle emergency root canals instantly.</p>
                </div>
              </div>
            </div>
          </div>

        </div>

        {/* Location & Opening Hours Card Deck */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 pt-12 border-t border-slate-100">
          
          {/* Address Card & Navigation (7 Columns) */}
          <div className="lg:col-span-7 space-y-6 text-left">
            <div>
              <span className="text-xs font-bold text-teal-600 uppercase tracking-widest block">Finding the Clinic</span>
              <h3 className="font-display text-2xl font-extrabold text-slate-900 tracking-tight mt-1">
                Directions, Landmarks & Parking Guide
              </h3>
            </div>

            {/* Address callout */}
            <div className="p-5 bg-slate-50 rounded-2xl border border-slate-100 space-y-3">
              <div className="flex gap-3">
                <MapPin className="w-5 h-5 text-teal-600 shrink-0 mt-0.5 animate-bounce" />
                <div>
                  <h4 className="font-semibold text-xs uppercase tracking-wider text-slate-500">Physical Location Address</h4>
                  <p className="text-xs sm:text-sm font-semibold text-slate-800 mt-1 leading-relaxed">
                    Shop No 8, Ground Floor, Roshani Palace, Bajirao Road, Shaniwar Peth, Pune, Maharashtra 411002
                  </p>
                </div>
              </div>
              
              <div className="p-3 bg-white rounded-xl border border-slate-150 text-[11px] text-slate-500 leading-relaxed">
                <strong>Bilingual Landmark Guide:</strong> डेंटलौंड क्लिनिक शनिवार पेठ में बाजीराव रोड पर स्थित है। हम ऐतिहासिक <strong>शनिवार वाड़ा</strong> (Shaniwar Wada) के बिल्कुल पीछे और प्रसिद्ध <strong>दक्षिणामुखी मारुति मंदिर</strong> (Dakshinmukhi Maruti Temple) के बगल में रोशनी पैलेस (Roshani Palace) की ग्राउंड फ्लोर पर स्थित हैं।
              </div>
            </div>

            {/* Commuting Transit Tips */}
            <div className="space-y-3 text-xs">
              <h4 className="font-bold text-slate-800 uppercase tracking-wider text-[10px]">Transit & Vehicle Parking:</h4>
              <ul className="space-y-2 text-slate-500 font-light">
                <li className="flex items-start gap-2">
                  <span className="w-4 h-4 rounded-full bg-slate-100 text-slate-700 font-bold flex items-center justify-center shrink-0 text-[10px] mt-0.5">2</span>
                  <span><strong>Two-Wheelers:</strong> Feel free to park directly in visitor slots allotted right inside the Roshani Palace courtyard.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="w-4 h-4 rounded-full bg-slate-100 text-slate-700 font-bold flex items-center justify-center shrink-0 text-[10px] mt-0.5">4</span>
                  <span><strong>Four-Wheelers:</strong> Paid parking spots are abundantly available right adjacent to Shaniwar Wada, a brief 2-minute walk back to us.</span>
                </li>
              </ul>
            </div>

            {/* GPS G-Maps trigger link */}
            <div className="pt-2">
              <a
                id="details-google-maps-btn"
                href={CLINIC_INFO.googleMapsLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 bg-brand-600 text-white font-medium text-xs font-display tracking-wide uppercase rounded-xl hover:bg-brand-700 transition duration-150 shadow-md shadow-brand-500/10 hover:shadow-brand-500/20"
              >
                <Navigation className="w-3.5 h-3.5 fill-current" />
                <span>Navigate on Google Maps</span>
              </a>
            </div>
          </div>

          {/* Practical Hours Highlight Deck (5 Columns) */}
          <div className="lg:col-span-5 space-y-5 text-left">
            <div>
              <span className="text-xs font-bold text-teal-600 uppercase tracking-widest block">Operational Hours</span>
              <h3 className="font-display text-2xl font-extrabold text-slate-900 tracking-tight mt-1">
                Weekly Dentist Times
              </h3>
            </div>

            {/* Live Clock Summary badge */}
            <div className={`p-4 rounded-xl border inline-flex items-center gap-2 text-xs font-semibold ${liveStatus.badgeColor}`}>
              <Clock className="w-4 h-4" />
              <span>{liveStatus.message}</span>
            </div>

            {/* Hours Checklist */}
            <div className="bg-slate-50 rounded-2xl border border-slate-100 overflow-hidden divide-y divide-slate-100">
              {weekdaySchedules.map((day) => {
                const isCurrentDay = day.idx === currentDayIndex;
                return (
                  <div
                    id={`hours-weekday-row-${day.idx}`}
                    key={day.idx}
                    className={`px-5 py-3 flex justify-between items-center text-xs ${
                      isCurrentDay
                        ? 'bg-teal-50/60 font-semibold text-teal-900 border-l-4 border-l-teal-600'
                        : 'text-slate-600 hover:bg-slate-100/50'
                    }`}
                  >
                    <div className="flex items-center gap-2">
                      <span>{day.name}</span>
                      {isCurrentDay && (
                        <span className="text-[8px] bg-teal-600 text-white px-1.5 py-0.5 rounded font-black uppercase tracking-wider scale-90">
                          Today
                        </span>
                      )}
                    </div>
                    <span className={`font-medium ${isCurrentDay ? 'text-teal-700' : 'text-slate-500'}`}>{day.hours}</span>
                  </div>
                );
              })}
            </div>

            <div className="p-3 bg-slate-50 rounded-xl flex items-center gap-2 text-[10px] text-slate-500">
              <Info className="w-4 h-4 text-brand-500 shrink-0" />
              <span>Doctor consult slots fill rapidly. Walk-ins accepted but booking a brief slot avoids waiting.</span>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
