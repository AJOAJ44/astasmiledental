'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import Header from '../components/Header';
import Footer from '../components/Footer';
import InkBleed from '../components/InkBleed';

const locationContactSchema = z.object({
  fullName: z.string().min(2, 'Full name must be at least 2 characters'),
  email: z.string().email('Please enter a valid email address'),
  subject: z.string().min(1, 'Please select a subject'),
  message: z.string().min(10, 'Message must be at least 10 characters'),
});

type LocationContactFormValues = z.infer<typeof locationContactSchema>;

export default function LocationPage() {
  const [isSubmitted, setIsSubmitted] = useState(false);
  
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<LocationContactFormValues>({
    resolver: zodResolver(locationContactSchema),
  });

  const onSubmit = async (data: LocationContactFormValues) => {
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });

      if (response.ok) {
        setIsSubmitted(true);
        reset();
      } else {
        alert('Failed to send message. Please try again.');
      }
    } catch (error) {
      alert('An error occurred. Please try again later.');
    }
  };

  return (
    <>
      <Header />
      
      <main className="pt-24">
        {/* Hero Section */}
        <section className="py-16 md:py-[120px] px-8 max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-component-gap items-center">
            <div>
              <span className="text-secondary font-label-sm uppercase tracking-widest mb-4 block">Visit Us</span>
              <InkBleed as="h1" className="font-h1 text-4xl sm:text-5xl md:text-h1 text-primary mb-6">Expert Care, Right in the Heart of the City.</InkBleed>
              <p className="text-base md:text-body-lg text-on-surface-variant max-w-xl mb-8">Whether you're coming in for a routine check-up or a specialized procedure, our modern clinic provides a sanctuary for your oral health.</p>
            </div>
            <div className="relative rounded-2xl overflow-hidden shadow-[0_30px_60px_-15px_rgba(0,12,43,0.1)]">
              <img alt="Asta Smile Clinic Exterior" className="w-full h-[400px] object-cover" data-alt="A luxurious dental clinic exterior featuring floor-to-ceiling glass windows and minimalist architectural lines." src="https://lh3.googleusercontent.com/aida-public/AB6AXuCvSaySLBsn91OeSzCtBTAHNVsBZWLJ40rCj6BGX3RO5ArWpXfxYu3I6dP0zHYwP3dFMaMhvNKJwYGv8zb9KiFzAugEWjfFamOm1v9w9boGzcTDY7MFrphDtZzv1yD_eTi6WIKiaCQZhU21v-QNbjrmS-SjkkfETbVXqOmQHM9bXevpnQX2bY3JOmsweWlGoVUIxP7Bn8ssNvPciSzQHQVrg-urKlTiA14E9TWfvRpeWIrqDyHGrnym409iX25BygDyZZG5IgHUAnU" />
            </div>
          </div>
        </section>

        {/* Location & Details Bento Grid */}
        <section className="pb-16 md:pb-[120px] px-8 max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
            {/* Practice Hours */}
            <div className="md:col-span-4 bg-white p-10 rounded-2xl border border-gray-100 shadow-[0_4px_30px_rgba(15,34,74,0.04)]">
              <div className="flex items-center gap-3 mb-8">
                <span className="material-symbols-outlined text-secondary text-3xl">schedule</span>
                <InkBleed as="h3" className="font-h3 text-2xl md:text-h3 text-primary whitespace-nowrap">Practice Hours</InkBleed>
              </div>
              <ul className="space-y-6">
                <li className="flex justify-between items-center pb-4 border-b border-gray-50">
                  <span className="font-medium text-on-surface-variant">Everyday</span>
                  <span className="text-primary font-semibold">Open — Closes 9 PM</span>
                </li>
                <li className="flex justify-between items-center pb-4 border-b border-gray-50">
                  <span className="font-medium text-on-surface-variant">Friday</span>
                  <span className="text-red-500 font-semibold">Closed</span>
                </li>
              </ul>
            </div>

            {/* Map Placeholder */}
            <div className="md:col-span-8 relative rounded-2xl overflow-hidden shadow-xl border border-gray-100 min-h-[500px]">
              <div className="absolute inset-0 bg-slate-200">
                <img alt="Clinic Location Map" className="w-full h-full object-cover grayscale opacity-80" data-alt="A highly detailed 3D architectural map rendering of a modern urban business district." data-location="San Francisco" src="https://lh3.googleusercontent.com/aida-public/AB6AXuA4XM9mEYyTs4yntFVECfdz6vJrHcIfOB2dyFy-ikokY4enGtmIfPG-fZFA92KoQ2LIV4eYMSVIFT_mlS8ExojOpLbjzp8kGrtLHed-OFtd1xqa3yV9yP4Wmx8MH09A3C3pXC1B_t9z9ALKQtDchwY7WKciA_4CSbaKGFw8W24AtnDK6E9zAmxg6_9Z2oED2Sv7a4HNXTQy15xpHUAXFqmdNz6iJbFfw4qyTGUd421xSFcohDE2ekImPttUrhzPg_MIyXMhIBffyog" />
                <div className="absolute inset-0 bg-primary/10 mix-blend-multiply"></div>
              </div>
              <div className="absolute bottom-8 left-8 right-8 glass-panel p-6 rounded-xl flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                <div>
                  <p className="font-label-sm text-secondary uppercase mb-1">Our Address</p>
                  <p className="font-h3 text-xl md:text-2xl text-primary">Barsha Horizon - Office 408<br/>Street 11 - Al Barsha First<br/>Al Barsha - Dubai<br/>4653+JM Dubai</p>
                </div>
                <button className="bg-primary text-white font-button px-8 py-4 rounded-lg flex items-center gap-2 hover:bg-primary/90 transition-all">
                  <span className="material-symbols-outlined">directions</span>
                  Get Directions
                </button>
              </div>
            </div>

            {/* Contact Details */}
            <div className="md:col-span-7 bg-white p-10 rounded-2xl border border-gray-100 shadow-[0_4px_30px_rgba(15,34,74,0.04)] grid grid-cols-1 sm:grid-cols-2 gap-8">
              <div>
                <div className="flex items-center gap-3 mb-4">
                  <motion.span
                    className="material-symbols-outlined text-secondary"
                    animate={{ rotate: [0, -10, 10, -10, 10, 0] }}
                    transition={{ duration: 0.6, repeat: Infinity, ease: 'easeInOut' }}
                  >call</motion.span>
                  <h4 className="font-semibold text-primary">Phone</h4>
                </div>
                <p className="text-body-md text-on-surface-variant mb-1">Reception Desk</p>
                <a className="text-xl font-bold text-primary hover:text-secondary transition-colors" href="tel:+971045782965">04 578 2965</a>
              </div>
              <div>
                <div className="flex items-center gap-3 mb-4">
                  <motion.span
                    className="material-symbols-outlined text-secondary"
                    animate={{ x: [0, 8, 0] }}
                    transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
                  >mail</motion.span>
                  <h4 className="font-semibold text-primary">Email</h4>
                </div>
                <p className="text-body-md text-on-surface-variant mb-1">Inquiries &amp; Records</p>
                <a className="text-xl font-bold text-primary hover:text-secondary transition-colors" href="mailto:care@astasmile.com">care@astasmile.com</a>
              </div>
            </div>

            {/* Emergency Contact Box */}
            <div className="md:col-span-5 bg-secondary-container p-10 rounded-2xl border-2 border-primary shadow-[0_20px_50px_rgba(17,237,255,0.2)] flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-3 mb-4">
                  <span className="material-symbols-outlined text-primary text-3xl" style={{ fontVariationSettings: "'FILL' 1" }}>emergency_home</span>
                  <InkBleed as="h3" className="font-h3 text-2xl md:text-h3 text-primary">Emergency Care</InkBleed>
                </div>
                <p className="text-primary font-medium mb-6 opacity-80">Experiencing severe dental pain or trauma? We offer priority scheduling for emergency cases during and after hours.</p>
              </div>
              <a className="flex items-center justify-between bg-primary text-white p-5 rounded-xl hover:scale-[1.02] transition-transform duration-200" href="tel:045782965">
                <div className="flex flex-col">
                  <span className="text-xs uppercase tracking-widest opacity-70">24/7 Hotline</span>
                  <span className="text-2xl font-bold">04 578 2965</span>
                </div>
                <span className="material-symbols-outlined text-3xl">arrow_forward</span>
              </a>
            </div>
          </div>
        </section>

        {/* Form Section */}
        <section className="bg-surface-container-low py-16 md:py-[120px] px-8">
          <div className="max-w-3xl mx-auto text-center mb-16">
            <InkBleed as="h2" className="font-h2 text-3xl sm:text-4xl md:text-h2 text-primary mb-4">Send us a Message</InkBleed>
            <p className="text-base md:text-body-lg text-on-surface-variant">Have a question? Fill out the form below and our patient coordination team will reach out within 2 hours.</p>
          </div>
          <div className="max-w-4xl mx-auto bg-white p-12 rounded-3xl shadow-sm border border-gray-100">
            {isSubmitted ? (
              <div className="text-center py-12">
                <div className="w-16 h-16 bg-secondary/10 rounded-full flex items-center justify-center mx-auto mb-6">
                  <span className="material-symbols-outlined text-secondary text-3xl">check_circle</span>
                </div>
                <h2 className="font-h2 text-2xl text-primary mb-2">Message Sent Successfully!</h2>
                <p className="text-on-surface-variant mb-6">Our patient coordination team will reach out within 2 hours.</p>
                <button 
                  onClick={() => setIsSubmitted(false)}
                  className="text-secondary font-semibold hover:underline"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form className="grid grid-cols-1 md:grid-cols-2 gap-8" onSubmit={handleSubmit(onSubmit)}>
                <div className="flex flex-col gap-2">
                  <label className="font-label-sm text-primary uppercase">Full Name</label>
                  <input 
                    {...register('fullName')}
                    className={`bg-surface border-2 rounded-lg p-4 focus:ring-2 focus:ring-secondary-container transition-all ${errors.fullName ? 'border-red-500' : 'border-transparent'}`} 
                    placeholder="John Doe" 
                    type="text" 
                    aria-invalid={errors.fullName ? "true" : "false"}
                  />
                  {errors.fullName && <p className="text-red-500 text-sm">{errors.fullName.message}</p>}
                </div>
                <div className="flex flex-col gap-2">
                  <label className="font-label-sm text-primary uppercase">Email Address</label>
                  <input 
                    {...register('email')}
                    className={`bg-surface border-2 rounded-lg p-4 focus:ring-2 focus:ring-secondary-container transition-all ${errors.email ? 'border-red-500' : 'border-transparent'}`} 
                    placeholder="john@example.com" 
                    type="email" 
                    aria-invalid={errors.email ? "true" : "false"}
                  />
                  {errors.email && <p className="text-red-500 text-sm">{errors.email.message}</p>}
                </div>
                <div className="md:col-span-2 flex flex-col gap-2">
                  <label className="font-label-sm text-primary uppercase">Subject</label>
                  <select 
                    {...register('subject')}
                    className={`bg-surface border-2 rounded-lg p-4 focus:ring-2 focus:ring-secondary-container transition-all ${errors.subject ? 'border-red-500' : 'border-transparent'}`}
                    aria-invalid={errors.subject ? "true" : "false"}
                  >
                    <option value="General Inquiry">General Inquiry</option>
                    <option value="Appointment Modification">Appointment Modification</option>
                    <option value="Billing Question">Billing Question</option>
                    <option value="Insurance Verification">Insurance Verification</option>
                  </select>
                  {errors.subject && <p className="text-red-500 text-sm">{errors.subject.message}</p>}
                </div>
                <div className="md:col-span-2 flex flex-col gap-2">
                  <label className="font-label-sm text-primary uppercase">Message</label>
                  <textarea 
                    {...register('message')}
                    className={`bg-surface border-2 rounded-lg p-4 focus:ring-2 focus:ring-secondary-container transition-all resize-none ${errors.message ? 'border-red-500' : 'border-transparent'}`} 
                    placeholder="How can we help you today?" 
                    rows={4}
                    aria-invalid={errors.message ? "true" : "false"}
                  ></textarea>
                  {errors.message && <p className="text-red-500 text-sm">{errors.message.message}</p>}
                </div>
                <div className="md:col-span-2">
                  <button disabled={isSubmitting} className="w-full bg-primary text-white font-button py-5 rounded-xl text-lg hover:bg-primary-container transition-colors shadow-lg disabled:opacity-70 disabled:cursor-not-allowed" type="submit">
                    {isSubmitting ? 'Sending...' : 'Send Inquiry'}
                  </button>
                </div>
              </form>
            )}
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
