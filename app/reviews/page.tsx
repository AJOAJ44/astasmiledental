'use client';

import React, { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import Header from '../components/Header';
import Footer from '../components/Footer';
import InkBleed from '../components/InkBleed';
import { motion } from 'framer-motion';

const reviewSchema = z.object({
  name: z.string().min(2, 'Full name must be at least 2 characters'),
  treatment: z.string().min(1, 'Please select a procedure'),
  review: z.string().min(10, 'Review must be at least 10 characters'),
  rating: z.number().min(1, 'Please select a rating').max(5),
});

type ReviewFormValues = z.infer<typeof reviewSchema>;

interface GoogleReview {
  author_name: string;
  rating: number;
  text: string;
  relative_time_description: string;
  profile_photo_url?: string;
}

const staticReviews = [
  { name: "Sarah Jenkins", text: "\"The high-tech approach at Asta Smile completely changed my perspective on dental visits. My veneers look incredibly natural, and the process was entirely painless. Truly a premium experience.\"", proc: "Cosmetic Veneers" },
  { name: "David Miller", text: "\"I came in for emergency care and was blown away by the efficiency. The team used 3D imaging to show me exactly what was happening. I felt completely informed and in good hands.\"", proc: "Emergency Root Canal" },
  { name: "Elena Rodriguez", text: "\"Best dental experience I've ever had. The staff is so welcoming, and the clinic feels more like a high-end spa than a dentist's office. My whitening results are spectacular.\"", proc: "Laser Whitening" },
  { name: "Marcus Thorne", text: "\"The precision and attention to detail during my implant procedure were remarkable. Asta Smile truly lives up to its name. The digital workflow made the whole process seamless.\"", proc: "Dental Implants" },
  { name: "Sophie Chen", text: "\"Invisalign with Asta Smile was such a smooth journey. Every appointment was on time, and the tracking technology kept me motivated. My smile has never looked better.\"", proc: "Invisalign Journey" },
  { name: "James Wilson", text: "\"The standard of hygiene and clinical precision here is unmatched. They make sure you are comfortable at every step. I've recommended Asta Smile to all my colleagues.\"", proc: "Routine Check-up" },
];

const PLACE_ID = '0x3e5f6bcde948ef29:0x89a74d042f36dae9';

export default function ReviewsPage() {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [googleReviews, setGoogleReviews] = useState<GoogleReview[]>([]);
  const [googleRating, setGoogleRating] = useState(0);
  const [totalRatings, setTotalRatings] = useState(0);
  const [reviewsLoading, setReviewsLoading] = useState(true);

  useEffect(() => {
    async function fetchGoogleReviews() {
      try {
        const res = await fetch('/api/google-reviews');
        const data = await res.json();
        if (data.reviews) {
          setGoogleReviews(data.reviews);
          setGoogleRating(data.rating);
          setTotalRatings(data.totalRatings);
        }
      } catch {
        console.error('Failed to load Google reviews');
      } finally {
        setReviewsLoading(false);
      }
    }
    fetchGoogleReviews();
  }, []);

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<ReviewFormValues>({
    resolver: zodResolver(reviewSchema),
    defaultValues: { rating: 0 }
  });

  const rating = watch('rating');

  const onSubmit = async (data: ReviewFormValues) => {
    try {
      const response = await fetch('/api/reviews', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...data, rating: data.rating.toString() }),
      });
      if (response.ok) {
        setIsSubmitted(true);
        reset();
      } else {
        alert('Failed to submit review. Please try again.');
      }
    } catch {
      alert('An error occurred. Please try again later.');
    }
  };

  return (
    <>
      <Header />
      <main className="pt-32 md:pt-[120px]">
        <section className="max-w-7xl mx-auto px-6 md:px-8 py-16 md:py-[120px] text-center">
          <span className="text-secondary font-label-sm uppercase tracking-widest mb-4 block">Patient Voices</span>
          <InkBleed as="h1" className="font-h1 text-4xl sm:text-5xl md:text-h1 text-on-background mb-6">Experience the Transformation</InkBleed>
          <p className="font-body-lg text-body-lg text-on-surface-variant max-w-2xl mx-auto">Discover why thousands of patients trust Asta Smile Dental Clinic for their dental health.</p>
        </section>

        {/* Google Reviews Widget */}
        <section className="max-w-7xl mx-auto px-6 md:px-8 pb-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="bg-gradient-to-br from-primary to-primary/90 rounded-2xl p-8 md:p-12 text-white text-center relative overflow-hidden"
          >
            <div className="absolute inset-0 opacity-10">
              <div className="absolute top-[-50%] left-[-50%] w-full h-full bg-secondary-container/30 rounded-full blur-[100px]" />
              <div className="absolute bottom-[-50%] right-[-50%] w-full h-full bg-secondary/20 rounded-full blur-[100px]" />
            </div>
            <div className="relative z-10">
              <div className="flex items-center justify-center gap-2 mb-4">
                <svg className="w-6 h-6" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" /></svg>
                <span className="text-lg font-semibold">Google Reviews</span>
              </div>
              {reviewsLoading ? (
                <div className="flex items-center justify-center gap-2">
                  <span className="material-symbols-outlined animate-spin">refresh</span>
                  <span>Loading reviews...</span>
                </div>
              ) : (
                <>
                  <div className="flex items-center justify-center gap-3 mb-2">
                    <span className="text-5xl md:text-6xl font-black">{googleRating || '4.9'}</span>
                    <div className="text-left">
                      <div className="flex text-yellow-400 text-2xl">
                        {[...Array(5)].map((_, i) => (
                          <span key={i} className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
                        ))}
                      </div>
                      <p className="text-white/70 text-sm">Based on {totalRatings ? totalRatings.toLocaleString() : '42,000'}+ reviews</p>
                    </div>
                  </div>
                  <a
                    href={`https://search.google.com/local/reviews?placeid=${PLACE_ID}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 mt-6 bg-white text-primary px-8 py-3 rounded-full font-semibold hover:bg-secondary-container transition-colors"
                  >
                    <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" /></svg>
                    Write a Review
                  </a>
                </>
              )}
            </div>
          </motion.div>
        </section>

        {/* Google Reviews Grid */}
        {googleReviews.length > 0 && (
          <section className="max-w-7xl mx-auto px-6 md:px-8 pb-12">
            <h2 className="font-h2 text-2xl md:text-h2 text-primary mb-8">What Our Google Visitors Say</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {googleReviews.map((review, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1, duration: 0.4 }}
                  className="bg-white p-6 rounded-xl border border-gray-100 shadow-[0_4px_20px_rgba(15,34,74,0.06)]"
                >
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-10 h-10 bg-gradient-to-br from-secondary/30 to-secondary/10 rounded-full flex items-center justify-center text-primary font-bold text-sm">
                      {review.author_name.charAt(0)}
                    </div>
                    <div>
                      <p className="font-semibold text-primary text-sm">{review.author_name}</p>
                      <p className="text-xs text-on-surface-variant">{review.relative_time_description}</p>
                    </div>
                  </div>
                  <div className="flex text-yellow-500 text-sm mb-3">
                    {[...Array(5)].map((_, i) => (
                      <span key={i} className="material-symbols-outlined text-base" style={{ fontVariationSettings: i < review.rating ? "'FILL' 1" : "'FILL' 0" }}>star</span>
                    ))}
                  </div>
                  <p className="text-sm text-on-surface-variant leading-relaxed">{review.text}</p>
                </motion.div>
              ))}
            </div>
          </section>
        )}

        {/* Static Reviews */}
        <section className="max-w-7xl mx-auto px-6 md:px-8 pb-16 md:pb-[120px]">
          <h2 className="font-h2 text-2xl md:text-h2 text-primary mb-8">Patient Testimonials</h2>
          <div className="columns-1 md:columns-2 lg:columns-3 gap-6 space-y-6">
            {staticReviews.map((review, i) => (
              <div key={i} className="break-inside-avoid bg-white p-8 rounded-xl border border-gray-100 shadow-[0_30px_40px_rgba(15,34,74,0.04)] hover:border-secondary transition-colors duration-300 group">
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-16 h-16 rounded-full bg-gradient-to-br from-secondary/30 to-secondary/10 flex items-center justify-center text-primary font-bold text-xl">
                    {review.name.charAt(0)}
                  </div>
                  <div>
                    <InkBleed as="h3" className="font-h3 text-h3 text-primary">{review.name}</InkBleed>
                    <div className="flex text-secondary-container">
                      {[...Array(5)].map((_, i) => (
                        <span key={i} className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
                      ))}
                    </div>
                  </div>
                </div>
                <p className="font-body-md text-on-surface-variant italic mb-4">{review.text}</p>
                <span className="text-label-sm font-label-sm text-secondary">Procedure: {review.proc}</span>
              </div>
            ))}
          </div>
        </section>

        {/* Review Form */}
        <section className="bg-surface-container py-16 md:py-[120px]">
          <div className="max-w-3xl mx-auto px-6 md:px-8 bg-white rounded-2xl p-8 md:p-12 shadow-[0_40px_60px_rgba(15,34,74,0.08)]">
            <div className="text-center mb-12">
              <InkBleed as="h2" className="font-h2 text-3xl md:text-h2 text-primary mb-4">Share Your Experience</InkBleed>
              <p className="font-body-md text-on-surface-variant">Your feedback helps us continue providing the highest standard of dental care.</p>
            </div>
            {isSubmitted ? (
              <div className="bg-green-50 text-green-800 p-8 rounded-xl text-center border border-green-100">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="material-symbols-outlined text-3xl text-green-600">check_circle</span>
                </div>
                <InkBleed as="h3" className="text-2xl font-bold mb-2">Thank You!</InkBleed>
                <p className="text-green-700">Your review has been successfully submitted. We appreciate your feedback.</p>
                <button onClick={() => setIsSubmitted(false)} className="mt-6 text-green-600 font-semibold hover:text-green-800 underline">
                  Submit another review
                </button>
              </div>
            ) : (
              <form className="space-y-6" onSubmit={handleSubmit(onSubmit)}>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="font-label-sm text-label-sm text-on-surface">Full Name</label>
                    <input {...register('name')} className={`w-full px-4 py-3 rounded-lg border focus:outline-none focus:border-secondary focus:ring-1 focus:ring-secondary transition-all font-body-md ${errors.name ? 'border-red-500' : 'border-gray-300'}`} placeholder="John Doe" type="text" />
                    {errors.name && <p className="text-red-500 text-sm">{errors.name.message}</p>}
                  </div>
                  <div className="space-y-2">
                    <label className="font-label-sm text-label-sm text-on-surface">Procedure</label>
                    <select {...register('treatment')} className={`w-full px-4 py-3 rounded-lg border focus:outline-none focus:border-secondary focus:ring-1 focus:ring-secondary transition-all font-body-md ${errors.treatment ? 'border-red-500' : 'border-gray-300'}`}>
                      <option value="">Select a procedure...</option>
                      <option value="Routine Cleaning">Routine Cleaning</option>
                      <option value="Cosmetic Dentistry">Cosmetic Dentistry</option>
                      <option value="Orthodontics">Orthodontics</option>
                      <option value="Dental Implants">Dental Implants</option>
                      <option value="Other">Other</option>
                    </select>
                    {errors.treatment && <p className="text-red-500 text-sm">{errors.treatment.message}</p>}
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="font-label-sm text-label-sm text-on-surface">Rating</label>
                  <div className="flex gap-2 text-secondary-container">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <span key={star} onClick={() => setValue('rating', star, { shouldValidate: true })}
                        className="material-symbols-outlined cursor-pointer hover:scale-110 transition-transform text-3xl"
                        style={{ fontVariationSettings: rating >= star ? "'FILL' 1" : "'FILL' 0" }}
                      >star</span>
                    ))}
                  </div>
                  {errors.rating && <p className="text-red-500 text-sm">{errors.rating.message}</p>}
                </div>
                <div className="space-y-2">
                  <label className="font-label-sm text-label-sm text-on-surface">Your Story</label>
                  <textarea {...register('review')} className={`w-full px-4 py-3 rounded-lg border focus:outline-none focus:border-secondary focus:ring-1 focus:ring-secondary transition-all font-body-md ${errors.review ? 'border-red-500' : 'border-gray-300'}`} placeholder="Describe your experience with our team..." rows={4}></textarea>
                  {errors.review && <p className="text-red-500 text-sm">{errors.review.message}</p>}
                </div>
                <button className={`w-full bg-primary text-white font-button py-4 rounded-lg transition-colors shadow-lg flex items-center justify-center gap-2 ${isSubmitting ? 'opacity-70 cursor-not-allowed' : 'hover:bg-primary/90'}`} type="submit" disabled={isSubmitting}>
                  {isSubmitting ? (
                    <><span className="material-symbols-outlined animate-spin">refresh</span> Submitting...</>
                  ) : 'Submit My Review'}
                </button>
              </form>
            )}
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
