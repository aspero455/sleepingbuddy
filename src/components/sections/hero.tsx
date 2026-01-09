"use client";

import React, { useEffect, useState } from 'react';
import Image from 'next/image';
import { Moon, Sparkles, Mic, MessageCircle, Play } from 'lucide-react';

// Pre-generated star positions to avoid hydration mismatch
const STARS = [
  { left: 5, top: 10, delay: 0.5, opacity: 0.6 },
  { left: 15, top: 25, delay: 1.2, opacity: 0.8 },
  { left: 25, top: 5, delay: 0.3, opacity: 0.5 },
  { left: 35, top: 45, delay: 2.1, opacity: 0.7 },
  { left: 45, top: 15, delay: 1.8, opacity: 0.9 },
  { left: 55, top: 35, delay: 0.7, opacity: 0.4 },
  { left: 65, top: 55, delay: 2.5, opacity: 0.6 },
  { left: 75, top: 20, delay: 1.0, opacity: 0.8 },
  { left: 85, top: 40, delay: 0.2, opacity: 0.5 },
  { left: 95, top: 8, delay: 1.5, opacity: 0.7 },
  { left: 10, top: 60, delay: 2.0, opacity: 0.6 },
  { left: 20, top: 75, delay: 0.8, opacity: 0.9 },
  { left: 30, top: 85, delay: 1.3, opacity: 0.4 },
  { left: 40, top: 70, delay: 2.3, opacity: 0.7 },
  { left: 50, top: 90, delay: 0.6, opacity: 0.5 },
  { left: 60, top: 80, delay: 1.9, opacity: 0.8 },
  { left: 70, top: 65, delay: 2.7, opacity: 0.6 },
  { left: 80, top: 95, delay: 0.4, opacity: 0.7 },
  { left: 90, top: 50, delay: 1.1, opacity: 0.9 },
  { left: 3, top: 30, delay: 2.4, opacity: 0.5 },
  { left: 12, top: 42, delay: 0.9, opacity: 0.6 },
  { left: 22, top: 52, delay: 1.6, opacity: 0.8 },
  { left: 32, top: 18, delay: 2.2, opacity: 0.4 },
  { left: 42, top: 88, delay: 0.1, opacity: 0.7 },
  { left: 52, top: 28, delay: 1.4, opacity: 0.9 },
  { left: 62, top: 12, delay: 2.6, opacity: 0.5 },
  { left: 72, top: 38, delay: 0.5, opacity: 0.6 },
  { left: 82, top: 72, delay: 1.7, opacity: 0.8 },
  { left: 92, top: 22, delay: 2.8, opacity: 0.4 },
  { left: 8, top: 92, delay: 1.0, opacity: 0.7 },
];

const HeroSection = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [activeWord, setActiveWord] = useState(0);
  const words = ['Sleep', 'Rest', 'Calm', 'Dream'];

  useEffect(() => {
    setIsVisible(true);
    const interval = setInterval(() => {
      setActiveWord((prev) => (prev + 1) % words.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative w-full min-h-screen flex items-center overflow-hidden bg-gradient-to-br from-[#0a0f1c] via-[#1a1f3a] to-[#0d1528]">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        {/* Floating Orbs */}
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-[#4c3f91]/20 rounded-full blur-[100px] animate-pulse" />
        <div className="absolute bottom-1/3 right-1/4 w-80 h-80 bg-[#2d6a73]/20 rounded-full blur-[80px] animate-pulse" style={{ animationDelay: '0.7s' }} />
        <div className="absolute top-1/2 left-1/2 w-64 h-64 bg-[#6b5b95]/10 rounded-full blur-[60px] animate-pulse" style={{ animationDelay: '1s' }} />

        {/* Stars Pattern - Using pre-defined positions */}
        <div className="absolute inset-0 opacity-40">
          {STARS.map((star, i) => (
            <div
              key={i}
              className="absolute w-1 h-1 bg-white rounded-full animate-twinkle"
              style={{
                left: `${star.left}%`,
                top: `${star.top}%`,
                animationDelay: `${star.delay}s`,
                opacity: star.opacity
              }}
            />
          ))}
        </div>

        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#0a0f1c] via-transparent to-transparent opacity-60" />
      </div>

      {/* Main Content Grid */}
      <div className="container relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center py-20 lg:py-0">

        {/* Left Content */}
        <div
          className={`flex flex-col gap-8 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
            }`}
        >
          {/* Badge */}
          <div className="flex items-center gap-3">
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#6b5b95]/20 backdrop-blur-sm border border-[#6b5b95]/30 text-[#c4b7e0] text-[11px] font-mono tracking-widest uppercase">
              <Sparkles size={12} className="animate-pulse" />
              AI-Powered Sleep Wellness
            </span>
          </div>

          {/* Main Heading */}
          <h1 className="font-display text-[48px] md:text-[64px] lg:text-[78px] text-white leading-[1.05] tracking-[-0.02em]">
            Better{' '}
            <span className="relative inline-block">
              <span
                key={words[activeWord]}
                className="text-transparent bg-clip-text bg-gradient-to-r from-[#7dd3c8] via-[#9d8ccc] to-[#c4a7e7] animate-gradient-text"
              >
                {words[activeWord]}
              </span>
              <span className="absolute -bottom-1 left-0 w-full h-[3px] bg-gradient-to-r from-[#7dd3c8] to-[#9d8ccc] rounded-full" />
            </span>
            <br />
            Starts Tonight.
          </h1>

          {/* Description */}
          <p className="text-[18px] md:text-[20px] text-[#a0a8c0] leading-relaxed max-w-[520px]">
            Your personal AI Sleep Coach listens to your struggles, creates custom routines,
            and guides you to deeper, more restorative rest — every single night.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 mt-4">
            <button className="group relative inline-flex items-center justify-center gap-3 px-8 py-4 bg-gradient-to-r from-[#6b5b95] to-[#4c3f91] text-white text-[13px] font-medium uppercase tracking-wider rounded-full overflow-hidden transition-all hover:shadow-[0_0_30px_rgba(107,91,149,0.5)] hover:scale-[1.02]">
              <span className="relative z-10 flex items-center gap-2">
                <MessageCircle size={18} />
                Start AI Coach — Free
              </span>
              <div className="absolute inset-0 bg-gradient-to-r from-[#7dd3c8] to-[#9d8ccc] opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </button>

            <button className="inline-flex items-center justify-center gap-3 px-8 py-4 bg-white/5 backdrop-blur-sm border border-white/10 text-[#c4d0e0] text-[13px] font-medium uppercase tracking-wider rounded-full transition-all hover:bg-white/10 hover:border-white/20">
              <Play size={16} fill="currentColor" />
              Watch How It Works
            </button>
          </div>

          {/* Trust Indicators */}
          <div className="flex flex-wrap items-center gap-8 mt-8 pt-8 border-t border-white/10">
            <div className="flex flex-col">
              <span className="text-[32px] font-display text-white">97%</span>
              <span className="text-[12px] text-[#7a8299] font-mono uppercase tracking-wider">Better Sleep</span>
            </div>
            <div className="w-px h-12 bg-white/10" />
            <div className="flex flex-col">
              <span className="text-[32px] font-display text-white">14</span>
              <span className="text-[12px] text-[#7a8299] font-mono uppercase tracking-wider">Days to Results</span>
            </div>
            <div className="w-px h-12 bg-white/10" />
            <div className="flex flex-col">
              <span className="text-[32px] font-display text-white">24/7</span>
              <span className="text-[12px] text-[#7a8299] font-mono uppercase tracking-wider">AI Available</span>
            </div>
          </div>
        </div>

        {/* Right Visual */}
        <div
          className={`relative transition-all duration-1000 delay-300 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
            }`}
        >
          {/* Main Image Container */}
          <div className="relative aspect-[4/5] rounded-3xl overflow-hidden shadow-2xl shadow-[#4c3f91]/20">
            <Image
              src="/images/hero-main.png"
              alt="Peaceful sleep environment with calming ambient lighting"
              fill
              priority
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 50vw"
            />

            {/* Gradient Overlays */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#0a0f1c]/80 via-transparent to-transparent" />
            <div className="absolute inset-0 bg-gradient-to-r from-[#0a0f1c]/40 to-transparent" />

            {/* Floating Chat UI Preview */}
            <div className="absolute bottom-6 left-6 right-6 backdrop-blur-xl bg-[#1a1f3a]/80 rounded-2xl p-5 border border-white/10 shadow-xl">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#7dd3c8] to-[#6b5b95] flex items-center justify-center flex-shrink-0">
                  <Sparkles size={20} className="text-white" />
                </div>
                <div className="flex-1">
                  <p className="text-[14px] text-white/90 leading-relaxed">
                    "I can't fall asleep before 2 AM..."
                  </p>
                  <p className="text-[13px] text-[#7dd3c8] mt-2 leading-relaxed">
                    I understand. Let's create a wind-down routine that works with your schedule. ✨
                  </p>
                </div>
              </div>

              {/* Voice Input Indicator */}
              <div className="flex items-center gap-3 mt-4 pt-4 border-t border-white/10">
                <div className="flex-1 h-10 bg-white/5 rounded-full flex items-center px-4">
                  <span className="text-[13px] text-white/40">Ask me anything about sleep...</span>
                </div>
                <button className="w-10 h-10 rounded-full bg-gradient-to-br from-[#6b5b95] to-[#4c3f91] flex items-center justify-center">
                  <Mic size={16} className="text-white" />
                </button>
              </div>
            </div>

            {/* Floating Moon Icon */}
            <div className="absolute top-6 right-6 w-16 h-16 rounded-full bg-gradient-to-br from-[#6b5b95]/30 to-[#4c3f91]/30 backdrop-blur-sm border border-white/10 flex items-center justify-center animate-float">
              <Moon size={28} className="text-[#c4b7e0]" />
            </div>
          </div>

          {/* Decorative Elements */}
          <div className="absolute -top-4 -right-4 w-24 h-24 rounded-full bg-gradient-to-br from-[#7dd3c8]/20 to-transparent blur-xl" />
          <div className="absolute -bottom-8 -left-8 w-32 h-32 rounded-full bg-gradient-to-br from-[#6b5b95]/20 to-transparent blur-xl" />
        </div>
      </div>

      {/* Bottom Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white/40">
        <span className="text-[10px] font-mono uppercase tracking-widest">Scroll to explore</span>
        <div className="w-px h-8 bg-gradient-to-b from-white/40 to-transparent animate-pulse" />
      </div>

      {/* CSS Animations */}
      <style jsx>{`
        @keyframes twinkle {
          0%, 100% { opacity: 0.3; }
          50% { opacity: 1; }
        }
        @keyframes float {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-10px); }
        }
        @keyframes gradient-text {
          0%, 100% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
        }
        .animate-twinkle {
          animation: twinkle 3s ease-in-out infinite;
        }
        .animate-float {
          animation: float 4s ease-in-out infinite;
        }
        .animate-gradient-text {
          background-size: 200% 200%;
          animation: gradient-text 4s ease infinite;
        }
      `}</style>
    </section>
  );
};

export default HeroSection;