"use client";

import React from 'react';
import { TrendingUp, Moon, Brain } from 'lucide-react';

const stats = [
  {
    value: '97%',
    label: 'Latency Reduction',
    description: 'of participants observed a visible reduction in sleep latency, falling asleep 15-20 minutes faster on average.',
    icon: Moon,
    gradient: 'from-[#7dd3c8] to-[#4c9a8f]'
  },
  {
    value: '85%',
    label: 'REM Optimization',
    description: 'noticed an instant and lasting stabilization of their REM cycles, contributing to enhanced cognitive clarity.',
    icon: Brain,
    gradient: 'from-[#9d8ccc] to-[#6b5b95]'
  },
  {
    value: '87%',
    label: 'Restorative Depth',
    description: 'reported feeling an enhanced restorative experience with fewer spontaneous awakenings throughout the night.',
    icon: TrendingUp,
    gradient: 'from-[#c4a7e7] to-[#9d8ccc]'
  }
];

const ClinicalTrials = () => {
  return (
    <section className="relative section-spacing bg-gradient-to-b from-[#1a1f3a] to-[#0a0f1c] overflow-hidden px-4 md:px-20 lg:px-40">
      {/* Background Elements */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1000px] h-[1000px] bg-[#6b5b95]/5 rounded-full blur-[200px]" />

      <div className="container relative z-10 mx-auto">
        {/* Header Section */}
        <div className="mb-16 text-center">
          <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#7dd3c8]/10 backdrop-blur-sm border border-[#7dd3c8]/20 text-[#7dd3c8] text-[11px] font-mono tracking-widest uppercase mb-6">
            Clinical Research
          </span>
          <h2 className="font-display text-[48px] md:text-[56px] leading-[1.1] text-white mb-6">
            Validated by <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#7dd3c8] to-[#9d8ccc]">Sleep Science</span>
          </h2>
          <p className="font-sans text-[16px] text-[#a0a8c0] max-w-[600px] mx-auto text-balance leading-[1.6]">
            Conducted in a controlled sleep laboratory with a qualitative analysis across a 30-day use,
            the subjects reported significant improvements in physiological recovery metrics.
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
          {stats.map((stat, index) => {
            const IconComponent = stat.icon;
            return (
              <div
                key={index}
                className="relative p-8 md:p-10 flex flex-col items-center text-center backdrop-blur-xl bg-white/5 rounded-2xl border border-white/10 hover:border-white/20 transition-all hover:shadow-2xl group"
              >
                {/* Icon */}
                <div className={`w-14 h-14 rounded-full bg-gradient-to-br ${stat.gradient} flex items-center justify-center mb-6 shadow-lg group-hover:scale-110 transition-transform`}>
                  <IconComponent size={24} className="text-white" />
                </div>

                {/* Value */}
                <span className="font-display text-[56px] md:text-[64px] leading-[1] text-transparent bg-clip-text bg-gradient-to-r from-[#7dd3c8] to-[#9d8ccc] mb-4 block">
                  {stat.value}
                </span>

                {/* Label & Description */}
                <div className="flex flex-col gap-3">
                  <span className="text-[11px] font-mono uppercase tracking-[0.1em] text-[#7a8299]">
                    {stat.label}
                  </span>
                  <p className="font-sans text-[14px] leading-[1.6] text-[#a0a8c0]">
                    {stat.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Footnote */}
        <div className="mt-12 text-center">
          <p className="font-mono text-[10px] uppercase tracking-widest text-[#5a6275]">
            *Clinical data based on Sleep Daily internal research group, May 2024.
          </p>
        </div>
      </div>
    </section>
  );
};

export default ClinicalTrials;