import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, ArrowRight, ShieldCheck, AlertCircle, Phone, HelpCircle } from 'lucide-react';
import { SOLVABLE_PROBLEMS, CLINIC_INFO } from '../data';
import { formatRupee } from '../utils';

interface SmileEstimatorProps {
  onInitiateCallbackForProblem: (problemLabel: string) => void;
}

export default function SmileEstimator({ onInitiateCallbackForProblem }: SmileEstimatorProps) {
  const [selectedProblemId, setSelectedProblemId] = useState<string>(SOLVABLE_PROBLEMS[0].id);
  const [severityAdjustment, setSeverityAdjustment] = useState<'Standard' | 'Premium'>('Standard');

  const activeProblem = SOLVABLE_PROBLEMS.find(p => p.id === selectedProblemId) || SOLVABLE_PROBLEMS[0];

  // Adjust cost representation dynamically
  const getAdjustedCost = (baseRange: string) => {
    // baseRange is E.g. "₹3,500 – ₹8,500" or "₹18,000 – ₹35,000"
    if (severityAdjustment === 'Standard') {
      return baseRange;
    } else {
      // Return adjusted premium/international brand range
      if (selectedProblemId === 'toothache') return "₹7,000 – ₹12,000 (Zirconia Crown + Laser RCT)";
      if (selectedProblemId === 'missing') return "₹28,000 – ₹45,000 (Premium Lifetime Implants)";
      if (selectedProblemId === 'yellow_teeth') return "₹7,500 – ₹14,000 (Laser bleaching + 2 Front Veneers)";
      if (selectedProblemId === 'crooked_teeth') return "₹45,000 – ₹1,20,000 (Premium Invisible Aligners)";
      if (selectedProblemId === 'bleeding_gums') return "₹2,500 – ₹5,000 (Laser gum curettage & irrigation)";
      return baseRange;
    }
  };

  return (
    <section id="estimator" className="py-20 bg-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section header */}
        <div className="text-center max-w-3xl mx-auto mb-14 space-y-3">
          <span className="text-xs font-bold text-teal-600 uppercase tracking-widest block">Interactive Pricing Tool</span>
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Smile Cost Calculator & Dental Guide
          </h2>
          <p className="text-sm sm:text-base text-slate-500 font-light">
            We believe in honest, upfront, transparent pricing. Choose your dental symptom below to see average Pune-Dentaland diagnostic cost ranges instantly. No-Cost EMIs available!
          </p>
        </div>

        {/* Dynamic Calculator Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Symptoms choices (Left Panel - 5 Columns) */}
          <div className="lg:col-span-5 space-y-3">
            <h3 className="text-xs uppercase font-bold text-slate-400 tracking-wide mb-4">Select Your Primary Symptom:</h3>
            
            <div className="space-y-2.5">
              {SOLVABLE_PROBLEMS.map((problem) => {
                const isSelected = problem.id === selectedProblemId;
                return (
                  <button
                    id={`symptom-toggle-${problem.id}`}
                    key={problem.id}
                    onClick={() => {
                      setSelectedProblemId(problem.id);
                    }}
                    className={`w-full text-left p-4 rounded-xl border transition-all duration-200 cursor-pointer ${
                      isSelected
                        ? 'bg-white border-teal-500 shadow-md shadow-brand-500/5 ring-1 ring-teal-500 text-teal-900'
                        : 'bg-white/80 border-slate-200 hover:border-slate-300 hover:bg-white text-slate-700'
                    }`}
                  >
                    <div className="flex justify-between items-center">
                      <div>
                        <span className="font-display font-semibold text-sm sm:text-base block">
                          {problem.label}
                        </span>
                        <span className={`text-[10px] block mt-0.5 ${isSelected ? 'text-teal-600' : 'text-slate-400'}`}>
                          {problem.sublabel}
                        </span>
                      </div>
                      
                      {/* Urgency Badge */}
                      <span className={`text-[9px] font-bold uppercase px-2 py-0.5 rounded shrink-0 ${
                        problem.severity === 'Urgent'
                          ? 'bg-rose-50 text-rose-600 border border-rose-100'
                          : 'bg-amber-50 text-amber-600 border border-amber-100'
                      }`}>
                        {problem.severity}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
            
            <p className="text-[11px] text-slate-400 flex items-center gap-1.5 px-1 py-2">
              <HelpCircle className="w-3.5 h-3.5 text-slate-400" />
              <span>Rough estimates only. Final quote provided after digital dental x-ray consultation.</span>
            </p>
          </div>

          {/* Diagnosis & Estimate Calculator (Right Panel - 7 Columns) */}
          <div className="lg:col-span-7">
            <AnimatePresence mode="wait">
              <motion.div
                key={selectedProblemId + severityAdjustment}
                initial={{ opacity: 0, x: 15 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -15 }}
                transition={{ duration: 0.2 }}
                className="bg-white rounded-2xl border border-slate-200 shadow-xl overflow-hidden"
              >
                {/* Header Band */}
                <div className="bg-slate-900 text-white px-6 py-5 flex flex-wrap justify-between items-center gap-3">
                  <div>
                    <span className="text-[10px] text-teal-400 font-bold tracking-wider uppercase">Treatment Assessment</span>
                    <h4 className="font-display font-bold text-lg md:text-xl mt-0.5 text-white">
                      {activeProblem.label}
                    </h4>
                  </div>
                  
                  {/* Technology upgrade selector */}
                  <div className="inline-flex bg-slate-800 p-1 rounded-lg border border-slate-700 text-xs text-slate-400">
                    <button
                      id="severity-standard-btn"
                      onClick={() => setSeverityAdjustment('Standard')}
                      className={`px-3 py-1 rounded-md font-medium transition-all cursor-pointer ${severityAdjustment === 'Standard' ? 'bg-teal-600 text-white shadow-sm' : 'hover:text-white'}`}
                    >
                      Budget Care
                    </button>
                    <button
                      id="severity-premium-btn"
                      onClick={() => setSeverityAdjustment('Premium')}
                      className={`px-3 py-1 rounded-md font-medium transition-all cursor-pointer ${severityAdjustment === 'Premium' ? 'bg-teal-600 text-white shadow-sm' : 'hover:text-white'}`}
                    >
                      Premium Brand
                    </button>
                  </div>
                </div>

                <div className="p-6 md:p-8 space-y-6 text-left">
                  
                  {/* Cost range summary box */}
                  <div className="p-5 bg-teal-50/50 rounded-xl border border-teal-100 text-center sm:text-left flex flex-col sm:flex-row justify-between items-center gap-4">
                    <div>
                      <span className="text-[11px] text-slate-400 uppercase tracking-widest font-semibold block">Estimated Pune Fee Range</span>
                      <span className="text-2xl sm:text-3xl font-extrabold text-teal-800 font-display mt-0.5 block">
                        {getAdjustedCost(activeProblem.estimatedCostRange)}
                      </span>
                    </div>

                    <div className="shrink-0">
                      <span className="text-[10px] font-bold text-slate-500 bg-white border border-slate-200 px-3 py-1.5 rounded-lg block">
                        ₹0 Downpayment EMI Avail.
                      </span>
                    </div>
                  </div>

                  {/* Diagnostic Explanation */}
                  <div className="space-y-2">
                    <h5 className="text-xs uppercase font-bold text-slate-400 tracking-wider flex items-center gap-1">
                      <AlertCircle className="w-4 h-4 text-slate-400" />
                      <span>Clinical Insights</span>
                    </h5>
                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-light">
                      {activeProblem.description}
                    </p>
                  </div>

                  {/* Recommendations */}
                  <div className="space-y-3">
                    <h5 className="text-xs uppercase font-bold text-slate-400 tracking-wider">Clinically Suggested Procedures:</h5>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {activeProblem.treatmentsRecommended.map((treatment, idx) => (
                        <div key={idx} className="flex items-center gap-2 px-3.5 py-2 rounded-lg bg-slate-50 border border-slate-100 text-xs text-slate-700">
                          <ShieldCheck className="w-4 h-4 text-teal-500 shrink-0" />
                          <span>{treatment}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Doctor callback CTA card */}
                  <div className="pt-4 border-t border-slate-100 flex flex-col sm:flex-row items-center gap-4">
                    <div className="flex-1 space-y-1">
                      <p className="text-xs font-bold text-slate-800">Need an exact specialized quote?</p>
                      <p className="text-[11px] text-slate-500 leading-tight">Book a brief consultation. We will analyze your dental x-ray and provide standard custom packages.</p>
                    </div>

                    <div className="flex gap-2 w-full sm:w-auto shrink-0">
                      {/* Booking callback link */}
                      <button
                        id="estimator-booking-btn"
                        onClick={() => onInitiateCallbackForProblem(activeProblem.label)}
                        className="flex-1 sm:flex-none px-5 py-2.5 text-center text-xs font-display font-semibold text-white bg-brand-600 rounded-lg hover:bg-brand-700 duration-150 transition-colors shadow-md cursor-pointer inline-flex items-center justify-center gap-1"
                      >
                        Request Slot
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>

                      {/* Direct phone */}
                      <a
                        id="estimator-call-btn"
                        href={`tel:${CLINIC_INFO.phoneRaw}`}
                        className="p-2.5 bg-slate-100 hover:bg-slate-200 border border-slate-200 rounded-lg text-slate-700 transition"
                        title="Direct Call"
                      >
                        <Phone className="w-4 h-4 text-teal-600" />
                      </a>
                    </div>
                  </div>

                </div>
              </motion.div>
            </AnimatePresence>
          </div>

        </div>

        {/* Highlight Trust Strip */}
        <div className="mt-12 bg-white rounded-xl p-5 border border-slate-200/60 max-w-5xl mx-auto flex flex-col md:flex-row items-center justify-around gap-6 text-center text-xs text-slate-500">
          <div className="flex items-center gap-2">
            <span className="text-teal-600 font-bold text-lg">UPI</span>
            <span>All forms of digital payment accepted (GPay, PhonePe)</span>
          </div>
          <div className="hidden md:block h-4 w-px bg-slate-200"></div>
          <div className="flex items-center gap-2">
            <span className="text-teal-600 font-extrabold text-lg">0%</span>
            <span>Fully customized installment models with selected banks</span>
          </div>
          <div className="hidden md:block h-4 w-px bg-slate-200"></div>
          <div className="flex items-center gap-2">
            <span className="font-bold text-teal-600">✓ ISO</span>
            <span>Premium FDA-approved materials & medical grade crowns only</span>
          </div>
        </div>

      </div>
    </section>
  );
}
