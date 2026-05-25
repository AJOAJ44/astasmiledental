// lib/seo.ts — SEO + Schema helpers for Asta Smile Dental Clinic

export const PRACTICE = {
  name: "Asta Smile Dental Clinic",
  tagline: "Cosmetic & Aesthetic Dentist in Al Barsha, Dubai",
  doctor: "Dr. Alaaddin",
  doctorTitle: "Cosmetic & Aesthetic Dentist — 18+ Years Experience",
  city: "Dubai",
  area: "Al Barsha",
  region: "Dubai",
  country: "AE",
  phone: "+971-4-578-2965",
  phoneDisplay: "04 578 2965",
  email: "info@astasmile.ae",
  url: "https://astasmile.ae",
  address: {
    street: "Barsha Horizon, Office 408, Street 11",
    area: "Al Barsha First",
    city: "Dubai",
    region: "Dubai",
    postalCode: "",
    country: "AE",
    full: "Barsha Horizon, Office 408, Street 11, Al Barsha First, Al Barsha, Dubai",
  },
  geo: { lat: 25.1124, lng: 55.1976 }, // Al Barsha Dubai coords
  openingHours: [
    "Mo-Sa 12:00-21:00",
  ],
  priceRange: "$$",
  logo: "/logo.png",
  image: "/clinic.jpg",
  rating: 4.4,
  reviewCount: 7,
  socialLinks: [
    "https://instagram.com/astasmile",
    "https://facebook.com/astasmile",
  ],
  // Core services offered
  services: [
    "Veneers",
    "Hollywood Smile",
    "Smile Makeover",
    "Teeth Whitening",
    "Dental Implants",
    "Cosmetic Dentistry",
    "Aesthetic Dentistry",
    "General Dentistry",
  ],
};

// ─── Local Business Schema ────────────────────────────────────────────────────
export function localBusinessSchema() {
  return {
    "@context": "https://schema.org",
    "@type": ["Dentist", "LocalBusiness"],
    name: PRACTICE.name,
    description: `${PRACTICE.name} — ${PRACTICE.doctorTitle}. Specialising in Veneers, Hollywood Smile, Smile Makeovers & Teeth Whitening in ${PRACTICE.area}, ${PRACTICE.city}.`,
    url: PRACTICE.url,
    telephone: PRACTICE.phone,
    email: PRACTICE.email,
    priceRange: PRACTICE.priceRange,
    image: `${PRACTICE.url}${PRACTICE.image}`,
    logo: `${PRACTICE.url}${PRACTICE.logo}`,
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: PRACTICE.rating,
      reviewCount: PRACTICE.reviewCount,
      bestRating: 5,
    },
    address: {
      "@type": "PostalAddress",
      streetAddress: PRACTICE.address.street,
      addressLocality: PRACTICE.address.city,
      addressRegion: PRACTICE.address.region,
      addressCountry: PRACTICE.address.country,
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: PRACTICE.geo.lat,
      longitude: PRACTICE.geo.lng,
    },
    hasMap: "https://share.google/SJxhYVdb1LraobOM2",
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"],
        opens: "12:00",
        closes: "21:00",
      },
    ],
    sameAs: PRACTICE.socialLinks,
    medicalSpecialty: "Dentistry",
    availableService: PRACTICE.services.map((s) => ({
      "@type": "MedicalProcedure",
      name: s,
    })),
  };
}

// ─── Person / Doctor Schema ───────────────────────────────────────────────────
export function doctorSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Physician",
    name: PRACTICE.doctor,
    jobTitle: "Cosmetic & Aesthetic Dentist",
    description: "18+ years of experience in cosmetic dentistry, veneers, smile makeovers, and Hollywood Smile transformations in Dubai.",
    worksFor: {
      "@type": "Dentist",
      name: PRACTICE.name,
      url: PRACTICE.url,
    },
    url: `${PRACTICE.url}/about`,
  };
}

// ─── FAQ Schema ───────────────────────────────────────────────────────────────
export function faqSchema(faqs: { question: string; answer: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: { "@type": "Answer", text: faq.answer },
    })),
  };
}

// ─── Medical Service Schema ───────────────────────────────────────────────────
export function medicalServiceSchema(service: {
  name: string;
  description: string;
  url: string;
  image?: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "MedicalProcedure",
    name: service.name,
    description: service.description,
    url: service.url,
    image: service.image ? `${PRACTICE.url}${service.image}` : undefined,
    performer: {
      "@type": "Dentist",
      name: PRACTICE.name,
      url: PRACTICE.url,
    },
  };
}

// ─── Breadcrumb Schema ────────────────────────────────────────────────────────
export function breadcrumbSchema(crumbs: { name: string; href: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: crumbs.map((crumb, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: crumb.name,
      item: `${PRACTICE.url}${crumb.href}`,
    })),
  };
}
