'use client';

import React from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import InkBleed from '../components/InkBleed';

export default function InsuranceFinancingPage() {
  return (
    <>
      <Header />
      <main className="pt-24">
        <section className="py-16 md:py-[120px] px-8 max-w-4xl mx-auto">
          <div className="mb-12">
            <span className="text-secondary font-label-sm uppercase tracking-widest mb-4 block">Patients</span>
            <InkBleed as="h1" className="font-h1 text-4xl sm:text-5xl md:text-h1 text-primary mb-6">Insurance & Financing</InkBleed>
            <p className="text-base md:text-body-lg text-on-surface-variant">Flexible options to make your dental care accessible and affordable.</p>
          </div>

          <div className="space-y-8 text-on-surface-variant">
            <div>
              <h2 className="font-h2 text-2xl md:text-3xl text-primary mb-4">Accepted Insurance Plans</h2>
              <p className="text-body-md leading-relaxed mb-6">
                We work with a wide range of insurance providers to maximize your coverage. Our team will verify
                your benefits and explain your coverage before any treatment begins.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {[
                  'ADCB Health Insurance',
                  'Oman Insurance',
                  'AXA Insurance',
                  'Cigna Healthcare',
                  'Nextcare',
                  'Daman National Health',
                  'Allianz Care',
                  'Others — contact us to verify',
                ].map((plan) => (
                  <div key={plan} className="flex items-center gap-3 p-4 bg-surface-container-low rounded-xl border border-outline-variant/30">
                    <span className="material-symbols-outlined text-secondary">check_circle</span>
                    <span className="font-medium text-primary">{plan}</span>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h2 className="font-h2 text-2xl md:text-3xl text-primary mb-4">Financing Options</h2>
              <p className="text-body-md leading-relaxed mb-6">
                For treatments not fully covered by insurance, we offer flexible financing solutions to fit your budget.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
                  <span className="material-symbols-outlined text-secondary text-3xl mb-3">credit_card</span>
                  <h3 className="font-h3 text-lg text-primary mb-2">Payment Plans</h3>
                  <p className="text-body-md text-on-surface-variant">Interest-free installment plans tailored to your treatment plan and timeline.</p>
                </div>
                <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
                  <span className="material-symbols-outlined text-secondary text-3xl mb-3">account_balance</span>
                  <h3 className="font-h3 text-lg text-primary mb-2">Third-Party Financing</h3>
                  <p className="text-body-md text-on-surface-variant">Partner financing through Tabby and other BNPL providers for larger procedures.</p>
                </div>
              </div>
            </div>

            <div>
              <h2 className="font-h2 text-2xl md:text-3xl text-primary mb-4">How It Works</h2>
              <ol className="list-decimal pl-6 space-y-3 text-body-md leading-relaxed">
                <li>Schedule a consultation and our team will verify your insurance coverage in advance.</li>
                <li>We provide a detailed treatment plan with estimated costs and coverage breakdown.</li>
                <li>Choose a payment option that works for you — insurance, financing, or direct payment.</li>
                <li>We handle the insurance claims process on your behalf from start to finish.</li>
              </ol>
            </div>

            <div>
              <h2 className="font-h2 text-2xl md:text-3xl text-primary mb-4">Contact Our Billing Team</h2>
              <p className="text-body-md leading-relaxed">
                Have questions about your coverage or need assistance with a claim? Our billing team is here to help.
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
