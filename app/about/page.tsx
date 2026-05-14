'use client';

import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import Header from '../components/Header';
import Footer from '../components/Footer';

const contactSchema = z.object({
  fullName: z.string().min(2, 'Full name must be at least 2 characters'),
  email: z.string().email('Please enter a valid email address'),
  phone: z.string().min(10, 'Please enter a valid phone number'),
  message: z.string().min(10, 'Message must be at least 10 characters'),
});

type ContactFormValues = z.infer<typeof contactSchema>;

export default function AboutPage() {
  const [isSubmitted, setIsSubmitted] = useState(false);
  
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
  });

  const onSubmit = async (data: ContactFormValues) => {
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

      {/* Main Content: Contact Form */}
      <main className="pt-32 md:pt-48 pb-20 md:pb-32 max-w-7xl mx-auto px-6 flex flex-col items-center">
        <div className="w-full max-w-2xl text-center mb-12">
          <h1 className="font-h1 text-4xl sm:text-5xl md:text-h1 text-primary-container mb-4">Contact Our Team</h1>
          <p className="font-body-lg text-base md:text-body-lg text-on-primary-container">Have questions about our premium dental services? Reach out and we'll get back to you shortly.</p>
        </div>
        <div className="w-full max-w-xl bg-white rounded-2xl shadow-[0_10px_40px_rgba(15,34,74,0.05)] border border-surface-container-high p-6 md:p-12">
          {isSubmitted ? (
            <div className="text-center py-12">
              <div className="w-16 h-16 bg-secondary/10 rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="material-symbols-outlined text-secondary text-3xl">check_circle</span>
              </div>
              <h2 className="font-h2 text-2xl text-primary mb-2">Message Sent Successfully!</h2>
              <p className="text-on-surface-variant mb-6">Thank you for reaching out. Our team will get back to you shortly.</p>
              <button 
                onClick={() => setIsSubmitted(false)}
                className="text-secondary font-semibold hover:underline"
              >
                Send another message
              </button>
            </div>
          ) : (
            <form className="space-y-8" onSubmit={handleSubmit(onSubmit)}>
              <div className="space-y-2">
                <label className="block text-label-sm font-label-sm text-primary-container uppercase tracking-widest" htmlFor="fullName">Full Name</label>
                <input 
                  {...register('fullName')}
                  className={`w-full px-4 py-4 rounded-xl border-2 bg-surface-container-low text-on-surface placeholder:text-outline-variant font-body-md focus:ring-2 focus:ring-secondary/20 focus:border-secondary outline-none transition-all duration-200 ${errors.fullName ? 'border-red-500' : 'border-surface-container-high'}`} 
                  id="fullName" 
                  placeholder="John Doe" 
                  type="text" 
                  aria-invalid={errors.fullName ? "true" : "false"}
                />
                {errors.fullName && <p className="text-red-500 text-sm mt-1">{errors.fullName.message}</p>}
              </div>
              <div className="space-y-2">
                <label className="block text-label-sm font-label-sm text-primary-container uppercase tracking-widest" htmlFor="email">Email Address</label>
                <input 
                  {...register('email')}
                  className={`w-full px-4 py-4 rounded-xl border-2 bg-surface-container-low text-on-surface placeholder:text-outline-variant font-body-md focus:ring-2 focus:ring-secondary/20 focus:border-secondary outline-none transition-all duration-200 ${errors.email ? 'border-red-500' : 'border-surface-container-high'}`} 
                  id="email" 
                  placeholder="john@example.com" 
                  type="email" 
                  aria-invalid={errors.email ? "true" : "false"}
                />
                {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email.message}</p>}
              </div>
              <div className="space-y-2">
                <label className="block text-label-sm font-label-sm text-primary-container uppercase tracking-widest" htmlFor="phone">Phone Number</label>
                <input 
                  {...register('phone')}
                  className={`w-full px-4 py-4 rounded-xl border-2 bg-surface-container-low text-on-surface placeholder:text-outline-variant font-body-md focus:ring-2 focus:ring-secondary/20 focus:border-secondary outline-none transition-all duration-200 ${errors.phone ? 'border-red-500' : 'border-surface-container-high'}`} 
                  id="phone" 
                  placeholder="+1 (555) 000-0000" 
                  type="tel" 
                  aria-invalid={errors.phone ? "true" : "false"}
                />
                {errors.phone && <p className="text-red-500 text-sm mt-1">{errors.phone.message}</p>}
              </div>
              <div className="space-y-2">
                <label className="block text-label-sm font-label-sm text-primary-container uppercase tracking-widest" htmlFor="message">Message / Inquiry</label>
                <textarea 
                  {...register('message')}
                  className={`w-full px-4 py-4 rounded-xl border-2 bg-surface-container-low text-on-surface placeholder:text-outline-variant font-body-md focus:ring-2 focus:ring-secondary/20 focus:border-secondary outline-none transition-all duration-200 min-h-[150px] resize-none ${errors.message ? 'border-red-500' : 'border-surface-container-high'}`} 
                  id="message" 
                  placeholder="How can we help you?"
                  aria-invalid={errors.message ? "true" : "false"}
                ></textarea>
                {errors.message && <p className="text-red-500 text-sm mt-1">{errors.message.message}</p>}
              </div>
              <div className="pt-4">
                <button disabled={isSubmitting} className="w-full bg-primary-container text-white py-5 rounded-xl font-button text-button shadow-xl hover:-translate-y-[2px] transition-all duration-200 active:scale-[0.98] disabled:opacity-70 disabled:hover:translate-y-0 disabled:cursor-not-allowed" type="submit">
                  {isSubmitting ? 'Sending...' : 'Send Message'}
                </button>
                <p className="mt-6 text-center text-on-primary-container text-sm">
                  By submitting, you agree to our <a className="text-secondary font-semibold hover:underline" href="#">Privacy Policy</a>.
                </p>
              </div>
            </form>
          )}
        </div>
      </main>

      <Footer />
    </>
  );
}
