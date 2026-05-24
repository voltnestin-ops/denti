import { DentalService, FAQItem, ReviewItem, CostEstimatorProblem } from './types';

export const CLINIC_INFO = {
  name: "PUNE-DENTALAND",
  tagline: "Dentalland Dental Clinic & Implant Center",
  hindiName: "डेंटलौंड (डेंटल क्लिनिक एंड इंप्लांट सेंटर)",
  phone: "075593 56392",
  phoneRaw: "+917559356392",
  whatsappUrl: "https://wa.me/917559356392?text=Hi%20Pune-Dentaland,%20I'd%20like%20to%20request%20an%20appointment.",
  address: "Shop No 8, Ground Floor, Roshani Palace, Bajirao Rd, next to Dakshinmukhi maruti Temple, behind Shaniwar wada, Shaniwar Peth, Pune, Maharashtra 411002",
  googleMapsLink: "https://maps.google.com/?q=PUNE-DENTALAND+Roshani+Palace+Bajirao+Rd+Pune",
  hoursText: "Daily: 10:00 AM – 2:00 PM | 5:00 PM – 9:00 PM (Closes at 9:00 PM)",
  googleRating: 4.9,
  reviewsCount: 73,
  amenities: ["LGBTQ+ Friendly", "Ground Floor Access", "Wheelchair Friendly Entrance", "Prioritized Sterilization", "Painless Techniques", "Digital Dental X-Rays"],
  coordinates: {
    lat: 18.5182,
    lng: 73.8540
  }
};

export const DENTAL_SERVICES: DentalService[] = [
  {
    id: "implants",
    title: "Dental Implants & Replacement",
    hindiTitle: "डेंटल इंप्लांट",
    description: "Permanent, bio-compatible solution to replace missing or damaged teeth from roots up, returning 100% bite power.",
    fullDetails: "At Pune-Dentaland, we specialize in high-precision dental implants using state-of-the-art titanium and zirconia posts. Implants act as artificial roots supporting crowns, bridges, or full-mouth dentures. Done under standard local anesthesia with digital mapping to minimize post-op soreness and ensure decades-long success.",
    iconName: "ShieldAlert", // dynamically mapped in UI
    benefits: ["Restores full natural bite force", "Prevents jaw bone shrinkage & facial sagging", "No grinding of adjacent healthy teeth", "Looks, feels, and acts like a natural tooth"],
    startingPrice: 18000,
    averageTime: "2-3 stages over 3 months",
    painLevel: "Minimal; local anesthesia used"
  },
  {
    id: "rct",
    title: "Pain-Free Root Canal Treatment (RCT)",
    hindiTitle: "रूट कैनाल ट्रीटमेंट",
    description: "We salvage infected or decaying natural teeth using advanced rotary endpoints, leaving your smile secure and pain-free.",
    fullDetails: "Rotary RCT is highly accurate and reduces chair-time significantly. We access the inner pulp Chamber, thoroughly sanitize the micro-canals, seal them with bio-inert material, and reinforce the structural tooth with a custom-fitting protective crown (Zirconia or Ceramic).",
    iconName: "Flame",
    benefits: ["Saves your original natural tooth from extraction", "Relieves throbbing nocturnal dental pain permanently", "Single-session appointments available for uncomplicated cases", "Restores normal, painless chewing function"],
    startingPrice: 3500,
    averageTime: "1-2 Sessions (45 min each)",
    painLevel: "Minimal; local anesthesia used"
  },
  {
    id: "aligners",
    title: "Orthodontics & Invisible Aligners",
    hindiTitle: "दांतों को सीधा करना",
    description: "Align crooked teeth, handle overcrowding, and seal wide gaps using high-grade metal braces, ceramic brackets, or clear aligners.",
    fullDetails: "Smile straightening adapts customized force loops to align teeth. Clear aligners represent a highly discreet, removable option designed from 3D intraoral scans. Virtually invisible, they allow easy tooth brushing, dining, and natural speech without metals and wires.",
    iconName: "Maximize",
    benefits: ["Perfect smile harmony and facial symmetry", "Discreet custom clear aligners for college & work professionals", "Corrects overbites, underbites, and speech gaps", "Significantly easier tooth flossing & cleansing post-treatment"],
    startingPrice: 25000,
    averageTime: "6 to 18 Months tracking",
    painLevel: "Very Low"
  },
  {
    id: "cosmetics",
    title: "Smile Makeover & Teeth Whitening",
    hindiTitle: "दांत चमकाना व कॉस्मेटिक",
    description: "Revamp discolored, chipped, or spaced frontal teeth with medical teeth-whitening formulas and ultra-thin custom veneers.",
    fullDetails: "Using clinical laser-activated gels, we lift up to 8 shades of food, caffeine, and tobacco stains in an hour. For minor structural chips, misshapen teeth, or permanent internal stains, we bond life-like porcelain veneers customized to your facial tone and shape.",
    iconName: "Sparkles",
    benefits: ["Instant, radiant single-sitting whitening results", "Veneers cover deep cosmetic chips and spacing instantly", "Boosts personal, corporate, and social confidence", "Polished natural gloss resists future beverage stains"],
    startingPrice: 4000,
    averageTime: "1 Session (60 mins)",
    painLevel: "None"
  },
  {
    id: "hygiene",
    title: "Ultrasonic Cleaning & Gum Therapy",
    hindiTitle: "दांतों की सफाई (स्केलिंग)",
    description: "Remove tough plaque, harmful tartar, and tea/coffee stains to heal bleeding gums and banish chronic bad breath.",
    fullDetails: "Standard toothbrushing cannot remove hardened plaque (tartar/calculus) which causes gum swelling and bad breath. Ultrasonic scalers use micro-vibrations and water spray to painlessly dislodge tartar. Standard prophylaxis includes polishing with fluoride paste to strengthen enamel.",
    iconName: "Activity",
    benefits: ["Stops early gum bleeding (Gingivitis) on tooth-brushing", "Instantly eliminates stubborn bad breath (halitosis)", "Saves future breakdown of underlying tooth supportive bone", "Squeaky clean, fresh feel immediately after session"],
    startingPrice: 1200,
    averageTime: "1 Session (30 mins)",
    painLevel: "None"
  },
  {
    id: "pediatric",
    title: "Pediatric Care & Kids Dentistry",
    hindiTitle: "बच्चों के दांतों की देखभाल",
    description: "Gentle dental checkups, cavity-preventative fluoride coatings, and protective dental sealants for young growing teeth.",
    fullDetails: "Early positive dentist experiences shape dental health habits for life. Pune-Dentaland ensures a playful, zero-fear environment for kids. We conduct gentle decay tracking, explain child-friendly brushing, put cavity-sealing materials on deep molars, and offer pain-free fillings.",
    iconName: "Heart",
    benefits: ["Zero-fear, kid-friendly dentist interactions", "Cavity-preventative sealants on fresh molars", "Early interception of alignment abnormalities", "Custom fun rewards and oral education for child dental routine"],
    startingPrice: 1000,
    averageTime: "1 Session (30 mins)",
    painLevel: "Very Low"
  }
];

export const PATIENT_REVIEWS: ReviewItem[] = [
  {
    id: "rev1",
    name: "Rahul Kulkarni",
    rating: 5,
    comment: "This is the best dental clinic in Pune! I got a root canal done here and there was absolutely zero pain. Dr. is extremely gentle, friendly and patient. He explained the treatment in detail in Marathi. Standard charges, very transparent.",
    treatment: "Rotary Root Canal",
    date: "2 weeks ago",
    verified: true
  },
  {
    id: "rev2",
    name: "Shreya Joshi",
    rating: 5,
    comment: "Excellent hygiene! They literally open sterilized dental kits right in front of the patient. The clinic on the ground floor of Roshani Palace is so beautiful and modern. Very easy to locate next to Dakshinmukhi Maruti Temple. Highly recommended!",
    treatment: "Ultrasonic Scaling & Polishing",
    date: "1 month ago",
    verified: true
  },
  {
    id: "rev3",
    name: "Nitin Deshmukh",
    rating: 5,
    comment: "Got single-day Zirconia crowns. The scan and fit are awesome. Pricing was exactly what they quoted, no hidden extra costs. Dr. is very professional. Strongly suggest this place if you are looking for dental implants too.",
    treatment: "Zirconia Crown",
    date: "3 weeks ago",
    verified: true
  },
  {
    id: "rev4",
    name: "Ayesha Khan",
    rating: 5,
    comment: "Extremely welcoming and warm atmosphere. They are fully LGBTQ+ friendly as mentioned! Had severe wisdom tooth pain, the extraction was done in less than 15 mins. Post-operative care instruction was very thorough. Thank you Pune-Dentaland!",
    treatment: "Wisdom Tooth Extraction",
    date: "2 months ago",
    verified: true
  },
  {
    id: "rev5",
    name: "Vikram Malhotra",
    rating: 5,
    comment: "Did my titanium implant with bone grafting. I was very nervous, but the doctor made the surgery entirely simple and comfortable. The healing was smooth and now I can chew mutton and hard food perfectly without any issues. Pune-Dentaland is the best.",
    treatment: "Dental Implant",
    date: "1 month ago",
    verified: true
  }
];

export const SOLVABLE_PROBLEMS: CostEstimatorProblem[] = [
  {
    id: "toothache",
    label: "Throbbing Tooth Pain / Cavity",
    sublabel: "Deep decay, sensitivity to hot/cold, nocturnal pain",
    description: "Strong localized pain or severe sensitivity usually signifies that decay has breached the tooth enamel and reached the highly vital inner nerve pulp chamber.",
    estimatedCostRange: "₹3,500 – ₹8,500",
    treatmentsRecommended: ["Pain-Free Root Canal Treatment (RCT)", "Protective Zirconia Crown Fitting", "Composite Resin Tooth Filling"],
    severity: "Urgent"
  },
  {
    id: "missing",
    label: "Missing Tooth or Empty Gap",
    sublabel: "Fallen tooth, gap affecting smile or chewing",
    description: "An empty space causes surrounding teeth to tilt, collapses bite alignment, and results in gradual jaw bone shrinkage.",
    estimatedCostRange: "₹18,000 – ₹35,000",
    treatmentsRecommended: ["Titanium Dental Implant (Lifetime Replacement)", "Custom Dental Bridge", "High-Strength Cosmetic Crown Overlay"],
    severity: "Moderate"
  },
  {
    id: "yellow_teeth",
    label: "Stained or Yellowing Teeth",
    sublabel: "Caffeine, food stains, natural dullness over time",
    description: "Surface stains on the tooth surface can be safely lifted off, restoring your beautiful white enamel shine without damaging tooth thickness.",
    estimatedCostRange: "₹4,000 – ₹8,000",
    treatmentsRecommended: ["Professional Laser-Activated Whitening", "Ultrasonic Clean & Polish", "Ultra-thin Ceramic Veneers for custom white alignment"],
    severity: "Mild"
  },
  {
    id: "crooked_teeth",
    label: "Crooked or Crowded Teeth",
    sublabel: "Irregular arrangement, teeth overlaps, wide teeth gaps",
    description: "Misaligned teeth are hard to clean, leading to cavities. Aligning them optimizes jaw mechanics and creates beautiful facial symmetry.",
    estimatedCostRange: "₹25,000 – ₹85,000",
    treatmentsRecommended: ["Discreet US-FDA Approved Clear Aligners", "Medical Ceramic Brackets", "Self-Ligating Metal Braces"],
    severity: "Moderate"
  },
  {
    id: "bleeding_gums",
    label: "Bleeding Gums or Bad Breath",
    sublabel: "Trace blood during brushing, persistent stale breath",
    description: "Hardened plaque deposits (calculus) breed toxic bacteria right under the gum-line, causing inflammation and bone breakdown if ignored.",
    estimatedCostRange: "₹1,200 – ₹3,000",
    treatmentsRecommended: ["Ultrasonic Scaling & Plaque Debridement", "Gum Irrigation & Laser Therapy", "Medical Antibacterial Gel Application"],
    severity: "Urgent"
  }
];

export const CLINIC_FAQS: FAQItem[] = [
  {
    id: "faq1",
    question: "How do I reach Pune-Dentaland and is there parking?",
    answer: "We are located at Shop No 8 on the Ground Floor of Roshani Palace, Bajirao Road, Shaniwar Peth. We are right next to the historic Dakshinmukhi Maruti Temple and just behind the famous Shaniwar Wada. Two-wheelers can be conveniently parked in Roshani Palace's visitor slots. For four-wheelers, paid public parking is available adjacent to Shaniwar Wada.",
    category: "General"
  },
  {
    id: "faq2",
    question: "Is root canal treatment (RCT) painful?",
    answer: "Absolutely not! At Pune-Dentaland, we use ultra-fine syringes and modern local numbing agents which make the process 100% painless. Most of our patients describe the root canal process as highly comfortable, comparing it to getting a standard tooth filling.",
    category: "Treatments"
  },
  {
    id: "faq3",
    question: "How much do dental implants cost, and are there payment plans?",
    answer: "Our dental implants start at ₹18,000 using globally certified bio-compatible titanium posts. We offer fully transparent diagnostic charges and flexible milestone payments (split over stages). For extensive full-mouth restorations, we offer No-Cost EMI options to match your budget.",
    category: "Cost-Insurance"
  },
  {
    id: "faq4",
    question: "Do you accept walk-in dental emergencies?",
    answer: "Yes, we prioritize extreme toothaches, swelling, accidental dental trauma, and dislodged teeth with same-day priority slots. Please call us directly at 075593 56392 before coming so we can prep our sterilization unit and chair ahead of your arrival.",
    category: "Booking"
  },
  {
    id: "faq5",
    question: "Are your treatments children-friendly and LGBTQ+ friendly?",
    answer: "Yes, completely! Pune-Dentaland prides itself on being an inclusive, safe, and respectful environment for members of all communities, including the LGBTQ+ family. We also host a wonderfully friendly and patient pediatric environment to ensure children never develop fear of dental hygiene.",
    category: "General"
  }
];
