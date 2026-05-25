// app/services/hollywood-smile/page.tsx — Hollywood Smile page for Asta Smile Dental Clinic

import type { Metadata } from "next";
import { PRACTICE, medicalServiceSchema, breadcrumbSchema, faqSchema } from "@/lib/seo";

const SERVICE_FAQS = [
  {
    question: "What is a Hollywood Smile and what does it include?",
    answer: "A Hollywood Smile is a complete cosmetic smile transformation combining porcelain veneers, teeth whitening, and gum contouring to create a perfectly white, symmetrical smile. Dr. Alaaddin at Asta Smile Dental Clinic in Al Barsha customises every Hollywood Smile to suit each patient's facial features.",
  },
  {
    question: "How long does a Hollywood Smile last in Dubai?",
    answer: "A Hollywood Smile using porcelain veneers lasts 10–15 years with proper care. Regular dental check-ups, avoiding staining foods, and wearing a night guard if you grind your teeth will maximise longevity.",
  },
  {
    question: "Is a Hollywood Smile painful?",
    answer: "The procedure is performed under local anaesthesia so you feel no pain during treatment. Mild sensitivity for a few days afterwards is normal and managed easily with standard pain relief.",
  },
];

export const metadata: Metadata = {
  title: "Hollywood Smile Dubai | Smile Makeover | Asta Smile Dental Al Barsha",
  description:
    "Get your Hollywood Smile in Dubai with Dr. Alaaddin — cosmetic dentist with 18+ years experience. Complete smile makeovers at Asta Smile Dental Clinic, Al Barsha. Call 04 578 2965.",
  alternates: { canonical: `${PRACTICE.url}/services/hollywood-smile` },
  openGraph: {
    title: "Hollywood Smile Dubai | Asta Smile Dental Clinic",
    description: "Transform your smile completely with a Hollywood Smile makeover in Dubai. Expert cosmetic dentist Dr. Alaaddin — Al Barsha.",
    url: `${PRACTICE.url}/services/hollywood-smile`,
    type: "website",
  },
  keywords: [
    "Hollywood Smile Dubai", "smile makeover Dubai", "Hollywood Smile Al Barsha",
    "smile transformation Dubai", "complete smile makeover Dubai",
    "Hollywood Smile cost Dubai", "cosmetic smile Dubai", "smile design Dubai",
  ],
};

const TREATMENTS = [
  { icon: "🦷", name: "Porcelain Veneers", desc: "The foundation of every Hollywood Smile — ultra-thin shells that create a flawless, white, symmetrical result.", href: "/services/veneers" },
  { icon: "✨", name: "Teeth Whitening", desc: "Professional bleaching to achieve the brightest, most radiant base shade before veneers or as a standalone treatment.", href: "/services/teeth-whitening" },
  { icon: "😁", name: "Smile Design", desc: "Digital Smile Design software lets you see your new smile before treatment begins — zero surprises.", href: "/services/smile-design" },
  { icon: "💎", name: "Gum Contouring", desc: "Reshape your gum line for perfectly balanced proportions — the finishing detail that elevates every Hollywood Smile.", href: "/services/gum-contouring" },
  { icon: "🔬", name: "Dental Bonding", desc: "Composite resin applied to fix chips, cracks, or small gaps — an affordable complement to veneers.", href: "/services/bonding" },
  { icon: "🪥", name: "Dental Implants", desc: "Replace missing teeth with natural-looking implants so your Hollywood Smile is truly complete.", href: "/services/implants" },
];

export default function HollywoodSmilePage() {
  const serviceSchema = medicalServiceSchema({
    name: "Hollywood Smile Makeover",
    description: "Complete smile transformation by Dr. Alaaddin at Asta Smile Dental Clinic, Al Barsha Dubai. Includes porcelain veneers, teeth whitening, and smile design.",
    url: `${PRACTICE.url}/services/hollywood-smile`,
  });
  const breadcrumbs = breadcrumbSchema([
    { name: "Home", href: "/" },
    { name: "Services", href: "/services" },
    { name: "Hollywood Smile", href: "/services/hollywood-smile" },
  ]);

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema(SERVICE_FAQS)) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbs) }} />

      <main className="hw-page">
        <section className="hero">
          <div className="container">
            <nav className="breadcrumb" aria-label="Breadcrumb">
              <ol>
                <li><a href="/">Home</a> › </li>
                <li><a href="/services">Services</a> › </li>
                <li aria-current="page">Hollywood Smile</li>
              </ol>
            </nav>
            <span className="badge">Smile Makeover Specialist · Al Barsha Dubai</span>
            <h1>Hollywood Smile in Dubai<br /><em>The Complete Smile Transformation</em></h1>
            <p className="hero-desc">
              A perfectly white, symmetrical smile designed by Dr. Alaaddin — cosmetic and aesthetic
              dentist with 18+ years of experience transforming smiles across Dubai.
            </p>
            <div className="hero-actions">
              <a href="/contact" className="btn-primary">Book Free Smile Consultation</a>
              <a href="tel:+97145782965" className="btn-ghost">📞 04 578 2965</a>
            </div>
            <div className="trust-row">
              <span>⭐ 4.4 Google Rating</span>
              <span>📍 Barsha Horizon, Al Barsha</span>
              <span>Mon–Sat: 12PM–9PM</span>
            </div>
          </div>
        </section>

        {/* What is Hollywood Smile */}
        <section className="section">
          <div className="container prose-section">
            <h2>What Is a Hollywood Smile?</h2>
            <p>
              A Hollywood Smile is the ultimate cosmetic dental treatment — a <strong>full smile makeover</strong> that combines
              multiple procedures to create the kind of radiant, symmetrical smile seen on celebrities and TV.
            </p>
            <p>
              At <strong>Asta Smile Dental Clinic</strong> in Al Barsha, Dr. Alaaddin takes a completely personalised
              approach. Using <strong>Digital Smile Design</strong> technology, you preview your exact result before
              any treatment begins — your face shape, lip line, and natural features all inform the final design.
            </p>
          </div>
        </section>

        {/* Treatments */}
        <section className="section section-alt">
          <div className="container">
            <h2 className="section-title">What's Included in a Hollywood Smile?</h2>
            <div className="treatments-grid">
              {TREATMENTS.map((t) => (
                <a key={t.name} href={t.href} className="t-card">
                  <span className="t-icon">{t.icon}</span>
                  <h3>{t.name}</h3>
                  <p>{t.desc}</p>
                  <span className="t-link">Learn more →</span>
                </a>
              ))}
            </div>
          </div>
        </section>

        {/* Pricing */}
        <section className="section">
          <div className="container prose-section">
            <h2>Hollywood Smile Cost in Dubai</h2>
            <p>
              The cost of a Hollywood Smile in Dubai depends on the number of teeth treated and the specific
              procedures required. At Asta Smile Dental Clinic, Al Barsha:
            </p>
            <table className="price-table">
              <thead><tr><th>Treatment Scope</th><th>Estimated Cost</th></tr></thead>
              <tbody>
                <tr><td>6–8 veneers (upper front teeth)</td><td>From AED 12,000</td></tr>
                <tr><td>10–12 veneers</td><td>From AED 18,000</td></tr>
                <tr><td>Full Hollywood Smile (16–20 veneers)</td><td>From AED 28,000</td></tr>
                <tr><td>Teeth whitening only</td><td>From AED 1,200</td></tr>
              </tbody>
            </table>
            <p style={{ marginTop: "16px", fontSize: "0.875rem", color: "#5a5a5a" }}>
              💳 Flexible payment plans available. Insurance may cover some treatments. Book a free consultation for your personalised quote.
            </p>
          </div>
        </section>

        {/* FAQ */}
        <section className="section section-alt">
          <div className="container prose-section">
            <h2>Hollywood Smile FAQs</h2>
            <dl className="inline-faq">
              {SERVICE_FAQS.map((faq) => (
                <div key={faq.question} className="faq-item">
                  <dt>{faq.question}</dt>
                  <dd>{faq.answer}</dd>
                </div>
              ))}
            </dl>
            <p><a href="/faq">See all FAQs →</a></p>
          </div>
        </section>

        {/* CTA */}
        <section className="cta-section">
          <div className="container">
            <h2>Design Your Hollywood Smile Today</h2>
            <p>Free consultation with Dr. Alaaddin · Barsha Horizon, Al Barsha First, Dubai</p>
            <div style={{ display: "flex", gap: "16px", justifyContent: "center", flexWrap: "wrap" }}>
              <a href="/contact" className="btn-primary large">Book Free Consultation</a>
              <a href="tel:+97145782965" className="btn-ghost-light">📞 04 578 2965</a>
            </div>
          </div>
        </section>

        <style>{`
          .hw-page { --clr-gold: #c9a84c; --clr-primary: #1a1a2e; --clr-bg: #faf9f7; --clr-border: #e8e3d8; --clr-muted: #5a5a5a; font-family: 'Georgia', serif; color: #1a1a1a; background: var(--clr-bg); }
          .container { max-width: 1080px; margin: 0 auto; padding: 0 24px; }
          .breadcrumb ol { display: flex; gap: 6px; list-style: none; padding: 0; margin: 0 0 28px; font-size: 0.82rem; font-family: monospace; color: rgba(255,255,255,0.5); }
          .breadcrumb a { color: rgba(255,255,255,0.6); text-decoration: none; }
          .breadcrumb [aria-current] { color: var(--clr-gold); }
          .hero { background: linear-gradient(135deg, #1a1a2e 0%, #16213e 60%, #0f3460 100%); padding: 64px 0 72px; }
          .badge { display: inline-block; padding: 5px 14px; background: rgba(201,168,76,0.18); border: 1px solid var(--clr-gold); border-radius: 100px; font-family: monospace; font-size: 0.75rem; letter-spacing: 1.5px; text-transform: uppercase; color: var(--clr-gold); margin-bottom: 18px; }
          .hero h1 { font-size: clamp(1.8rem, 4.5vw, 3rem); color: #fff; font-weight: 400; line-height: 1.2; margin: 0 0 18px; }
          .hero h1 em { color: var(--clr-gold); }
          .hero-desc { color: rgba(255,255,255,0.75); font-size: 1.05rem; line-height: 1.7; max-width: 540px; margin: 0 0 28px; }
          .hero-actions { display: flex; flex-wrap: wrap; gap: 14px; margin-bottom: 28px; }
          .btn-primary { display: inline-block; padding: 14px 28px; background: var(--clr-gold); color: #1a1a2e; font-weight: 700; border-radius: 100px; text-decoration: none; font-size: 0.95rem; transition: opacity 0.2s; }
          .btn-primary:hover, .btn-primary.large:hover { opacity: 0.88; }
          .btn-primary.large { padding: 16px 44px; font-size: 1rem; }
          .btn-ghost { padding: 13px 24px; color: rgba(255,255,255,0.85); border: 1.5px solid rgba(255,255,255,0.3); border-radius: 100px; text-decoration: none; font-size: 0.95rem; }
          .btn-ghost-light { padding: 14px 24px; color: #fff; border: 1.5px solid rgba(255,255,255,0.4); border-radius: 100px; text-decoration: none; font-size: 0.95rem; }
          .trust-row { display: flex; flex-wrap: wrap; gap: 20px; font-size: 0.82rem; color: rgba(255,255,255,0.6); font-family: monospace; }
          .section { padding: 72px 0; }
          .section-alt { background: #f0ece4; }
          .section-title { font-size: 1.6rem; font-weight: 400; margin: 0 0 36px; text-align: center; color: var(--clr-primary); }
          .prose-section h2 { font-size: 1.6rem; font-weight: 400; margin: 0 0 20px; color: var(--clr-primary); }
          .prose-section p { line-height: 1.8; margin: 0 0 16px; color: #3a3a3a; }
          .treatments-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: 20px; }
          .t-card { display: block; background: #fff; border: 1.5px solid var(--clr-border); border-radius: 16px; padding: 28px 24px; text-decoration: none; color: inherit; transition: border-color 0.2s, box-shadow 0.2s; }
          .t-card:hover { border-color: var(--clr-gold); box-shadow: 0 4px 20px rgba(201,168,76,0.15); }
          .t-icon { font-size: 1.8rem; display: block; margin-bottom: 12px; }
          .t-card h3 { font-size: 1rem; font-weight: 600; color: var(--clr-primary); margin: 0 0 8px; }
          .t-card p { font-size: 0.875rem; color: var(--clr-muted); line-height: 1.6; margin: 0 0 14px; }
          .t-link { font-size: 0.82rem; color: var(--clr-gold); font-weight: 600; }
          .price-table { width: 100%; border-collapse: collapse; }
          .price-table th, .price-table td { padding: 12px 16px; border: 1px solid var(--clr-border); text-align: left; font-size: 0.9rem; }
          .price-table th { background: #f0ece4; font-weight: 600; color: var(--clr-primary); }
          .price-table td:last-child { font-weight: 700; color: var(--clr-gold); }
          .inline-faq { margin: 0 0 24px; }
          .faq-item { padding: 20px 0; border-bottom: 1px solid var(--clr-border); }
          .faq-item:last-child { border-bottom: none; }
          .faq-item dt { font-weight: 600; color: var(--clr-primary); margin: 0 0 8px; }
          .faq-item dd { margin: 0; font-size: 0.9rem; color: #3a3a3a; line-height: 1.7; }
          .prose-section a { color: var(--clr-primary); }
          .cta-section { background: linear-gradient(135deg, #1a1a2e, #0f3460); padding: 80px 0; text-align: center; color: #fff; }
          .cta-section h2 { font-size: 2rem; font-weight: 400; margin: 0 0 10px; }
          .cta-section p { opacity: 0.75; margin: 0 0 28px; }
          @media (max-width: 640px) { .hero { padding: 40px 0 56px; } .section { padding: 48px 0; } .hero-actions { flex-direction: column; } }
        `}</style>
      </main>
    </>
  );
}
