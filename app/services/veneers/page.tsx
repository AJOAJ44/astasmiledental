// app/services/veneers/page.tsx — Veneers Service Page (replaces Invisalign)
// Fully optimised for Asta Smile Dental Clinic, Al Barsha Dubai

import type { Metadata } from "next";
import { PRACTICE, medicalServiceSchema, breadcrumbSchema, faqSchema } from "@/lib/seo";

const SERVICE_FAQS = [
  {
    question: "How much do veneers cost in Dubai?",
    answer: "Composite veneers start from AED 800 per tooth. Porcelain veneers range from AED 1,500 to AED 2,500 per tooth at Asta Smile Dental Clinic, Al Barsha.",
  },
  {
    question: "How long do porcelain veneers last?",
    answer: "With proper care, porcelain veneers last 10–15 years. Composite veneers typically last 5–7 years. Regular check-ups at our Al Barsha clinic help maximise their lifespan.",
  },
  {
    question: "Are veneers reversible?",
    answer: "Porcelain veneers require a small amount of enamel removal and are considered permanent. Composite veneers are minimally invasive and can be removed. Dr. Alaaddin will discuss all options at your consultation.",
  },
];

export const metadata: Metadata = {
  title: "Veneers Dubai | Porcelain & Composite Veneers | Asta Smile Al Barsha",
  description:
    "Expert veneer treatment in Dubai by Dr. Alaaddin — 18+ years experience. Porcelain & composite veneers from AED 800/tooth at Asta Smile Dental Clinic, Al Barsha. Book free consultation.",
  alternates: { canonical: `${PRACTICE.url}/services/veneers` },
  openGraph: {
    title: "Veneers Dubai | Asta Smile Dental Clinic Al Barsha",
    description: "Transform your smile with custom porcelain or composite veneers in Dubai. Expert cosmetic dentist with 18+ years experience.",
    url: `${PRACTICE.url}/services/veneers`,
    siteName: PRACTICE.name,
    type: "website",
  },
  keywords: [
    "veneers Dubai", "porcelain veneers Dubai", "composite veneers Dubai",
    "veneers Al Barsha", "dental veneers cost Dubai", "smile veneers Dubai",
    "veneer dentist Dubai", "teeth veneers Dubai price",
  ],
};

export default function VeneersPage() {
  const serviceSchema = medicalServiceSchema({
    name: "Dental Veneers",
    description: "Custom porcelain and composite veneer placement by Dr. Alaaddin at Asta Smile Dental Clinic, Al Barsha, Dubai. Transform tooth colour, shape, and size.",
    url: `${PRACTICE.url}/services/veneers`,
    image: "/images/veneers.jpg",
  });

  const breadcrumbs = breadcrumbSchema([
    { name: "Home", href: "/" },
    { name: "Services", href: "/services" },
    { name: "Veneers", href: "/services/veneers" },
  ]);

  const pageFaqSchema = faqSchema(SERVICE_FAQS);

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(pageFaqSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbs) }} />

      <main className="service-page">
        {/* ── Hero ── */}
        <section className="hero">
          <div className="container">
            <nav className="breadcrumb" aria-label="Breadcrumb">
              <ol>
                <li><a href="/">Home</a> › </li>
                <li><a href="/services">Services</a> › </li>
                <li aria-current="page">Veneers</li>
              </ol>
            </nav>
            <span className="badge">Dr. Alaaddin · 18+ Years Experience</span>
            <h1>Dental Veneers in Dubai<br /><em>Your Perfect Smile, Crafted to Perfection</em></h1>
            <p className="hero-desc">
              Ultra-thin porcelain and composite veneers custom-designed by Dr. Alaaddin
              at our Al Barsha clinic — transforming smiles across Dubai since 2006.
            </p>
            <div className="hero-actions">
              <a href="/contact" className="btn-primary">Book Free Consultation</a>
              <a href="tel:+97145782965" className="btn-ghost">📞 04 578 2965</a>
            </div>
            <div className="trust-row">
              <span>⭐ 4.4 Google Rating</span>
              <span>📍 Al Barsha, Dubai</span>
              <span>18+ Years Experience</span>
            </div>
          </div>
        </section>

        {/* ── What are veneers ── */}
        <section className="section-light">
          <div className="container prose-section">
            <h2>What Are Dental Veneers?</h2>
            <p>
              Dental veneers are <strong>ultra-thin shells</strong> — made from porcelain or composite resin — bonded
              to the front surface of your teeth. They are one of the most popular cosmetic dental treatments in Dubai,
              correcting discolouration, chips, gaps, and misshapen teeth in just a few appointments.
            </p>
            <p>
              At <strong>Asta Smile Dental Clinic</strong> in Al Barsha, Dr. Alaaddin uses Digital Smile Design
              technology to preview your results before any work begins — so you always know exactly what to expect.
            </p>
          </div>
        </section>

        {/* ── Types ── */}
        <section className="section-dark">
          <div className="container">
            <h2 className="section-title">Porcelain vs Composite Veneers</h2>
            <div className="compare-grid">
              {[
                {
                  name: "Porcelain Veneers",
                  price: "From AED 1,500/tooth",
                  pros: ["Lasts 10–15 years", "Most natural appearance", "Stain resistant", "Reflects light like real enamel"],
                  best: "Best for: Permanent, premium smile transformation",
                },
                {
                  name: "Composite Veneers",
                  price: "From AED 800/tooth",
                  pros: ["Completed in 1 visit", "More affordable", "Minimal enamel removal", "Easily repaired"],
                  best: "Best for: Budget-friendly, quick results",
                  highlight: true,
                },
              ].map((v) => (
                <div key={v.name} className={`compare-card ${v.highlight ? "featured" : ""}`}>
                  {v.highlight && <span className="featured-badge">Most Popular</span>}
                  <h3>{v.name}</h3>
                  <p className="price-tag">{v.price}</p>
                  <ul>{v.pros.map((p) => <li key={p}>✓ {p}</li>)}</ul>
                  <p className="best-for">{v.best}</p>
                  <a href="/contact" className="btn-card">Get a Quote</a>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── Process ── */}
        <section className="section-light">
          <div className="container">
            <h2 className="section-title">The Veneer Process at Asta Smile</h2>
            <ol className="steps-list">
              {[
                { step: "1", title: "Free Consultation", desc: "Dr. Alaaddin examines your teeth and discusses your smile goals. Digital Smile Design preview included." },
                { step: "2", title: "Smile Design", desc: "We design your custom veneers digitally — you approve the shape and shade before anything begins." },
                { step: "3", title: "Tooth Preparation", desc: "A tiny layer of enamel is gently removed. Temporary veneers protect your teeth while the permanent ones are crafted." },
                { step: "4", title: "Final Bonding", desc: "Your custom veneers are precisely bonded and polished. Walk out with your perfect smile." },
              ].map((s) => (
                <li key={s.step} className="step-item">
                  <span className="step-num">{s.step}</span>
                  <div><h3>{s.title}</h3><p>{s.desc}</p></div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* ── FAQ ── */}
        <section className="section-light" style={{ paddingTop: 0 }}>
          <div className="container prose-section">
            <h2>Veneers FAQs</h2>
            <dl className="inline-faq">
              {SERVICE_FAQS.map((faq) => (
                <div key={faq.question} className="faq-item">
                  <dt>{faq.question}</dt>
                  <dd>{faq.answer}</dd>
                </div>
              ))}
            </dl>
            <p><a href="/faq">See all dental FAQs →</a></p>
          </div>
        </section>

        {/* ── CTA ── */}
        <section className="cta-section">
          <div className="container">
            <h2>Ready for Your Dream Smile?</h2>
            <p>Free consultation with Dr. Alaaddin · Al Barsha, Dubai · Mon–Sat 12PM–9PM</p>
            <div style={{ display: "flex", gap: "16px", justifyContent: "center", flexWrap: "wrap" }}>
              <a href="/contact" className="btn-primary large">Book Free Consultation</a>
              <a href="tel:+97145782965" className="btn-ghost-light">📞 04 578 2965</a>
            </div>
          </div>
        </section>

        <style>{`
          .service-page { --clr-gold: #c9a84c; --clr-primary: #1a1a2e; --clr-accent: #c9a84c; --clr-text: #1a1a1a; --clr-muted: #5a5a5a; --clr-bg: #faf9f7; --clr-surface: #fff; --clr-border: #e8e3d8; font-family: 'Georgia', serif; color: var(--clr-text); background: var(--clr-bg); }
          .container { max-width: 1080px; margin: 0 auto; padding: 0 24px; }
          .breadcrumb ol { display: flex; gap: 6px; list-style: none; padding: 0; margin: 0 0 28px; font-size: 0.82rem; font-family: monospace; color: rgba(255,255,255,0.5); }
          .breadcrumb a { color: rgba(255,255,255,0.65); text-decoration: none; }
          .breadcrumb [aria-current] { color: var(--clr-gold); }
          .hero { background: linear-gradient(135deg, #1a1a2e 0%, #16213e 60%, #0f3460 100%); padding: 64px 0 72px; }
          .badge { display: inline-block; padding: 5px 14px; background: rgba(201,168,76,0.2); border: 1px solid var(--clr-gold); border-radius: 100px; font-family: monospace; font-size: 0.75rem; letter-spacing: 1.5px; text-transform: uppercase; color: var(--clr-gold); margin-bottom: 18px; }
          .hero h1 { font-size: clamp(1.8rem, 4.5vw, 3rem); color: #fff; font-weight: 400; line-height: 1.2; margin: 0 0 18px; }
          .hero h1 em { color: var(--clr-gold); }
          .hero-desc { color: rgba(255,255,255,0.75); font-size: 1.05rem; line-height: 1.7; max-width: 540px; margin: 0 0 28px; }
          .hero-actions { display: flex; flex-wrap: wrap; gap: 14px; margin-bottom: 28px; }
          .btn-primary { display: inline-block; padding: 14px 28px; background: var(--clr-gold); color: #1a1a2e; font-weight: 700; border-radius: 100px; text-decoration: none; font-size: 0.95rem; transition: opacity 0.2s; }
          .btn-primary:hover { opacity: 0.88; }
          .btn-primary.large { padding: 16px 40px; font-size: 1rem; }
          .btn-ghost { padding: 13px 24px; color: rgba(255,255,255,0.85); border: 1.5px solid rgba(255,255,255,0.3); border-radius: 100px; text-decoration: none; font-size: 0.95rem; }
          .btn-ghost-light { padding: 14px 24px; color: #fff; border: 1.5px solid rgba(255,255,255,0.4); border-radius: 100px; text-decoration: none; font-size: 0.95rem; }
          .trust-row { display: flex; flex-wrap: wrap; gap: 20px; font-size: 0.82rem; color: rgba(255,255,255,0.6); font-family: monospace; }
          .section-light { padding: 72px 0; background: var(--clr-bg); }
          .section-dark { padding: 72px 0; background: var(--clr-primary); }
          .section-title { font-size: 1.6rem; font-weight: 400; margin: 0 0 36px; text-align: center; color: #fff; }
          .prose-section h2 { font-size: 1.6rem; font-weight: 400; margin: 0 0 20px; color: var(--clr-primary); }
          .prose-section p { line-height: 1.8; margin: 0 0 16px; color: #3a3a3a; font-size: 1rem; }
          .compare-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: 24px; }
          .compare-card { background: rgba(255,255,255,0.07); border: 1.5px solid rgba(255,255,255,0.12); border-radius: 16px; padding: 32px 24px; position: relative; }
          .compare-card.featured { border-color: var(--clr-gold); }
          .featured-badge { position: absolute; top: -12px; left: 50%; transform: translateX(-50%); background: var(--clr-gold); color: #1a1a2e; padding: 4px 16px; border-radius: 100px; font-size: 0.75rem; font-weight: 700; white-space: nowrap; }
          .compare-card h3 { color: #fff; font-size: 1.1rem; margin: 0 0 8px; }
          .price-tag { color: var(--clr-gold); font-size: 1.1rem; font-weight: 700; margin: 0 0 16px; }
          .compare-card ul { list-style: none; padding: 0; margin: 0 0 16px; }
          .compare-card li { color: rgba(255,255,255,0.75); font-size: 0.875rem; padding: 4px 0; }
          .best-for { color: rgba(255,255,255,0.55); font-size: 0.8rem; margin: 0 0 20px; font-style: italic; }
          .btn-card { display: block; text-align: center; padding: 11px; border: 1.5px solid var(--clr-gold); border-radius: 100px; color: var(--clr-gold); text-decoration: none; font-size: 0.875rem; font-weight: 600; transition: all 0.2s; }
          .btn-card:hover { background: var(--clr-gold); color: #1a1a2e; }
          .steps-list { list-style: none; padding: 0; margin: 0; display: flex; flex-direction: column; gap: 20px; max-width: 720px; margin: 0 auto; }
          .step-item { display: flex; gap: 20px; align-items: flex-start; }
          .step-num { flex-shrink: 0; width: 40px; height: 40px; background: var(--clr-gold); color: #1a1a2e; border-radius: 50%; display: grid; place-items: center; font-weight: 700; }
          .step-item h3 { font-size: 1rem; font-weight: 600; margin: 0 0 4px; color: var(--clr-primary); }
          .step-item p { font-size: 0.9rem; color: var(--clr-muted); margin: 0; line-height: 1.6; }
          .inline-faq { margin: 0 0 24px; }
          .faq-item { padding: 20px 0; border-bottom: 1px solid var(--clr-border); }
          .faq-item:last-child { border-bottom: none; }
          .faq-item dt { font-weight: 600; color: var(--clr-primary); margin: 0 0 8px; }
          .faq-item dd { margin: 0; font-size: 0.9rem; color: #3a3a3a; line-height: 1.7; }
          .prose-section a { color: var(--clr-primary); }
          .cta-section { background: linear-gradient(135deg, #1a1a2e, #0f3460); padding: 80px 0; text-align: center; color: #fff; }
          .cta-section h2 { font-size: 2rem; font-weight: 400; margin: 0 0 10px; }
          .cta-section p { opacity: 0.75; margin: 0 0 28px; }
          @media (max-width: 640px) { .hero { padding: 40px 0 56px; } .section-light { padding: 48px 0; } .hero-actions { flex-direction: column; } }
        `}</style>
      </main>
    </>
  );
}
