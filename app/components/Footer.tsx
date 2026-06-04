'use client';

import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Footer() {
  const [logoType, setLogoType] = useState<'english' | 'arabic'>('english');
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!mounted) return;
    const interval = setInterval(() => {
      setLogoType((prev) => (prev === 'english' ? 'arabic' : 'english'));
    }, 10000);
    return () => clearInterval(interval);
  }, [mounted]);

  return (
    <footer className="w-full pt-28 pb-12 px-8 bg-primary dark:bg-slate-950 text-white">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-16 max-w-7xl mx-auto">
        <div className="col-span-1 md:col-span-1">
          <div className="mb-8 h-10 flex items-center relative w-32">
            <picture className={`h-10 w-auto object-contain absolute left-0 transition-opacity duration-1000 ease-in-out ${logoType === 'english' ? 'opacity-100' : 'opacity-0'}`}>
              <source srcSet="/images/logo/dark_theme/dark logo.avif" type="image/avif" />
              <source srcSet="/images/logo/dark_theme/dark logo.webp" type="image/webp" />
              <img 
                src="/images/logo/dark_theme/dark logo.png" 
                alt="Asta Smile Logo" 
                className="h-10 w-auto object-contain"
              />
            </picture>
            <picture className={`h-10 w-auto object-contain absolute left-0 transition-opacity duration-1000 ease-in-out ${logoType === 'arabic' ? 'opacity-100' : 'opacity-0'}`}>
              <source srcSet="/images/logo/dark_theme/dark arabic logo.avif" type="image/avif" />
              <source srcSet="/images/logo/dark_theme/dark arabic logo.webp" type="image/webp" />
              <img 
                src="/images/logo/dark_theme/dark arabic logo.png" 
                alt="Asta Smile Logo Arabic" 
                className="h-10 w-auto object-contain"
              />
            </picture>
          </div>
          <div className="space-y-4 mb-10">
            <button
              onClick={() => window.open("https://maps.google.com/?q=Al+Barsha+Dubai", "_blank")}
              className="flex items-start gap-3 text-slate-400 hover:text-secondary-container transition-all text-left w-full group"
            >
              <span className="material-symbols-outlined mt-0.5 shrink-0 text-secondary-container">location_on</span>
              <span className="font-body-md leading-relaxed group-hover:translate-x-1 transition-transform">
                Barsha Horizon - Office 408 - Street 11 - Al Barsha First - Al Barsha - Dubai
              </span>
            </button>
          </div>
          <div className="flex gap-5">
            <a className="w-12 h-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:bg-secondary-container hover:text-primary hover:border-transparent transition-all duration-300" href="#">
              <span className="material-symbols-outlined">public</span>
            </a>
            <a className="w-12 h-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:bg-secondary-container hover:text-primary hover:border-transparent transition-all duration-300" href="#">
              <span className="material-symbols-outlined">alternate_email</span>
            </a>
            <a className="w-12 h-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:bg-secondary-container hover:text-primary hover:border-transparent transition-all duration-300" href="#">
              <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current">
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/>
              </svg>
            </a>
          </div>
        </div>
        <div>
          <h4 className="text-white font-bold mb-8 text-lg">Explore</h4>
          <ul className="space-y-5">
            <li><a className="text-slate-400 hover:text-secondary-container transition-all hover:translate-x-2 inline-block" href="/services">Services</a></li>
            <li><a className="text-slate-400 hover:text-secondary-container transition-all hover:translate-x-2 inline-block" href="/about">Our Doctors</a></li>
            <li><a className="text-slate-400 hover:text-secondary-container transition-all hover:translate-x-2 inline-block" href="/reviews">Case Studies</a></li>
            <li><a className="text-slate-400 hover:text-secondary-container transition-all hover:translate-x-2 inline-block" href="/services">Technology</a></li>
          </ul>
        </div>
        <div>
          <h4 className="text-white font-bold mb-8 text-lg">Patients</h4>
          <ul className="space-y-5">
            <li><a className="text-slate-400 hover:text-secondary-container transition-all hover:translate-x-2 inline-block" href="/location">Emergency Care</a></li>
            <li><a className="text-slate-400 hover:text-secondary-container transition-all hover:translate-x-2 inline-block" href="/location">Patient Portal</a></li>
            <li><a className="text-slate-400 hover:text-secondary-container transition-all hover:translate-x-2 inline-block" href="/insurance-financing">Insurance &amp; Financing</a></li>
            <li><a className="text-slate-400 hover:text-secondary-container transition-all hover:translate-x-2 inline-block" href="/location">New Patient Forms</a></li>
          </ul>
        </div>
        <div>
          <h4 className="text-white font-bold mb-8 text-lg">Legal</h4>
          <ul className="space-y-5">
            <li><a className="text-slate-400 hover:text-secondary-container transition-all hover:translate-x-2 inline-block" href="/privacy-policy">Privacy Policy</a></li>
            <li><a className="text-slate-400 hover:text-secondary-container transition-all hover:translate-x-2 inline-block" href="/terms-of-service">Terms of Service</a></li>
            <li><a className="text-slate-400 hover:text-secondary-container transition-all hover:translate-x-2 inline-block" href="/hipaa-compliance">HIPAA Compliance</a></li>
          </ul>
        </div>
      </div>

    </footer>
  );
}