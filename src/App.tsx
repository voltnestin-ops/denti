import React, { useState } from 'react';
import Header from './components/Header';
import HeroSection from './components/HeroSection';
import ServicesPanel from './components/ServicesPanel';
import SmileEstimator from './components/SmileEstimator';
import ClinicDetails from './components/ClinicDetails';
import Testimonials from './components/Testimonials';
import FaqSection from './components/FaqSection';
import MobileQuickBar from './components/MobileQuickBar';
import Footer from './components/Footer';
import AppointmentModal from './components/AppointmentModal';

export default function App() {
  const [bookingOpen, setBookingOpen] = useState(false);
  const [preSelectedTreatment, setPreSelectedTreatment] = useState('');

  // Handle open scheduling request with default treatment selection
  const handleOpenBookingWithTreatment = (treatmentTitle: string) => {
    setPreSelectedTreatment(treatmentTitle);
    setBookingOpen(true);
  };

  const handleOpenBookingGeneral = () => {
    setPreSelectedTreatment('');
    setBookingOpen(true);
  };

  return (
    <div id="pune-dentaland-root" className="min-h-screen flex flex-col bg-slate-50 selection:bg-teal-500 selection:text-white">
      {/* 1. MAIN NAVIGATION */}
      <Header onOpenBooking={handleOpenBookingGeneral} />

      {/* MAIN LAYOUT SECTIONS */}
      <main className="flex-grow">
        
        {/* 2. HERO DASHBOARD & TIME DETECTOR */}
        <HeroSection onOpenBooking={handleOpenBookingGeneral} />

        {/* 3. CORE TREATMENTS DIRECTORY */}
        <ServicesPanel onSelectServiceForBooking={handleOpenBookingWithTreatment} />

        {/* 4. CLINICAL SMILING ESTIMATOR */}
        <SmileEstimator onInitiateCallbackForProblem={handleOpenBookingWithTreatment} />

        {/* 5. PHYSICAL MAP, LANDMARKS & DAY TRACKER */}
        <ClinicDetails />

        {/* 6. TESTIMONIALS */}
        <Testimonials />

        {/* 7. FAQ ACCORDION MENU */}
        <FaqSection />

      </main>

      {/* 8. CLINIC FOOTER FRAME */}
      <Footer />

      {/* 9. STICKY MOBILE CTA ACTION BAR */}
      <MobileQuickBar onOpenBooking={handleOpenBookingGeneral} />

      {/* 10. BOOKING POPUP DRAWER OVERLAY */}
      <AppointmentModal
        isOpen={bookingOpen}
        onClose={() => setBookingOpen(false)}
        preSelectedTreatment={preSelectedTreatment}
      />
    </div>
  );
}
