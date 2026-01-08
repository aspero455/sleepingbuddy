import React from 'react';
import Image from 'next/image';

const PressQuote = () => {
  return (
    <section 
      className="bg-[#F9F7F2] flex flex-col items-center justify-center text-center"
      style={{
        paddingTop: 'clamp(80px, 8vw, 120px)',
        paddingBottom: 'clamp(80px, 8vw, 120px)',
      }}
    >
      <div className="container max-w-[1440px] px-6 md:px-20">
        <blockquote className="m-0 p-0">
          <h2 
            className="font-display text-[#1A2B48] leading-[1.2] mb-12 sm:mb-16 italic"
            style={{
              fontSize: 'clamp(32px, 5vw, 48px)',
              fontWeight: 400,
              maxWidth: '800px',
              marginLeft: 'auto',
              marginRight: 'auto',
              letterSpacing: '-0.02em'
            }}
          >
            &ldquo;A super-soft washcloth that also fights acne? I&apos;ll take it.&rdquo;
          </h2>
          
          <div className="flex flex-col items-center space-y-4">
            {/* The Logo from assets - Byrdie */}
            <div className="relative h-[24px] w-[120px] md:w-[140px]">
              <Image
                src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/f86b5a40-7742-4cbb-8507-30ce24e8a109-resore-com/assets/images/home-logo-byrdie-13.webp"
                alt="Byrdie Logo"
                fill
                className="object-contain grayscale contrast-[1.2]"
                priority
              />
            </div>
            
            {/* Fallback text if logo is not enough/specified as bold sans-serif in instructions */}
            <span 
              className="font-sans font-bold uppercase tracking-[0.2em] text-[#1A2B48] hidden"
              style={{ fontSize: '14px' }}
            >
              BYRDIE
            </span>
          </div>
        </blockquote>
      </div>
    </section>
  );
};

export default PressQuote;