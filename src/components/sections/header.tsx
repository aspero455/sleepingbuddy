"use client";

import React, { useState } from 'react';
import { Moon, Menu, X, MessageCircle } from 'lucide-react';

const Header = ({ isTransparent = false }: { isTransparent?: boolean }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="w-full flex flex-col items-center fixed top-0 left-0 right-0 z-50">
      {/* Auto-Scrolling Announcement Bar */}
      <div className={`w-full h-[40px] overflow-hidden ${isTransparent ? 'bg-[#6b5b95]/40 backdrop-blur-md' : 'bg-gradient-to-r from-[#6b5b95] via-[#7dd3c8]/80 to-[#6b5b95]'}`}>
        <style jsx>{`
          @keyframes marquee-scroll {
            0% { transform: translateX(0%); }
            100% { transform: translateX(-50%); }
          }
          .marquee-content {
            animation: marquee-scroll 15s linear infinite;
          }
        `}</style>
        <div className="h-full flex items-center marquee-content whitespace-nowrap">
          {[1, 2, 3].map((_, idx) => (
            <div key={idx} className="flex items-center">
              <div className="flex items-center mx-12">
                <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse mr-2" />
                <span className="text-[11px] font-mono tracking-[0.15em] text-white uppercase">Limited offer for new subscribers</span>
              </div>
              <div className="flex items-center mx-12">
                <span className="w-1.5 h-1.5 rounded-full bg-white/60 mr-2" />
                <span className="text-[11px] font-mono tracking-[0.15em] text-white uppercase">Free AI sleep consultation</span>
              </div>
              <div className="flex items-center mx-12">
                <span className="w-1.5 h-1.5 rounded-full bg-white/60 mr-2" />
                <span className="text-[11px] font-mono tracking-[0.15em] text-white uppercase">Science-backed rest</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Main Navigation */}
      <nav className={`relative w-full h-[80px] flex items-center px-6 md:px-20 transition-all duration-300 ${isTransparent ? 'bg-transparent border-none' : 'bg-[#0a0f1c]/80 backdrop-blur-md border-b border-white/5'}`}>
        {/* Left Links */}
        <div className="flex-1 flex items-center space-x-8">
          <a
            href="/content"
            className="text-[11px] font-mono font-medium tracking-[0.1em] text-white/70 uppercase hover:text-[#7dd3c8] transition-colors hidden md:inline-block"
          >
            Content
          </a>
          <a
            href="/blog"
            className="text-[11px] font-mono font-medium tracking-[0.1em] text-white/70 uppercase hover:text-[#7dd3c8] transition-colors hidden md:inline-block"
          >
            Blog
          </a>
          <a
            href="/sleep-buddy"
            className="text-[11px] font-mono font-medium tracking-[0.1em] text-white/70 uppercase hover:text-[#7dd3c8] transition-colors hidden lg:inline-block"
          >
            Sleep Buddy
          </a>
        </div>

        {/* Centered Logo */}
        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-10">
          <a href="/" className="flex items-center">
            <span className="font-display text-[22px] md:text-[26px] tracking-[0.02em] text-white leading-none">
              Sleeping Daily
            </span>
          </a>
        </div>

        {/* Right Actions */}
        <div className="flex-1 flex items-center justify-end space-x-4 md:space-x-6">
          <a
            href="/account"
            className="text-[11px] font-mono font-medium tracking-[0.1em] text-white/70 uppercase hover:text-white transition-colors border border-white/20 px-4 py-2 rounded-full hover:bg-white/5 hidden sm:inline-block"
          >
            Login
          </a>

          <button className="hidden sm:inline-flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-[#7dd3c8] to-[#6b5b95] text-white text-[11px] font-mono font-medium tracking-[0.1em] uppercase rounded-full hover:shadow-[0_0_20px_rgba(125,211,200,0.3)] transition-all">
            <MessageCircle size={14} />
            Try AI Coach
          </button>

          {/* Mobile Menu Toggle */}
          <button
            className="md:hidden w-10 h-10 flex items-center justify-center rounded-full border border-white/20"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X size={20} className="text-white" /> : <Menu size={20} className="text-white" />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden w-full bg-[#0a0f1c]/95 backdrop-blur-xl border-b border-white/10 px-6 py-8 flex flex-col gap-4">
          <a href="/content" className="text-[13px] font-mono text-white/80 uppercase tracking-widest py-3 border-b border-white/10">Content Library</a>
          <a href="/blog" className="text-[13px] font-mono text-white/80 uppercase tracking-widest py-3 border-b border-white/10">Blog</a>
          <a href="/sleep-buddy" className="text-[13px] font-mono text-white/80 uppercase tracking-widest py-3 border-b border-white/10">Sleep Buddy</a>
          <a href="/account" className="text-[13px] font-mono text-white/80 uppercase tracking-widest py-3 border-b border-white/10">Login</a>
          <button className="mt-4 w-full py-4 bg-gradient-to-r from-[#7dd3c8] to-[#6b5b95] text-white text-[12px] font-mono font-medium tracking-[0.1em] uppercase rounded-full flex items-center justify-center gap-2">
            <MessageCircle size={16} />
            Try AI Coach Free
          </button>
        </div>
      )}
    </header>
  );
};

export default Header;