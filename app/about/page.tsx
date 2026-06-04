'use client';

import React from 'react';
import { motion } from 'framer-motion';
import Header from '../components/Header';
import Footer from '../components/Footer';
import ScrollReveal, { StaggerContainer, StaggerItem } from '../components/ScrollReveal';
import InkBleed from '../components/InkBleed';
import TextReveal from '../components/TextReveal';
import { AnimatedBorder } from '@/components/ui/animated-border';

const expertise = [
  {
    icon: 'verified',
    title: 'Premium Dental Services You Can Trust',
    desc: 'Equipped with class-leading diagnostics, low-radiation x-rays, and certified biocompatible dental materials.',
  },
  {
    icon: 'stars',
    title: 'Award-Winning Experts in Dental Care',
    desc: 'Our board-certified specialists represent top ivy-league research fellows in orthodontics and implants.',
  },
  {
    icon: 'favorite',
    title: 'Dedicated Experts behind Every Smile',
    desc: 'Every assistant and doctor is thoroughly trained in dental anxiety therapy to guarantee a stress-free care session.',
  },
];

export default function AboutPage() {
  return (
    <>
      <Header />
      <main className="relative overflow-hidden bg-surface">
        {/* Hero Section */}
        <section className="relative min-h-[70vh] flex items-center pt-32 pb-20 overflow-hidden">
          <motion.div
            className="absolute inset-0"
            animate={{
              background: [
                'radial-gradient(circle at 20% 20%, rgba(0, 237, 255, 0.12) 0%, transparent 50%), radial-gradient(circle at 80% 80%, rgba(15, 34, 74, 0.08) 0%, transparent 50%)',
                'radial-gradient(circle at 70% 30%, rgba(0, 237, 255, 0.1) 0%, transparent 50%), radial-gradient(circle at 10% 70%, rgba(15, 34, 74, 0.1) 0%, transparent 50%)',
                'radial-gradient(circle at 20% 20%, rgba(0, 237, 255, 0.12) 0%, transparent 50%), radial-gradient(circle at 80% 80%, rgba(15, 34, 74, 0.08) 0%, transparent 50%)',
              ],
            }}
            transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
          />
          <div className="max-w-7xl mx-auto px-[21px] sm:px-8 w-full relative z-10">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
              <div>
                <ScrollReveal variant="fade-up" duration={0.8}>
                  <motion.span
                    className="inline-flex items-center gap-2 px-4 py-2 bg-white/50 backdrop-blur-md border text-secondary font-label-sm rounded-full mb-8 shadow-sm font-semibold"
                    animate={{ borderColor: ['rgba(15,34,74,0.2)', 'rgba(15,34,74,0.6)', 'rgba(15,34,74,0.2)'], boxShadow: ['0 0 8px rgba(15,34,74,0.08)', '0 0 20px rgba(15,34,74,0.2)', '0 0 8px rgba(15,34,74,0.08)'] }}
                    transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
                  >
                    <span className="w-2 h-2 bg-primary rounded-full animate-pulse"></span>
                    About Our Practice
                  </motion.span>
                </ScrollReveal>
                <div>
                  <InkBleed
                    as="h1"
                    className="font-h1 font-extrabold text-4xl sm:text-5xl md:text-h1 text-primary leading-[1.05] tracking-tighter"
                  >
                    15 Years of Expertise
                  </InkBleed>
                  <InkBleed
                    as="span"
                    className="font-h1 font-black text-4xl sm:text-5xl md:text-h1 leading-[1.05] tracking-tighter mb-8 block text-transparent bg-clip-text bg-gradient-to-r from-primary via-[#0f224a] to-secondary"
                    delay={0.3}
                  >
                    in Luxury Dental Care
                  </InkBleed>
                </div>
                <div className="overflow-hidden">
                  <TextReveal
                    as="p"
                    className="font-body-lg font-normal text-base md:text-body-lg text-on-surface-variant mb-12 leading-relaxed"
                    type="words"
                    stagger={0.06}
                    duration={0.5}
                    delay={1.2}
                  >
                    Luxe Dental has stood at the crossroads of scientific innovations and personalized hospitality. We believe that your dental checkup shouldn&rsquo;t feel like a clinic chore&mdash;it should feel like a wellness retreat.
                  </TextReveal>
                </div>
              </div>
              <div className="flex justify-center lg:justify-end">
                <ScrollReveal variant="fade-right" duration={1}>
                  <div className="relative">
                    <motion.div
                      className="absolute -inset-4 bg-secondary-container/20 rounded-full blur-[80px]"
                      animate={{ scale: [1, 1.1, 1] }}
                      transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
                    />
                    <picture>
                      <source srcSet="/images/logo/light_theme/light_logo.avif" type="image/avif" />
                      <source srcSet="/images/logo/light_theme/light_logo.webp" type="image/webp" />
                      <img
                        src="/images/logo/light_theme/light_logo.png"
                        alt="Luxe Dental Logo"
                        className="relative w-64 h-auto object-contain"
                        loading="lazy"
                      />
                    </picture>
                  </div>
                </ScrollReveal>
              </div>
            </div>
          </div>
        </section>

        {/* Expertise Cards */}
        <section className="py-16 md:py-[120px] bg-surface relative overflow-hidden">
          <motion.div
            className="absolute inset-0 pointer-events-none"
            animate={{
              background: [
                'radial-gradient(circle at 30% 20%, rgba(15, 34, 74, 0.05) 0%, transparent 60%), radial-gradient(circle at 80% 80%, rgba(0, 237, 255, 0.06) 0%, transparent 60%)',
                'radial-gradient(circle at 70% 40%, rgba(15, 34, 74, 0.06) 0%, transparent 60%), radial-gradient(circle at 20% 70%, rgba(0, 237, 255, 0.04) 0%, transparent 60%)',
                'radial-gradient(circle at 40% 80%, rgba(15, 34, 74, 0.05) 0%, transparent 60%), radial-gradient(circle at 90% 30%, rgba(0, 237, 255, 0.06) 0%, transparent 60%)',
                'radial-gradient(circle at 30% 20%, rgba(15, 34, 74, 0.05) 0%, transparent 60%), radial-gradient(circle at 80% 80%, rgba(0, 237, 255, 0.06) 0%, transparent 60%)',
              ],
            }}
            transition={{ duration: 15, repeat: Infinity, ease: 'easeInOut' }}
          />
          <div className="max-w-7xl mx-auto px-[21px] sm:px-8 relative z-10">
            <StaggerContainer className="grid grid-cols-1 lg:grid-cols-3 gap-8" staggerDelay={0.12}>
              {expertise.map((item, i) => (
                <StaggerItem key={item.title} variant={i === 0 ? 'fade-left' : i === 2 ? 'fade-right' : 'fade-up'}>
                  <AnimatedBorder borderRadius={48} color="#00edff">
                    <motion.div
                      className="bg-gradient-to-br from-primary/[0.06] via-white to-secondary/[0.12] p-8 md:p-12 rounded-[3rem] border border-white/60 shadow-[0_8px_40px_rgba(15,34,74,0.04)] group h-full flex flex-col"
                      whileHover={{ y: -8, scale: 1.01, boxShadow: '0 25px 50px rgba(15,34,74,0.12), 0 0 0 1px rgba(0,237,255,0.15)' }}
                      transition={{ type: 'spring', stiffness: 200, damping: 15 }}
                    >
                      <motion.div
                        className="absolute top-0 right-0 w-48 h-48 bg-gradient-to-bl from-secondary/[0.06] to-transparent rounded-bl-full pointer-events-none"
                        animate={{ scale: [1, 1.1, 1] }}
                        transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
                      />
                      <motion.div
                        className="w-16 h-16 bg-gradient-to-br from-white to-secondary/[0.08] rounded-2xl flex items-center justify-center shadow-lg shadow-secondary/[0.08] mb-8 relative z-10"
                        whileHover={{ scale: 1.1 }}
                        transition={{ duration: 0.3 }}
                      >
                        <motion.span
                          className="material-symbols-outlined text-4xl text-secondary"
                          animate={{ rotate: [0, 10, 0] }}
                          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
                        >
                          {item.icon}
                        </motion.span>
                      </motion.div>
                      <InkBleed className="font-h3 text-2xl md:text-h3 text-primary mb-6 relative z-10">{item.title}</InkBleed>
                      <p className="text-on-surface-variant text-lg leading-relaxed relative z-10 flex-1">{item.desc}</p>
                    </motion.div>
                  </AnimatedBorder>
                </StaggerItem>
              ))}
            </StaggerContainer>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
