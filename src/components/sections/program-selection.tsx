"use client";

import React from 'react';
import Image from 'next/image';
import { Moon, Sparkles, ArrowRight } from 'lucide-react';

/**
 * ProgramSelection Component
 * 
 * A redesigned two-column product/program selection section with night-friendly aesthetics.
 * Features glassmorphism overlays and the new calming color palette.
 */

const programs = [
  {
    id: 'daily-routine',
    title: 'Daily Routine Plan',
    subtitle: 'Build lasting sleep habits',
    priceLabel: 'STARTING AT $4.99/MO',
    imageUrl: '/images/dreamscape.png',
    alt: 'Dreamscape forest path for daily routines',
    icon: Moon,
    gradient: 'from-[#7dd3c8] to-[#4c9a8f]'
  },
  {
    id: 'deep-sleep',
    title: 'Deep Sleep Protocol',
    subtitle: 'Advanced recovery techniques',
    priceLabel: 'STARTING AT $9.99/MO',
    imageUrl: '/images/deep-sleep.png',
    alt: 'Deep sleep pod with aurora lighting',
    icon: Sparkles,
    gradient: 'from-[#9d8ccc] to-[#6b5b95]'
  },
];

export default function ProgramSelection() {
  return (
    <section className="bg-gradient-to-b from-[#0a0f1c] to-[#1a1f3a] py-4 md:py-8">
      <div className="container px-4 md:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
          {programs.map((program) => {
            const IconComponent = program.icon;
            return (
              <div
                key={program.id}
                className="relative group overflow-hidden rounded-2xl md:rounded-3xl aspect-[4/5] md:aspect-[3/4] lg:aspect-[4/5]"
              >
                {/* Image with hover zoom */}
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

                {/* Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#0a0f1c] via-[#0a0f1c]/40 to-transparent" />
                <div className="absolute inset-0 bg-gradient-to-r from-[#0a0f1c]/30 to-transparent" />

                {/* Category Badge */}
                <div className="absolute top-6 left-6">
                  <div className={`w-12 h-12 rounded-full bg-gradient-to-br ${program.gradient} flex items-center justify-center shadow-lg`}>
                    <IconComponent size={22} className="text-white" />
                  </div>
                </div>

                {/* Glassmorphic Overlay Card */}
                <div className="absolute bottom-6 left-6 right-6">
                  <div className="backdrop-blur-xl bg-white/10 rounded-2xl p-6 md:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 border border-white/10 transition-all duration-300 group-hover:bg-white/15 group-hover:border-white/20">
                    <div className="flex flex-col gap-2">
                      <h3 className="font-display text-2xl md:text-3xl text-white leading-tight">
                        {program.title}
                      </h3>
                      <p className="text-[14px] text-[#a0a8c0] mb-1">
                        {program.subtitle}
                      </p>
                      <span className="text-[10px] md:text-[11px] font-mono uppercase tracking-[0.1em] text-[#7dd3c8]">
                        {program.priceLabel}
                      </span>
                    </div>

                    <button
                      className="flex items-center gap-2 px-5 py-3 bg-white/10 backdrop-blur-sm border border-white/20 text-white text-[11px] font-mono uppercase tracking-wider rounded-full hover:bg-gradient-to-r hover:from-[#7dd3c8] hover:to-[#6b5b95] hover:border-transparent transition-all duration-300 group/btn"
                    >
                      <span>Explore</span>
                      <ArrowRight size={14} className="group-hover/btn:translate-x-1 transition-transform" />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}