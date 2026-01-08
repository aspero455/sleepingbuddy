import React from 'react';
import Image from 'next/image';
import { Plus } from 'lucide-react';

/**
 * ExpertEndorsement component
 * 
 * Design Instructions:
 * Clone the expert advice featurette with a floating headshot card over a muted lavender background,
 * emphasizing authoritative trust for AI sleep coaching.
 * 
 * High Level Design Reference:
 * - Color: Muted Lavender (#9E9BC7), Brand Yellow (#F9D949)
 * - Typography: Playfair Display for headers, Inter for body, Monospace for labels
 * - Visuals: Glassmorphism, rounded corners (8px for cards, 20px+ for expert pill)
 */

export default function ExpertEndorsement() {
  return (
    <section className="relative overflow-hidden bg-background section-padding">
      <div className="container mx-auto px-6 md:px-20">
        <div className="flex flex-col items-center">
          {/* Section Header Label */}
          <p className="text-caps-mono text-center mb-6 text-muted-foreground">
            Loved by Sleep Specialists.
          </p>

          {/* Expert Highlight Pill Card */}
          <div className="relative z-10 w-full max-w-[580px]">
            <div className="bg-brand-yellow rounded-[24px] p-4 flex items-center justify-between shadow-sm transition-transform duration-500 hover:scale-[1.02]">
              <div className="flex items-center gap-4">
                {/* Circular Headshot Container */}
                <div className="relative w-16 h-16 rounded-lg overflow-hidden flex-shrink-0 border-2 border-white/20">
                  <Image
                    src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/f86b5a40-7742-4cbb-8507-30ce24e8a109-resore-com/assets/images/skin-expert-1-22.webp"
                    alt="Dr. Chloe Butler"
                    fill
                    className="object-cover"
                    sizes="64px"
                  />
                </div>
                
                <div className="flex flex-col">
                  <h3 className="font-display text-[24px] leading-tight text-primary">
                    Sleep expert says...
                  </h3>
                  <p className="text-caps-mono text-[10px] tracking-widest text-primary/80 mt-1">
                    DR. CHLOE BUTLER
                  </p>
                </div>
              </div>

              {/* Interaction Icon */}
              <button className="flex items-center justify-center w-12 h-12 rounded-full border border-primary/20 bg-white/10 hover:bg-white/20 transition-colors">
                <Plus className="w-5 h-5 text-primary" strokeWidth={1.5} />
              </button>
            </div>
          </div>

          {/* Secondary Content / Quote (Mobile/Desktop variation context) */}
          <div className="mt-20 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <h2 className="font-display text-[32px] md:text-[48px] leading-[1.1] text-primary">
                Dr. Chloe on <br />
                AI Sleep Coaching
              </h2>
              <div className="space-y-4 max-w-lg">
                <p className="font-sans text-[16px] md:text-[18px] leading-relaxed text-primary/80">
                  “I&apos;m passionate about rhythmic health and neuro-restoration. It&apos;s easy to forget how vital biological consistency is for cognitive recovery. We can maintain the best routines, but without data-driven optimization, we often miss the mark by hours.”
                </p>
                <p className="font-sans text-[16px] md:text-[18px] leading-relaxed text-primary/80">
                  “I love the fact that this AI bridges the gap between clinical science and daily habit. The precision coaching ensures your circadian rhythm stays intact and soothed, adapting to your life in real-time.”
                </p>
                <p className="font-mono text-[14px] uppercase tracking-wider text-secondary font-medium pt-2">
                  — Dr. Chloe Butler, PhD Sleep Science
                </p>
              </div>
            </div>

            {/* Visual Balance Component: Muted Lavender Geometric/Technical element */}
            <div className="relative aspect-square w-full max-w-[500px] mx-auto">
              <div className="absolute inset-0 bg-brand-lavender/10 rounded-[40px] transform rotate-3 scale-95 transition-transform duration-700 hover:rotate-0" />
              <div className="absolute inset-0 overflow-hidden rounded-[40px] glass-card shadow-xl flex items-center justify-center border border-white/40">
                <div className="relative w-full h-full opacity-90">
                   <Image
                    src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/f86b5a40-7742-4cbb-8507-30ce24e8a109-resore-com/assets/images/skin-expert-2-23.webp"
                    alt="Clinical environment"
                    fill
                    className="object-cover mix-blend-multiply grayscale hover:grayscale-0 transition-all duration-1000"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-brand-lavender/30 to-transparent" />
                </div>
                
                {/* Floating Micro-Card Over Image */}
                <div className="absolute bottom-6 left-6 right-6 p-6 bg-white/60 backdrop-blur-md rounded-xl border border-white/50 shadow-sm">
                   <p className="text-caps-mono text-[10px] text-secondary mb-2">Efficiency Rating</p>
                   <div className="flex items-baseline gap-2">
                     <span className="font-display text-4xl text-primary">99.6%</span>
                   </div>
                   <p className="text-[12px] text-primary/70 mt-1 leading-tight">Effectiveness in rhythm regulation through AI feedback loops.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Background Decorative Element */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 w-[30vw] h-[30vw] bg-brand-highlight/20 blur-[120px] rounded-full -z-10" />
      <div className="absolute bottom-0 right-0 w-[40vw] h-[40vw] bg-brand-lavender/5 blur-[100px] rounded-full -z-10" />
    </section>
  );
}