"use client";

import React, { useState } from "react";
import Image from "next/image";
import { Plus, Minus, Quote, GraduationCap } from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * ExpertTestimonial Component
 * A redesigned "Expert Says" section with a night-friendly aesthetic featuring
 * a floating badge that expands into a full testimonial card.
 */
export default function ExpertTestimonial() {
  const [isOpen, setIsOpen] = useState(false);

  // Expert data - Adapted for Sleep Science
  const expert = {
    name: "Dr. Marcus Chen",
    role: "Sleep Scientist",
    title: "Dr. Marcus on Circadian Health",
    shortQuote: "Sleep science expert says...",
    image: "https://images.unsplash.com/photo-1559839734-2b71f1536783?q=80&w=2070&auto=format&fit=crop",
    fullTestimonial: `I'm passionate about circadian biology and cognitive health. It's easy to forget how fundamental deep, restorative rest is to our daily performance. Many people optimize their diet and exercise but ignore the neurological environment of their sleep. I love the integration of AI-driven routines in the Sleeping Daily platform because it ensures a personalized approach to recovery. Maintaining a consistent circadian rhythm isn't just about feeling rested; it's about reducing long-term stress markers and ensuring your brain stays in an optimal state for memory consolidation and emotional processing.`
  };

  return (
    <section className="relative w-full py-[120px] bg-gradient-to-b from-[#0a0f1c] to-[#1a1f3a] flex flex-col items-center justify-center overflow-hidden">
      {/* Background Elements */}
      <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-[#6b5b95]/10 rounded-full blur-[120px]" />
      <div className="absolute bottom-1/4 left-1/4 w-80 h-80 bg-[#2d6a73]/10 rounded-full blur-[100px]" />

      {/* Small Label above the badge */}
      <div
        className="mb-8 text-center"
      >
        <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#9d8ccc]/10 backdrop-blur-sm border border-[#9d8ccc]/20 text-[#c4b7e0] text-[11px] font-mono tracking-widest uppercase">
          <GraduationCap size={12} />
          Expert Endorsed
        </span>
      </div>

      <div className="relative w-full max-w-[1440px] px-6 flex flex-col items-center">
        {/* Floating Badge / Accordion Container */}
        <div
          className={cn(
            "relative transition-all duration-700 ease-[cubic-bezier(0.4,0,0.2,1)] overflow-hidden cursor-pointer",
            isOpen
              ? "w-full max-w-[800px] rounded-3xl backdrop-blur-xl bg-white/5 border border-white/10 shadow-2xl p-8 md:p-12 mb-20"
              : "w-[360px] md:w-[440px] h-[100px] rounded-full bg-gradient-to-r from-[#6b5b95] to-[#4c3f91] flex items-center hover:scale-[1.02] hover:shadow-[0_0_40px_rgba(107,91,149,0.4)] transition-all"
          )}
          onClick={() => setIsOpen(!isOpen)}
        >
          {/* Header Area (Always Visible) */}
          <div className={cn(
            "flex items-center w-full",
            isOpen ? "mb-10 items-start justify-between" : "px-5"
          )}>
            <div className="flex items-center gap-4">
              {/* Expert Headshot */}
              <div className={cn(
                "relative overflow-hidden transition-all duration-500 rounded-full border-2",
                isOpen
                  ? "w-[80px] h-[80px] border-[#7dd3c8]/30"
                  : "w-[64px] h-[64px] border-white/20"
              )}>
                <Image
                  src={expert.image}
                  alt={expert.name}
                  fill
                  className="object-cover"
                />
              </div>

              {/* Text for Badge Mode */}
              {!isOpen && (
                <div className="flex flex-col">
                  <span
                    className="text-[18px] md:text-[20px] font-display text-white italic"
                  >
                    {expert.shortQuote}
                  </span>
                  <span
                    className="text-[11px] font-mono uppercase tracking-[0.1em] text-white/70"
                  >
                    {expert.name.toUpperCase()}
                  </span>
                </div>
              )}
            </div>

            {/* Toggle Icon */}
            <div className={cn(
              "flex items-center justify-center rounded-full transition-all duration-300",
              isOpen
                ? "w-12 h-12 bg-white/10 border border-white/20"
                : "ml-auto w-10 h-10 bg-white/10 border border-white/20"
            )}>
              {isOpen ? (
                <Minus className="w-5 h-5 text-white" />
              ) : (
                <Plus className="w-5 h-5 text-white" />
              )}
            </div>
          </div>

          {/* Expanded Content */}
          <div className={cn(
            "transition-all duration-700 ease-in-out origin-top",
            isOpen ? "opacity-100 max-h-[1000px] translate-y-0" : "opacity-0 max-h-0 -translate-y-4 overflow-hidden pointer-events-none"
          )}>
            <div className="flex items-start gap-4 mb-8">
              <Quote size={40} className="text-[#7dd3c8]/30 flex-shrink-0" />
            </div>

            <h2
              className="text-[32px] md:text-[42px] leading-[1.1] mb-8 font-display text-white"
            >
              {expert.title}
            </h2>

            <p
              className="text-[16px] md:text-[18px] leading-[1.8] text-[#a0a8c0] mb-8"
            >
              {expert.fullTestimonial}
            </p>

            <div
              className="text-[14px] font-mono tracking-[0.05em] text-[#7dd3c8]"
            >
              — {expert.name}, {expert.role}
            </div>
          </div>
        </div>
      </div>

      {/* Background Decorative Element */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[140%] h-[140%] pointer-events-none opacity-[0.02] select-none">
        <h1 className="text-[30vw] font-display whitespace-nowrap text-white">SLEEP SCIENCE</h1>
      </div>
    </section>
  );
}