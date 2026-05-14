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
      <div className="grid grid-cols-1 md:grid-cols-4 gap-16 max-w-7xl mx-auto reveal">
        <div className="col-span-1 md:col-span-1">
          <div className="mb-8 h-10 flex items-center relative w-32">
            <img 
              src="/images/logo/dark_theme/dark logo.png" 
              alt="Asta Smile Logo" 
              className={`h-10 w-auto object-contain absolute left-0 transition-opacity duration-1000 ease-in-out ${logoType === 'english' ? 'opacity-100' : 'opacity-0'}`}
            />
            <img 
              src="/images/logo/dark_theme/dark arabic logo.png" 
              alt="Asta Smile Logo Arabic" 
              className={`h-10 w-auto object-contain absolute left-0 transition-opacity duration-1000 ease-in-out ${logoType === 'arabic' ? 'opacity-100' : 'opacity-0'}`}
            />
          </div>
          <p className="text-slate-400 font-body-md mb-10 leading-relaxed max-w-xs">
            Redefining the dental experience through cutting-edge technology and compassionate care.
          </p>
          <div className="flex gap-5">
            <a className="w-12 h-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:bg-secondary-container hover:text-primary hover:border-transparent transition-all duration-300" href="#">
              <span className="material-symbols-outlined">public</span>
            </a>
            <a className="w-12 h-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:bg-secondary-container hover:text-primary hover:border-transparent transition-all duration-300" href="#">
              <span className="material-symbols-outlined">alternate_email</span>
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
            <li><a className="text-slate-400 hover:text-secondary-container transition-all hover:translate-x-2 inline-block" href="#">Patient Portal</a></li>
            <li><a className="text-slate-400 hover:text-secondary-container transition-all hover:translate-x-2 inline-block" href="#">Insurance &amp; Financing</a></li>
            <li><a className="text-slate-400 hover:text-secondary-container transition-all hover:translate-x-2 inline-block" href="#">New Patient Forms</a></li>
          </ul>
        </div>
        <div>
          <h4 className="text-white font-bold mb-8 text-lg">Legal</h4>
          <ul className="space-y-5">
            <li><a className="text-slate-400 hover:text-secondary-container transition-all hover:translate-x-2 inline-block" href="#">Privacy Policy</a></li>
            <li><a className="text-slate-400 hover:text-secondary-container transition-all hover:translate-x-2 inline-block" href="#">Terms of Service</a></li>
            <li><a className="text-slate-400 hover:text-secondary-container transition-all hover:translate-x-2 inline-block" href="#">HIPAA Compliance</a></li>
          </ul>
        </div>
      </div>
      <div className="max-w-7xl mx-auto mt-28 pt-10 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-8">
        <p className="text-slate-500 text-sm">© 2024 Asta Smile Dental Clinic. All rights reserved.</p>
        <div className="flex items-center gap-3 text-secondary-container max-w-sm text-right">
          <span className="material-symbols-outlined shrink-0">location_on</span>
          <span className="text-sm font-semibold uppercase tracking-widest leading-relaxed">Barsha Horizon - Office 408 - Street 11 - Al Barsha First - Al Barsha - Dubai</span>
        </div>
      </div>
    </footer>
  );
}