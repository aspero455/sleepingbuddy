import React from 'react';
import Image from 'next/image';

/**
 * ProgramSelection Component
 * 
 * A pixel-perfect clone of the two-column product/program selection section.
 * Adapted for "Daily Routine Plan" and "Deep Sleep Protocol".
 * 
 * Features:
 * - Two-column responsive grid
 * - Frosted glass (glassmorphism) overlay buttons
 * - Soft-focus photography style (simulated with provided assets)
 * - Typography and colors matched to the high-level design system
 */

const programs = [
  {
    id: 'daily-routine',
    title: 'Daily Routine Plan',
    priceLabel: 'STARTING AT $49.50',
    imageUrl: 'https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/f86b5a40-7742-4cbb-8507-30ce24e8a109-resore-com/assets/images/Product_Page_Body_Towel_White_4-15.webp',
    alt: 'Daily Restorative Routine Navigation',
  },
  {
    id: 'deep-sleep',
    title: 'Deep Sleep Protocol',
    priceLabel: 'STARTING AT $69.50',
    imageUrl: 'https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/f86b5a40-7742-4cbb-8507-30ce24e8a109-resore-com/assets/images/product-face-towel-2-14.webp',
    alt: 'Deep Sleep Guided Protocol Navigation',
  },
];

export default function ProgramSelection() {
  return (
    <section className="bg-background py-0 md:py-2">
      <div className="container-fluid px-2 md:px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-2 md:gap-4">
          {programs.map((program) => (
            <div 
              key={program.id} 
              className="relative group overflow-hidden bg-[#E5E2DA] aspect-[4/5] md:aspect-square lg:aspect-[4/5]"
              style={{ borderRadius: '4px' }}
            >
              {/* Image with soft-focus / lifestyle aesthetic */}
              <div className="absolute inset-0 transition-transform duration-700 ease-out group-hover:scale-105">
                <Image
                  src={program.imageUrl}
                  alt={program.alt}
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 50vw"
                  priority
                />
              </div>

              {/* Glassmorphic Overlay Card */}
              <div className="absolute bottom-6 left-1/2 -translate-x-1/2 w-[90%] md:w-[85%] lg:w-[420px]">
                <div className="glass-ui rounded-sm p-4 md:p-6 flex items-center justify-between gap-4 backdrop-blur-[20px] bg-white/40 border border-white/20 shadow-sm transition-all duration-300 hover:bg-white/50">
                  <div className="flex flex-col gap-1">
                    <h3 className="font-display text-xl md:text-2xl text-primary leading-tight">
                      {program.title}
                    </h3>
                    <span className="text-caps-mono text-[10px] md:text-[11px] tracking-[0.1em] text-primary/70">
                      {program.priceLabel}
                    </span>
                  </div>

                  <button 
                    className="flex-shrink-0 px-4 py-2.5 border border-primary/20 bg-transparent text-caps-mono text-[10px] md:text-[11px] hover:bg-primary hover:text-white transition-colors duration-300"
                    style={{ borderRadius: '2px' }}
                  >
                    Explore Program
                  </button>
                </div>
              </div>

              {/* Subtle gradient overlay for better text readability at the bottom */}
              <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-black/10 to-transparent pointer-events-none" />
            </div>
          ))}
        </div>
      </div>

      <style jsx global>{`
        .glass-ui {
          background: rgba(255, 255, 255, 0.4);
          backdrop-filter: blur(20px);
          -webkit-backdrop-filter: blur(20px);
          border: 1px solid rgba(255, 255, 255, 0.2);
        }
        
        .text-caps-mono {
          font-family: var(--font-mono, "JetBrains Mono", monospace);
          text-transform: uppercase;
          letter-spacing: 0.1em;
          font-weight: 500;
        }

        .container-fluid {
          width: 100%;
          max-width: 1720px;
          margin-left: auto;
          margin-right: auto;
        }
      `}</style>
    </section>
  );
}