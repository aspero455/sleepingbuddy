import React from 'react';

/**
 * BrandQuote Section
 * 
 * A minimalist quote section featuring a large serif typeface.
 * Based on the design instructions:
 * - Theme: light
 * - Background: Clean beige (#F5F1E9)
 * - Typography: Large serif (Playfair Display) for the quote, Monospace for the attribution
 * - Content: Sleep-focused testimonial attributed to MindBodyGreen
 */

const BrandQuote: React.FC = () => {
  return (
    <section 
      className="bg-[#F5F1E9] py-[80px] md:py-[120px] lg:py-[160px] flex flex-col items-center justify-center text-center px-6"
      aria-label="Publication Testimonial"
    >
      <div className="max-width-[1440px] mx-auto w-full container">
        <div className="flex flex-col items-center gap-8 md:gap-12">
          {/* Quote Text */}
          <h2 
            className="font-display text-[32px] md:text-[42px] lg:text-[48px] leading-[1.2] md:leading-[1.1] text-[#1A1C22] max-w-[800px] mx-auto"
            style={{ 
              fontWeight: 400,
              letterSpacing: '-0.02em',
            }}
          >
            “The most sophisticated approach to digital rest we&apos;ve seen. It doesn&apos;t just track sleep; it transforms how you recover.”
          </h2>

          {/* Attribution */}
          <div className="flex flex-col items-center gap-2">
            <span 
              className="font-mono text-[12px] md:text-[14px] font-medium uppercase tracking-[0.2em] text-[#1A1C22]"
            >
              MindBodyGreen
            </span>
            {/* Optional subtle highlight line under attribution as seen in original high-end layouts */}
            <div className="w-12 h-[1px] bg-[#D1CDC4] mt-2"></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BrandQuote;