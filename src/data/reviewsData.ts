export interface CustomerReview {
  id: string;
  name: string;
  location: string;
  rating: number;
  date: string;
  comment: string;
  serviceUsed: string;
  verifiedCustomer: boolean;
}

export const REVIEWS_SUMMARY = {
  averageRating: 4.9,
  totalReviews: "320+",
  recommendationRate: "99%",
  googleRating: 4.9,
  highlights: [
    "100% Genuine Medicines with Proper Invoices",
    "Super Fast WhatsApp Delivery across Marufganj & Patna City",
    "Availability of Rare & Critical Prescribed Drugs",
    "Polite, Knowledgeable Pharmacists"
  ]
};

export const REVIEWS_DATA: CustomerReview[] = [
  {
    id: "rev-1",
    name: "Ramesh Kumar Sharma",
    location: "Marufganj, Patna",
    rating: 5,
    date: "Verified Local Resident",
    comment: "Blue Medix is my family's most dependable pharmacy in Patna City. When other shops were out of stock for my father's cardiac medication, Blue Medix arranged it within 2 hours. Very honest pricing and polite behavior.",
    serviceUsed: "Chronic Prescription Medicines",
    verifiedCustomer: true
  },
  {
    id: "rev-2",
    name: "Dr. Ananya Mishra",
    location: "Morcha Road, Patna",
    rating: 5,
    date: "Healthcare Professional",
    comment: "As a doctor practicing nearby, I frequently direct my patients to Blue Medix. Their cold storage maintenance for insulins and vaccines is strictly monitored and they always provide proper computerized GST bills.",
    serviceUsed: "Insulin & Cold-Chain Storage",
    verifiedCustomer: true
  },
  {
    id: "rev-3",
    name: "Md. Imran Ansari",
    location: "Patna Sahib / Marufganj",
    rating: 5,
    date: "Local Customer",
    comment: "Ordering via WhatsApp is so convenient! I just sent a photo of my mother's prescription and medicine list, and they delivered it right to my doorstep with exact change and bill.",
    serviceUsed: "WhatsApp Doorstep Delivery",
    verifiedCustomer: true
  },
  {
    id: "rev-4",
    name: "Pooja Srivastava",
    location: "Kankarbagh, Patna",
    rating: 5,
    date: "Verified Buyer",
    comment: "Purchased an Omron digital BP machine and baby care products. The pharmacist explained how to use the device properly and gave the manufacturer warranty card. Highly recommended.",
    serviceUsed: "Medical Device & Baby Care",
    verifiedCustomer: true
  }
];
