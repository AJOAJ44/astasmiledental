'use client';

import React from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import InkBleed from '../components/InkBleed';

export default function TermsOfServicePage() {
  return (
    <>
      <Header />
      <main className="pt-24">
        <section className="py-16 md:py-[120px] px-8 max-w-4xl mx-auto">
          <div className="mb-12">
            <span className="text-secondary font-label-sm uppercase tracking-widest mb-4 block">Legal</span>
            <InkBleed as="h1" className="font-h1 text-4xl sm:text-5xl md:text-h1 text-primary mb-6">Terms of Service</InkBleed>
            <p className="text-base md:text-body-lg text-on-surface-variant">Last updated: June 2026</p>
          </div>

          <div className="prose prose-lg max-w-none text-on-surface-variant space-y-8">
            <div>
              <h2 className="font-h2 text-2xl md:text-3xl text-primary mb-4">Appointments & Cancellations</h2>
              <p className="text-body-md leading-relaxed">
                By booking an appointment through our website or phone, you agree to provide accurate personal and
                medical information. We require at least 24 hours notice for cancellations or rescheduling. Failure
                to do so may result in a cancellation fee.
              </p>
            </div>

            <div>
              <h2 className="font-h2 text-2xl md:text-3xl text-primary mb-4">Treatment Consent</h2>
              <p className="text-body-md leading-relaxed">
                All dental treatments require your informed consent. Our clinicians will explain the proposed
                procedures, risks, benefits, and alternatives before beginning any treatment. You have the right
                to refuse or withdraw consent at any time.
              </p>
            </div>

            <div>
              <h2 className="font-h2 text-2xl md:text-3xl text-primary mb-4">Payment Terms</h2>
              <p className="text-body-md leading-relaxed">
                Payment is due at the time of service unless prior arrangements have been made. We accept major
                credit cards, debit cards, and cash. Insurance claims will be filed on your behalf as a courtesy;
                however, you are ultimately responsible for all charges.
              </p>
            </div>

            <div>
              <h2 className="font-h2 text-2xl md:text-3xl text-primary mb-4">Website Use</h2>
              <p className="text-body-md leading-relaxed">
                The content on this website is for informational purposes only and does not constitute medical
                advice. You agree not to misuse the website, including attempting to access restricted areas,
                introducing malicious code, or disrupting our services.
              </p>
            </div>

            <div>
              <h2 className="font-h2 text-2xl md:text-3xl text-primary mb-4">Limitation of Liability</h2>
              <p className="text-body-md leading-relaxed">
                Asta Smile Dental Clinic shall not be liable for any indirect, incidental, or consequential
                damages arising from your use of our website or services, to the fullest extent permitted by law.
              </p>
            </div>

            <div>
              <h2 className="font-h2 text-2xl md:text-3xl text-primary mb-4">Contact</h2>
              <p className="text-body-md leading-relaxed">
                For questions about these terms, please contact us:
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
