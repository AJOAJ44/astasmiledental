import React from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';

export default function ServicesPage() {
  return (
    <>
      <Header />


      <main className="pt-[120px]">
        {/* Hero Section */}
        <header className="max-w-7xl mx-auto px-6 md:px-8 py-16 md:py-[120px] text-center">
          <span className="text-secondary font-label-sm tracking-widest uppercase mb-4 block">World-Class Dental Solutions</span>
          <h1 className="font-h1 text-4xl sm:text-5xl md:text-h1 text-primary mb-6">Expert Care for a Radiant Smile</h1>
          <p className="font-body-lg text-body-lg text-on-surface-variant max-w-2xl mx-auto">
            Combining high-tech precision with personalized compassion to provide the ultimate dental experience in a modern, spa-like environment.
          </p>
        </header>

        {/* Services Bento Grid */}
        <section className="max-w-7xl mx-auto px-6 md:px-8 pb-16 md:pb-[120px]">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
            {/* General Dentistry - Large Card */}
            <div className="md:col-span-8 group relative bg-surface-container-lowest rounded-xl border border-outline-variant/30 overflow-hidden shadow-[0_30px_40px_rgba(15,34,74,0.04)] hover:-translate-y-2 transition-all duration-300">
              <div className="absolute inset-0 z-0">
                <img className="w-full h-full object-cover opacity-15" alt="General Dentistry" src="https://lh3.googleusercontent.com/aida-public/AB6AXuD-15ePzFt0mrLQqE2v6qD6bwzY7Rwp2-pulono-LS3fU8d9EhhdSrCYFdWmTix8Y2kcIqhehybz6v7O_itbvhTOz29nJleraZptw4SGzSkOQ2crrfouXIoVREqayDS2tLlE8gyBTSUwoowkaLVHTf6qPMWuow1xkrTb-eFcdUyqgHAcX9X5w-vMVWVWFdgRdoPzf4LTvdHF_9r-ny5k_CFtNPzRPuT5UDfviF1ntUL7kJ2kreMAiOfpecUBYe5FbaJFipkIqveb1A"/>
              </div>
              <div className="relative z-10 p-12 flex flex-col h-full justify-between border-t-4 border-transparent group-hover:border-secondary transition-all">
                <div>
                  <span className="material-symbols-outlined text-secondary text-4xl mb-6">dentistry</span>
                  <h3 className="font-h2 text-h2 text-primary mb-4">General Dentistry</h3>
                  <p className="font-body-md text-on-surface-variant max-w-lg mb-8">
                    Comprehensive oral health maintenance, from routine cleanings to preventative screenings using AI-assisted diagnostic tools for unmatched accuracy.
                  </p>
                </div>
                <a className="flex items-center text-secondary font-button group-hover:gap-2 transition-all" href="#">
                  Learn More <span className="material-symbols-outlined ml-2">arrow_forward</span>
                </a>
              </div>
            </div>

            {/* Cosmetic Surgery - Tall Card */}
            <div className="md:col-span-4 group bg-surface-container-lowest rounded-xl border border-outline-variant/30 overflow-hidden shadow-[0_30px_40px_rgba(15,34,74,0.04)] hover:-translate-y-2 transition-all duration-300">
              <div className="h-64 overflow-hidden">
                <img className="w-full h-full object-cover" alt="Cosmetic Surgery" src="https://lh3.googleusercontent.com/aida-public/AB6AXuB_V4g01rY5EPVlZ_txwuSYekLn1zmjvFMDwpF5rJbB6Wxwj4tDKaB0DZRLtp6r28PnCF4JhCjl78Zp1akFhbDTQ0M8f9GFmM3KWcsCsPJg4ysvlGhmVqBnryAzpW-JUlPOAzn84YwrIThnwhpp8clm5S9NrFf0PMWTa02kyjUK5AbGCp4y6ZujBXoM0UepCh-Lqi1ig7UnwBeHcO6CVRoNKqFNU7ihcuDhBeWOiX0jjvLRsg5Iayk1j7e9pLjdjCDnpsmuqMkqi-w"/>
              </div>
              <div className="p-8 border-t-4 border-transparent group-hover:border-secondary transition-all">
                <span className="material-symbols-outlined text-secondary text-3xl mb-4">face</span>
                <h3 className="font-h3 text-h3 text-primary mb-3">Cosmetic Surgery</h3>
                <p className="font-body-md text-on-surface-variant mb-6">
                  Transform your appearance with veneers, whitening, and gum contouring procedures.
                </p>
                <a className="flex items-center text-secondary font-button group-hover:gap-2 transition-all" href="#">
                  Learn More <span className="material-symbols-outlined ml-2">arrow_forward</span>
                </a>
              </div>
            </div>

            {/* Orthodontics - Square Card */}
            <div className="md:col-span-4 group bg-surface-container-lowest rounded-xl border border-outline-variant/30 overflow-hidden shadow-[0_30px_40px_rgba(15,34,74,0.04)] hover:-translate-y-2 transition-all duration-300">
              <div className="p-8 border-t-4 border-transparent group-hover:border-secondary transition-all">
                <span className="material-symbols-outlined text-secondary text-3xl mb-4">orthopedics</span>
                <h3 className="font-h3 text-h3 text-primary mb-3">Orthodontics</h3>
                <p className="font-body-md text-on-surface-variant mb-6">
                  Precision alignment using clear aligners and modern bracing techniques for all ages.
                </p>
                <a className="flex items-center text-secondary font-button group-hover:gap-2 transition-all" href="#">
                  Learn More <span className="material-symbols-outlined ml-2">arrow_forward</span>
                </a>
              </div>
              <img className="w-full h-48 object-cover" alt="Orthodontics" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBY0H4twbPNft2z2Cjn074T9LebxY4VnkYcLo5aFjM1jIK1TnlxjlQWavezLliDg9DnbWGjQ4C2ROeqIPgdp_oJFv9D0E85g9w5Yb-qnjk10INd_qgvx8iZVT0kYL3aqO9hIEU6TVzIG6Mt3zKuzpU5FEUg1dcrr_qULJ3bOPtr2ivt-Vq4PMQR0oMPIcqWh47VnxurF89AHsDBkkpLNBFBHgabHeFPN-FZfuiFa3cnrUPXRPokpnZlLHV1-O8-yzz2BN78ZCJPh6Q"/>
            </div>

            {/* Dental Implants - Medium Card */}
            <div className="md:col-span-8 group relative bg-surface-container-lowest rounded-xl border border-outline-variant/30 overflow-hidden shadow-[0_30px_40px_rgba(15,34,74,0.04)] hover:-translate-y-2 transition-all duration-300">
              <div className="flex flex-col md:flex-row h-full">
                <div className="md:w-1/2 p-12 flex flex-col justify-between border-t-4 border-transparent group-hover:border-secondary transition-all">
                  <div>
                    <span className="material-symbols-outlined text-secondary text-3xl mb-6">medical_services</span>
                    <h3 className="font-h2 text-h3 text-primary mb-4">Dental Implants</h3>
                    <p className="font-body-md text-on-surface-variant mb-8">
                      Permanent restoration solutions with bio-compatible titanium implants that look and function like natural teeth.
                    </p>
                  </div>
                  <a className="flex items-center text-secondary font-button group-hover:gap-2 transition-all" href="#">
                    Learn More <span className="material-symbols-outlined ml-2">arrow_forward</span>
                  </a>
                </div>
                <div className="md:w-1/2">
                  <img className="w-full h-full object-cover" alt="Dental Implants" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDHz_AjXHjffrafFp-HCvY8-A0U3K1iTyak0RZwMn2V9CfNv5JqZOC-6GOMl8pzLE_rWCwRKtzMxYjTHXLdhAurVGZqF9Y3r76S1eKkuKtxA_o1JWq0gFkFMFXqSZJq3_FbldxaH92DUIhiQqJJjc_n2skae40bRy6WvYA86niB0hfzPVAfgmnpSwBm7aF5PbF9Wfkj3cg3FP9Wf7gUJPsafTg3U5WHG_Xmw53_fQArm5Ib1S845MGuhvQiF6Xps8EsTZJj0oO7toA"/>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Advanced Tech Highlight */}
        <section className="bg-primary text-on-primary py-16 md:py-[120px]">
          <div className="max-w-7xl mx-auto px-6 md:px-8 grid grid-cols-1 lg:grid-cols-2 gap-12 md:gap-20 items-center">
            <div>
              <h2 className="font-h2 text-3xl md:text-h2 mb-8">The Precision Advantage</h2>
              <div className="space-y-6">
                <div className="flex gap-4">
                  <span className="material-symbols-outlined text-secondary-container">fingerprint</span>
                  <div>
                    <h4 className="font-h3 text-lg mb-2">3D Digital Scanning</h4>
                    <p className="text-on-primary-container text-body-md">Eliminating messy traditional molds with high-speed laser intraoral scanners for 100% accuracy.</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <span className="material-symbols-outlined text-secondary-container">robot</span>
                  <div>
                    <h4 className="font-h3 text-lg mb-2">Laser Dentistry</h4>
                    <p className="text-on-primary-container text-body-md">Minimally invasive treatments with water-cooled lasers that reduce healing time and eliminate discomfort.</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <span className="material-symbols-outlined text-secondary-container">psychology</span>
                  <div>
                    <h4 className="font-h3 text-lg mb-2">AI Diagnosis</h4>
                    <p className="text-on-primary-container text-body-md">Secondary diagnostic verification using machine learning to detect early signs of oral concerns.</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="relative">
              <div className="aspect-square rounded-2xl overflow-hidden glass-effect backdrop-blur-[12px] bg-white/10 border border-white/20 shadow-2xl">
                <img className="w-full h-full object-cover mix-blend-overlay" alt="Tech" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCM90g1_PkGuq1nO_SCXtrE0O--qpLwRRzrsGNrqybicvUxVat6RPl7XpzXF_kNjqAIfxJC0dovB364TWKwdKfMOYV6yuWjmHXnzVDvzsIPOLVt6QsnnrEhgqHEyC2P_brs2DD55GoO6T8XQA4oJk6vD0oy6m7zFZKZfL7AiG9RS3D8CADXy1UsmpdaLnEVt3VlqrPbrU1xbGDXsoLUwnQHRbUlZl39vyQCOdlPUhz7DIIDdT8BfNaO2lqZV-J9tJbAdM0wfk9m30M"/>
              </div>
              <div className="absolute -bottom-10 -left-10 bg-secondary-container text-primary p-8 rounded-xl shadow-2xl hidden lg:block">
                <p className="font-h2 text-4xl mb-1">99.8%</p>
                <p className="font-label-sm uppercase tracking-wider">Patient Satisfaction</p>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 md:py-[120px] text-center max-w-4xl mx-auto px-6 md:px-8">
          <h2 className="font-h2 text-3xl md:text-h2 text-primary mb-6">Ready to prioritize your smile?</h2>
          <p className="font-body-lg text-on-surface-variant mb-10">Experience the perfect blend of clinical excellence and premium comfort. Our team is waiting to provide the care you deserve.</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-secondary-container text-primary font-button px-10 py-5 rounded-lg shadow-xl hover:-translate-y-1 transition-transform">
              Schedule Consultation
            </button>
            <button className="bg-primary text-white font-button px-10 py-5 rounded-lg hover:bg-primary/90 transition-colors">
              View Pricing Guide
            </button>
          </div>
        </section>
      </main>

      {/* Footer */}
      <Footer />
    </>
  );
}
