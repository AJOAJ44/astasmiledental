// app/faq/page.tsx — FAQ Page with FAQPage + BreadcrumbList schema
// Optimised for AEO (ChatGPT, Perplexity, Google SGE) + SEO

import type { Metadata } from "next";
import { PRACTICE, faqSchema, breadcrumbSchema } from "@/lib/seo";
import { FAQS, FAQ_CATEGORIES } from "@/lib/faq-data";
import FAQClient from "./FAQClient";

// ─── Static Metadata ─────────────────────────────────────────────────────────
export const metadata: Metadata = {
  title: `Invisalign & Orthodontics FAQs | ${PRACTICE.name} ${PRACTICE.city}`,
  description:
    "Answers to the most common questions about Invisalign, braces, treatment cost, duration, and aftercare in Dubai. Book a free consultation today.",
  alternates: {
    canonical: `${PRACTICE.url}/faq`,
  },
  openGraph: {
    title: `Invisalign FAQs — ${PRACTICE.name}`,
    description:
      "Everything you need to know about Invisalign and orthodontic treatment in Dubai.",
    url: `${PRACTICE.url}/faq`,
    siteName: PRACTICE.name,
    type: "website",
  },
};

// ─── Page Component ───────────────────────────────────────────────────────────
export default function FAQPage() {
  const faqSchemaData = faqSchema(
    FAQS.map((f) => ({ question: f.question, answer: f.answer }))
  );

  const breadcrumbs = breadcrumbSchema([
    { name: "Home", href: "/" },
    { name: "FAQ", href: "/faq" },
  ]);

  return (
    <>
      {/* ── Structured Data ── */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchemaData) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbs) }}
      />

      {/* ── Page Content (Client Component for interactivity) ── */}
      <FAQClient faqs={FAQS} categories={FAQ_CATEGORIES} />
    </>
  );
}
