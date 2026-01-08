import React from 'react';
import { Instagram, Facebook, ArrowRight } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="w-full bg-[#f1c40f]">
      {/* Brand Logo Banner Section */}
      <div className="w-full bg-[#F5F1E9] py-10 overflow-hidden border-b border-[#D1CDC4]">
        <div className="container px-4 md:px-20 mx-auto flex flex-wrap justify-center items-center gap-12 opacity-60 grayscale">
          <img src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/f86b5a40-7742-4cbb-8507-30ce24e8a109-resore-com/assets/images/brand-logo-allure-26.webp" alt="Allure" className="h-6 md:h-8 w-auto object-contain" />
          <img src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/f86b5a40-7742-4cbb-8507-30ce24e8a109-resore-com/assets/images/brand-logo-who-what-wear-29.webp" alt="Who What Wear" className="h-4 md:h-6 w-auto object-contain" />
          <img src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/f86b5a40-7742-4cbb-8507-30ce24e8a109-resore-com/assets/images/brand-logo-harpers-bazaar-30.webp" alt="Harpers Bazaar" className="h-6 md:h-8 w-auto object-contain" />
          <img src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/f86b5a40-7742-4cbb-8507-30ce24e8a109-resore-com/assets/images/brand-logo-marie-claire-27.webp" alt="Marie Claire" className="h-6 md:h-8 w-auto object-contain" />
          <img src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/f86b5a40-7742-4cbb-8507-30ce24e8a109-resore-com/assets/images/brand-logo-elle-28.webp" alt="Elle" className="h-6 md:h-8 w-auto object-contain" />
        </div>
      </div>

      {/* Main Yellow Footer Content */}
      <div className="container px-4 md:px-20 mx-auto pt-16 pb-8 text-[#1A1C22]">
        <div className="flex flex-col lg:flex-row justify-between gap-12">
          {/* Newsletter Column */}
          <div className="lg:max-w-md w-full">
            <p className="font-display text-[22px] leading-[1.2] mb-6">
              Be the first to know about brand new products, trending new looks, expert advice and exclusive offers.
            </p>
            <p className="font-sans text-base mb-8">
              Text SLEEPING to (888) 416-4424 to never miss a drop.
            </p>
            <div className="relative group max-w-sm mb-8">
              <input 
                type="email" 
                placeholder="Email" 
                className="w-full bg-transparent border-b border-[#1A1C22]/30 py-4 outline-none font-sans placeholder-[#1A1C22]/60 focus:border-[#1A1C22]"
              />
              <button className="absolute right-0 top-1/2 -translate-y-1/2 p-2 rounded-full border border-[#1A1C22] hover:bg-[#1A1C22] hover:text-[#f1c40f] transition-all">
                <ArrowRight size={16} />
              </button>
            </div>
          </div>

          {/* Social Icons (Top Right corner absolute-ish) */}
          <div className="flex gap-4 self-start lg:mt-2">
            <a href="#" className="w-10 h-10 flex items-center justify-center rounded-full border border-[#1A1C22] hover:bg-[#1A1C22] hover:text-[#f1c40f] transition-colors">
              <Instagram size={18} />
            </a>
            <a href="#" className="w-10 h-10 flex items-center justify-center rounded-full border border-[#1A1C22] hover:bg-[#1A1C22] hover:text-[#f1c40f] transition-colors">
              <Facebook size={18} />
            </a>
          </div>
        </div>

        {/* Links Grid */}
        <div className="flex flex-col lg:flex-row justify-between gap-12 mt-12 mb-20">
          <div className="max-w-sm">
            <p className="text-[11px] font-sans leading-relaxed opacity-80">
              By signing up via text, you agree to receive recurring automated promotional and personalized marketing text messages (e.g. cart reminders) from SLEEPING DAILY at the cell number used when signing up. Consent is not a condition of any purchase. Reply HELP for help and STOP to cancel. View Terms & Privacy.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 gap-x-16 gap-y-8">
            {/* Products Column */}
            <div className="flex flex-col gap-2">
              <a href="#" className="font-sans text-[13px] hover:opacity-100 opacity-80 decoration-none">Essential Program</a>
              <a href="#" className="font-sans text-[13px] hover:opacity-100 opacity-80 decoration-none">Premium Coaching</a>
              <a href="#" className="font-sans text-[13px] hover:opacity-100 opacity-80 decoration-none">Science</a>
              <a href="#" className="font-sans text-[13px] hover:opacity-100 opacity-80 decoration-none">Shop All</a>
            </div>

            {/* Support Column */}
            <div className="flex flex-col gap-2">
              <a href="#" className="font-sans text-[13px] hover:opacity-100 opacity-80 decoration-none">About</a>
              <a href="#" className="font-sans text-[13px] hover:opacity-100 opacity-80 decoration-none">Sustainability</a>
              <a href="#" className="font-sans text-[13px] hover:opacity-100 opacity-80 decoration-none">Contact</a>
              <a href="#" className="font-sans text-[13px] hover:opacity-100 opacity-80 decoration-none">FAQ</a>
            </div>

            {/* Legal Column */}
            <div className="flex flex-col gap-2">
              <a href="#" className="font-sans text-[13px] hover:opacity-100 opacity-80 decoration-none">Terms of service</a>
              <a href="#" className="font-sans text-[13px] hover:opacity-100 opacity-80 decoration-none">Privacy policy</a>
              <a href="#" className="font-sans text-[13px] hover:opacity-100 opacity-80 decoration-none">Shipping policy</a>
              <a href="#" className="font-sans text-[13px] hover:opacity-100 opacity-80 decoration-none">Refund policy</a>
            </div>
          </div>
        </div>

        {/* Oversized Wordmark Logo */}
        <div className="w-full relative py-8 select-none">
          <h2 className="text-[clamp(60px,25vw,360px)] font-display font-medium leading-[0.7] tracking-[-0.04em] text-center w-full block">
            SLEEPING DAILY
          </h2>
        </div>

        {/* Copyright */}
        <div className="pt-4 border-t border-[#1A1C22]/10 mt-4 flex justify-between items-center">
          <p className="text-[10px] font-mono tracking-widest uppercase opacity-60">
            ©2025 ALL RIGHTS RESERVED
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;