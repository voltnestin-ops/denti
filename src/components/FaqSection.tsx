import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { HelpCircle, ChevronDown, ChevronUp, Star, Phone } from 'lucide-react';
import { CLINIC_FAQS, CLINIC_INFO } from '../data';

export default function FaqSection() {
  const [openFaqId, setOpenFaqId] = useState<string | null>(CLINIC_FAQS[0].id);
  const [selectedCategory, setSelectedCategory] = useState<'All' | 'General' | 'Treatments' | 'Booking' | 'Cost-Insurance'>('All');

  const filteredFaqs = selectedCategory === 'All'
    ? CLINIC_FAQS
    : CLINIC_FAQS.filter(faq => faq.category === selectedCategory);

  return (
    <section id="faqs" className="py-20 bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        
        {/* Header Title */}
        <div className="text-center max-w-2xl mx-auto mb-12 space-y-3">
          <span className="text-xs font-bold text-teal-600 uppercase tracking-widest block font-display">Answers On Demand</span>
          <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
            Frequently Asked Patient Questions
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 font-light">
            Clear, transparent answers from the dental experts at Pune-Dentaland. Have a specific clinical query? Call our desk directly.
          </p>
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap justify-center gap-1.5 mb-8">
          {(['All', 'General', 'Treatments', 'Booking', 'Cost-Insurance'] as const).map((cat) => (
            <button
              id={`faq-cat-toggle-${cat}`}
              key={cat}
              onClick={() => {
                setSelectedCategory(cat);
                setOpenFaqId(null);
              }}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium cursor-pointer transition-all ${
                selectedCategory === cat
                  ? 'bg-teal-600 text-white shadow-sm'
                  : 'bg-slate-50 text-slate-600 hover:bg-slate-100 border border-slate-100'
              }`}
            >
              {cat === 'Cost-Insurance' ? 'Costs & Payments' : cat}
            </button>
          ))}
        </div>

        {/* FAQ Accordion List */}
        <div className="space-y-3 max-w-3xl mx-auto text-left">
          {filteredFaqs.map((faq) => {
            const isOpen = faq.id === openFaqId;
            return (
              <div
                id={`faq-accordion-item-${faq.id}`}
                key={faq.id}
                className="bg-slate-50/80 border border-slate-200/50 rounded-xl overflow-hidden shadow-sm"
              >
                <button
                  id={`faq-accordion-header-${faq.id}`}
                  onClick={() => setOpenFaqId(isOpen ? null : faq.id)}
                  className="w-full px-5 py-4 text-left flex justify-between items-center gap-4 hover:bg-slate-100/30 transition cursor-pointer"
                >
                  <span className="font-display font-bold text-xs sm:text-sm text-slate-900 leading-tight">
                    {faq.question}
                  </span>
                  <span className="p-1 rounded bg-white text-slate-400 border border-slate-100 shrink-0">
                    {isOpen ? <ChevronUp className="w-4 h-4 text-teal-600" /> : <ChevronDown className="w-4 h-4" />}
                  </span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.18 }}
                      className="overflow-hidden"
                    >
                      <div className="px-5 pb-5 pt-0.5 text-xs sm:text-sm text-slate-600 leading-relaxed font-light border-t border-slate-100">
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

        {/* Secondary emergency helper */}
        <div className="mt-12 bg-rose-50 border border-rose-100 rounded-xl p-5 flex flex-col sm:flex-row items-center justify-between text-left gap-4 max-w-3xl mx-auto">
          <div className="space-y-1">
            <h4 className="text-xs font-bold text-rose-800 uppercase tracking-wide">Dental Treatment Emergency?</h4>
            <p className="text-[11px] text-rose-600 leading-tight">Same-day urgent consults allocated for immediate nerve cavities or dental trauma. Call immediately.</p>
          </div>
          
          <a
            id="faq-emergency-call"
            href={`tel:${CLINIC_INFO.phoneRaw}`}
            className="px-4 py-2 bg-rose-600 text-white font-display font-bold text-xs rounded-lg hover:bg-rose-700 shadow-sm shadow-rose-600/10 hover:shadow-rose-600/20 inline-flex items-center gap-1.5 transition whitespace-nowrap"
          >
            <Phone className="w-3.5 h-3.5" />
            <span>Call Desk: {CLINIC_INFO.phone}</span>
          </a>
        </div>

      </div>
    </section>
  );
}
