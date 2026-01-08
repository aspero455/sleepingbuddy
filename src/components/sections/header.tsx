import React from 'react';
import { ShoppingCart } from 'lucide-react';

const Header = () => {
  return (
    <header className="w-full flex flex-col items-center">
      {/* Announcement Bar */}
      <div className="w-full h-[40px] bg-[#1A1C22] flex items-center justify-between px-10 md:px-20 text-[10px] md:text-[12px] font-mono tracking-[0.1em] text-[#F5F1E9] uppercase">
        <div className="hidden md:block">Limited offer for new subscribers</div>
        <div className="mx-auto md:mx-0">Free sleep consultation with every program</div>
        <div className="hidden md:block">Science-backed rest</div>
      </div>

      {/* Main Navigation */}
      <nav className="w-full h-[80px] bg-[#F5F1E9] border-b border-[#D1CDC4] flex items-center px-6 md:px-20 sticky top-0 z-50">
        {/* Left Links */}
        <div className="flex-1 flex items-center space-x-8">
          <a 
            href="/programs" 
            className="text-[12px] font-mono font-medium tracking-[0.1em] text-[#1A1C22] uppercase hover:opacity-70 transition-opacity"
          >
            Programs
          </a>
          <a 
            href="/science" 
            className="text-[12px] font-mono font-medium tracking-[0.1em] text-[#1A1C22] uppercase hover:opacity-70 transition-opacity"
          >
            Science
          </a>
          <a 
            href="/methodology" 
            className="text-[12px] font-mono font-medium tracking-[0.1em] text-[#1A1C22] uppercase hover:opacity-70 transition-opacity hidden md:inline-block"
          >
            Methodology
          </a>
        </div>

        {/* Centered Logo */}
        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
          <a href="/" className="flex flex-col items-center">
            <span className="font-display text-[24px] md:text-[28px] tracking-[0.05em] text-[#1A1C22] leading-none uppercase">
              Sleeping Daily
            </span>
          </a>
        </div>

        {/* Right Actions */}
        <div className="flex-1 flex items-center justify-end space-x-6 md:space-x-8">
          <a 
            href="/account" 
            className="text-[12px] font-mono font-medium tracking-[0.1em] text-[#1A1C22] uppercase hover:opacity-70 transition-opacity border border-[#D1CDC4] px-4 py-2 hidden sm:inline-block"
          >
            Account
          </a>
          
          <button className="flex items-center space-x-2 group">
            <span className="text-[12px] font-mono font-medium tracking-[0.1em] text-[#1A1C22] uppercase hidden sm:inline-block">
              Cart
            </span>
            <div className="relative flex items-center justify-center p-2 rounded-full border border-[#D1CDC4] group-hover:bg-[#1A1C22] group-hover:text-[#F5F1E9] transition-all duration-300">
              <ShoppingCart size={16} strokeWidth={1.5} />
              <span className="absolute -top-1 -right-1 w-4 h-4 bg-[#1A1C22] text-[#F5F1E9] text-[9px] rounded-full flex items-center justify-center font-mono group-hover:bg-[#F5F1E9] group-hover:text-[#1A1C22]">
                0
              </span>
            </div>
          </button>
        </div>
      </nav>
    </header>
  );
};

export default Header;