import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Calendar, Clock, Phone, User, CheckCircle2, FileText } from 'lucide-react';
import { AppointmentFormData } from '../types';
import { CLINIC_INFO, DENTAL_SERVICES } from '../data';

interface AppointmentModalProps {
  isOpen: boolean;
  onClose: () => void;
  preSelectedTreatment?: string;
}

export default function AppointmentModal({ isOpen, onClose, preSelectedTreatment = "" }: AppointmentModalProps) {
  const [formData, setFormData] = useState<AppointmentFormData>({
    name: '',
    phone: '',
    treatment: preSelectedTreatment,
    preferredDate: new Date().toISOString().split('T')[0],
    preferredTime: 'Evening (5:00 PM - 9:00 PM)',
    notes: ''
  });

  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.phone) {
      alert("Please fill in your name and phone number.");
      return;
    }
    // Simulate API registration or local storing
    setIsSubmitted(true);
  };

  const handleReset = () => {
    setFormData({
      name: '',
      phone: '',
      treatment: '',
      preferredDate: new Date().toISOString().split('T')[0],
      preferredTime: 'Evening (5:00 PM - 9:00 PM)',
      notes: ''
    });
    setIsSubmitted(false);
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div id="booking-modal-overlay" className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 15 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 15 }}
            transition={{ type: "spring", damping: 25, stiffness: 350 }}
            className="relative w-full max-w-lg overflow-hidden bg-white rounded-2xl shadow-2xl min-h-[450px]"
          >
            {/* Header branding band */}
            <div className="bg-brand-600 px-6 py-4 flex justify-between items-center text-white">
              <div>
                <h3 className="font-display font-semibold text-lg tracking-tight">Request an Appointment</h3>
                <p className="text-teal-100 text-xs mt-0.5">We'll call back in 15 mins to confirm your slot</p>
              </div>
              <button
                id="close-modal-btn"
                onClick={onClose}
                className="p-1 rounded-full text-brand-100 hover:text-white hover:bg-brand-700 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6">
              {!isSubmitted ? (
                <form id="appointment-form" onSubmit={handleSubmit} className="space-y-4">
                  {/* Name field */}
                  <div>
                    <label className="block text-xs font-medium text-slate-500 mb-1 uppercase tracking-wider">Your Full Name *</label>
                    <div className="relative">
                      <User className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
                      <input
                        id="form-name-input"
                        type="text"
                        required
                        placeholder="John Doe"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="w-full pl-9 pr-3 py-2 text-sm bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:border-brand-500 focus:bg-white transition-all text-slate-800"
                      />
                    </div>
                  </div>

                  {/* Phone field */}
                  <div>
                    <label className="block text-xs font-medium text-slate-500 mb-1 uppercase tracking-wider">Mobile Number *</label>
                    <div className="relative">
                      <Phone className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
                      <input
                        id="form-phone-input"
                        type="tel"
                        required
                        pattern="[0-9]{10}"
                        placeholder="075593 56392"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value.replace(/\D/g, '').slice(0, 10) })}
                        className="w-full pl-9 pr-3 py-2 text-sm bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:border-brand-500 focus:bg-white transition-all text-slate-800"
                      />
                    </div>
                    <p className="text-[10px] text-slate-400 mt-1">Please enter a valid 10-digit mobile number.</p>
                  </div>

                  {/* Treatment Choice */}
                  <div>
                    <label className="block text-xs font-medium text-slate-500 mb-1 uppercase tracking-wider">Requested Treatment / Concern</label>
                    <select
                      id="form-service-select"
                      value={formData.treatment}
                      onChange={(e) => setFormData({ ...formData, treatment: e.target.value })}
                      className="w-full px-3 py-2 text-sm bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:border-brand-500 focus:bg-white transition-all text-slate-800"
                    >
                      <option value="">General Consultation & Checkup</option>
                      {DENTAL_SERVICES.map((srv) => (
                        <option key={srv.id} value={srv.title}>{srv.title}</option>
                      ))}
                      <option value="Emergency Toothache">Emergency Cavity / Pain</option>
                    </select>
                  </div>

                  {/* Date & Time Preferences */}
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-medium text-slate-500 mb-1 uppercase tracking-wider">Preferred Date</label>
                      <div className="relative">
                        <Calendar className="absolute left-2.5 top-2.5 h-4 w-4 text-slate-400" />
                        <input
                          id="form-date-input"
                          type="date"
                          value={formData.preferredDate}
                          min={new Date().toISOString().split('T')[0]}
                          onChange={(e) => setFormData({ ...formData, preferredDate: e.target.value })}
                          className="w-full pl-8 pr-2 py-2 text-xs bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:border-brand-500 focus:bg-white transition-all text-slate-800"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-medium text-slate-500 mb-1 uppercase tracking-wider">Preferred Period</label>
                      <select
                        id="form-time-select"
                        value={formData.preferredTime}
                        onChange={(e) => setFormData({ ...formData, preferredTime: e.target.value })}
                        className="w-full px-2 py-2 text-xs bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:border-brand-500 focus:bg-white transition-all text-slate-800"
                      >
                        <option value="Morning (10:00 AM - 2:00 PM)">Morning (10am–2pm)</option>
                        <option value="Evening (5:00 PM - 9:00 PM)">Evening (5pm–9pm)</option>
                        <option value="Anytime (First Available Slot)">First Available</option>
                      </select>
                    </div>
                  </div>

                  {/* Optional Notes */}
                  <div>
                    <label className="block text-xs font-medium text-slate-500 mb-1 uppercase tracking-wider">Optional Symptoms / Notes</label>
                    <div className="relative">
                      <FileText className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
                      <textarea
                        id="form-notes-input"
                        placeholder="E.g., Sensitivity in back right tooth..."
                        rows={2}
                        value={formData.notes}
                        onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                        className="w-full pl-9 pr-3 py-1.5 text-xs bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:border-brand-500 focus:bg-white transition-all text-slate-800"
                      ></textarea>
                    </div>
                  </div>

                  {/* CTA Buttons */}
                  <div className="flex gap-3 pt-2">
                    <button
                      id="modal-sumbit-btn"
                      type="submit"
                      className="flex-1 py-2.5 font-display font-medium text-sm text-white bg-brand-600 rounded-xl hover:bg-brand-700 transition-colors shadow-md shadow-brand-500/10 hover:shadow-brand-500/20 active:scale-[0.98] cursor-pointer"
                    >
                      Book Free Callback
                    </button>
                    <a
                      id="modal-direct-call-link"
                      href={`tel:${CLINIC_INFO.phoneRaw}`}
                      className="flex items-center justify-center px-4 py-2.5 text-slate-700 bg-slate-100 rounded-xl hover:bg-slate-200 transition-all border border-slate-200 active:scale-[0.98]"
                    >
                      <Phone className="w-4 h-4 text-brand-600" />
                    </a>
                  </div>

                  <p className="text-[10px] text-center text-slate-400">
                    By submitting, you agree to Pune-Dentaland contacting you. All physical consultations happen at our Shaniwar Peth clinic.
                  </p>
                </form>
              ) : (
                <div id="booking-success-container" className="py-8 text-center flex flex-col items-center">
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: "spring", stiffness: 400, damping: 10 }}
                    className="p-3 bg-teal-50 rounded-full text-brand-600 mb-4"
                  >
                    <CheckCircle2 className="w-16 h-16" />
                  </motion.div>
                  <h4 className="font-display font-semibold text-xl text-slate-800 mb-2">Slot Request Received!</h4>
                  <p className="text-sm text-slate-600 max-w-sm mb-6">
                    Thank you <span className="font-medium text-slate-800">{formData.name}</span>. We've reserved your slot request on <span className="font-medium text-teal-700">{formData.preferredDate}</span>. Our clinic assistant will phone you on <span className="font-medium text-slate-800">{formData.phone}</span> shortly to confirm.
                  </p>

                  <div className="w-full p-4 bg-slate-50 border border-slate-100 rounded-xl mb-6 text-left space-y-2">
                    <div className="text-xs text-slate-500 flex justify-between">
                      <span>Treatment:</span>
                      <span className="font-medium text-slate-800">{formData.treatment || "General Consultation"}</span>
                    </div>
                    <div className="text-xs text-slate-500 flex justify-between">
                      <span>Preferences:</span>
                      <span className="font-medium text-slate-800">{formData.preferredTime}</span>
                    </div>
                    <div className="text-xs text-slate-500 flex justify-between">
                      <span>Clinic Location:</span>
                      <span className="font-medium text-slate-800">Bajirao Road, Pune</span>
                    </div>
                  </div>

                  <div className="flex gap-2 w-full">
                    <a
                      id="success-whatsapp-link"
                      href={CLINIC_INFO.whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 py-2 text-xs font-medium text-emerald-700 bg-emerald-50 border border-emerald-100 rounded-lg hover:bg-emerald-100 justify-center items-center flex gap-1.5 transition-colors"
                    >
                      Ping on WhatsApp
                    </a>
                    <button
                      id="success-done-btn"
                      onClick={handleReset}
                      className="flex-1 py-2 text-xs font-medium text-white bg-slate-800 rounded-lg hover:bg-slate-900 transition-colors"
                    >
                      Done
                    </button>
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
