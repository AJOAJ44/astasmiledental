'use client';

import React, { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';

export default function Header() {
  const pathname = usePathname();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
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

    const handleScroll = () => {
      const header = document.querySelector('header');
      if (header) {
        if (window.scrollY > 50) {
          header.classList.add('py-3');
          header.classList.remove('py-5');
        } else {
          header.classList.add('py-5');
          header.classList.remove('py-3');
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => {
      clearInterval(interval);
      window.removeEventListener('scroll', handleScroll);
    };
  }, [mounted]);

  const getLinkClasses = (path: string) => {
    const isActive = pathname === path;
    if (isActive) {
      return "text-primary dark:text-white font-black relative group text-lg tracking-wide";
    }
    return "text-slate-600 dark:text-slate-400 hover:text-primary dark:hover:text-white transition-colors font-extrabold tracking-wide group relative text-lg";
  };

  const getUnderlineClasses = (path: string) => {
    const isActive = pathname === path;
    if (isActive) {
      return "absolute bottom-[-4px] left-0 w-full h-0.5 bg-secondary-container transform scale-x-100 transition-transform origin-left";
    }
    return "absolute bottom-[-4px] left-0 w-full h-0.5 bg-secondary-container transform scale-x-0 group-hover:scale-x-100 transition-transform origin-left";
  };

  const getMobileLinkClasses = (path: string) => {
    const isActive = pathname === path;
    if (isActive) {
      return "block text-primary dark:text-white font-black text-2xl py-2";
    }
    return "block text-slate-600 dark:text-slate-400 hover:text-primary dark:hover:text-white transition-colors font-extrabold text-2xl py-2";
  };

  return (
    <header className="fixed top-0 w-full z-50 transition-all duration-500 bg-surface/90 dark:bg-primary-container/90 backdrop-blur-xl border-b border-outline/10 shadow-[0_10px_40px_rgba(15,34,74,0.03)] py-5">
      <div className="flex justify-between items-center px-4 sm:px-8 max-w-7xl mx-auto">
        <a className="flex items-center h-10 w-32 relative" href="/">
          <img
            src="/images/logo/dark_theme/dark logo.png"
            alt="Asta Smile Logo"
            className={`h-full w-auto object-contain absolute left-0 transition-opacity duration-1000 ease-in-out ${logoType === 'english' ? 'opacity-100' : 'opacity-0'}`}
          />
          <img
            src="/images/logo/dark_theme/dark arabic logo.png"
            alt="Asta Smile Logo Arabic"
            className={`h-full w-auto object-contain absolute left-0 transition-opacity duration-1000 ease-in-out ${logoType === 'arabic' ? 'opacity-100' : 'opacity-0'}`}
          />
        </a>
        <nav className="hidden md:flex items-center gap-10" aria-label="Main Navigation">
          <a className={getLinkClasses('/')} href="/">
            Home
            <span className={getUnderlineClasses('/')}></span>
          </a>
          <a className={getLinkClasses('/services')} href="/services">
            Services
            <span className={getUnderlineClasses('/services')}></span>
          </a>
          <a className={getLinkClasses('/reviews')} href="/reviews">
            Reviews
            <span className={getUnderlineClasses('/reviews')}></span>
          </a>
          <a className={getLinkClasses('/location')} href="/location">
            Location
            <span className={getUnderlineClasses('/location')}></span>
          </a>
          <a className={getLinkClasses('/about')} href="/about">
            About
            <span className={getUnderlineClasses('/about')}></span>
          </a>
          <button className="bg-primary text-white dark:bg-[#11edff] dark:text-[#0f224a] px-8 py-3 rounded-full font-button hover:shadow-[0_0_20px_rgba(17,237,255,0.4)] transition-all duration-300 active:scale-95 text-lg">
            Book Now
          </button>
        </nav>
        <button 
          className="md:hidden text-primary dark:text-white z-50 relative p-2"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          aria-expanded={isMobileMenuOpen}
          aria-label="Toggle mobile menu"
        >
          <span className="material-symbols-outlined text-3xl">{isMobileMenuOpen ? 'close' : 'menu'}</span>
        </button>
      </div>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.2 }}
            className="absolute top-full left-0 w-full bg-surface/95 dark:bg-primary-container/95 backdrop-blur-2xl border-b border-outline/10 shadow-xl py-8 px-8 md:hidden flex flex-col gap-6"
          >
            <nav aria-label="Mobile Navigation" className="flex flex-col gap-4">
              <a className={getMobileLinkClasses('/')} href="/" onClick={() => setIsMobileMenuOpen(false)}>Home</a>
              <a className={getMobileLinkClasses('/services')} href="/services" onClick={() => setIsMobileMenuOpen(false)}>Services</a>
              <a className={getMobileLinkClasses('/reviews')} href="/reviews" onClick={() => setIsMobileMenuOpen(false)}>Reviews</a>
              <a className={getMobileLinkClasses('/location')} href="/location" onClick={() => setIsMobileMenuOpen(false)}>Location</a>
              <a className={getMobileLinkClasses('/about')} href="/about" onClick={() => setIsMobileMenuOpen(false)}>About</a>
              <button className="w-full mt-6 bg-primary text-white dark:bg-[#11edff] dark:text-[#0f224a] px-8 py-4 rounded-full font-bold hover:shadow-[0_0_20px_rgba(17,237,255,0.4)] transition-all duration-300 active:scale-95 text-xl">
                Book Now
              </button>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}