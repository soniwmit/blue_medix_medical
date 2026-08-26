export interface GalleryItem {
  id: string;
  title: string;
  category: "Store Front" | "Interior & Counter" | "Medicine Shelves" | "Health Devices" | "Baby & Personal Care" | "Storage & Cold Chain";
  imageUrl: string;
  caption: string;
  tag: string;
}

export const GALLERY_CATEGORIES = [
  "All",
  "Store Front",
  "Interior & Counter",
  "Medicine Shelves",
  "Health Devices",
  "Baby & Personal Care",
  "Storage & Cold Chain"
] as const;

export const GALLERY_DATA: GalleryItem[] = [
  {
    id: "gal-1",
    title: "Blue Medix Modern Storefront",
    category: "Store Front",
    imageUrl: "https://images.unsplash.com/photo-1587854692152-cbe660dbde88?auto=format&fit=crop&w=1000&q=80",
    caption: "Clean, illuminated exterior entrance of Blue Medix Medical Store on Morcha Road, Marufganj, Patna.",
    tag: "Store Front"
  },
  {
    id: "gal-2",
    title: "Organized Prescription Dispensing Shelves",
    category: "Medicine Shelves",
    imageUrl: "https://images.unsplash.com/photo-1576602976047-174e57a47881?auto=format&fit=crop&w=1000&q=80",
    caption: "Alpha-systematically categorized medicine racks ensuring fast, 100% accurate dispensing by registered pharmacists.",
    tag: "Prescription Racks"
  },
  {
    id: "gal-3",
    title: "Customer Consultation & Dispensing Counter",
    category: "Interior & Counter",
    imageUrl: "https://images.unsplash.com/photo-1631549916768-4119b2e5f926?auto=format&fit=crop&w=1000&q=80",
    caption: "Friendly pharmacist counter ready to assist with prescription explanations, dosage instructions and billings.",
    tag: "Service Counter"
  },
  {
    id: "gal-4",
    title: "Diagnostic Equipment & Health Monitors",
    category: "Health Devices",
    imageUrl: "https://images.unsplash.com/photo-1584515979956-d9f6e5d09982?auto=format&fit=crop&w=1000&q=80",
    caption: "Digital blood pressure monitors, glucometers, nebulizers, and pulse oximeters with official warranties.",
    tag: "Medical Tech"
  },
  {
    id: "gal-5",
    title: "Baby Care & Mother Wellness Section",
    category: "Baby & Personal Care",
    imageUrl: "https://images.unsplash.com/photo-1515488042361-ee00e0ddd4e4?auto=format&fit=crop&w=1000&q=80",
    caption: "Pediatric formulas, baby skincare, hygienic wipes, and infant healthcare essentials.",
    tag: "Baby Essentials"
  },
  {
    id: "gal-6",
    title: "Pharmaceutical Cold-Chain Refrigerator",
    category: "Storage & Cold Chain",
    imageUrl: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?auto=format&fit=crop&w=1000&q=80",
    caption: "Precision 2°C to 8°C temperature-monitored refrigerators for insulins, vaccines, and biologics.",
    tag: "Cold Chain 2-8°C"
  },
  {
    id: "gal-7",
    title: "OTC Remedies & First Aid Kits",
    category: "Interior & Counter",
    imageUrl: "https://images.unsplash.com/photo-1585435557343-3b092031a831?auto=format&fit=crop&w=1000&q=80",
    caption: "Ready-to-use first aid boxes, antiseptic liquids, bandages, pain sprays, and oral rehydration kits.",
    tag: "First Aid & OTC"
  },
  {
    id: "gal-8",
    title: "Nutritional Supplements & Protein Racks",
    category: "Medicine Shelves",
    imageUrl: "https://images.unsplash.com/photo-1550572017-edd951aa8f72?auto=format&fit=crop&w=1000&q=80",
    caption: "FSSAI-certified multivitamins, calcium tablets, whey protein, and immunity boosters.",
    tag: "Nutritional Care"
  },
  {
    id: "gal-9",
    title: "Surgical Supplies & Hospital Consumables",
    category: "Health Devices",
    imageUrl: "https://images.unsplash.com/photo-1583912267670-6575ad472688?auto=format&fit=crop&w=1000&q=80",
    caption: "Sterilized surgical dressings, disposable gloves, IV cannula, catheters, and crepe bandages.",
    tag: "Surgical Hub"
  }
];
