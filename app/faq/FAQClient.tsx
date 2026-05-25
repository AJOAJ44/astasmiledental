"use client";
// app/faq/FAQClient.tsx — Interactive FAQ with category filter + accordion

import { useState } from "react";
import type { FAQ } from "@/lib/faq-data";

interface Props {
  faqs: FAQ[];
  categories: ReadonlyArray<{ id: string; label: string }>;
}

export default function FAQClient({ faqs, categories }: Props) {
  const [activeCategory, setActiveCategory] = useState<string>("all");
  const [openId, setOpenId] = useState<string | null>(null);

  const filtered =
    activeCategory === "all"
      ? faqs
      : faqs.filter((f) => f.category === activeCategory);

  return (
    <main className="faq-page">
      {/* ── Hero ── */}
      <section className="faq-hero">
        <div className="container">
          <p className="faq-eyebrow">Knowledge Base</p>
          <h1>
            Invisalign & Orthodontics
            <br />
            <span className="accent">Frequently Asked Questions</span>
          </h1>
          <p className="faq-subtitle">
            Clear answers to the questions our Dubai patients ask most — about
            treatment, cost, timelines, and what to expect.
          </p>
        </div>
      </section>

      {/* ── Category Filter ── */}
      <section className="faq-body">
        <div className="container">
          <div className="category-pills" role="tablist" aria-label="FAQ categories">
            {categories.map((cat) => (
              <button
                key={cat.id}
                role="tab"
                aria-selected={activeCategory === cat.id}
                className={`pill ${activeCategory === cat.id ? "active" : ""}`}
                onClick={() => {
                  setActiveCategory(cat.id);
                  setOpenId(null);
                }}
              >
                {cat.label}
              </button>
            ))}
          </div>

          {/* ── FAQ Accordion ── */}
          <div className="faq-list" role="tabpanel">
            {filtered.map((faq) => {
              const isOpen = openId === faq.id;
              return (
                <div
                  key={faq.id}
                  className={`faq-item ${isOpen ? "open" : ""}`}
                  itemScope
                  itemType="https://schema.org/Question"
                >
                  <button
                    className="faq-question"
                    aria-expanded={isOpen}
                    onClick={() => setOpenId(isOpen ? null : faq.id)}
                  >
                    <span itemProp="name">{faq.question}</span>
                    <span className="faq-icon" aria-hidden="true">
                      {isOpen ? "−" : "+"}
                    </span>
                  </button>

                  <div
                    className="faq-answer"
                    hidden={!isOpen}
                    itemScope
                    itemType="https://schema.org/Answer"
                  >
                    <div
                      itemProp="text"
                      dangerouslySetInnerHTML={{ __html: faq.answerHtml }}
                    />
                  </div>
                </div>
              );
            })}
          </div>

          {/* ── CTA ── */}
          <div className="faq-cta">
            <p>Still have questions? Our team is happy to help.</p>
            <a href="/contact" className="btn-primary">
              Book a Free Consultation
            </a>
          </div>
        </div>
      </section>

      <style>{`
        /* ── Variables ── */
        .faq-page {
          --clr-bg: #f8f5f0;
          --clr-surface: #ffffff;
          --clr-primary: #1a5c4a;
          --clr-accent: #b8e04a;
          --clr-text: #1a1a1a;
          --clr-muted: #6b6b6b;
          --clr-border: #e4e0d8;
          --radius: 14px;
          --transition: 0.25s ease;
          font-family: 'Georgia', 'Times New Roman', serif;
          background: var(--clr-bg);
          color: var(--clr-text);
          min-height: 100vh;
        }

        .container {
          max-width: 820px;
          margin: 0 auto;
          padding: 0 24px;
        }

        /* ── Hero ── */
        .faq-hero {
          background: var(--clr-primary);
          padding: 80px 0 64px;
          text-align: center;
          position: relative;
          overflow: hidden;
        }

        .faq-hero::before {
          content: '';
          position: absolute;
          inset: 0;
          background: radial-gradient(ellipse at 70% 50%, rgba(184,224,74,0.15) 0%, transparent 60%);
        }

        .faq-eyebrow {
          font-family: 'Courier New', monospace;
          font-size: 11px;
          letter-spacing: 3px;
          text-transform: uppercase;
          color: var(--clr-accent);
          margin: 0 0 16px;
        }

        .faq-hero h1 {
          font-size: clamp(2rem, 5vw, 3rem);
          font-weight: 400;
          color: #fff;
          line-height: 1.2;
          margin: 0 0 20px;
        }

        .faq-hero h1 .accent {
          color: var(--clr-accent);
          font-style: italic;
        }

        .faq-subtitle {
          font-size: 1.05rem;
          color: rgba(255,255,255,0.72);
          max-width: 560px;
          margin: 0 auto;
          line-height: 1.65;
        }

        /* ── Body ── */
        .faq-body {
          padding: 56px 0 80px;
        }

        /* ── Pills ── */
        .category-pills {
          display: flex;
          flex-wrap: wrap;
          gap: 10px;
          margin-bottom: 40px;
          justify-content: center;
        }

        .pill {
          padding: 8px 20px;
          border-radius: 100px;
          border: 1.5px solid var(--clr-border);
          background: var(--clr-surface);
          color: var(--clr-muted);
          font-size: 0.875rem;
          cursor: pointer;
          transition: all var(--transition);
          font-family: inherit;
        }

        .pill:hover {
          border-color: var(--clr-primary);
          color: var(--clr-primary);
        }

        .pill.active {
          background: var(--clr-primary);
          border-color: var(--clr-primary);
          color: #fff;
        }

        /* ── Accordion ── */
        .faq-list {
          display: flex;
          flex-direction: column;
          gap: 12px;
        }

        .faq-item {
          background: var(--clr-surface);
          border: 1.5px solid var(--clr-border);
          border-radius: var(--radius);
          overflow: hidden;
          transition: border-color var(--transition), box-shadow var(--transition);
        }

        .faq-item.open {
          border-color: var(--clr-primary);
          box-shadow: 0 4px 24px rgba(26,92,74,0.09);
        }

        .faq-question {
          width: 100%;
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 16px;
          padding: 22px 24px;
          background: none;
          border: none;
          text-align: left;
          cursor: pointer;
          font-family: inherit;
          font-size: 1rem;
          font-weight: 600;
          color: var(--clr-text);
          line-height: 1.4;
          transition: color var(--transition);
        }

        .faq-item.open .faq-question {
          color: var(--clr-primary);
        }

        .faq-icon {
          flex-shrink: 0;
          width: 28px;
          height: 28px;
          border-radius: 50%;
          background: var(--clr-bg);
          display: grid;
          place-items: center;
          font-size: 1.25rem;
          color: var(--clr-primary);
          font-style: normal;
          transition: background var(--transition);
        }

        .faq-item.open .faq-icon {
          background: var(--clr-accent);
        }

        .faq-answer {
          padding: 0 24px 24px;
          font-size: 0.95rem;
          line-height: 1.75;
          color: #3a3a3a;
          border-top: 1px solid var(--clr-border);
          padding-top: 20px;
        }

        .faq-answer p { margin: 0 0 12px; }
        .faq-answer p:last-child { margin-bottom: 0; }
        .faq-answer ul, .faq-answer ol { padding-left: 20px; margin: 0 0 12px; }
        .faq-answer li { margin-bottom: 6px; }
        .faq-answer strong { color: var(--clr-primary); }
        .faq-answer table {
          width: 100%;
          border-collapse: collapse;
          margin-top: 12px;
          font-size: 0.9rem;
        }
        .faq-answer th, .faq-answer td {
          padding: 10px 14px;
          border: 1px solid var(--clr-border);
          text-align: left;
        }
        .faq-answer th {
          background: var(--clr-bg);
          font-weight: 600;
        }

        /* ── CTA ── */
        .faq-cta {
          margin-top: 56px;
          padding: 40px;
          background: var(--clr-primary);
          border-radius: 20px;
          text-align: center;
          color: #fff;
        }

        .faq-cta p {
          font-size: 1.1rem;
          margin: 0 0 20px;
          opacity: 0.88;
        }

        .btn-primary {
          display: inline-block;
          padding: 14px 32px;
          background: var(--clr-accent);
          color: var(--clr-primary);
          font-weight: 700;
          font-size: 0.95rem;
          border-radius: 100px;
          text-decoration: none;
          transition: opacity var(--transition);
        }

        .btn-primary:hover { opacity: 0.88; }

        @media (max-width: 600px) {
          .faq-hero { padding: 56px 0 40px; }
          .faq-question { font-size: 0.9rem; padding: 18px 16px; }
          .faq-answer { padding: 0 16px 20px; padding-top: 16px; }
          .faq-cta { padding: 28px 20px; }
        }
      `}</style>
    </main>
  );
}
