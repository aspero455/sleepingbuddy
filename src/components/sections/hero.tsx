import React from 'react';
import Image from 'next/image';

const HeroSection = () => {
  return (
    <section className="relative w-full min-h-[800px] flex flex-col md:flex-row bg-[#F5F1E9] overflow-hidden">
      {/* Left Content Area */}
      <div className="w-full md:w-1/2 flex flex-col justify-between p-10 md:p-20 lg:p-24 xl:p-32 z-10">
        <div className="mt-20 md:mt-32">
          <h1 className="font-display text-[64px] md:text-[84px] text-[#1A1C22] leading-[1.1] tracking-[-0.02em] max-w-[500px]">
            Your Mind will <br />
            Thank You.
          </h1>
          
          <div className="mt-12">
            <a 
              href="#" 
              className="inline-flex items-center justify-center bg-[#1A1C22] text-[#F5F1E9] px-10 py-5 text-[12px] font-mono font-medium uppercase tracking-[0.1em] transition-colors hover:bg-[#2C3E50] border border-transparent"
            >
              Start Your Journey
            </a>
          </div>
        </div>

        {/* Bottom Information Badge (Soft Yellow Badge) */}
        <div className="mt-20 md:mt-auto">
          <div className="bg-[#F1C40F]/90 backdrop-blur-sm p-8 max-w-[480px] border border-[#D1CDC4]/30">
            <div className="flex flex-wrap gap-4 mb-6 pb-4 border-b border-[#1A1C22]/10">
              <span className="font-mono text-[10px] uppercase tracking-widest text-[#1A1C22]/80">Deep Rest</span>
              <span className="font-mono text-[10px] uppercase tracking-widest text-[#1A1C22]/80">•</span>
              <span className="font-mono text-[10px] uppercase tracking-widest text-[#1A1C22]/80">Neuro-Recovery</span>
              <span className="font-mono text-[10px] uppercase tracking-widest text-[#1A1C22]/80">•</span>
              <span className="font-mono text-[10px] uppercase tracking-widest text-[#1A1C22]/80">Circadian Fix</span>
            </div>
            
            <div className="flex items-start justify-between">
              <div>
                <h3 className="font-display text-[28px] text-[#1A1C22] mb-2 leading-tight">
                  Improves Sleep Quality by 97%
                </h3>
                <p className="font-sans text-[13px] leading-relaxed text-[#1A1C22]/70 max-w-[280px]">
                  Clinical trials show significant reduction in sleep latency and enhanced REM cycles within 14 days of use.
                </p>
              </div>
              
              {/* Decorative Circle Icon (matching the original badge layout) */}
              <div className="relative w-16 h-16 flex items-center justify-center shrink-0 ml-4 opacity-40">
                <div className="absolute inset-0 border border-dashed border-[#1A1C22] rounded-full scale-100"></div>
                <div className="absolute inset-2 border border-dashed border-[#1A1C22] rounded-full scale-110"></div>
                <div className="absolute inset-4 border border-dashed border-[#1A1C22] rounded-full scale-120"></div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Right Image Area */}
      <div className="w-full md:w-1/2 relative h-[500px] md:h-auto overflow-hidden">
        <Image 
          src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/f86b5a40-7742-4cbb-8507-30ce24e8a109-resore-com/assets/images/home-page-first-section-1-12.webp" 
          alt="Person resting in a serene environment"
          fill
          priority
          className="object-cover object-center"
          sizes="(max-width: 768px) 100vw, 50vw"
        />
        {/* Subtle overlay for better integration if needed */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#F5F1E9]/10 to-transparent pointer-events-none md:hidden"></div>
      </div>
      
      {/* Decorative Branding Background Text (Optional, for deep branding feel) */}
      <div className="absolute bottom-0 left-0 w-full pointer-events-none select-none overflow-hidden opacity-[0.03] translate-y-1/2">
        <span className="block text-[28vw] font-display whitespace-nowrap text-[#1A1C22]">
          SLEEPING DAILY
        </span>
      </div>
    </section>
  );
};

export default HeroSection;