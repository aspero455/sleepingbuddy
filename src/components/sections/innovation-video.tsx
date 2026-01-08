import React from 'react';

/**
 * InnovationVideo Section
 * 
 * This component clones the "Innovation Meets Craftsmanship" section with requested modifications:
 * - Replaces textile video with a conceptual video of neural pathways/calming environments.
 * - Maintains serif typography and "Discover Science" button.
 * - Adheres to the light theme and "Deep Night" palette guidance.
 */

const InnovationVideo: React.FC = () => {
  // Using the provided conceptual video assets from the list
  const videoSrc = "https://cdn.shopify.com/videos/c/o/v/d17a523e1f1744b987ec202113f7f0ff.mp4";

  return (
    <section className="bg-[#F5F1E9] section-spacing flex flex-col items-center overflow-hidden">
      <div className="container flex flex-col items-center">
        {/* Tag Label */}
        <div className="mb-12">
          <span className="bg-[#2C3E50] text-[#F5F1E9] text-caps-mono px-4 py-1.5 rounded-full flex items-center gap-2">
            <span className="w-1.5 h-1.5 bg-[#F5F1E9] rounded-full"></span>
            Science Backed
          </span>
        </div>

        {/* Heading */}
        <h2 className="font-display text-[48px] md:text-[84px] text-[#1A1C22] text-center leading-[1.1] mb-16 max-w-[900px]">
          Innovation Meets <br />
          Craftsmanship
        </h2>

        {/* Video Container */}
        <div className="w-full max-w-[1240px] aspect-[16/9] rounded-[8px] overflow-hidden relative mb-12 shadow-sm">
          <video
            src={videoSrc}
            autoPlay
            loop
            muted
            playsInline
            className="w-full h-full object-cover"
          />
        </div>

        {/* Details & Copy */}
        <div className="flex flex-col items-center text-center max-w-[680px]">
          <p className="text-caps-mono text-[#737373] mb-6 tracking-[0.1em]">
            NEURAL PATHWAYS, CIRCADIAN ALIGNMENT, DEEP REM CYCLES
            <br />
            TESTED FOR OPTIMAL COGNITIVE RECOVERY
          </p>
          
          <p className="font-sans text-[16px] md:text-[18px] text-[#1A1C22] leading-relaxed mb-12">
            Our science-driven methodology was developed to help your mind reach deep tranquility. 
            Sleeping Daily routines allow your brain to cycle effectively through recovery phases, 
            boosting a healthier, more refreshed mental state every morning.
          </p>

          {/* Action Button */}
          <a 
            href="/science"
            className="inline-flex items-center justify-center px-12 py-5 bg-[#1A1C22] text-[#F5F1E9] font-mono text-[12px] uppercase tracking-[0.1em] transition-all hover:bg-[#2C3E50]"
          >
            Discover Science
          </a>
        </div>
      </div>

      <style jsx global>{`
        .text-caps-mono {
          font-family: var(--font-mono);
          font-size: 12px;
          font-weight: 500;
          text-transform: uppercase;
          letter-spacing: 0.1em;
        }
        .section-spacing {
          padding-top: clamp(80px, 10vw, 160px);
          padding-bottom: clamp(80px, 10vw, 160px);
        }
      `}</style>
    </section>
  );
};

export default InnovationVideo;