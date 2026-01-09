"use client";

import React from 'react';
import { Instagram, Twitter, Linkedin, ArrowRight, Moon, Sparkles, MessageCircle, Heart } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="w-full bg-gradient-to-b from-[#0a0f1c] to-[#050810] text-white relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute top-0 left-1/4 w-[600px] h-[600px] bg-[#6b5b95]/5 rounded-full blur-[200px]" />
      <div className="absolute bottom-0 right-1/4 w-[400px] h-[400px] bg-[#2d6a73]/5 rounded-full blur-[150px]" />

      <div className="container relative z-10 px-6 md:px-20 mx-auto pt-24 pb-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 mb-20">
          {/* Newsletter / CTA Section */}
          <div className="max-w-xl">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#7dd3c8] to-[#6b5b95] flex items-center justify-center">
                <Sparkles size={18} className="text-white" />
              </div>
              <span className="text-[11px] font-mono uppercase tracking-widest text-[#7a8299]">Stay Rested</span>
            </div>
            <h2 className="font-display text-[36px] md:text-[52px] leading-[1.1] mb-8">
              Join the future of <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#7dd3c8] to-[#9d8ccc]">sleep wellness.</span>
            </h2>
            <p className="text-[#a0a8c0] text-[17px] mb-10 max-w-md leading-relaxed">
              Get weekly science-backed routines and early access to new AI features.
            </p>
            <div className="relative group max-w-md">
              <input
                type="email"
                placeholder="Your email address"
                className="w-full bg-white/5 border border-white/10 rounded-full py-4 pl-6 pr-14 outline-none font-sans placeholder-white/30 focus:border-[#7dd3c8]/50 focus:bg-white/10 transition-all text-white"
              />
              <button className="absolute right-2 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-gradient-to-r from-[#7dd3c8] to-[#6b5b95] flex items-center justify-center hover:shadow-[0_0_20px_rgba(125,211,200,0.3)] transition-all">
                <ArrowRight size={18} className="text-white" />
              </button>
            </div>
          </div>

          {/* Links Grid */}
          <div className="grid grid-cols-2 md:grid-cols-3 gap-12">
            <div className="flex flex-col gap-4">
              <h3 className="font-mono text-[11px] uppercase tracking-widest text-[#7dd3c8] mb-2">Product</h3>
              <a href="#" className="text-[14px] text-[#a0a8c0] hover:text-white transition-colors flex items-center gap-2">
                <MessageCircle size={12} />
                AI Sleep Coach
              </a>
              <a href="#library" className="text-[14px] text-[#a0a8c0] hover:text-white transition-colors">Content Library</a>
              <a href="/blog" className="text-[14px] text-[#a0a8c0] hover:text-white transition-colors">Blog</a>
              <a href="#" className="text-[14px] text-[#a0a8c0] hover:text-white transition-colors">Voice Integration</a>
            </div>
            <div className="flex flex-col gap-4">
              <h3 className="font-mono text-[11px] uppercase tracking-widest text-[#7dd3c8] mb-2">Company</h3>
              <a href="#" className="text-[14px] text-[#a0a8c0] hover:text-white transition-colors">Our Science</a>
              <a href="#" className="text-[14px] text-[#a0a8c0] hover:text-white transition-colors">About Us</a>
              <a href="#" className="text-[14px] text-[#a0a8c0] hover:text-white transition-colors">Contact</a>
              <a href="#" className="text-[14px] text-[#a0a8c0] hover:text-white transition-colors">Careers</a>
            </div>
            <div className="flex flex-col gap-4">
              <h3 className="font-mono text-[11px] uppercase tracking-widest text-[#7dd3c8] mb-2">Legal</h3>
              <a href="#" className="text-[14px] text-[#a0a8c0] hover:text-white transition-colors">Privacy Policy</a>
              <a href="#" className="text-[14px] text-[#a0a8c0] hover:text-white transition-colors">Terms of Service</a>
              <a href="#" className="text-[14px] text-[#a0a8c0] hover:text-white transition-colors">Cookie Policy</a>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="pt-12 border-t border-white/10 flex flex-col md:flex-row justify-between items-start md:items-center gap-8">
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#7dd3c8] to-[#6b5b95] flex items-center justify-center">
                <Moon size={18} className="text-white" />
              </div>
              <h1 className="text-[22px] font-display font-medium tracking-tight">SLEEPING DAILY</h1>
            </div>
            <p className="text-[12px] text-[#5a6275] max-w-sm leading-relaxed">
              Disclaimer: Sleeping Daily provides wellness guidance and sleep hygiene education. Our AI Coach and content are not a substitute for professional medical advice, diagnosis, or treatment.
            </p>
          </div>

          <div className="flex items-center gap-6">
            <div className="flex gap-3">
              <a href="#" className="w-11 h-11 flex items-center justify-center rounded-full bg-white/5 border border-white/10 hover:bg-gradient-to-r hover:from-[#7dd3c8] hover:to-[#6b5b95] hover:border-transparent transition-all">
                <Instagram size={18} />
              </a>
              <a href="#" className="w-11 h-11 flex items-center justify-center rounded-full bg-white/5 border border-white/10 hover:bg-gradient-to-r hover:from-[#7dd3c8] hover:to-[#6b5b95] hover:border-transparent transition-all">
                <Twitter size={18} />
              </a>
              <a href="#" className="w-11 h-11 flex items-center justify-center rounded-full bg-white/5 border border-white/10 hover:bg-gradient-to-r hover:from-[#7dd3c8] hover:to-[#6b5b95] hover:border-transparent transition-all">
                <Linkedin size={18} />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-16 flex flex-col md:flex-row justify-between items-center gap-4 text-[10px] font-mono uppercase tracking-[0.2em] text-[#5a6275]">
          <p>© 2026 SLEEPING DAILY. ALL RIGHTS RESERVED.</p>
          <p className="flex items-center gap-2">
            Built with <Heart size={10} className="text-[#7dd3c8]" /> for better nights.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;