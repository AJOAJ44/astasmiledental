'use client';

import React from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import InkBleed from '../components/InkBleed';
import { motion } from 'framer-motion';
import ScrollReveal from '../components/ScrollReveal';

const services = [
  {
    title: 'General Dentistry',
    desc: 'Comprehensive oral health maintenance, from routine cleanings to preventative screenings using AI-assisted diagnostic tools.',
    icon: 'dentistry',
    color: 'from-secondary/20 to-transparent',
  },
  {
    title: 'Cosmetic Surgery',
    desc: 'Transform your appearance with veneers, whitening, and gum contouring procedures tailored to your ideal smile.',
    icon: 'face',
    color: 'from-secondary/20 to-transparent',
  },
  {
    title: 'Orthodontics',
    desc: 'Precision alignment using clear aligners and modern bracing techniques for patients of all ages.',
    icon: 'orthopedics',
    color: 'from-secondary/20 to-transparent',
  },
  {
    title: 'Dental Implants',
    desc: 'Permanent restoration solutions with bio-compatible titanium implants that look and function like natural teeth.',
    icon: 'medical_services',
    color: 'from-secondary/20 to-transparent',
  },
  {
    title: 'Teeth Whitening',
    desc: 'Professional-grade whitening systems that deliver visible results in a single session with minimal sensitivity.',
    icon: 'brightness_high',
    color: 'from-secondary/20 to-transparent',
  },
  {
    title: 'Emergency Care',
    desc: 'Same-day emergency appointments for severe pain, broken teeth, or urgent dental trauma when you need it most.',
    icon: 'emergency',
    color: 'from-secondary/20 to-transparent',
  },
];

const iconForService: Record<string, string> = {};

export default function ServicesPage() {
  return (
    <>
      <Header />
      <main className="pt-[120px]">
        <section className="max-w-7xl mx-auto px-6 md:px-8 py-16 md:py-[120px]">
          <div className="text-center mb-16">
            <motion.span
              className="inline-flex items-center gap-2 px-4 py-2 bg-secondary/10 text-secondary font-label-sm rounded-full mb-4 text-sm font-semibold"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <span className="w-2 h-2 bg-secondary rounded-full"></span>
              World-Class Dental Solutions
            </motion.span>
            <InkBleed as="h1" className="font-h1 text-4xl sm:text-5xl md:text-h1 text-primary mb-6">
              Expert Care for a Radiant Smile
            </InkBleed>
            <p className="text-on-surface-variant text-lg max-w-2xl mx-auto">
              Combining high-tech precision with personalized compassion to provide the ultimate dental experience.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service, index) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1, duration: 0.5, ease: 'easeOut' }}
                className="group relative bg-white rounded-2xl border border-outline-variant/30 overflow-hidden shadow-[0_4px_20px_rgba(15,34,74,0.06)] hover:shadow-[0_12px_40px_rgba(15,34,74,0.1)] hover:-translate-y-1 transition-all duration-300"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-secondary/[0.03] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <div className="relative z-10 p-8 flex flex-col h-full">
                  <div className="w-12 h-12 bg-gradient-to-br from-secondary/20 to-secondary/5 rounded-xl flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-300">
                    <span className="material-symbols-outlined text-secondary text-2xl">
                      {service.icon}
                    </span>
                  </div>
                  <h3 className="font-h3 text-xl md:text-2xl text-primary mb-3">{service.title}</h3>
                  <p className="text-on-surface-variant text-sm md:text-base leading-relaxed flex-grow">{service.desc}</p>
                  <a
                    href="/booking"
                    className="mt-6 inline-flex items-center gap-2 text-secondary font-semibold text-sm group/link"
                  >
                    Book Appointment
                    <span className="material-symbols-outlined text-lg group-hover/link:translate-x-1 transition-transform">
                      arrow_forward
                    </span>
                  </a>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        <section className="bg-primary text-white py-16 md:py-[120px]">
          <div className="max-w-7xl mx-auto px-6 md:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div>
                <InkBleed as="h2" className="font-h2 text-3xl md:text-h2 mb-8">
                  The Precision Advantage
                </InkBleed>
                <div className="space-y-8">
                  {[
                    { icon: 'fingerprint', title: '3D Digital Scanning', desc: 'Eliminating messy traditional molds with high-speed laser intraoral scanners for 100% accuracy.' },
                    { icon: 'robot', title: 'Laser Dentistry', desc: 'Minimally invasive treatments with water-cooled lasers that reduce healing time.' },
                    { icon: 'psychology', title: 'AI Diagnosis', desc: 'Secondary diagnostic verification using machine learning to detect early signs.' },
                  ].map((item) => (
                    <div key={item.title} className="flex gap-4">
                      <div className="w-10 h-10 bg-secondary-container/20 rounded-lg flex items-center justify-center shrink-0">
                        <span className="material-symbols-outlined text-secondary-container">{item.icon}</span>
                      </div>
                      <div>
                        <h4 className="font-h3 text-lg mb-1">{item.title}</h4>
                        <p className="text-white/70 text-sm">{item.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              <div className="relative">
                <div className="aspect-square rounded-2xl overflow-hidden bg-white/10 border border-white/20 shadow-2xl">
                  <img
                    className="w-full h-full object-cover mix-blend-overlay opacity-60"
                    alt="Tech"
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuCM90g1_PkGuq1nO_SCXtrE0O--qpLwRRzrsGNrqybicvUxVat6RPl7XpzXF_kNjqAIfxJC0dovB364TWKwdKfMOYV6yuWjmHXnzVDvzsIPOLVt6QsnnrEhgqHEyC2P_brs2DD55GoO6T8XQA4oJk6vD0oy6m7zFZKZfL7AiG9RS3D8CADXy1UsmpdaLnEVt3VlqrPbrU1xbGDXsoLUwnQHRbUlZl39vyQCOdlPUhz7DIIDdT8BfNaO2lqZV-J9tJbAdM0wfk9m30M"
                  />
                </div>
                <div className="absolute -bottom-6 -left-6 bg-secondary-container text-primary p-6 rounded-xl shadow-2xl hidden lg:block">
                  <p className="font-h2 text-3xl mb-1">99.8%</p>
                  <p className="text-xs font-semibold uppercase tracking-wider">Patient Satisfaction</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="py-16 md:py-[120px] text-center max-w-4xl mx-auto px-6 md:px-8">
          <InkBleed as="h2" className="font-h2 text-3xl md:text-h2 text-primary mb-6">
            Ready to prioritize your smile?
          </InkBleed>
          <p className="text-on-surface-variant text-lg mb-10">
            Experience the perfect blend of clinical excellence and premium comfort.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button onClick={() => window.location.href = '/booking'} className="bg-secondary-container text-primary font-button px-10 py-5 rounded-xl shadow-xl hover:-translate-y-1 transition-transform font-semibold">
              Schedule Consultation
            </button>
            <button onClick={() => window.location.href = '/location'} className="bg-primary text-white font-button px-10 py-5 rounded-xl hover:bg-primary/90 transition-colors font-semibold">
              View Location
            </button>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
