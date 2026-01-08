import React from 'react';
import { Instagram, Twitter, Linkedin, ArrowRight, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';

const Footer = () => {
  return (
    <footer className="w-full bg-[#1A1C22] text-[#F5F1E9]">
      <div className="container px-4 md:px-20 mx-auto pt-24 pb-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 mb-20">
          {/* Newsletter / CTA Section */}
          <div className="max-w-xl">
            <div className="flex items-center gap-2 mb-6">
              <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center">
                <Sparkles size={16} className="text-white" />
              </div>
              <span className="text-caps-mono text-white/50">Stay Rested</span>
            </div>
            <h2 className="font-display text-[40px] md:text-[56px] leading-[1.1] mb-8">
              Join the future of sleep wellness.
            </h2>
            <p className="text-white/70 text-[18px] mb-10 max-w-md">
              Get weekly science-backed routines and early access to new AI features.
            </p>
            <div className="relative group max-w-md">
              <input 
                type="email" 
                placeholder="Your email address" 
                className="w-full bg-transparent border-b border-white/20 py-4 outline-none font-sans placeholder-white/40 focus:border-white transition-colors"
              />
              <button className="absolute right-0 top-1/2 -translate-y-1/2 p-2 rounded-full border border-white/20 hover:bg-white hover:text-[#1A1C22] transition-all">
                <ArrowRight size={18} />
              </button>
            </div>
          </div>

          {/* Links Grid */}
          <div className="grid grid-cols-2 md:grid-cols-3 gap-12">
            <div className="flex flex-col gap-4">
              <h3 className="font-mono text-[11px] uppercase tracking-widest text-white/40 mb-2">Product</h3>
              <a href="#" className="text-[14px] text-white/70 hover:text-white transition-colors">AI Sleep Coach</a>
              <a href="#" className="text-[14px] text-white/70 hover:text-white transition-colors">Content Library</a>
              <a href="#pricing" className="text-[14px] text-white/70 hover:text-white transition-colors">Pricing Plans</a>
              <a href="#" className="text-[14px] text-white/70 hover:text-white transition-colors">Voice Integration</a>
            </div>
            <div className="flex flex-col gap-4">
              <h3 className="font-mono text-[11px] uppercase tracking-widest text-white/40 mb-2">Company</h3>
              <a href="#" className="text-[14px] text-white/70 hover:text-white transition-colors">Our Science</a>
              <a href="#" className="text-[14px] text-white/70 hover:text-white transition-colors">About Us</a>
              <a href="#" className="text-[14px] text-white/70 hover:text-white transition-colors">Contact</a>
              <a href="#" className="text-[14px] text-white/70 hover:text-white transition-colors">Careers</a>
            </div>
            <div className="flex flex-col gap-4">
              <h3 className="font-mono text-[11px] uppercase tracking-widest text-white/40 mb-2">Legal</h3>
              <a href="#" className="text-[14px] text-white/70 hover:text-white transition-colors">Privacy Policy</a>
              <a href="#" className="text-[14px] text-white/70 hover:text-white transition-colors">Terms of Service</a>
              <a href="#" className="text-[14px] text-white/70 hover:text-white transition-colors">Cookie Policy</a>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="pt-12 border-t border-white/10 flex flex-col md:flex-row justify-between items-start md:items-center gap-8">
          <div className="space-y-4">
            <h1 className="text-[24px] font-display font-medium tracking-tight">SLEEPING DAILY</h1>
            <p className="text-[12px] text-white/40 max-w-sm leading-relaxed">
              Disclaimer: Sleeping Daily provides wellness guidance and sleep hygiene education. Our AI Coach and content are not a substitute for professional medical advice, diagnosis, or treatment.
            </p>
          </div>

          <div className="flex items-center gap-6">
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 flex items-center justify-center rounded-full border border-white/10 hover:bg-white/10 transition-colors">
                <Instagram size={18} />
              </a>
              <a href="#" className="w-10 h-10 flex items-center justify-center rounded-full border border-white/10 hover:bg-white/10 transition-colors">
                <Twitter size={18} />
              </a>
              <a href="#" className="w-10 h-10 flex items-center justify-center rounded-full border border-white/10 hover:bg-white/10 transition-colors">
                <Linkedin size={18} />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-16 flex flex-col md:flex-row justify-between items-center gap-4 text-[10px] font-mono uppercase tracking-[0.2em] text-white/30">
          <p>© 2026 SLEEPING DAILY. ALL RIGHTS RESERVED.</p>
          <p>Built for better nights.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;