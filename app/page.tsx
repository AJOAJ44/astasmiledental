
// app/page-seo.tsx  ← NEW FILE

import type { Metadata } from "next";
import HomePage from "./HomeClient";
export const metadata: Metadata = {
  title: "Asta Smile Dental Clinic | Hollywood Smile & Veneers | Al Barsha Dubai",
  description:
    "Dr. Alaeddin Samir — Consultant Prosthodontist & Cosmetic Smile Design Specialist in Al Barsha, Dubai. Hollywood Smile, Veneers, Implants & Teeth Whitening. Call 04 578 2965.",
  alternates: {
    canonical: "https://astasmile.ae",
  },
  openGraph: {
    title: "Asta Smile Dental Clinic | Hollywood Smile Dubai",
    description:
      "42,000+ treatments by Dr. Alaeddin Samir. Veneers, Hollywood Smile & cosmetic dentistry in Al Barsha, Dubai.",
    url: "https://astasmile.ae",
    type: "website",
    images: [
      {
        url: "/images/Dp/bigscreen.jpeg",
        width: 1200,
        height: 630,
        alt: "Asta Smile Dental Clinic Dubai",
      },
    ],
  },
};

export default function Page() {
  return <HomePage />;
}