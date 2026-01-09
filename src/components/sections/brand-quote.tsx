"use client";

import React from 'react';
import { Quote, Sparkles } from 'lucide-react';

/**
 * BrandQuote Section
 * 
 * A minimalist quote section with night-friendly dark aesthetic.
 */

const BrandQuote: React.FC = () => {
  return (
    <section
      className="relative bg-gradient-to-b from-[#1a1f3a] to-[#0a0f1c] py-[80px] md:py-[120px] lg:py-[160px] flex flex-col items-center justify-center text-center px-6 overflow-hidden"
      aria-label="Publication Testimonial"
    >
      {/* Background Elements */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-[#6b5b95]/5 rounded-full blur-[150px]" />

      <div className="max-width-[1440px] mx-auto w-full container relative z-10">
        <div className="flex flex-col items-center gap-8 md:gap-12">
          {/* Decorative Quote Icon */}
          <div className="w-16 h-16 rounded-full bg-gradient-to-br from-[#7dd3c8]/20 to-[#6b5b95]/20 backdrop-blur-sm border border-white/10 flex items-center justify-center">
            <Quote size={24} className="text-[#7dd3c8]" />
          </div>

          {/* Quote Text */}
          <h2
            className="font-display text-[28px] md:text-[42px] lg:text-[52px] leading-[1.2] md:leading-[1.1] text-white max-w-[900px] mx-auto"
            style={{
              fontWeight: 400,
              letterSpacing: '-0.02em',
            }}
          >
            "The most sophisticated approach to <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#7dd3c8] to-[#9d8ccc]">digital rest</span> we've seen. It doesn't just track sleep; it <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#9d8ccc] to-[#c4a7e7]">transforms</span> how you recover."
          </h2>

          {/* Attribution */}
          <div className="flex flex-col items-center gap-3 mt-4">
            <div className="flex items-center gap-2">
              <Sparkles size={14} className="text-[#7dd3c8]" />
              <span
                className="font-mono text-[12px] md:text-[14px] font-medium uppercase tracking-[0.2em] text-white"
              >
                MindBodyGreen
              </span>
            </div>
            {/* Gradient line under attribution */}
            <div className="w-16 h-[2px] bg-gradient-to-r from-[#7dd3c8] to-[#9d8ccc] rounded-full"></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BrandQuote;