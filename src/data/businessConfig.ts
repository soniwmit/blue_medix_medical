export interface BusinessConfig {
  businessName: string;
  shortName: string;
  category: string;
  tagline: string;
  phone: string;
  phoneRaw: string;
  whatsappNumber: string;
  whatsappRaw: string;
  email: string;
  address: {
    street: string;
    landmark: string;
    area: string;
    city: string;
    state: string;
    pincode: string;
    full: string;
  };
  workingHours: {
    days: string;
    timing: string;
    emergency: string;
  };
  googleMaps: {
    embedUrl: string;
    directionsUrl: string;
  };
  social: {
    facebook: string;
    instagram: string;
    whatsapp: string;
  };
  pwa: {
    enabled: boolean;
    appName: string;
    shortName: string;
    themeColor: string;
    backgroundColor: string;
    startUrl: string;
    display: string;
  };
  licenseInfo: {
    dlNumber: string;
    gstNumber: string;
    fssaiNumber: string;
  };
}

export const BUSINESS_CONFIG: BusinessConfig = {
  businessName: "BLUE MEDIX MEDICAL STORE",
  shortName: "Blue Medix",
  category: "Pharmacy / Medical Store",
  tagline: "Your Trusted Medical Store for Genuine Medicines & Healthcare Needs",
  phone: "+91 9264448416",
  phoneRaw: "9264448416",
  whatsappNumber: "+91 9264448416",
  whatsappRaw: "919264448416",
  email: "contact@bluemedixstore.com",
  address: {
    street: "Morcha Rd, Mathani Tal",
    landmark: "Near Mathani Tal, Marufganj Mandi",
    area: "Marufganj",
    city: "Patna",
    state: "Bihar",
    pincode: "800008",
    full: "Blue Medix, Morcha Rd, Mathani Tal, Marufganj, Patna, Bihar 800008"
  },
  workingHours: {
    days: "Monday – Sunday (All 7 Days)",
    timing: "8:00 AM – 10:30 PM",
    emergency: "24x7 WhatsApp Prescription & Emergency Support"
  },
  googleMaps: {
    embedUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3597.8341624647367!2d85.2014163!3d25.6094528!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39ed58f7e77b6789%3A0x6b406cb75b630e2!2sMarufganj%2C%20Patna%2C%20Bihar%20800008!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin",
    directionsUrl: "https://maps.google.com/?q=Blue+Medix+Medical+Store+Morcha+Rd+Mathani+Tal+Marufganj+Patna+Bihar+800008"
  },
  social: {
    facebook: "https://facebook.com",
    instagram: "https://instagram.com",
    whatsapp: "https://wa.me/919264448416"
  },
  pwa: {
    enabled: true,
    appName: "Blue Medix Medical Store",
    shortName: "Blue Medix",
    themeColor: "#0A8F6A",
    backgroundColor: "#ffffff",
    startUrl: "/",
    display: "standalone"
  },
  licenseInfo: {
    dlNumber: "BR-PAT-2021-DL-88412",
    gstNumber: "10AABCB9264M1Z8",
    fssaiNumber: "20421008000416"
  }
};
