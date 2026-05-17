'use client';

import { useEffect } from 'react';
import Header from './components/Header';
import Footer from './components/Footer';

export default function Home() {
  useEffect(() => {
    // Intersection Observer for scroll animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: "0px 0px -50px 0px"
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
            }
        });
    }, observerOptions);

    document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

    return () => {
        observer.disconnect();
    };
  }, []);

  return (
    <>
      {/* Top Navigation Bar */}
      <Header />
      <main>
        {/* Hero Section */}
        <section className="relative min-h-screen flex items-center pt-32 pb-20 overflow-hidden bg-surface hero-gradient">
          <div className="max-w-7xl mx-auto px-8 w-full grid grid-cols-1 lg:grid-cols-12 gap-16 items-center z-10">
            <div className="lg:col-span-7 reveal active">
              <span className="inline-flex items-center gap-2 px-4 py-2 bg-white/50 backdrop-blur-md border border-white/50 text-secondary font-label-sm rounded-full mb-8 shadow-sm">
                <span className="w-2 h-2 bg-secondary-container rounded-full animate-pulse"></span>
                NEXT-GEN DENTAL CARE
              </span>
              <h1 className="font-h1 text-4xl sm:text-5xl md:text-h1 text-primary mb-8 leading-[1.05] tracking-tighter">
                Experience A Complete <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-[#0f224a] to-secondary">Smile Transformation</span>
              </h1>
              <p className="font-body-lg text-base md:text-body-lg text-on-surface-variant mb-12 max-w-xl leading-relaxed">
                Combining clinical expertise with the world's most advanced dental technology to provide a frictionless, luxury experience that puts your comfort first.
              </p>
              <div className="flex flex-col sm:flex-row flex-wrap gap-4 sm:gap-6">
                <button className="bg-secondary-container text-primary-container px-10 py-5 rounded-full font-button hover:bg-secondary hover:text-white transition-all shadow-xl shadow-secondary-container/30 hover:-translate-y-1">
                  Book Appointment
                </button>
                <button className="group bg-primary-container text-on-primary px-10 py-5 rounded-full font-button hover:bg-primary transition-all flex items-center gap-3">
                  <span className="material-symbols-outlined transition-transform group-hover:scale-125">play_circle</span>
                  View Results
                </button>
              </div>
              <div className="mt-16 flex flex-col sm:flex-row items-start sm:items-center gap-6 sm:gap-8">
                <div className="flex -space-x-4">
                  <img className="w-14 h-14 rounded-full border-4 border-white object-cover shadow-lg" data-alt="A portrait of a smiling young woman with perfectly white teeth" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAzEcQRSYAq7lSorJ-ZZbpXCfIFulPl6uqctJERqo43GEioYIxslF9UXprMF_A81EbnwkvLpKW1eIKeZ4NFS6qYLp2W2B0l5pXQgSTPebV906gSguFWciEm0nECxPJA5APy9XMlRnrFPbpdx8O1jh0lNWhcCr8FsKiOVD_-v8He2B6deSu6KxWTgk9FJvqK5EIkDHyGfrvc4s3QVvgY4CDg7yZ3MdDuZGBfTRKD4Oxx7y81LDEt8MRRSfarY9gX1556Es8CLC5TZb8" />
                  <img className="w-14 h-14 rounded-full border-4 border-white object-cover shadow-lg" data-alt="A professional headshot of a middle-aged man with a warm smile" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDAxnoSmDBOKGXAUDZZUPpfcI2ZKAp35JibpQOANkmWAYx7-mI9H0ly0UExkCH9EM7AU6HDnIHDNts50fcHywURAyfI2rVaTSITzNm7NojKQ2WViGUyuXBBpv29Ls40PHV61qNV-14oVXnT7on_LXNHboihTQ0nPWgLv6LCr-YNhpaY8hefe_HAsMResqRrAcxpMgX6qwdFssmhcmeAfygTY0kcE3ks2lHoH4tiSt-7BlpZ53DkiB4NjJLaGXvdhDNe3Ye9w2YuiNE" />
                  <img className="w-14 h-14 rounded-full border-4 border-white object-cover shadow-lg" data-alt="A close-up portrait of a woman showing off a radiant smile" src="https://lh3.googleusercontent.com/aida-public/AB6AXuB2t76kU4BHRKQN2qEvkx_lKTKKnDxuMlFAm-8rDnM7Tobp0W3UxOdJBEIrsns4WX0zx9qp-1IvIEOgpuLs06HZBK1zk8w8lwimNEKI67MeO7840yg0ADV0HDEX_E3REPi4AVqzU8L97sqAeHKfSTU32FzwSfXB9j5zXB1ugTSuAUF8279xe6SOKmVTh7dh3cMKqsWaB_qYl6gzoJqlMwKyYbVQj0DFIREDoKaWdWeUrPEhuoSS4QSGkw0U6bYbg9ksgXT96EJ8sHk" />
                </div>
                <div className="h-10 w-px bg-slate-200"></div>
                <p className="text-label-sm font-label-sm text-on-surface-variant">
                  <span className="text-primary font-bold text-lg block">2,500+</span>
                  Smiles Perfected
                </p>
              </div>
            </div>
            <div className="lg:col-span-5 relative reveal" style={{ transitionDelay: "0.3s" }}>
              <div className="absolute -top-20 -right-20 w-80 h-80 bg-secondary-container/30 rounded-full blur-[100px] animate-pulse"></div>
              <div className="absolute -bottom-20 -left-20 w-80 h-80 bg-primary-container/20 rounded-full blur-[100px]"></div>
              <div className="relative rounded-[2.5rem] overflow-hidden shadow-2xl group">
                <img className="w-full aspect-[4/5] object-cover transition-transform duration-700 group-hover:scale-105" alt="Asta Smile Poster 1" src="/images/posters/astaposter1.png" />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/40 to-transparent"></div>
                <div className="absolute bottom-8 left-8 right-8 glass-card p-8 rounded-3xl transform transition-all duration-500 hover:translate-y-[-4px]">
                  <div className="flex items-center gap-5">
                    <div className="bg-[#11edff]/20 p-4 rounded-2xl">
                      <span className="material-symbols-outlined text-[#11edff] text-3xl">verified</span>
                    </div>
                    <div>
                      <p className="text-primary font-bold text-xl">Advanced Imaging</p>
                      <p className="text-on-surface-variant font-medium">3D Intraoral Scanning</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
        {/* Why Choose Us / Bento Grid */}
        <section className="py-16 md:py-[120px] bg-white">
          <div className="max-w-7xl mx-auto px-8">
            <div className="text-center mb-24 reveal">
              <h2 className="font-h2 text-3xl sm:text-4xl md:text-h2 text-primary mb-6 iconic-accent inline-block">The Standard of Modern Dentistry</h2>
              <p className="font-body-md text-on-surface-variant max-w-2xl mx-auto text-lg mt-8">
                We’ve re-engineered the dental visit. No more anxiety—just precision, comfort, and results driven by industry-leading technology.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {/* Tech Focus */}
              <div className="md:col-span-2 bg-surface p-12 rounded-[3rem] border border-slate-100 hover-lift reveal group">
                <div className="flex flex-col md:flex-row gap-12 items-center">
                  <div className="w-full md:w-1/2">
                    <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center shadow-sm mb-8 group-hover:bg-secondary-container transition-colors duration-300">
                      <span className="material-symbols-outlined text-4xl text-secondary group-hover:text-primary" data-weight="fill">precision_manufacturing</span>
                    </div>
                    <h3 className="font-h3 text-2xl md:text-h3 text-primary mb-6">Next-Gen Technology</h3>
                    <p className="text-on-surface-variant mb-8 text-lg leading-relaxed">
                      From 3D digital impressions to AI-driven diagnostics, we use the world's most precise dental tools to ensure shorter visits.
                    </p>
                    <ul className="space-y-4">
                      <li className="flex items-center gap-4 text-primary font-semibold">
                        <span className="material-symbols-outlined text-secondary-container text-2xl bg-primary p-1 rounded-full">check</span>
                        Painless Laser Dentistry
                      </li>
                      <li className="flex items-center gap-4 text-primary font-semibold">
                        <span className="material-symbols-outlined text-secondary-container text-2xl bg-primary p-1 rounded-full">check</span>
                        No-Gag Digital Scans
                      </li>
                    </ul>
                  </div>
                  <div className="w-full md:w-1/2">
                    <div className="relative">
                      <div className="absolute inset-0 bg-secondary-container/20 blur-2xl rounded-full"></div>
                      <img className="relative rounded-3xl w-full shadow-2xl transition-transform duration-500 group-hover:scale-[1.02]" alt="Asta Smile Poster 2" src="/images/posters/asta%20%20poster2.png" />
                    </div>
                  </div>
                </div>
              </div>
              {/* Compassion */}
              <div className="bg-primary-container p-12 rounded-[3rem] text-white flex flex-col justify-between hover-lift reveal overflow-hidden relative group">
                <div className="absolute top-0 right-0 w-32 h-32 bg-secondary-container/10 rounded-bl-full group-hover:bg-secondary-container/20 transition-all duration-500"></div>
                <div>
                  <div className="w-16 h-16 bg-white/10 backdrop-blur-md rounded-2xl flex items-center justify-center mb-8 border border-white/10 group-hover:bg-white/20 transition-all">
                    <span className="material-symbols-outlined text-4xl text-secondary-container">spa</span>
                  </div>
                  <h3 className="font-h3 text-2xl md:text-h3 mb-6">Patient-First Comfort</h3>
                  <p className="text-on-primary-container leading-relaxed text-lg">
                    Our clinic is designed to feel like a premium spa. Enjoy noise-canceling headphones, warm towels, and a calming atmosphere.
                  </p>
                </div>
                <div className="mt-12 pt-10 border-t border-white/10">
                  <a className="flex items-center gap-3 text-secondary-container font-button text-lg group/link" href="#">
                    Learn More
                    <span className="material-symbols-outlined transform group-hover/link:translate-x-2 transition-transform">arrow_forward</span>
                  </a>
                </div>
              </div>
              {/* Accessibility */}
              <div className="bg-surface p-12 rounded-[3rem] border border-slate-100 hover-lift reveal group">
                <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center shadow-sm mb-8 group-hover:bg-secondary-container transition-all">
                  <span className="material-symbols-outlined text-4xl text-secondary group-hover:text-primary">calendar_today</span>
                </div>
                <h3 className="font-h3 text-2xl md:text-h3 text-primary mb-6">Seamless Booking</h3>
                <p className="text-on-surface-variant text-lg leading-relaxed">
                  Manage your appointments, dental records, and billing through our encrypted patient portal. Healthcare on your terms.
                </p>
              </div>
              {/* Excellence */}
              <div className="md:col-span-2 bg-surface-container/20 p-12 rounded-[3rem] flex flex-col md:flex-row gap-12 items-center hover-lift reveal group border border-slate-50">
                <div className="order-2 md:order-1 w-full md:w-1/2">
                  <div className="relative overflow-hidden rounded-[2rem] shadow-xl">
                    <img className="w-full transform transition-transform duration-700 group-hover:scale-110" alt="Asta Smile Poster 3" src="/images/posters/asta%20poster3.png" />
                  </div>
                </div>
                <div className="order-1 md:order-2 w-full md:w-1/2">
                  <h3 className="font-h3 text-2xl md:text-h3 text-primary mb-6 iconic-accent inline-block">Elite Specialists</h3>
                  <p className="text-on-surface-variant text-lg leading-relaxed mt-6">
                    Our team consists of top-tier practitioners with over 50 years of combined experience in cosmetic and restorative dentistry.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>
        {/* CTA Section */}
        <section className="py-16 md:py-[120px] bg-surface overflow-hidden">
          <div className="max-w-7xl mx-auto px-8">
            <div className="bg-[#0f224a] rounded-[2rem] md:rounded-[4rem] p-8 sm:p-16 md:p-28 relative overflow-hidden text-center reveal">
              <div className="absolute inset-0">
                <div className="absolute top-[-20%] right-[-10%] w-[600px] h-[600px] bg-secondary-container/20 rounded-full blur-[120px] animate-pulse"></div>
                <div className="absolute bottom-[-20%] left-[-10%] w-[600px] h-[600px] bg-secondary/10 rounded-full blur-[120px]"></div>
              </div>
              <div className="relative z-10 max-w-3xl mx-auto">
                <h2 className="font-h2 text-3xl sm:text-4xl md:text-h2 text-white mb-8">Ready for Your New Smile?</h2>
                <p className="text-on-primary-container font-body-lg mb-14 text-xl opacity-90">
                  Book your initial consultation today and see why we're the highest-rated dental practice in the region.
                </p>
                <div className="flex flex-col sm:flex-row justify-center gap-6">
                  <button className="bg-[#11edff] text-[#0f224a] px-12 py-6 rounded-full font-button text-lg hover:bg-white transition-all shadow-2xl shadow-cyan-500/30 hover:-translate-y-1 active:scale-95">
                    Book Your Visit
                  </button>
                  <button className="border-2 border-white/30 text-white px-12 py-6 rounded-full font-button text-lg hover:bg-white/10 hover:border-white transition-all backdrop-blur-sm">
                    View Our Services
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
      {/* Footer */}
      <Footer />
      {/* Booking Widget (Fixed) */}
      <div className="fixed bottom-10 right-10 z-50">
        <button className="bg-[#11edff] text-[#0f224a] p-5 rounded-full shadow-[0_10px_40px_rgba(17,237,255,0.4)] hover:scale-110 transition-transform active:scale-95 flex items-center gap-3 group">
          <span className="material-symbols-outlined font-bold group-hover:rotate-12 transition-transform">calendar_month</span>
          <span className="font-button pr-3 hidden sm:inline">Book Online</span>
        </button>
      </div>
    </>
  );
}
