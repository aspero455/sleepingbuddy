import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const advantages = [
  {
    title: 'Circadian Alignment',
    description: 'Optimize your natural sleep-wake cycle through personalized light exposure and activity timing, ensuring your body clock remains perfectly synchronized for peak performance.',
    icon: 'https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/f86b5a40-7742-4cbb-8507-30ce24e8a109-resore-com/assets/svgs/icon-advantages-grapic-1-1.svg',
  },
  {
    title: 'Deep Rest Technology',
    description: 'Leverage clinical-grade biometrics and wave-modulation therapy to facilitate longer periods of REM and deep sleep phase recovery, vital for physical restoration.',
    icon: 'https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/f86b5a40-7742-4cbb-8507-30ce24e8a109-resore-com/assets/svgs/icon-advantages-grapic-2-2.svg',
  },
  {
    title: 'Mindful Routines',
    description: 'Curated evening rituals designed to lower cortisol levels and prepare the central nervous system for a transition into a restful state, reducing sleep-onset latency.',
    icon: 'https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/f86b5a40-7742-4cbb-8507-30ce24e8a109-resore-com/assets/svgs/icon-advantages-grapic-3-3.svg',
  },
  {
    title: 'Cognitive Recovery',
    description: 'Enhance memory consolidation and neurological detox during sleep. Our system promotes optimal brain health by managing the environments that support waste clearance.',
    icon: 'https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/f86b5a40-7742-4cbb-8507-30ce24e8a109-resore-com/assets/svgs/icon-advantages-grapic-4-4.svg',
  }
];

const AdvantagesSlider = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  const nextSlide = () => {
    setActiveIndex((prev) => (prev + 1) % advantages.length);
  };

  const prevSlide = () => {
    setActiveIndex((prev) => (prev - 1 + advantages.length) % advantages.length);
  };

  // Auto-slide functionality as per design instructions (Auto-sliding horizontal section)
  useEffect(() => {
    const timer = setInterval(() => {
      nextSlide();
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="relative w-full h-[100vh] min-h-[600px] overflow-hidden bg-[#1A1C22]">
      {/* Background visual - Serene dark-textured sleep-themed visual */}
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-black/60 z-10" />
          <Image
            src="https://images.unsplash.com/photo-1511295742364-917e70351cab?q=80&w=2070&auto=format&fit=crop"
            alt="Deep Rest Visual"
            fill
            className="object-cover"
            priority
          />
        {/* Subtle texture overlay for premium feel */}
        <div 
          className="absolute inset-0 opacity-10 pointer-events-none z-20" 
          style={{ backgroundImage: `url('https://www.transparenttextures.com/patterns/carbon-fibre.png')` }}
        />
      </div>

      {/* Tag Label */}
      <div className="absolute top-10 left-10 md:left-20 z-30">
        <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#2C3E50] text-[#F5F1E9] text-[10px] sm:text-[12px] font-mono tracking-widest uppercase border border-white/10">
          <span className="w-1 h-1 rounded-full bg-[#D1CDC4]" />
          Advantages
        </span>
      </div>

      {/* Main Content Card - Glassmorphism */}
      <div className="relative z-30 flex items-center justify-center w-full h-full px-6 md:px-20">
        <div className="w-full max-w-[840px] glass-ui backdrop-blur-[20px] rounded-[8px] border border-white/20 p-8 md:p-16 flex flex-col md:flex-row gap-8 md:gap-16 items-center">
          
          {/* Animated Icon Container */}
          <div className="w-full md:w-1/3 flex justify-center items-center">
            <div className="relative w-[180px] h-[180px] flex justify-center items-center">
              {/* Outer stroke animation */}
              <div className="absolute inset-0 border border-white/10 rounded-full animate-[spin_10s_linear_infinite]" />
              <div className="absolute inset-4 border border-white/5 rounded-full animate-[spin_15s_linear_infinite_reverse]" />
              
              <div className="relative w-full h-full p-4">
                <Image
                  src={advantages[activeIndex].icon}
                  alt={advantages[activeIndex].title}
                  width={180}
                  height={180}
                  className="w-full h-full object-contain filter invert brightness-200 transition-opacity duration-500"
                />
              </div>
            </div>
          </div>

          {/* Text Content */}
          <div className="w-full md:w-2/3 flex flex-col justify-center">
            <h3 className="font-display text-[32px] md:text-[42px] text-white leading-[1.1] mb-6 transition-all duration-500">
              {advantages[activeIndex].title}
            </h3>
            <p className="font-sans text-[16px] text-white/80 leading-[1.6] mb-12 max-w-[480px] transition-all duration-500 min-h-[100px]">
              {advantages[activeIndex].description}
            </p>

            {/* Slider Controls */}
            <div className="flex items-center justify-between mt-auto">
              <div className="font-mono text-[12px] text-white/60 tracking-[0.1em] uppercase">
                {String(activeIndex + 1).padStart(2, '0')} / {String(advantages.length).padStart(2, '0')}
              </div>
              
              <div className="flex gap-4">
                <button 
                  onClick={prevSlide}
                  className="group w-12 h-12 rounded-full border border-white/20 flex items-center justify-center hover:bg-white/10 transition-colors"
                  aria-label="Previous advantage"
                >
                  <ChevronLeft className="w-5 h-5 text-white/80 group-hover:text-white transition-colors" />
                </button>
                <button 
                  onClick={nextSlide}
                  className="group w-12 h-12 rounded-full border border-white/20 flex items-center justify-center hover:bg-white/10 transition-colors"
                  aria-label="Next advantage"
                >
                  <ChevronRight className="w-5 h-5 text-white/80 group-hover:text-white transition-colors" />
                </button>
              </div>
            </div>
          </div>

        </div>
      </div>

      {/* Progress visual below the card */}
      <div className="absolute bottom-12 left-1/2 -translate-x-1/2 flex gap-3 z-30">
        {advantages.map((_, idx) => (
          <button
            key={idx}
            onClick={() => setActiveIndex(idx)}
            className={`h-[2px] transition-all duration-300 ${activeIndex === idx ? 'w-8 bg-white' : 'w-4 bg-white/20'}`}
          />
        ))}
      </div>
    </section>
  );
};

export default AdvantagesSlider;