import React from 'react';
import { motion } from 'motion/react';
import { Star, CheckCircle, Shield, Quote, MessageSquare } from 'lucide-react';
import { PATIENT_REVIEWS, CLINIC_INFO } from '../data';

export default function Testimonials() {
  return (
    <section id="reviews" className="py-20 bg-slate-50 relative overflow-hidden">
      {/* Decorative Blur accent */}
      <div className="absolute top-1/2 -right-40 w-96 h-96 bg-brand-50/60 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header Block */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-14 gap-6">
          <div className="text-left space-y-3 max-w-2xl">
            <span className="text-xs font-bold text-teal-600 uppercase tracking-widest block">Patient Endorsements</span>
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
              Trusted By 73+ Pune Residents With 4.9 Stars
            </h2>
            <p className="text-sm sm:text-base text-slate-500 font-light max-w-xl">
              Don't just take our word for it—read real feedback from local Pune residents who had pain-free RCT extractions, implants, and cleanings at Pune-Dentaland.
            </p>
          </div>

          {/* Google Ratings Trust Summary box */}
          <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-md shrink-0 flex items-center gap-4 text-left">
            <div className="w-12 h-12 rounded-full bg-amber-500 text-white flex items-center justify-center font-display font-extrabold text-lg shadow-md shadow-amber-500/10">
              G
            </div>
            <div>
              <div className="flex items-center text-amber-500">
                {[1, 2, 3, 4, 5].map((s) => (
                  <Star key={s} className="w-4 h-4 fill-current" />
                ))}
                <span className="text-sm font-extrabold text-slate-900 ml-1.5">{CLINIC_INFO.googleRating}</span>
              </div>
              <p className="text-[11px] text-slate-400 font-medium">Verified Rating · {CLINIC_INFO.reviewsCount} Google Maps Reviews</p>
            </div>
          </div>
        </div>

        {/* Testimonials Masonry / Card Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {PATIENT_REVIEWS.map((review, rIdx) => (
            <motion.div
              id={`patient-review-card-${review.id}`}
              key={review.id}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: rIdx * 0.05 }}
              className="bg-white border border-slate-200/60 rounded-2xl p-6 shadow-sm hover:shadow-lg transition duration-200 flex flex-col justify-between text-left relative"
            >
              {/* Quote marks corner */}
              <Quote className="absolute right-6 top-6 w-9 h-9 text-slate-100 pointer-events-none" />

              <div>
                {/* Active rating */}
                <div className="flex items-center text-amber-400 mb-4">
                  {[1, 2, 3, 4, 5].map((s) => (
                    <Star key={s} className="w-3.5 h-3.5 fill-current" />
                  ))}
                  
                  {review.verified && (
                    <span className="ml-auto inline-flex items-center gap-1 text-[10px] bg-emerald-50 text-emerald-700 px-2 py-0.5 rounded-full font-semibold">
                      <CheckCircle className="w-3 h-3 text-emerald-600" />
                      <span>Verified</span>
                    </span>
                  )}
                </div>

                {/* Patient remark text */}
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-light mb-6">
                  "{review.comment}"
                </p>
              </div>

              {/* Patient signature footer detail */}
              <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                <div>
                  <h4 className="font-display font-semibold text-xs text-slate-900">{review.name}</h4>
                  <span className="text-[10px] text-slate-400 block mt-0.5">{review.date}</span>
                </div>
                
                {/* Associated treatment */}
                <span className="text-[10px] bg-slate-100 text-slate-500 font-medium px-2 py-1 rounded">
                  {review.treatment}
                </span>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Localized feedback notice */}
        <div className="mt-12 text-center bg-white p-4 rounded-xl border border-slate-200 max-w-md mx-auto flex items-center justify-center gap-2 text-xs text-slate-500">
          <MessageSquare className="w-4 h-4 text-teal-600 shrink-0" />
          <span>Would you like to review Pune-Dentaland? You can easily search us on Google Maps!</span>
        </div>

      </div>
    </section>
  );
}
