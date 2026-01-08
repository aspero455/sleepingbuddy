import React from 'react';
import Image from 'next/image';

const InnovationStory = () => {
  return (
    <section className="bg-[#F9F7F2] section-padding flex flex-col items-center px-6 md:px-[80px]">
      <div className="container max-w-[1400px] flex flex-col items-center text-center">
        {/* Yellow Badge */}
        <div className="mb-8">
          <span className="bg-[#F9D949] text-[#1A2B48] px-4 py-1 rounded-full font-mono text-[10px] md:text-[12px] uppercase tracking-[0.1em] font-medium inline-flex items-center gap-2">
            <span className="w-1.5 h-1.5 bg-[#1A2B48] rounded-full"></span>
            Hotel Quality
          </span>
        </div>

        {/* Headline */}
        <h2 className="font-display text-[48px] md:text-[84px] leading-[1.1] text-[#1A2B48] mb-12 max-w-[900px]">
          Innovation Meets <br className="hidden md:block" /> Craftsmanship
        </h2>

        {/* Video/Image Container */}
        <div className="w-full max-w-[1000px] aspect-[16/9] relative rounded-[8px] overflow-hidden mb-12">
          {/* Using the available video from assets */}
          <video
            autoPlay
            loop
            muted
            playsInline
            className="w-full h-full object-cover"
          >
            <source
              src="https://cdn.shopify.com/videos/c/o/v/14af96ff90584fc99368a50879b52e9a.webm"
              type="video/webm"
            />
          </video>
        </div>

        {/* Technical Label */}
        <div className="mb-8">
          <p className="font-mono text-[10px] md:text-[12px] uppercase tracking-[0.2em] text-[#1A2B48] font-medium opacity-80">
            Silverbac™, Lyocell™, Rayon Bamboo, Aegean Turkish Cotton <br />
            Tested for harmful substances
          </p>
        </div>

        {/* Detailed Copy */}
        <div className="max-w-[700px]">
          <p className="font-sans text-[16px] md:text-[20px] leading-[1.6] text-[#1A2B48] mb-10 opacity-70">
            Our skin-friendly blend of fabrics was created to help your skin stay clean. 
            Resore towels allow your skin to breathe freely after drying yourself, 
            boosting a healthier, more refreshed complexion.
          </p>

          <a 
            href="/technology" 
            className="inline-block bg-[#1A2B48] text-[#F9F7F2] px-8 py-4 font-mono text-[14px] uppercase tracking-[0.1em] transition-transform hover:scale-[1.02] active:scale-[0.98]"
          >
            Discover Technology
          </a>
        </div>
      </div>
    </section>
  );
};

export default InnovationStory;