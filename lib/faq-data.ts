// lib/faq-data.ts — FAQ content for Asta Smile Dental Clinic (AEO optimised)
// Targets questions patients ask Google, ChatGPT & Perplexity about cosmetic dentistry Dubai

export interface FAQ {
  id: string;
  question: string;
  answer: string;
  answerHtml: string;
  category: "veneers" | "hollywood-smile" | "whitening" | "cost" | "general";
}

export const FAQS: FAQ[] = [
  // ── Veneers ────────────────────────────────────────────────────────────────
  {
    id: "what-are-veneers",
    category: "veneers",
    question: "What are dental veneers and how do they work?",
    answer:
      "Dental veneers are ultra-thin porcelain or composite shells bonded to the front surface of your teeth to improve their colour, shape, and size. Dr. Alaaddin custom-designs each veneer to blend naturally with your smile. The process typically takes 2–3 appointments.",
    answerHtml:
      "<p>Dental veneers are <strong>ultra-thin porcelain or composite shells</strong> bonded to the front surface of your teeth to transform their colour, shape, and size.</p><ul><li>Custom-designed by <strong>Dr. Alaaddin</strong> to match your natural smile</li><li>Completed in just <strong>2–3 appointments</strong></li><li>Long-lasting results — porcelain veneers last <strong>10–15 years</strong></li></ul>",
  },
  {
    id: "veneers-cost-dubai",
    category: "cost",
    question: "How much do veneers cost in Dubai?",
    answer:
      "Veneer costs in Dubai typically range from AED 800 to AED 2,500 per tooth depending on the material (composite vs porcelain) and complexity. At Asta Smile Dental Clinic, we offer competitive pricing with flexible payment options. Book a free consultation for an exact quote.",
    answerHtml:
      "<p>Veneer costs in Dubai vary by material and complexity:</p><ul><li><strong>Composite veneers</strong>: from AED 800 per tooth</li><li><strong>Porcelain veneers</strong>: AED 1,500–2,500 per tooth</li></ul><p>We offer <strong>flexible payment plans</strong>. Book a free consultation with Dr. Alaaddin for an accurate personalised quote.</p>",
  },
  {
    id: "veneers-painful",
    category: "veneers",
    question: "Are veneers painful?",
    answer:
      "Getting veneers is generally not painful. The procedure is done under local anaesthesia so you feel no discomfort during treatment. Some patients experience mild sensitivity for a few days after the veneers are placed, which settles quickly.",
    answerHtml:
      "<p>Veneer placement is <strong>not painful</strong> — the procedure is performed under local anaesthesia. You may experience <strong>mild sensitivity for 2–5 days</strong> after placement, which resolves on its own. Over-the-counter pain relief is sufficient if needed.</p>",
  },
  // ── Hollywood Smile ────────────────────────────────────────────────────────
  {
    id: "what-is-hollywood-smile",
    category: "hollywood-smile",
    question: "What is a Hollywood Smile makeover?",
    answer:
      "A Hollywood Smile is a complete smile transformation combining veneers, teeth whitening, and other cosmetic treatments to create a perfectly white, symmetrical, and radiant smile. Dr. Alaaddin has 18+ years of experience delivering Hollywood Smiles in Dubai tailored to each patient's facial features.",
    answerHtml:
      "<p>A Hollywood Smile is a <strong>complete smile transformation</strong> combining multiple cosmetic treatments for a perfectly white, symmetrical result:</p><ul><li>Porcelain veneers</li><li>Professional teeth whitening</li><li>Gum contouring (if needed)</li><li>Dental bonding for final refinements</li></ul><p><strong>Dr. Alaaddin</strong> has 18+ years of experience creating natural-looking Hollywood Smiles tailored to your unique facial features.</p>",
  },
  {
    id: "hollywood-smile-cost-dubai",
    category: "cost",
    question: "How much does a Hollywood Smile cost in Dubai?",
    answer:
      "A Hollywood Smile in Dubai costs between AED 12,000 and AED 35,000 depending on the number of veneers and treatments involved. At Asta Smile Clinic in Al Barsha, Dr. Alaaddin provides personalised treatment plans to achieve your dream smile within your budget.",
    answerHtml:
      "<p>Hollywood Smile costs in Dubai depend on the scope of treatment:</p><ul><li><strong>6–8 veneers</strong> (upper front teeth): AED 12,000–18,000</li><li><strong>Full smile (16–20 veneers)</strong>: AED 24,000–35,000</li></ul><p>Every plan is customised — book a <strong>free consultation</strong> with Dr. Alaaddin at our Al Barsha clinic for your personal quote.</p>",
  },
  {
    id: "hollywood-smile-duration",
    category: "hollywood-smile",
    question: "How long does a Hollywood Smile treatment take?",
    answer:
      "A Hollywood Smile typically takes 2–4 weeks from first consultation to final placement. The process involves a consultation, tooth preparation, temporary veneers, and final bonding. Patients usually need 3–4 appointments in total.",
    answerHtml:
      "<p>The complete Hollywood Smile process takes <strong>2–4 weeks</strong>:</p><ol><li><strong>Consultation & smile design</strong> — Day 1</li><li><strong>Tooth preparation & temporaries</strong> — Week 1</li><li><strong>Final veneer fitting & bonding</strong> — Week 2–4</li></ol><p>Total: <strong>3–4 appointments</strong> at our Al Barsha clinic.</p>",
  },
  // ── Whitening ──────────────────────────────────────────────────────────────
  {
    id: "teeth-whitening-dubai",
    category: "whitening",
    question: "What teeth whitening options are available in Dubai?",
    answer:
      "At Asta Smile Dental Clinic in Al Barsha, we offer professional in-clinic teeth whitening using advanced bleaching systems that whiten teeth by 6–10 shades in a single session. We also provide take-home whitening kits for gradual results. Professional whitening is safer and more effective than over-the-counter products.",
    answerHtml:
      "<p>We offer two professional whitening options:</p><ul><li><strong>In-clinic whitening</strong> — 6–10 shades whiter in 60–90 minutes</li><li><strong>Take-home kits</strong> — custom trays for gradual whitening over 2 weeks</li></ul><p>Professional whitening is far more effective and <strong>safer than supermarket products</strong>. Results can last 1–3 years with good maintenance.</p>",
  },
  // ── General ────────────────────────────────────────────────────────────────
  {
    id: "why-choose-asta-smile",
    category: "general",
    question: "Why choose Asta Smile Dental Clinic in Al Barsha Dubai?",
    answer:
      "Asta Smile Dental Clinic is led by Dr. Alaaddin, a cosmetic and aesthetic dentist with 18+ years of experience specialising in veneers, Hollywood Smile, and smile makeovers. The clinic is conveniently located in Barsha Horizon, Al Barsha First, Dubai, and is rated 4.4 stars on Google.",
    answerHtml:
      "<ul><li>Led by <strong>Dr. Alaaddin</strong> — 18+ years in cosmetic dentistry</li><li>Specialists in <strong>veneers, Hollywood Smile & smile makeovers</strong></li><li>Conveniently located in <strong>Barsha Horizon, Al Barsha, Dubai</strong></li><li><strong>4.4★ Google rating</strong></li><li>Flexible appointment times — open Mon–Sat, 12PM–9PM</li></ul>",
  },
  {
    id: "consultation-process",
    category: "general",
    question: "What happens at my first consultation at Asta Smile?",
    answer:
      "At your first visit, Dr. Alaaddin performs a full oral examination, discusses your smile goals, and creates a personalised treatment plan. We use digital smile design technology to show you a preview of your expected results before any treatment begins.",
    answerHtml:
      "<p>Your first consultation with Dr. Alaaddin includes:</p><ol><li>Full oral health examination</li><li>Discussion of your smile goals and concerns</li><li><strong>Digital Smile Design preview</strong> — see your results before treatment starts</li><li>Personalised treatment plan with clear pricing</li></ol><p>📍 Barsha Horizon, Office 408, Al Barsha First — <strong>call 04 578 2965</strong> to book.</p>",
  },
  {
    id: "opening-hours",
    category: "general",
    question: "What are Asta Smile Dental Clinic's opening hours?",
    answer:
      "Asta Smile Dental Clinic in Al Barsha, Dubai is open Monday to Saturday from 12:00 PM to 9:00 PM. Call 04 578 2965 to book an appointment.",
    answerHtml:
      "<p><strong>Asta Smile Dental Clinic</strong> opening hours:</p><ul><li>📅 Monday – Saturday: <strong>12:00 PM – 9:00 PM</strong></li><li>📞 <strong>04 578 2965</strong></li><li>📍 Barsha Horizon, Office 408, Street 11, Al Barsha First, Dubai</li></ul>",
  },
];

export const FAQ_CATEGORIES = [
  { id: "all", label: "All Questions" },
  { id: "veneers", label: "Veneers" },
  { id: "hollywood-smile", label: "Hollywood Smile" },
  { id: "whitening", label: "Teeth Whitening" },
  { id: "cost", label: "Cost & Pricing" },
  { id: "general", label: "About the Clinic" },
] as const;
