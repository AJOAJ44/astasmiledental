'use client';

import Header from './components/Header';
import Footer from './components/Footer';
import ScrollReveal, { StaggerContainer, StaggerItem, Parallax } from './components/ScrollReveal';
import { ImageComparison } from './components/imageconvertor/ImageComparison';
import { motion } from 'framer-motion';
import TextReveal from './components/TextReveal';
import InkBleed from './components/InkBleed';
import MarqueeTicker from './components/MarqueeTicker';
import Counter from './components/Counter';
import ShuffleWords from './components/ShuffleWords';
import { AnimatedBorder } from '@/components/ui/animated-border';

export default function Home() {
  return (
    <>
      <Header />
      <main>
        {/* Hero Section */}
        <section className="relative min-h-screen flex items-center pt-32 pb-20 overflow-hidden bg-surface">
          <motion.div
            className="absolute inset-0"
            animate={{
              background: [
                'radial-gradient(circle at 20% 20%, rgba(0, 237, 255, 0.15) 0%, transparent 50%), radial-gradient(circle at 80% 80%, rgba(15, 34, 74, 0.1) 0%, transparent 50%), radial-gradient(circle at 50% 50%, rgba(0, 237, 255, 0.05) 0%, transparent 70%)',
                'radial-gradient(circle at 70% 30%, rgba(0, 237, 255, 0.12) 0%, transparent 50%), radial-gradient(circle at 10% 70%, rgba(15, 34, 74, 0.12) 0%, transparent 50%), radial-gradient(circle at 50% 50%, rgba(0, 237, 255, 0.08) 0%, transparent 70%)',
                'radial-gradient(circle at 40% 80%, rgba(0, 237, 255, 0.15) 0%, transparent 50%), radial-gradient(circle at 90% 20%, rgba(15, 34, 74, 0.1) 0%, transparent 50%), radial-gradient(circle at 60% 50%, rgba(0, 237, 255, 0.05) 0%, transparent 70%)',
                'radial-gradient(circle at 80% 60%, rgba(0, 237, 255, 0.12) 0%, transparent 50%), radial-gradient(circle at 30% 30%, rgba(15, 34, 74, 0.12) 0%, transparent 50%), radial-gradient(circle at 50% 50%, rgba(0, 237, 255, 0.08) 0%, transparent 70%)',
                'radial-gradient(circle at 20% 20%, rgba(0, 237, 255, 0.15) 0%, transparent 50%), radial-gradient(circle at 80% 80%, rgba(15, 34, 74, 0.1) 0%, transparent 50%), radial-gradient(circle at 50% 50%, rgba(0, 237, 255, 0.05) 0%, transparent 70%)',
              ],
            }}
            transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
          />
          <div className="max-w-7xl mx-auto px-[21px] sm:px-8 w-full grid grid-cols-1 lg:grid-cols-12 gap-16 items-center z-10">
            <div className="lg:col-span-7">
              <ScrollReveal variant="fade-up" duration={0.8}>
                <motion.span
                  className="inline-flex items-center gap-2 px-4 py-2 bg-white/50 backdrop-blur-md border text-secondary font-label-sm rounded-full mb-8 shadow-sm font-semibold"
                  animate={{ borderColor: ['rgba(15,34,74,0.2)', 'rgba(15,34,74,0.6)', 'rgba(15,34,74,0.2)'], boxShadow: ['0 0 8px rgba(15,34,74,0.08)', '0 0 20px rgba(15,34,74,0.2)', '0 0 8px rgba(15,34,74,0.08)'] }}
                  transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
                >
                  <span className="w-2 h-2 bg-primary rounded-full animate-pulse"></span>
                  Dubai's best Hollywood Smile &amp; Veneers Clinic
                </motion.span>
              </ScrollReveal>
              <div>
                <InkBleed
                  as="h1"
                   className="font-h1 font-extrabold text-4xl sm:text-5xl md:text-h1 text-primary leading-[1.05] tracking-tighter"
                  delay={0}
                >
                  Hollywood Smile Transformation in Dubai
                </InkBleed>
                <InkBleed
                  as="span"
                  className="font-h1 font-black text-4xl sm:text-5xl md:text-h1 leading-[1.05] tracking-tighter mb-8 block text-transparent bg-clip-text bg-gradient-to-r from-primary via-[#0f224a] to-secondary"
                  delay={0.1}
                >
                  Over <Counter from={5000} to={42000} duration={2} /> Treatments by Dr. Alaeddin Samir
                </InkBleed>
              </div>
              <div className="overflow-hidden lg:mb-[10px]">
                <TextReveal
                  as="p"
                  className="font-body-lg font-medium text-base md:text-body-lg text-on-surface-variant mb-12 max-w-xl leading-relaxed"
                  type="words"
                  stagger={0.06}
                  duration={0.5}
                  delay={0.4}
                >
                  Located in the heart of Barsha, Dubai, Dr. Alaeddin Samir delivers world-class cosmetic and general dentistry. From Hollywood Smiles to dental implants, teeth whitening, and emergency care — we bring confidence back to your smile.
                </TextReveal>
              </div>
              <ScrollReveal variant="fade-up" delay={0.2} duration={0.6}>
                <div className="flex flex-col sm:flex-row flex-wrap gap-4 sm:gap-6">
                  <motion.a
                    href="/booking"
                    className="bg-secondary-container text-primary-container px-10 py-5 rounded-full font-button hover:bg-secondary hover:text-white transition-all shadow-xl shadow-secondary-container/30 inline-block"
                    whileHover={{ scale: 1.04, y: -4 }}
                    whileTap={{ scale: 0.97 }}
                  >
                    Book Appointment
                  </motion.a>
                  <motion.button
                    onClick={() => document.getElementById('results')?.scrollIntoView({ behavior: 'smooth' })}
                    className="group bg-primary-container text-on-primary px-10 py-5 rounded-full font-button hover:bg-primary transition-all flex items-center gap-3"
                    whileHover={{ scale: 1.04, x: 4 }}
                    whileTap={{ scale: 0.97 }}
                  >
                    <motion.span
                      className="material-symbols-outlined"
                      whileHover={{ scale: 1.25, rotate: 10 }}
                    >
                      play_circle
                    </motion.span>
                    View Results
                  </motion.button>
                </div>
              </ScrollReveal>

            </div>
            <div className="lg:col-span-5 relative">
              <ScrollReveal variant="scale-up" delay={0.1} duration={0.8}>
                <div className="absolute -top-20 -right-20 w-80 h-80 bg-secondary-container/30 rounded-full blur-[100px] animate-pulse"></div>
                <motion.div
                  className="absolute -bottom-20 -left-20 w-80 h-80 bg-primary-container/20 rounded-full blur-[100px]"
                  animate={{ scale: [1, 1.2, 1], opacity: [0.2, 0.3, 0.2] }}
                  transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
                />
                <div className="relative rounded-[2.5rem] overflow-hidden shadow-2xl group mt-[10px] mx-auto max-w-md lg:max-w-lg">
                  <Parallax speed={0.3}>
                    <picture>
                      <source media="(min-width: 1536px)" srcSet="/images/Dp/bigscreen.avif" type="image/avif" />
                      <source media="(min-width: 1536px)" srcSet="/images/Dp/bigscreen.webp" type="image/webp" />
                      <source media="(min-width: 1536px)" srcSet="/images/Dp/bigscreen.jpeg" />
                      <source media="(min-width: 768px)" srcSet="/images/Dp/laptop.avif" type="image/avif" />
                      <source media="(min-width: 768px)" srcSet="/images/Dp/laptop.webp" type="image/webp" />
                      <source media="(min-width: 768px)" srcSet="/images/Dp/laptop.jpg" />
                      <source srcSet="/images/Dp/laptop.avif" type="image/avif" />
                      <source srcSet="/images/Dp/laptop.webp" type="image/webp" />
                      <motion.img
                        className="w-full aspect-[1/1] sm:aspect-[3/4] lg:aspect-[4/5] object-cover max-h-[60vh] sm:max-h-[70vh]"
                        alt="Asta Smile Clinic"
                        src="/images/Dp/laptop.jpg"
                        fetchPriority="high"
                        loading="eager"
                        decoding="async"
                      />
                    </picture>
                  </Parallax>
                  <div className="absolute inset-0 bg-gradient-to-t from-primary/40 to-transparent pointer-events-none"></div>
                  <motion.div
                    className="absolute bottom-8 left-8 right-8 glass-card p-4 rounded-3xl"
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.8, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                    whileHover={{ y: -6, transition: { duration: 0.3 } }}
                  >
                    <div className="flex items-center gap-5">
                      <div>
                        <p className="text-primary font-black text-xl">Dr. ALAEDDIN SAMIR</p>
                        <p className="text-primary font-medium text-xs whitespace-nowrap">Consultant Prosthodontist &amp; Cosmetic Smile Design Specialist</p>
                      </div>
                    </div>
                  </motion.div>
                </div>
              </ScrollReveal>
            </div>
          </div>
        </section>

        <div style={{ contentVisibility: 'auto' }}>
          <MarqueeTicker />
        </div>

        {/* Before & After Slider */}
        <section id="results" className="py-16 md:py-[120px] bg-surface relative overflow-hidden" style={{ contentVisibility: 'auto' }}>
          <motion.div
            className="absolute inset-0 pointer-events-none"
            animate={{
              background: [
                'radial-gradient(circle at 70% 30%, rgba(0, 237, 255, 0.08) 0%, transparent 50%), radial-gradient(circle at 20% 80%, rgba(15, 34, 74, 0.04) 0%, transparent 50%)',
                'radial-gradient(circle at 30% 60%, rgba(0, 237, 255, 0.06) 0%, transparent 50%), radial-gradient(circle at 80% 20%, rgba(15, 34, 74, 0.05) 0%, transparent 50%)',
                'radial-gradient(circle at 70% 30%, rgba(0, 237, 255, 0.08) 0%, transparent 50%), radial-gradient(circle at 20% 80%, rgba(15, 34, 74, 0.04) 0%, transparent 50%)',
              ],
            }}
            transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
          />
          <div className="max-w-7xl mx-auto px-[21px] sm:px-8 relative z-10">
            <h2 className="font-h2 text-3xl md:text-h2 text-primary text-center mb-12">See the Transformation</h2>
            <ImageComparison
              beforeImage="/images/sample/before.png"
              afterImage="/images/sample/after.png"
              altBefore="Before"
              altAfter="After"
            />
          </div>
        </section>

        {/* Why Choose Us / Bento Grid */}
        <section className="py-16 md:py-[120px] bg-surface relative overflow-hidden" style={{ contentVisibility: 'auto' }}>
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
            <div className="text-center mb-12 md:mb-24">
              <InkBleed
                as="h2"
                className="font-h2 font-black text-3xl sm:text-4xl md:text-h2 text-primary mb-6 iconic-accent inline-block"
              >
                The Standard of Modern Dentistry
              </InkBleed>
              <div className="overflow-hidden">
                <TextReveal
                  as="p"
                  className="font-body-md text-on-surface-variant max-w-2xl mx-auto text-lg mt-8"
                  type="words"
                  stagger={0.06}
                  duration={0.5}
                  delay={0.4}
                >
                  We&rsquo;ve re-engineered the dental visit. No more anxiety&mdash;just precision, comfort, and results driven by industry-leading technology.
                </TextReveal>
              </div>
            </div>
            <StaggerContainer className="grid grid-cols-1 lg:grid-cols-3 gap-8" staggerDelay={0.12}>
              {/* Tech Focus */}
              <StaggerItem className="lg:col-span-2" variant="fade-left">
                <AnimatedBorder borderRadius={48} color="#00edff">
                  <motion.div
                    className="bg-gradient-to-br from-primary/[0.06] via-white to-secondary/[0.12] p-8 md:p-12 rounded-[3rem] border border-white/60 shadow-[0_8px_40px_rgba(15,34,74,0.04)] group cursor-pointer overflow-hidden"
                    whileHover={{ y: -8, scale: 1.01, boxShadow: '0 25px 50px rgba(15,34,74,0.12), 0 0 0 1px rgba(0,237,255,0.15)' }}
                    transition={{ type: 'spring', stiffness: 200, damping: 15 }}
                  >
                    <motion.div
                      className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-bl from-secondary/[0.06] to-transparent rounded-bl-full pointer-events-none"
                      animate={{ scale: [1, 1.1, 1] }}
                      transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
                    />
                    <div className="flex flex-col lg:flex-row gap-8 lg:gap-12 items-center relative z-10">
                      <div className="w-full lg:w-1/2">
                        <motion.div
                          className="w-16 h-16 bg-gradient-to-br from-white to-secondary/[0.08] rounded-2xl flex items-center justify-center shadow-lg shadow-secondary/[0.08] mb-8"
                          whileHover={{ scale: 1.1 }}
                          transition={{ duration: 0.3 }}
                        >
                          <motion.span
                            className="material-symbols-outlined text-4xl text-secondary"
                            animate={{ rotate: [0, 45, 0], x: [0, 2, -2, 2, 0] }}
                            transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
                          >
                            precision_manufacturing
                          </motion.span>
                        </motion.div>
                        <InkBleed className="font-h3 text-2xl md:text-h3 text-primary mb-6">Next-Gen Technology</InkBleed>
                        <p className="text-on-surface-variant mb-8 text-lg leading-relaxed">
                          From 3D digital impressions to AI-driven diagnostics, we use the world&rsquo;s most precise dental tools to ensure shorter visits.
                        </p>
                        <StaggerContainer className="space-y-4" staggerDelay={0.1}>
                          {['Painless Laser Dentistry', 'No-Gag Digital Scans'].map((item) => (
                            <StaggerItem key={item} variant="fade-left">
                              <li className="flex items-center gap-4 text-primary font-semibold">
                                <motion.span
                                  className="material-symbols-outlined text-secondary-container text-2xl bg-primary p-1 rounded-full"
                                  whileHover={{ scale: 1.2, rotate: 10 }}
                                >
                                  check
                                </motion.span>
                                {item}
                              </li>
                            </StaggerItem>
                          ))}
                        </StaggerContainer>
                      </div>
                      <div className="w-full lg:w-1/2">
                        <div className="relative">
                          <motion.div
                            className="absolute inset-0 bg-secondary-container/20 blur-2xl rounded-full"
                            animate={{ scale: [1, 1.1, 1] }}
                            transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                          />
                          <Parallax speed={0.2}>
                            <picture>
                              <source srcSet="/images/posters/astaposter1.avif" type="image/avif" />
                              <source srcSet="/images/posters/astaposter1.webp" type="image/webp" />
                              <motion.img
                                className="relative rounded-3xl w-full shadow-2xl"
                                whileHover={{ scale: 1.03 }}
                                transition={{ duration: 0.5 }}
                                alt="Asta Smile Poster 2"
                          src="/images/posters/astaposter1.png"
                                loading="lazy"
                                decoding="async"
                              />
                            </picture>
                          </Parallax>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                </AnimatedBorder>
              </StaggerItem>

              {/* Compassion */}
              <StaggerItem variant="fade-right">
                <AnimatedBorder borderRadius={48} color="#00edff">
                  <motion.div
                    className="bg-primary-container p-8 md:p-12 rounded-[3rem] text-white flex flex-col justify-between overflow-hidden relative group"
                    whileHover={{ y: -6 }}
                    transition={{ type: 'spring', stiffness: 200, damping: 15 }}
                  >
                    <motion.div
                      className="absolute top-0 right-0 w-32 h-32 bg-secondary-container/10 rounded-bl-full"
                      whileHover={{ scale: 1.5, backgroundColor: 'rgba(17,237,255,0.2)' }}
                      transition={{ duration: 0.5 }}
                    />
                    <div>
                      <motion.div
                        className="w-16 h-16 bg-white/10 backdrop-blur-md rounded-2xl flex items-center justify-center mb-8 border border-white/10"
                        whileHover={{ scale: 1.1, backgroundColor: 'rgba(255,255,255,0.2)' }}
                      >
                        <span className="material-symbols-outlined text-4xl text-secondary-container">spa</span>
                      </motion.div>
                      <InkBleed className="font-h3 text-2xl md:text-h3 mb-6">Patient-First Comfort</InkBleed>
                      <p className="text-on-primary-container leading-relaxed text-lg">
                        Our clinic is designed to feel like a premium spa. Enjoy noise-canceling headphones, warm towels, and a calming atmosphere.
                      </p>
                    </div>
                    <div className="mt-12 pt-10 border-t border-white/10">
                      <motion.a
                        className="flex items-center gap-3 text-secondary-container font-button text-lg"
                        href="#"
                        whileHover={{ x: 8 }}
                        transition={{ type: 'spring', stiffness: 200 }}
                      >
                        Learn More
                        <motion.span
                          className="material-symbols-outlined"
                          whileHover={{ x: 4 }}
                        >
                          arrow_forward
                        </motion.span>
                      </motion.a>
                    </div>
                  </motion.div>
                </AnimatedBorder>
              </StaggerItem>

              {/* Accessibility */}
              <StaggerItem variant="fade-left">
                <AnimatedBorder borderRadius={48} color="#00edff">
                  <motion.div
                    className="bg-primary-container p-8 md:p-12 rounded-[3rem] border border-white/60 shadow-[0_8px_40px_rgba(15,34,74,0.04)] group cursor-pointer"
                    whileHover={{ y: -8, scale: 1.01, boxShadow: '0 25px 50px rgba(15,34,74,0.12), 0 0 0 1px rgba(0,237,255,0.15)' }}
                    transition={{ type: 'spring', stiffness: 200, damping: 15 }}
                  >
                    <motion.div
                      className="absolute top-0 right-0 w-48 h-48 bg-gradient-to-bl from-secondary/[0.06] to-transparent rounded-bl-full pointer-events-none"
                      animate={{ scale: [1, 1.1, 1] }}
                      transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
                    />
                    <motion.div
                      className="w-16 h-16 bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl flex items-center justify-center shadow-lg mb-8 relative z-10"
                      whileHover={{ scale: 1.1 }}
                      transition={{ duration: 0.3 }}
                    >
                      <motion.span
                        className="material-symbols-outlined text-4xl text-secondary"
                        whileHover={{ rotate: 15 }}
                      >
                        calendar_today
                      </motion.span>
                    </motion.div>
                    <InkBleed className="font-h3 text-2xl md:text-h3 text-white mb-6 relative z-10">Seamless Booking</InkBleed>
                    <p className="text-white/80 text-lg leading-relaxed relative z-10">
                      Manage your appointments, dental records, and billing through our encrypted patient portal. Healthcare on your terms.
                    </p>
                  </motion.div>
                </AnimatedBorder>
              </StaggerItem>

              {/* Excellence */}
              <StaggerItem className="lg:col-span-2" variant="fade-right">
                <AnimatedBorder borderRadius={48} color="#00edff">
                  <motion.div
                    className="bg-gradient-to-br from-primary/[0.07] via-surface-container/20 to-secondary/[0.12] p-8 md:p-12 rounded-[3rem] flex flex-col lg:flex-row gap-8 lg:gap-12 items-center group border border-white/60 shadow-[0_8px_40px_rgba(15,34,74,0.04)] cursor-pointer overflow-hidden"
                    whileHover={{ y: -8, scale: 1.005, boxShadow: '0 25px 50px rgba(15,34,74,0.12), 0 0 0 1px rgba(0,237,255,0.15)' }}
                    transition={{ type: 'spring', stiffness: 200, damping: 15 }}
                  >
                    <motion.div
                      className="absolute top-0 left-0 w-64 h-64 bg-gradient-to-br from-secondary/[0.06] to-transparent rounded-br-full pointer-events-none"
                      animate={{ scale: [1, 1.1, 1] }}
                      transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
                    />
                    <div className="order-2 lg:order-1 w-full lg:w-1/2 relative z-10">
                      <div className="relative overflow-hidden rounded-[2rem] shadow-xl">
                        <Parallax speed={0.25}>
                          <picture>
                            <source srcSet="/images/posters/asta%20%20poster2.avif" type="image/avif" />
                            <source srcSet="/images/posters/asta%20%20poster2.webp" type="image/webp" />
                            <motion.img
                              className="w-full scale-110"
                              alt="Asta Smile Poster 3"
                              src="/images/posters/asta%20%20poster2.png"
                              loading="lazy"
                              decoding="async"
                            />
                          </picture>
                        </Parallax>
                      </div>
                    </div>
                    <div className="order-1 lg:order-2 w-full lg:w-1/2">
                      <InkBleed className="font-h3 text-2xl md:text-h3 text-primary mb-6 iconic-accent inline-block">
                        Preventive Care
                      </InkBleed>
                      <p className="text-on-surface-variant text-lg leading-relaxed mt-6">
                        Routine cleanings, check-ups, and education to keep your teeth healthy for a lifetime.
                      </p>
                    </div>
                  </motion.div>
                </AnimatedBorder>
              </StaggerItem>
            </StaggerContainer>
          </div>
        </section>

        {/* CTA Section */}
        <section id="book-appointment" className="py-16 md:py-[120px] bg-surface relative overflow-hidden" style={{ contentVisibility: 'auto' }}>
          <motion.div
            className="absolute inset-0 pointer-events-none"
            animate={{
              background: [
                'radial-gradient(circle at 50% 50%, rgba(0, 237, 255, 0.07) 0%, transparent 60%), radial-gradient(circle at 80% 20%, rgba(15, 34, 74, 0.04) 0%, transparent 50%)',
                'radial-gradient(circle at 50% 50%, rgba(0, 237, 255, 0.05) 0%, transparent 60%), radial-gradient(circle at 20% 80%, rgba(15, 34, 74, 0.05) 0%, transparent 50%)',
                'radial-gradient(circle at 50% 50%, rgba(0, 237, 255, 0.07) 0%, transparent 60%), radial-gradient(circle at 80% 20%, rgba(15, 34, 74, 0.04) 0%, transparent 50%)',
              ],
            }}
            transition={{ duration: 13, repeat: Infinity, ease: 'easeInOut' }}
          />
          <div className="max-w-7xl mx-auto px-[21px] sm:px-8 relative z-10">
            <ScrollReveal variant="scale-up" duration={1}>
              <motion.div
                className="bg-[#0f224a] rounded-[2rem] md:rounded-[4rem] p-8 sm:p-16 md:p-28 relative overflow-hidden text-center"
                whileHover={{ scale: 1.005 }}
                transition={{ duration: 0.4 }}
              >
                <div className="absolute inset-0">
                  <motion.div
                    className="absolute top-[-20%] right-[-10%] w-[600px] h-[600px] bg-secondary-container/20 rounded-full blur-[120px]"
                    animate={{ scale: [1, 1.15, 1], opacity: [0.2, 0.3, 0.2] }}
                    transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
                  />
                  <motion.div
                    className="absolute bottom-[-20%] left-[-10%] w-[600px] h-[600px] bg-secondary/10 rounded-full blur-[120px]"
                    animate={{ scale: [1, 1.1, 1], opacity: [0.1, 0.2, 0.1] }}
                    transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
                  />
                </div>
                <div className="relative z-10 max-w-3xl mx-auto">
                  <InkBleed
                    as="h2"
                    className="font-h2 text-3xl sm:text-4xl md:text-h2 text-white mb-8"
                  >
                    Ready for Your New Smile?
                  </InkBleed>
                  <ScrollReveal variant="fade-up" delay={0.25}>
                    <p className="text-on-primary-container font-body-lg mb-14 text-xl opacity-90">
                      Book your initial consultation today and see why we&rsquo;re the highest-rated dental practice in the region.
                    </p>
                  </ScrollReveal>
                  <ScrollReveal variant="fade-up" delay={0.4}>
                    <div className="flex flex-col sm:flex-row justify-center gap-6">
                      <motion.a
                        href="/booking"
                        className="bg-[#11edff] text-[#0f224a] px-12 py-6 rounded-full font-button text-lg hover:bg-white transition-all shadow-2xl shadow-cyan-500/30 whitespace-nowrap inline-block"
                        whileHover={{ scale: 1.05, y: -4 }}
                        whileTap={{ scale: 0.95 }}
                      >
                        Book Your Visit
                      </motion.a>
                      <motion.a
                        href="/services"
                        className="border-2 border-white/30 text-white px-12 py-6 rounded-full font-button text-lg hover:bg-white/10 hover:border-white transition-all backdrop-blur-sm whitespace-nowrap inline-block"
                        whileHover={{ scale: 1.05, y: -4 }}
                        whileTap={{ scale: 0.95 }}
                      >
                        View Our Services
                      </motion.a>
                    </div>
                  </ScrollReveal>
                </div>
              </motion.div>
            </ScrollReveal>
          </div>
        </section>

        {/* Instagram Video Section */}
        <section className="py-16 md:py-[120px] bg-surface relative overflow-hidden" style={{ contentVisibility: 'auto' }}>
          <motion.div
            className="absolute inset-0 pointer-events-none"
            animate={{
              background: [
                'radial-gradient(circle at 20% 30%, rgba(0, 237, 255, 0.06) 0%, transparent 50%), radial-gradient(circle at 80% 70%, rgba(15, 34, 74, 0.03) 0%, transparent 50%)',
                'radial-gradient(circle at 60% 20%, rgba(0, 237, 255, 0.04) 0%, transparent 50%), radial-gradient(circle at 30% 80%, rgba(15, 34, 74, 0.04) 0%, transparent 50%)',
                'radial-gradient(circle at 20% 30%, rgba(0, 237, 255, 0.06) 0%, transparent 50%), radial-gradient(circle at 80% 70%, rgba(15, 34, 74, 0.03) 0%, transparent 50%)',
              ],
            }}
            transition={{ duration: 14, repeat: Infinity, ease: 'easeInOut' }}
          />
          <div className="max-w-7xl mx-auto px-[21px] sm:px-6 lg:px-8 relative z-10">
            <div className="text-center mb-10">
              <ScrollReveal variant="fade-up" duration={0.8}>
                <motion.span
                  className="inline-flex items-center gap-2 px-3 py-1.5 sm:px-4 sm:py-2 bg-secondary-container/20 backdrop-blur-md border border-secondary-container/30 text-secondary font-label-sm rounded-full mb-4 text-sm sm:text-base"
                  animate={{ borderColor: ['rgba(17,237,255,0.3)', 'rgba(17,237,255,0.5)', 'rgba(17,237,255,0.3)'] }}
                  transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
                >
                  <span className="w-2 h-2 bg-secondary-container rounded-full animate-pulse"></span>
                  OUR LATEST VIDEO
                </motion.span>
              </ScrollReveal>
              <InkBleed
                as="h2"
                className="font-h2 text-2xl sm:text-3xl md:text-h2 text-primary"
              >
                Transformation Stories
              </InkBleed>
            </div>
            <ScrollReveal variant="scale-up" duration={0.8}>
              <motion.div
                className="relative rounded-2xl sm:rounded-3xl overflow-hidden shadow-xl sm:shadow-2xl max-w-lg sm:max-w-xl md:max-w-2xl mx-auto"
                whileHover={{ scale: 1.01, boxShadow: '0 30px 60px rgba(15, 34, 74, 0.15)' }}
                transition={{ duration: 0.4 }}
              >
                <iframe
                  src="https://www.instagram.com/p/DWjgcWqDONh/embed"
                  className="w-full min-h-[680px]"
                  frameBorder="0"
                  scrolling="no"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                ></iframe>
              </motion.div>
            </ScrollReveal>
          </div>
        </section>
      </main>
      <Footer />

      {/* Floating Contact Bar (Fixed) */}
      <motion.div
        className="fixed bottom-10 right-10 z-50 flex flex-col items-center gap-3"
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 1.5, type: 'spring', stiffness: 200, damping: 15 }}
      >
        <a
          href="tel:+97145782965"
          className="bg-primary-container p-3 rounded-full shadow-[0_10px_40px_rgba(15,34,74,0.3)] flex items-center justify-center hover:scale-110 transition-transform"
        >
          <svg viewBox="0 0 24 24" className="w-6 h-6 fill-white"><path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z"/></svg>
        </a>
        <a
          href="https://maps.google.com/?q=Barsha+Dubai"
          target="_blank"
          rel="noopener noreferrer"
          className="bg-primary-container p-3 rounded-full shadow-[0_10px_40px_rgba(15,34,74,0.3)] flex items-center justify-center hover:scale-110 transition-transform"
        >
          <svg viewBox="0 0 24 24" className="w-6 h-6 fill-white"><path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/></svg>
        </a>
        <motion.a
          href="https://wa.me/97145782965"
          target="_blank"
          rel="noopener noreferrer"
          className="bg-[#25D366] p-4 rounded-full shadow-[0_10px_40px_rgba(37,211,102,0.4)] flex items-center justify-center"
          whileHover={{ scale: 1.1, boxShadow: '0 15px 50px rgba(37,211,102,0.5)' }}
          whileTap={{ scale: 0.95 }}
          animate={{ boxShadow: ['0 10px 40px rgba(37,211,102,0.4)', '0 10px 60px rgba(37,211,102,0.6)', '0 10px 40px rgba(37,211,102,0.4)'] }}
          transition={{ boxShadow: { duration: 2, repeat: Infinity, ease: 'easeInOut' } }}
        >
          <svg viewBox="0 0 24 24" className="w-7 h-7 fill-white">
            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
          </svg>
        </motion.a>
      </motion.div>

      {/* Booking Widget (Fixed) */}
      <motion.div
        className="fixed bottom-10 right-28 z-50 hidden lg:flex"
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 1.8, type: 'spring', stiffness: 200, damping: 15 }}
      >
        <motion.button
          className="bg-[#11edff] text-[#0f224a] p-5 rounded-full shadow-[0_10px_40px_rgba(17,237,255,0.4)] flex items-center gap-3 group"
          whileHover={{ scale: 1.1, boxShadow: '0 15px 50px rgba(17,237,255,0.5)' }}
          whileTap={{ scale: 0.95 }}
          animate={{ boxShadow: ['0 10px 40px rgba(17,237,255,0.4)', '0 10px 60px rgba(17,237,255,0.6)', '0 10px 40px rgba(17,237,255,0.4)'] }}
          transition={{ boxShadow: { duration: 2, repeat: Infinity, ease: 'easeInOut' } }}
        >
          <motion.span
            className="material-symbols-outlined font-bold"
            whileHover={{ rotate: 15 }}
          >
            calendar_month
          </motion.span>
          <span className="font-button pr-3 hidden sm:inline">Book Online</span>
        </motion.button>
      </motion.div>
    </>
  );
}
