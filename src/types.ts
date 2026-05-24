export interface DentalService {
  id: string;
  title: string;
  hindiTitle: string;
  description: string;
  fullDetails: string;
  iconName: string; // Used to map to Lucide icons dynamically
  benefits: string[];
  startingPrice: number;
  averageTime: string;
  painLevel: 'None' | 'Very Low' | 'Mild' | 'Minimal; local anesthesia used';
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
  category: 'General' | 'Treatments' | 'Booking' | 'Cost-Insurance';
}

export interface ReviewItem {
  id: string;
  name: string;
  rating: number;
  comment: string;
  treatment: string;
  date: string;
  verified: boolean;
}

export interface CostEstimatorProblem {
  id: string;
  label: string;
  sublabel: string;
  description: string;
  estimatedCostRange: string;
  treatmentsRecommended: string[];
  severity: 'Mild' | 'Moderate' | 'Urgent';
}

export interface AppointmentFormData {
  name: string;
  phone: string;
  treatment: string;
  preferredDate: string;
  preferredTime: string;
  notes: string;
}
