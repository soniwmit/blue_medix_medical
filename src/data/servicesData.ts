export interface ServiceCategory {
  id: string;
  title: string;
  shortDesc: string;
  fullDesc: string;
  iconName: string;
  badge: string;
  items: string[];
  features: string[];
  actionText: string;
  featuredInHome: boolean;
}

export const SERVICES_DATA: ServiceCategory[] = [
  {
    id: "prescription-medicines",
    title: "Prescription Medicines",
    shortDesc: "100% genuine allopathic medicines from certified pharmaceutical brands with batch verification.",
    fullDesc: "We dispense verified prescription medications directly from licensed Indian & multinational pharmaceutical manufacturers. Our licensed pharmacists double-check dosage, brand authenticity, and expiry dates before dispensing.",
    iconName: "Pill",
    badge: "Rx Verified",
    items: [
      "Antibiotics & Antivirals",
      "Cardiology & Anti-Hypertensives",
      "Diabetic & Endocrine Care",
      "Neurology & Psychiatric Medications",
      "Gastroenterology & Hepatic Range",
      "Dermatological Topicals & Oral Drugs"
    ],
    features: [
      "Cold-chain temperature storage (2°C - 8°C)",
      "Strict doctor prescription validation",
      "Full computerized GST invoices with batch numbers",
      "100% Authentic brand guarantee"
    ],
    actionText: "Order Prescription Meds",
    featuredInHome: true
  },
  {
    id: "otc-medicines",
    title: "OTC Healthcare & Daily Essentials",
    shortDesc: "Over-the-counter everyday remedies for fever, pain, cough, digestion, allergy & first aid.",
    fullDesc: "Access an extensive assortment of trusted OTC health products for immediate symptom relief. Available for instant over-the-counter purchase or swift local delivery across Patna.",
    iconName: "Stethoscope",
    badge: "No Rx Required",
    items: [
      "Fever & Headache Relievers",
      "Cough Syrups & Lozenges",
      "Antacids & Digestive Powders",
      "Pain Relief Balms & Sprays",
      "Antiseptic Liquids & Ointments",
      "Eye, Ear & Nasal Drops"
    ],
    features: [
      "Instant counter purchase",
      "Top brand selections (Dolo, Crocin, Vicks, Digene)",
      "Clear usage advice by certified staff",
      "Affordable generic & branded options"
    ],
    actionText: "Browse OTC Items",
    featuredInHome: true
  },
  {
    id: "health-devices",
    title: "Health Devices & Medical Equipment",
    shortDesc: "Certified diagnostic monitors, glucometers, nebulizers, digital thermometers & pulse oximeters.",
    fullDesc: "High-precision digital home healthcare monitors from world-class medical tech brands such as Omron, Dr. Morepen, Accu-Chek, and Beurer with official manufacturer warranties.",
    iconName: "Activity",
    badge: "Warranty Backed",
    items: [
      "Digital BP Monitors (Upper Arm & Wrist)",
      "Blood Glucose Monitors & Strips",
      "Compressor Nebulizers & Inhalers",
      "Fingertip Pulse Oximeters (SpO2)",
      "Infrared & Digital Thermometers",
      "Weighing Scales & Height Meters"
    ],
    features: [
      "On-counter demo & usage instruction",
      "1 to 5 Years Official Brand Warranty",
      "Original manufacturer accessories & strips",
      "Emergency availability"
    ],
    actionText: "Check Device Stock",
    featuredInHome: true
  },
  {
    id: "surgical-wound-care",
    title: "Surgical Supplies & Wound Care",
    shortDesc: "Sterile gauze, crepe bandages, surgical gloves, micropore tapes, catheters & IV sets.",
    fullDesc: "Complete surgical consumables and post-operative home dressing supplies for patients, clinics, and family caretakers. Sterilized according to clinical standards.",
    iconName: "ShieldPlus",
    badge: "Sterile & Safe",
    items: [
      "Sterile Gauze Pads & Cotton Rolls",
      "Crepe Bandages & Orthopedic Supports",
      "Surgical Paper Tapes & Micropore",
      "Disposable Latex & Nitrile Gloves",
      "Syringes, Needles & IV Infusion Sets",
      "Catheters, Urine Bags & Tracheostomy Kits"
    ],
    features: [
      "Hospital-grade sterility assured",
      "Bulk institutional packaging available",
      "Post-surgery home delivery support",
      "Fair transparent pricing"
    ],
    actionText: "Inquire Surgical Supplies",
    featuredInHome: true
  },
  {
    id: "baby-mother-care",
    title: "Baby & Mother Healthcare",
    shortDesc: "Pediatric formulas, baby skin care, feeding accessories, gripe water & maternal nutritional care.",
    fullDesc: "Gentle, dermatologist-approved baby care essentials and mother wellness products from trusted brands like Sebamed, Himalaya Baby, Johnson's, Aptamil, Lactogen, and Mothercare.",
    iconName: "HeartHandshake",
    badge: "Gentle Care",
    items: [
      "Infant Formula & Follow-up Milk",
      "Baby Lotions, Shampoos & Diaper Creams",
      "Ultra-soft Diapers & Wet Wipes",
      "Maternity Nutrition Supplements",
      "Breast Pumps & Feeding Bottles",
      "Teething Gels & Pediatric Drops"
    ],
    features: [
      "Safe, hypoallergenic formulations",
      "Always fresh batch inventory",
      "Pediatrician-recommended product lines",
      "Quick home delivery for busy parents"
    ],
    actionText: "Order Baby Products",
    featuredInHome: true
  },
  {
    id: "supplements-vitamins",
    title: "Supplements, Vitamins & Nutrition",
    shortDesc: "Multivitamins, calcium with D3, protein powders, immunity boosters & herbal health tonics.",
    fullDesc: "High-absorption dietary supplements, omega-3 fish oils, vitality boosters, and clinically tested nutritional shakes to support active lifestyles and healthy aging.",
    iconName: "Sparkles",
    badge: "Vitality Boost",
    items: [
      "Multivitamin & Mineral Formulations",
      "Calcium, Magnesium & Vitamin D3",
      "Whey & Plant Protein Powders",
      "Omega-3 Fish Oil & CoQ10",
      "Immunity Tonics & Chyawanprash",
      "Diabetic Nutritional Drinks (Ensure, Protinex)"
    ],
    features: [
      "FSSAI approved certified supplements",
      "No counterfeit risks",
      "Dietary guidance from trained pharmacists",
      "Combo discount packages"
    ],
    actionText: "Explore Supplements",
    featuredInHome: true
  },
  {
    id: "home-elderly-care",
    title: "Elderly & Home Patient Care",
    shortDesc: "Adult diapers, underpads, walking sticks, commode chairs, air mattresses & bed sore prevention.",
    fullDesc: "Empowering elderly family members and homebound patients with dignity, comfort, and specialized rehabilitation aids designed for everyday ease.",
    iconName: "Users",
    badge: "Comfort & Dignity",
    items: [
      "Adult Diapers (Tape & Pant Style)",
      "Waterproof Bed Underpads",
      "Adjustable Walking Sticks & Walkers",
      "Anti-Bedsore Air Mattresses & Pumps",
      "Commode Chairs & Toilet Raisers",
      "Orthopedic Knee & Lumbar Belts"
    ],
    features: [
      "Comfort-tested materials",
      "Bulk pack savings for regular needs",
      "Immediate doorstep delivery in Patna",
      "Compassionate customer assistance"
    ],
    actionText: "Order Elderly Care",
    featuredInHome: false
  },
  {
    id: "ayurvedic-herbal",
    title: "Ayurvedic & Herbal Formulations",
    shortDesc: "Pure herbal remedies, classic Ayurvedic syrups, liver tonics, digestive churnas & herbal oils.",
    fullDesc: "Traditional wellness backed by proven brands such as Dabur, Baidyanath, Himalaya, Zandu, and Patanjali for natural holistic wellness.",
    iconName: "Leaf",
    badge: "100% Natural",
    items: [
      "Herbal Cough & Immunity Syrups",
      "Digestive Churnas & Laxatives",
      "Ayurvedic Joint Pain Oils & Lepas",
      "Pure Shilajit, Ashwagandha & Tulsi",
      "Herbal Skin & Hair Treatments",
      "Liver & Kidney Detox Formulations"
    ],
    features: [
      "Authentic classic formulations",
      "Zero harmful adulteration",
      "Traditional healing wisdom",
      "Natural lifestyle balance"
    ],
    actionText: "Browse Herbal Range",
    featuredInHome: false
  }
];
