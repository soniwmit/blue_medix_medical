export interface FAQItem {
  id: string;
  question: string;
  answer: string;
  category: "Ordering & Delivery" | "Prescriptions" | "Stock & Products" | "Payments & Store";
  featuredInHome: boolean;
}

export const FAQS_DATA: FAQItem[] = [
  {
    id: "faq-1",
    question: "How do I order medicines through WhatsApp from Blue Medix?",
    answer: "Ordering is simple: 1. Click on the WhatsApp Order button on our website. 2. Attach a photo of your doctor's valid prescription or type your required medicine names. 3. Send your address and preferred delivery time. Our pharmacist verifies your prescription and confirms availability and total amount immediately.",
    category: "Ordering & Delivery",
    featuredInHome: true
  },
  {
    id: "faq-2",
    question: "Are all medicines and healthcare devices at Blue Medix 100% genuine?",
    answer: "Yes, absolutely. We source exclusively from authorized pharmaceutical distribution channels and certified manufacturers (such as Cipla, Sun Pharma, Abbott, GSK, Micro Labs, Pfizer, Omron). Every product carries an authentic batch number, manufacturing date, expiry date, and official GST bill.",
    category: "Stock & Products",
    featuredInHome: true
  },
  {
    id: "faq-3",
    question: "Do you provide home delivery in Patna?",
    answer: "Yes! We provide express home delivery across Marufganj, Morcha Road, Patna City, and neighboring localities in Patna. Same-day delivery is typically fulfilled within 1 to 3 hours of order confirmation.",
    category: "Ordering & Delivery",
    featuredInHome: true
  },
  {
    id: "faq-4",
    question: "Is a doctor's prescription mandatory for buying medicines?",
    answer: "A valid doctor's prescription is required for Schedule H and Schedule H1 prescription medications (such as antibiotics, blood pressure, diabetes, psychiatric, and cardiac drugs). However, OTC products, nutritional supplements, bandages, health devices, and baby care items do not require a prescription.",
    category: "Prescriptions",
    featuredInHome: true
  },
  {
    id: "faq-5",
    question: "What are your store timings and emergency support availability?",
    answer: "Our physical store at Morcha Rd, Mathani Tal, Marufganj, Patna is open all 7 days a week from 8:00 AM to 10:30 PM. For emergency prescription needs outside regular hours, you can reach out through our dedicated WhatsApp hotline at 9264448416.",
    category: "Payments & Store",
    featuredInHome: true
  },
  {
    id: "faq-6",
    question: "What payment methods do you accept at the counter and on delivery?",
    answer: "We accept Cash, UPI (Google Pay, PhonePe, Paytm, BHIM), Debit & Credit Cards, and Net Banking for both in-store counter purchases and home delivery orders.",
    category: "Payments & Store",
    featuredInHome: false
  },
  {
    id: "faq-7",
    question: "Can I check if a specific medicine is in stock before visiting?",
    answer: "Yes! Use our interactive online Medicine Stock Checker on the Services page to search real-time availability, MRP, and brand names. You can also message us directly on WhatsApp at 9264448416 for instant stock confirmation.",
    category: "Stock & Products",
    featuredInHome: false
  }
];
