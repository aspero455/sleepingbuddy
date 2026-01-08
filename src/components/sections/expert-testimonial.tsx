"use client";

import React, { useState } from "react";
import Image from "next/image";
import { Plus, Minus } from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * ExpertTestimonial Component
 * A clone of the "Expert Says" section featuring a floating yellow-gold badge
 * that expands into a full testimonial card.
 * 
 * Replaced Dermatologist with Sleep Scientist as per instructions.
 */
export default function ExpertTestimonial() {
  const [isOpen, setIsOpen] = useState(false);

  // Expert data - Adapted for Sleep Science
  const expert = {
    name: "Dr. Marcus Chen",
    role: "Sleep Scientist",
    title: "Dr. Marcus on Circadian Health",
    shortQuote: "Sleep science expert says...",
    image: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/f86b5a40-7742-4cbb-8507-30ce24e8a109-resore-com/assets/images/skin-expert-1-22.webp",
    fullTestimonial: `I’m passionate about circadian biology and cognitive health. It’s easy to forget how fundamental deep, restorative rest is to our daily performance. Many people optimize their diet and exercise but ignore the chemical environment of their sleep space. I love the integration of Silverbac™ technology in the Sleeping Daily textile line because it ensures a hypoallergenic environment free from common triggers. Maintaining a clean, soft surface against your skin isn't just about comfort; it's about reducing cortisol spikes and ensuring your body stays in a parasympathetic state throughout the night. Plus, the aesthetic perfectly complements a mindful bedroom design.`
  };

  return (
    <section className="relative w-full py-[120px] bg-[#F5F1E9] flex flex-col items-center justify-center overflow-hidden">
      {/* Small Label above the badge */}
      <div 
        className="mb-8 text-center text-[#1A1C22] opacity-60 font-mono text-[12px] uppercase tracking-[0.1em]"
        style={{ fontFamily: "var(--font-mono)" }}
      >
        Loved by Scientists.
      </div>

      <div className="relative w-full max-w-[1440px] px-6 flex flex-col items-center">
        {/* Floating Badge / Accordion Container */}
        <div 
          className={cn(
            "relative transition-all duration-700 ease-[cubic-bezier(0.4,0,0.2,1)] overflow-hidden cursor-pointer",
            isOpen 
              ? "w-full max-w-[800px] rounded-[8px] bg-white shadow-xl p-8 md:p-12 mb-20" 
              : "w-[360px] md:w-[420px] h-[90px] rounded-[100px] bg-[#F1C40F] flex items-center hover:scale-[1.02]"
          )}
          onClick={() => setIsOpen(!isOpen)}
        >
          {/* Header Area (Always Visible) */}
          <div className={cn(
            "flex items-center w-full",
            isOpen ? "mb-10 items-start justify-between" : "px-4"
          )}>
            <div className="flex items-center gap-4">
              {/* Expert Headshot */}
              <div className={cn(
                "relative overflow-hidden transition-all duration-500 rounded-full",
                isOpen ? "w-[80px] h-[80px]" : "w-[60px] h-[60px]"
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
                    className="text-[18px] md:text-[20px] font-display text-[#1A1C22] italic"
                    style={{ fontFamily: "var(--font-display)" }}
                  >
                    {expert.shortQuote}
                  </span>
                  <span 
                    className="text-[11px] font-mono uppercase tracking-[0.1em] text-[#1A1C22]"
                    style={{ fontFamily: "var(--font-mono)" }}
                  >
                    {expert.name.toUpperCase()}
                  </span>
                </div>
              )}
            </div>

            {/* Toggle Icon */}
            <div className={cn(
              "flex items-center justify-center rounded-full border border-black/10 transition-all duration-300",
              isOpen 
                ? "w-12 h-12 bg-white" 
                : "ml-auto w-10 h-10 border-dashed"
            )}>
              {isOpen ? (
                <Minus className="w-5 h-5 text-[#1A1C22]" />
              ) : (
                <Plus className="w-5 h-5 text-[#1A1C22]" />
              )}
            </div>
          </div>

          {/* Expanded Content */}
          <div className={cn(
            "transition-all duration-700 ease-in-out origin-top",
            isOpen ? "opacity-100 max-h-[1000px] translate-y-0" : "opacity-0 max-h-0 -translate-y-4 overflow-hidden pointer-events-none"
          )}>
            <h2 
              className="text-[32px] md:text-[42px] leading-[1.1] mb-8 font-display text-[#1A1C22]"
              style={{ fontFamily: "var(--font-display)" }}
            >
              {expert.title}
            </h2>
            
            <p 
              className="text-[16px] md:text-[18px] leading-[1.8] text-[#1A1C22] mb-8 font-sans"
              style={{ fontFamily: "var(--font-sans)" }}
            >
              {expert.fullTestimonial}
            </p>

            <div 
              className="text-[14px] font-mono tracking-[0.05em] text-[#1A1C22]"
              style={{ fontFamily: "var(--font-mono)" }}
            >
              — {expert.name}, {expert.role}
            </div>
          </div>
        </div>
      </div>

      {/* Background Decorative Element (Optional, based on 'calm breathing space' requirement) */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[140%] h-[140%] pointer-events-none opacity-[0.03] select-none">
        <h1 className="text-[30vw] font-display whitespace-nowrap text-[#1A1C22]">SLEEP SCIENCE</h1>
      </div>
    </section>
  );
}

/**
 * Styling Notes based on Computed Styles & High Level Design:
 * - Font Sizes: Heading 42px (Serif), Body 16-18px (Sans), Labels 12px (Mono)
 * - Transitions: 700ms cubic-bezier for a "high-end" feel.
 * - Colors: Background #F5F1E9, Text #1A1C22, Accent Badge #F1C40F (Golden Yellow).
 * - Spacing: Section padding 120px. 
 */