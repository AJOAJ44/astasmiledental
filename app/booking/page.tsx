'use client';

import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { motion } from 'framer-motion';
import Header from '../components/Header';
import Footer from '../components/Footer';
import InkBleed from '../components/InkBleed';
import ScrollReveal from '../components/ScrollReveal';

const bookingSchema = z.object({
  fullName: z.string().min(2, 'Full name must be at least 2 characters'),
  email: z.string().email('Please enter a valid email address'),
  phone: z.string().min(9, 'Please enter a valid phone number'),
  service: z.string().min(1, 'Please select a service'),
  message: z.string().optional(),
});

type BookingFormValues = z.infer<typeof bookingSchema>;

export default function BookingPage() {
  const [isSubmitted, setIsSubmitted] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<BookingFormValues>({
    resolver: zodResolver(bookingSchema),
  });

  const onSubmit = async (data: BookingFormValues) => {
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
        alert('Failed to submit booking. Please try again.');
      }
    } catch (error) {
      alert('An error occurred. Please try again later.');
    }
  };

  return (
    <>
      <Header />
      <main className="pt-32 md:pt-48 pb-20 md:pb-32 max-w-7xl mx-auto px-6 flex flex-col items-center">
        <ScrollReveal variant="fade-up" duration={0.8}>
          <div className="w-full max-w-2xl flex flex-col items-center">
            <div className="w-full text-center mb-12">
              <InkBleed as="h1" className="font-h1 text-4xl sm:text-5xl md:text-h1 text-primary mb-4">Book Your Appointment</InkBleed>
              <p className="font-body-lg text-base md:text-body-lg text-on-surface-variant">Schedule your visit with Dubai\u2019s premier dental clinic. We\u2019ll confirm your appointment within 24 hours.</p>
            </div>
            <div className="w-full bg-white rounded-2xl shadow-[0_10px_40px_rgba(15,34,74,0.05)] border border-surface-container-high p-6 md:p-12">
              {isSubmitted ? (
                <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="text-center py-12">
                  <div className="w-16 h-16 bg-secondary/10 rounded-full flex items-center justify-center mx-auto mb-6">
                    <span className="material-symbols-outlined text-secondary text-3xl">check_circle</span>
                  </div>
                  <h2 className="font-h2 text-2xl text-primary mb-2">Booking Request Sent!</h2>
                  <p className="text-on-surface-variant mb-6">Thank you! Our team will confirm your appointment shortly.</p>
                  <button
                    onClick={() => setIsSubmitted(false)}
                    className="text-secondary font-semibold hover:underline"
                  >
                    Book another appointment
                  </button>
                </motion.div>
              ) : (
                <form className="space-y-8" onSubmit={handleSubmit(onSubmit)}>
                  <div className="space-y-2">
                    <label className="block text-label-sm font-label-sm text-primary uppercase tracking-widest" htmlFor="fullName">Full Name</label>
                    <input
                      {...register('fullName')}
                      className={`w-full px-4 py-4 rounded-xl border-2 bg-surface-container-low text-on-surface placeholder:text-outline-variant font-body-md focus:ring-2 focus:ring-secondary/20 focus:border-secondary outline-none transition-all duration-200 ${errors.fullName ? 'border-red-500' : 'border-surface-container-high'}`}
                      id="fullName"
                      placeholder="John Doe"
                      type="text"
                      aria-invalid={errors.fullName ? 'true' : 'false'}
                    />
                    {errors.fullName && <p className="text-red-500 text-sm mt-1">{errors.fullName.message}</p>}
                  </div>
                  <div className="space-y-2">
                    <label className="block text-label-sm font-label-sm text-primary uppercase tracking-widest" htmlFor="email">Email Address</label>
                    <input
                      {...register('email')}
                      className={`w-full px-4 py-4 rounded-xl border-2 bg-surface-container-low text-on-surface placeholder:text-outline-variant font-body-md focus:ring-2 focus:ring-secondary/20 focus:border-secondary outline-none transition-all duration-200 ${errors.email ? 'border-red-500' : 'border-surface-container-high'}`}
                      id="email"
                      placeholder="john@example.com"
                      type="email"
                      aria-invalid={errors.email ? 'true' : 'false'}
                    />
                    {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email.message}</p>}
                  </div>
                  <div className="space-y-2">
                    <label className="block text-label-sm font-label-sm text-primary uppercase tracking-widest" htmlFor="phone">Phone Number</label>
                    <div className="flex items-stretch">
                      <span className="inline-flex items-center px-4 rounded-l-xl border-2 border-r-0 border-surface-container-high bg-surface-container-low text-primary font-semibold text-sm">+971</span>
                      <input
                        {...register('phone')}
                        className={`flex-1 px-4 py-4 rounded-r-xl border-2 bg-surface-container-low text-on-surface placeholder:text-outline-variant font-body-md focus:ring-2 focus:ring-secondary/20 focus:border-secondary outline-none transition-all duration-200 ${errors.phone ? 'border-red-500' : 'border-surface-container-high'}`}
                        id="phone"
                        placeholder="50 000 0000"
                        type="tel"
                        aria-invalid={errors.phone ? 'true' : 'false'}
                      />
                    </div>
                    {errors.phone && <p className="text-red-500 text-sm mt-1">{errors.phone.message}</p>}
                  </div>
                  <div className="space-y-2">
                    <label className="block text-label-sm font-label-sm text-primary uppercase tracking-widest" htmlFor="service">Service Interested In</label>
                    <div className="relative">
                      <select
                        {...register('service')}
                        className={`w-full px-4 py-4 rounded-xl border-2 bg-surface-container-low text-on-surface font-body-md focus:ring-2 focus:ring-secondary/20 focus:border-secondary outline-none transition-all duration-200 appearance-none pr-12 ${errors.service ? 'border-red-500' : 'border-surface-container-high'}`}
                        id="service"
                        aria-invalid={errors.service ? 'true' : 'false'}
                      >
                        <option value="">Select a service</option>
                        <option value="General Dentistry">General Dentistry</option>
                        <option value="Teeth Whitening">Teeth Whitening</option>
                        <option value="Cosmetic Surgery">Cosmetic Surgery</option>
                        <option value="Orthodontics">Orthodontics</option>
                        <option value="Dental Implants">Dental Implants</option>
                        <option value="Invisalign">Invisalign</option>
                        <option value="Other">Other</option>
                      </select>
                      <span className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-on-surface-variant material-symbols-outlined">expand_more</span>
                    </div>
                    {errors.service && <p className="text-red-500 text-sm mt-1">{errors.service.message}</p>}
                  </div>
                  <div className="space-y-2">
                    <label className="block text-label-sm font-label-sm text-primary uppercase tracking-widest" htmlFor="message">Additional Notes</label>
                    <textarea
                      {...register('message')}
                      className={`w-full px-4 py-4 rounded-xl border-2 bg-surface-container-low text-on-surface placeholder:text-outline-variant font-body-md focus:ring-2 focus:ring-secondary/20 focus:border-secondary outline-none transition-all duration-200 min-h-[120px] resize-none ${errors.message ? 'border-red-500' : 'border-surface-container-high'}`}
                      id="message"
                      placeholder="Any specific concerns or preferred time?"
                      aria-invalid={errors.message ? 'true' : 'false'}
                    ></textarea>
                    {errors.message && <p className="text-red-500 text-sm mt-1">{errors.message.message}</p>}
                  </div>
                  <div className="pt-4">
                    <motion.button
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      disabled={isSubmitting}
                      className="w-full bg-[#0f224a] text-white py-5 rounded-xl font-button text-button shadow-xl hover:shadow-[0_10px_40px_rgba(15,34,74,0.2)] transition-all duration-200 disabled:opacity-70 disabled:hover:scale-100 disabled:cursor-not-allowed"
                      type="submit"
                    >
                      {isSubmitting ? 'Submitting...' : 'Confirm Booking'}
                    </motion.button>
                    <p className="mt-6 text-center text-on-surface-variant text-sm">
                      By submitting, you agree to our <a className="text-secondary font-semibold hover:underline" href="#">Privacy Policy</a>.
                    </p>
                  </div>
                </form>
              )}
            </div>
          </div>
        </ScrollReveal>
      </main>
      <Footer />
    </>
  );
}
