"use client";

import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Moon, Brain, Heart, Zap } from 'lucide-react';
import Waves from '@/components/ui/waves';

const advantages = [
  {
    title: 'Circadian Alignment',
    description: 'Optimize your natural sleep-wake cycle through personalized light exposure and activity timing, ensuring your body clock remains perfectly synchronized for peak performance.',
    icon: Moon,
    gradient: 'from-[#7dd3c8] to-[#4c9a8f]'
  },
  {
    title: 'Deep Rest Technology',
    description: 'Leverage clinical-grade biometrics and wave-modulation therapy to facilitate longer periods of REM and deep sleep phase recovery, vital for physical restoration.',
    icon: Brain,
    gradient: 'from-[#9d8ccc] to-[#6b5b95]'
  },
  {
    title: 'Mindful Routines',
    description: 'Curated evening rituals designed to lower cortisol levels and prepare the central nervous system for a transition into a restful state, reducing sleep-onset latency.',
    icon: Heart,
    gradient: 'from-[#c4a7e7] to-[#9d8ccc]'
  },
  {
    title: 'Cognitive Recovery',
    description: 'Enhance memory consolidation and neurological detox during sleep. Our system promotes optimal brain health by managing the environments that support waste clearance.',
    icon: Zap,
    gradient: 'from-[#7dd3c8] to-[#6b5b95]'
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

  // Auto-slide functionality
  useEffect(() => {
    const timer = setInterval(() => {
      nextSlide();
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const ActiveIcon = advantages[activeIndex].icon;

  return (
    <section className="relative w-full min-h-[100vh] overflow-hidden bg-gradient-to-br from-[#0a0f1c] via-[#1a1f3a] to-[#0d1528]">
      {/* Waves Background Animation */}
      <Waves
        lineColor="rgba(125, 211, 200, 0.15)"
        backgroundColor="transparent"
        waveSpeedX={0.02}
        waveSpeedY={0.01}
        waveAmpX={40}
        waveAmpY={20}
        friction={0.9}
        tension={0.01}
        maxCursorMove={120}
        xGap={12}
        yGap={36}
      />

      {/* Floating Orbs for extra depth */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-[#6b5b95]/10 rounded-full blur-[100px] animate-pulse" />
      <div className="absolute bottom-1/3 right-1/4 w-80 h-80 bg-[#2d6a73]/10 rounded-full blur-[80px] animate-pulse" style={{ animationDelay: '0.7s' }} />

      {/* Tag Label */}
      <div className="absolute top-10 left-10 md:left-20 z-30">
        <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#6b5b95]/20 backdrop-blur-sm border border-[#6b5b95]/30 text-[#c4b7e0] text-[10px] sm:text-[11px] font-mono tracking-widest uppercase">
          <span className="w-2 h-2 rounded-full bg-[#7dd3c8] animate-pulse" />
          Advantages
        </span>
      </div>

      {/* Main Content Card */}
      <div className="relative z-30 flex items-center justify-center w-full h-full min-h-[100vh] px-6 md:px-20 py-32">
        <div className="w-full max-w-[900px] backdrop-blur-xl bg-white/5 rounded-3xl border border-white/10 p-8 md:p-16 flex flex-col md:flex-row gap-8 md:gap-16 items-center shadow-2xl">

          {/* Animated Icon Container */}
          <div className="w-full md:w-1/3 flex justify-center items-center">
            <div className="relative w-[200px] h-[200px] flex justify-center items-center">
              {/* Outer stroke animation */}
              <div className="absolute inset-0 border border-[#7dd3c8]/20 rounded-full animate-[spin_10s_linear_infinite]" />
              <div className="absolute inset-4 border border-[#9d8ccc]/15 rounded-full animate-[spin_15s_linear_infinite_reverse]" />
              <div className="absolute inset-8 border border-[#c4a7e7]/10 rounded-full animate-[spin_20s_linear_infinite]" />

              {/* Icon */}
              <div className={`relative w-24 h-24 rounded-full bg-gradient-to-br ${advantages[activeIndex].gradient} flex items-center justify-center shadow-2xl transition-all duration-500`}>
                <ActiveIcon size={40} className="text-white" />
              </div>
            </div>
          </div>

          {/* Text Content */}
          <div className="w-full md:w-2/3 flex flex-col justify-center">
            <h3 className="font-display text-[32px] md:text-[48px] text-white leading-[1.1] mb-6 transition-all duration-500">
              {advantages[activeIndex].title}
            </h3>
            <p className="font-sans text-[16px] md:text-[18px] text-[#a0a8c0] leading-[1.7] mb-12 max-w-[500px] transition-all duration-500 min-h-[100px]">
              {advantages[activeIndex].description}
            </p>

            {/* Slider Controls */}
            <div className="flex items-center justify-between mt-auto">
              <div className="font-mono text-[12px] text-[#7a8299] tracking-[0.1em] uppercase">
                {String(activeIndex + 1).padStart(2, '0')} / {String(advantages.length).padStart(2, '0')}
              </div>

              <div className="flex gap-4">
                <button
                  onClick={prevSlide}
                  className="group w-12 h-12 rounded-full border border-white/10 bg-white/5 flex items-center justify-center hover:bg-white/10 hover:border-[#7dd3c8]/30 transition-all"
                  aria-label="Previous advantage"
                >
                  <ChevronLeft className="w-5 h-5 text-white/60 group-hover:text-[#7dd3c8] transition-colors" />
                </button>
                <button
                  onClick={nextSlide}
                  className="group w-12 h-12 rounded-full border border-white/10 bg-white/5 flex items-center justify-center hover:bg-white/10 hover:border-[#7dd3c8]/30 transition-all"
                  aria-label="Next advantage"
                >
                  <ChevronRight className="w-5 h-5 text-white/60 group-hover:text-[#7dd3c8] transition-colors" />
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
            className={`h-[3px] rounded-full transition-all duration-500 ${activeIndex === idx
                ? 'w-10 bg-gradient-to-r from-[#7dd3c8] to-[#9d8ccc]'
                : 'w-4 bg-white/20 hover:bg-white/30'
              }`}
          />
        ))}
      </div>
    </section>
  );
};

export default AdvantagesSlider;