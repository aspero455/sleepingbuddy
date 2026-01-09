"use client";

import React, { useState } from 'react';
import Image from 'next/image';
import { Star, ChevronLeft, ChevronRight, Quote } from 'lucide-react';

/**
 * ReviewsSlider Component
 * 
 * A redesigned split-layout review section with night-friendly dark aesthetic.
 */

const REVIEWS = [
  {
    id: 1,
    author: "Linh M.",
    rating: 5,
    text: "The AI Coach is a game changer. It's like having a sleep scientist in my pocket. My deep sleep has increased by 40% since I started following the personalized protocols.",
    date: "Jan 05, 2026",
    mentioning: "AI COACH, DEEP SLEEP PROTOCOL"
  },
  {
    id: 2,
    author: "Judith H.",
    rating: 5,
    text: "I've struggled with insomnia for years. Sleeping Daily helped me understand my circadian rhythm and finally get the rest I need. The soundscapes are incredible.",
    date: "Dec 20, 2025",
    mentioning: "SOUNDSCAPES, CIRCADIAN ALIGNMENT"
  },
  {
    id: 3,
    author: "Anna R.",
    rating: 5,
    text: "Amazing platform! The content library is so curated and high quality. I use the evening wind down meditation every single night now. My morning brain fog is completely gone.",
    date: "Dec 15, 2025",
    mentioning: "CONTENT LIBRARY, MEDITATION"
  }
];

const ReviewsSlider: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  const nextReview = () => {
    setActiveIndex((prev) => (prev + 1) % REVIEWS.length);
  };

  const prevReview = () => {
    setActiveIndex((prev) => (prev - 1 + REVIEWS.length) % REVIEWS.length);
  };

  const currentReview = REVIEWS[activeIndex];

  return (
    <section className="relative bg-gradient-to-b from-[#0a0f1c] to-[#1a1f3a] py-20 md:py-32 overflow-hidden">
      {/* Background Elements */}
      <div className="absolute top-1/4 right-0 w-96 h-96 bg-[#6b5b95]/10 rounded-full blur-[120px]" />
      <div className="absolute bottom-0 left-1/4 w-80 h-80 bg-[#2d6a73]/10 rounded-full blur-[100px]" />

      <div className="container relative z-10 mx-auto px-6 md:px-20">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-24">

          {/* Left Column: Reviews Content */}
          <div className="w-full lg:w-1/2">
            <div className="mb-12">
              <div className="flex items-center gap-3 mb-6">
                <div className="bg-gradient-to-r from-[#7dd3c8] to-[#6b5b95] px-4 py-2 rounded-full flex items-center gap-2">
                  <Star className="w-4 h-4 fill-white text-white" />
                  <span className="text-[12px] font-mono font-medium tracking-wider text-white">4.9/5.0</span>
                </div>
                <span className="text-[12px] font-mono font-medium text-[#7a8299] tracking-widest uppercase">
                  2,840 REVIEWS
                </span>
              </div>

              <h2 className="text-5xl md:text-7xl font-display text-white mb-6">
                Real <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#7dd3c8] to-[#9d8ccc]">Results.</span>
              </h2>

              <p className="text-[16px] text-[#a0a8c0] max-w-md leading-relaxed">
                Join thousands of others who have transformed their cognitive recovery with Sleeping Daily.
              </p>
            </div>

            {/* Testimonial Active Slide */}
            <div className="relative min-h-[300px]">
              <div className="mb-8 p-8 rounded-2xl backdrop-blur-xl bg-white/5 border border-white/10">
                <Quote size={32} className="text-[#7dd3c8]/30 mb-4" />

                <div className="flex items-center gap-4 mb-4">
                  <span className="font-sans font-medium text-white">{currentReview.author}</span>
                  <div className="flex gap-1">
                    {[...Array(currentReview.rating)].map((_, i) => (
                      <Star key={i} className="w-3 h-3 fill-[#7dd3c8] text-[#7dd3c8]" />
                    ))}
                  </div>
                </div>

                <blockquote className="text-lg md:text-xl font-sans leading-relaxed text-white/90 mb-6 italic">
                  "{currentReview.text}"
                </blockquote>

                <div className="flex flex-col gap-2">
                  <span className="text-[11px] font-mono text-[#7a8299] uppercase tracking-widest">
                    {currentReview.date}
                  </span>
                  <div className="flex items-center gap-2">
                    <span className="text-[11px] font-mono text-[#7a8299] uppercase tracking-widest">
                      USING:
                    </span>
                    <span className="text-[11px] font-mono text-[#7dd3c8] font-medium tracking-widest">
                      {currentReview.mentioning}
                    </span>
                  </div>
                </div>
              </div>

              {/* Slider Controls */}
              <div className="flex items-center justify-between">
                <div className="flex gap-2">
                  {REVIEWS.map((_, idx) => (
                    <button
                      key={idx}
                      onClick={() => setActiveIndex(idx)}
                      className={`h-[3px] rounded-full transition-all duration-300 ${idx === activeIndex
                          ? 'w-8 bg-gradient-to-r from-[#7dd3c8] to-[#9d8ccc]'
                          : 'w-3 bg-white/20 hover:bg-white/30'
                        }`}
                      aria-label={`Review page ${idx + 1}`}
                    />
                  ))}
                </div>

                <div className="flex gap-3">
                  <button
                    onClick={prevReview}
                    className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:bg-white/10 transition-all"
                    aria-label="Previous review"
                  >
                    <ChevronLeft size={18} className="text-white/60" />
                  </button>
                  <button
                    onClick={nextReview}
                    className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:bg-white/10 transition-all"
                    aria-label="Next review"
                  >
                    <ChevronRight size={18} className="text-white/60" />
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Lifestyle Image */}
          <div className="w-full lg:w-1/2 relative aspect-[4/5] rounded-3xl overflow-hidden group border border-white/10">
            <Image
              src="/images/hero-main.png"
              alt="Peaceful sleep environment"
              fill
              className="object-cover transition-transform duration-700 group-hover:scale-105"
              sizes="(max-width: 768px) 100vw, 50vw"
            />

            {/* Gradient Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#0a0f1c]/60 via-transparent to-transparent" />

            {/* Glassmorphic Secondary Overlay */}
            <div className="absolute bottom-8 right-8 w-40 h-40 backdrop-blur-xl bg-white/10 rounded-2xl p-4 flex items-center justify-center border border-white/10 group-hover:border-white/20 transition-all">
              <div className="relative w-full h-full overflow-hidden rounded-xl">
                <Image
                  src="/images/deep-sleep.png"
                  fill
                  alt="Deep sleep protocol preview"
                  className="object-cover"
                />
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default ReviewsSlider;