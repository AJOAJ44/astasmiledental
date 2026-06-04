'use client';

import React from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import InkBleed from '../components/InkBleed';

export default function PrivacyPolicyPage() {
  return (
    <>
      <Header />
      <main className="pt-24">
        <section className="py-16 md:py-[120px] px-8 max-w-4xl mx-auto">
          <div className="mb-12">
            <span className="text-secondary font-label-sm uppercase tracking-widest mb-4 block">Legal</span>
            <InkBleed as="h1" className="font-h1 text-4xl sm:text-5xl md:text-h1 text-primary mb-6">Privacy Policy</InkBleed>
            <p className="text-base md:text-body-lg text-on-surface-variant">Last updated: June 2026</p>
          </div>

          <div className="prose prose-lg max-w-none text-on-surface-variant space-y-8">
            <div>
              <h2 className="font-h2 text-2xl md:text-3xl text-primary mb-4">Information We Collect</h2>
              <p className="text-body-md leading-relaxed">
                When you book an appointment or submit an inquiry through our website, we collect personal information
                including your full name, email address, phone number, and the details of your message or requested
                procedure. This information is used solely to provide and coordinate your dental care.
              </p>
            </div>

            <div>
              <h2 className="font-h2 text-2xl md:text-3xl text-primary mb-4">How We Use Your Information</h2>
              <p className="text-body-md leading-relaxed">
                We use the information you provide through our Book Now forms and contact pages to:
              </p>
              <ul className="list-disc pl-6 mt-4 space-y-2 text-body-md">
                <li>Schedule and confirm appointments</li>
                <li>Respond to your inquiries and treatment requests</li>
                <li>Send appointment reminders and follow-up communications</li>
                <li>Improve our patient services and experience</li>
              </ul>
            </div>

            <div>
              <h2 className="font-h2 text-2xl md:text-3xl text-primary mb-4">Data Protection</h2>
              <p className="text-body-md leading-relaxed">
                We implement appropriate technical and organizational measures to protect your personal data against
                unauthorized access, alteration, disclosure, or destruction. Your information is stored securely and
                accessed only by authorized personnel.
              </p>
            </div>

            <div>
              <h2 className="font-h2 text-2xl md:text-3xl text-primary mb-4">Third-Party Sharing</h2>
              <p className="text-body-md leading-relaxed">
                We do not sell, trade, or rent your personal information to third parties. We may share your data
                with trusted service providers who assist us in operating our website and clinic operations, provided
                they agree to keep your information confidential and comply with applicable data protection laws.
              </p>
            </div>

            <div>
              <h2 className="font-h2 text-2xl md:text-3xl text-primary mb-4">Your Rights</h2>
              <p className="text-body-md leading-relaxed">
                You have the right to request access to, correction of, or deletion of your personal data held by us.
                To exercise these rights, please contact us at care@astasmile.ae or call 04 578 2965.
              </p>
            </div>

            <div>
              <h2 className="font-h2 text-2xl md:text-3xl text-primary mb-4">Contact Us</h2>
              <p className="text-body-md leading-relaxed">
                If you have any questions about this Privacy Policy or how we handle your data, please reach out to us:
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
