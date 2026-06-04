'use client';

import React from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import InkBleed from '../components/InkBleed';

export default function HipaaCompliancePage() {
  return (
    <>
      <Header />
      <main className="pt-24">
        <section className="py-16 md:py-[120px] px-8 max-w-4xl mx-auto">
          <div className="mb-12">
            <span className="text-secondary font-label-sm uppercase tracking-widest mb-4 block">Legal</span>
            <InkBleed as="h1" className="font-h1 text-4xl sm:text-5xl md:text-h1 text-primary mb-6">HIPAA Compliance</InkBleed>
            <p className="text-base md:text-body-lg text-on-surface-variant">Last updated: June 2026</p>
          </div>

          <div className="prose prose-lg max-w-none text-on-surface-variant space-y-8">
            <div>
              <h2 className="font-h2 text-2xl md:text-3xl text-primary mb-4">Our Commitment</h2>
              <p className="text-body-md leading-relaxed">
                Asta Smile Dental Clinic is committed to protecting the privacy and security of your protected
                health information in compliance with the Health Insurance Portability and Accountability Act.
              </p>
            </div>

            <div>
              <h2 className="font-h2 text-2xl md:text-3xl text-primary mb-4">Your Rights</h2>
              <p className="text-body-md leading-relaxed">
                Under HIPAA, you have the right to:
              </p>
              <ul className="list-disc pl-6 mt-4 space-y-2 text-body-md">
                <li>Access and obtain a copy of your medical records</li>
                <li>Request amendments to your health information</li>
                <li>Receive an accounting of disclosures</li>
                <li>Request restrictions on how your information is used</li>
                <li>Request confidential communications</li>
                <li>File a complaint if you believe your rights have been violated</li>
              </ul>
            </div>

            <div>
              <h2 className="font-h2 text-2xl md:text-3xl text-primary mb-4">How We Protect Your Information</h2>
              <p className="text-body-md leading-relaxed">
                We maintain administrative, technical, and physical safeguards to protect your health information.
                This includes encrypted storage systems, secure patient portals, access controls, and regular
                staff training on privacy practices.
              </p>
            </div>

            <div>
              <h2 className="font-h2 text-2xl md:text-3xl text-primary mb-4">Uses & Disclosures</h2>
              <p className="text-body-md leading-relaxed">
                We may use your health information for treatment, payment, and healthcare operations without your
                written authorization. Any other use or disclosure will only be made with your explicit written
                consent or as required by law.
              </p>
            </div>

            <div>
              <h2 className="font-h2 text-2xl md:text-3xl text-primary mb-4">Contact</h2>
              <p className="text-body-md leading-relaxed">
                To exercise your HIPAA rights or report a concern, contact our Privacy Officer:
              </p>
              <p className="text-body-md leading-relaxed mt-4">
                Asta Smile Dental Clinic<br />
                Barsha Horizon - Office 408<br />
                Street 11 - Al Barsha First<br />
                Al Barsha - Dubai<br />
                Email: care@astasmile.ae<br />
                Phone: 04 578 2965
              </p>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
