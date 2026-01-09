"use client";

import React from 'react';
import Image from 'next/image';
import { Play, Brain, Sparkles } from 'lucide-react';

/**
 * InnovationVideo Section
 * 
 * Redesigned with night-friendly dark aesthetic featuring neural visualization.
 */

const InnovationVideo: React.FC = () => {
  return (
    <section className="relative bg-gradient-to-b from-[#0d1528] via-[#1a1f3a] to-[#0a0f1c] section-spacing flex flex-col items-center overflow-hidden">
      {/* Background Elements */}
      <div className="absolute top-0 left-1/4 w-[600px] h-[600px] bg-[#6b5b95]/5 rounded-full blur-[150px]" />
      <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] bg-[#2d6a73]/5 rounded-full blur-[120px]" />

      <div className="container relative z-10 flex flex-col items-center">
        {/* Tag Label */}
        <div className="mb-12">
          <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-[#6b5b95]/20 to-[#4c3f91]/20 backdrop-blur-sm border border-[#6b5b95]/30 text-[#c4b7e0] text-[11px] font-mono tracking-widest uppercase">
            <Brain size={14} />
            Science Backed
          </span>
        </div>

        {/* Heading */}
        <h2 className="font-display text-[48px] md:text-[72px] lg:text-[84px] text-white text-center leading-[1.1] mb-16 max-w-[900px]">
          Innovation Meets <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#7dd3c8] to-[#9d8ccc]">Craftsmanship</span>
        </h2>

        {/* Video Container with Image */}
        <div className="w-full max-w-[1240px] aspect-[16/9] rounded-3xl overflow-hidden relative mb-12 shadow-2xl shadow-[#6b5b95]/20 border border-white/10 group">
          <Image
            src="/images/sleep-waves.png"
            alt="Neural pathways visualization"
            fill
            className="object-cover transition-transform duration-700 group-hover:scale-105"
          />

          {/* Gradient Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#0a0f1c]/80 via-[#0a0f1c]/20 to-transparent" />

          {/* Play Button Overlay */}
          <div className="absolute inset-0 flex items-center justify-center">
            <button className="w-24 h-24 rounded-full bg-gradient-to-br from-[#7dd3c8] to-[#6b5b95] flex items-center justify-center shadow-2xl hover:scale-110 transition-transform duration-300 group/play">
              <Play size={32} fill="white" className="text-white ml-1" />
            </button>
          </div>

          {/* Duration Badge */}
          <div className="absolute bottom-6 right-6 bg-black/50 backdrop-blur-md px-4 py-2 rounded-full text-[11px] font-mono text-white flex items-center gap-2">
            <Sparkles size={12} className="text-[#7dd3c8]" />
            Watch the Science • 2:30
          </div>
        </div>

        {/* Details & Copy */}
        <div className="flex flex-col items-center text-center max-w-[680px]">
          <p className="text-[11px] font-mono text-[#7a8299] mb-6 tracking-[0.1em] uppercase">
            NEURAL PATHWAYS • CIRCADIAN ALIGNMENT • DEEP REM CYCLES
            <br />
            TESTED FOR OPTIMAL COGNITIVE RECOVERY
          </p>

          <p className="font-sans text-[16px] md:text-[18px] text-[#a0a8c0] leading-relaxed mb-12">
            Our science-driven methodology was developed to help your mind reach deep tranquility.
            Sleeping Daily routines allow your brain to cycle effectively through recovery phases,
            boosting a healthier, more refreshed mental state every morning.
          </p>

          {/* Action Button */}
          <a
            href="/science"
            className="inline-flex items-center justify-center gap-3 px-10 py-4 bg-gradient-to-r from-[#6b5b95] to-[#4c3f91] text-white font-mono text-[12px] uppercase tracking-[0.1em] rounded-full transition-all hover:shadow-[0_0_30px_rgba(107,91,149,0.4)] hover:scale-[1.02]"
          >
            <Brain size={16} />
            Discover Science
          </a>
        </div>
      </div>
    </section>
  );
};

export default InnovationVideo;