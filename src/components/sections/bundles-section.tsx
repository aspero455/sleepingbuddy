"use client";

import React, { useState } from "react";
import Image from "next/image";
import { cn } from "@/lib/utils";

/**
 * BUNDLES SECTION COMPONENT
 * 
 * Cloning the complex bundle selection area with the large serif title "Our Memberships"
 * and a vertical list of tiers on the left, with corresponding large imagery on the right.
 * 
 * Based on high-level design:
 * - Background: #F5F1E9
 * - Surface Dark: #1A1C22
 * - Serif Font for titles
 * - Monospace for labels
 */

interface BundleTier {
  id: string;
  tag: string;
  title: string;
  description: string;
  price: string;
  originalPrice?: string;
  savings: string;
  image: string;
}

const BUNDLE_TIERS: BundleTier[] = [
  {
    id: "couple",
    tag: "OUR BUNDLES",
    title: "Couple Set",
    description: "“This elevated my entire routine.” Our Kick-Off Bundle Set unites our signature towels—each crafted for unparalleled comfort. Enjoy lasting quality, superb craftsmanship, and enhanced hygiene in one perfect package.",
    price: "$199.00",
    originalPrice: "$238.00",
    savings: "SAVE $39.00",
    image: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/f86b5a40-7742-4cbb-8507-30ce24e8a109-resore-com/assets/images/Product_Page_KickOff_Set_PIC_3-19.webp"
  },
  {
    id: "manhattan",
    tag: "OUR BUNDLES",
    title: "Manhattan Suite",
    description: "Elevate your daily routine with eight face towels and four body towels, all crafted with our refined dobby weave for lasting comfort. Enjoy the convenience of an ample supply that keeps fresh, hygienic towels at your fingertips.",
    price: "$379.00",
    originalPrice: "$476.00",
    savings: "SAVE $97.00",
    image: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/f86b5a40-7742-4cbb-8507-30ce24e8a109-resore-com/assets/images/Product_Page_Manhattan_PIC_3-20.webp"
  },
  {
    id: "hamptons",
    tag: "OUR BUNDLES",
    title: "Hamptons Home",
    description: "Transform your space with ten body towels and twenty face towels, each woven for exceptional softness and durability. The generous quantity ensures you’ll always have fresh towels on hand, making everyday life feel effortlessly luxurious.",
    price: "$749.00",
    originalPrice: "$942.50",
    savings: "SAVE $193.50",
    image: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/f86b5a40-7742-4cbb-8507-30ce24e8a109-resore-com/assets/images/Product_Page_Hamptons_Pic_3-21.webp"
  }
];

export default function BundlesSection() {
  const [activeTier, setActiveTier] = useState<BundleTier>(BUNDLE_TIERS[0]);

  return (
    <section className="bg-[#F5F1E9] text-[#1A1C22]">
      {/* Container spacing based on globals.css .section-spacing and .container */}
      <div className="container py-[120px] md:py-[160px]">
        
        <div className="flex flex-col lg:flex-row gap-16 lg:gap-24 items-start">
          
          {/* Left Column: Tiers Selection */}
          <div className="w-full lg:w-1/2 flex flex-col">
            
            {/* Header Area */}
            <div className="mb-12">
              <span className="text-caps-mono text-[#1A1C22] mb-4 block opacity-80">
                {activeTier.tag}
              </span>
              <h2 className="text-[48px] md:text-[64px] font-display leading-[1.1] mb-6 animate-in fade-in slide-in-from-bottom-4 duration-700">
                {activeTier.title}
              </h2>
              <p className="text-[16px] md:text-[18px] leading-[1.6] max-w-[480px] opacity-90 animate-in fade-in duration-1000 delay-150">
                {activeTier.description}
              </p>
            </div>

            {/* Selection List */}
            <div className="mt-8 space-y-4">
              <span className="text-caps-mono text-[#1A1C22] mb-4 block">
                SELECT YOUR BUNDLE
              </span>
              
              <div className="flex flex-col border-t border-[#D1CDC4]">
                {BUNDLE_TIERS.map((tier) => (
                  <button
                    key={tier.id}
                    onClick={() => setActiveTier(tier)}
                    className={cn(
                      "group relative flex items-center justify-between py-6 px-4 transition-all duration-300 border-b border-[#D1CDC4]",
                      activeTier.id === tier.id 
                        ? "bg-white/40 shadow-[inset_0_0_0_1px_rgba(209,205,196,1)]" 
                        : "hover:bg-white/20"
                    )}
                  >
                    <div className="flex items-center gap-6">
                      <div className="relative w-16 h-16 bg-white overflow-hidden rounded-sm">
                        <Image 
                          src={tier.image} 
                          alt={tier.title} 
                          fill 
                          className="object-cover"
                        />
                      </div>
                      <div className="text-left">
                        <h4 className="text-[20px] font-display">{tier.title}</h4>
                        <div className="flex items-center gap-2 mt-1">
                          <span className="text-[14px] font-mono">{tier.price}</span>
                          {tier.originalPrice && (
                            <span className="text-[14px] font-mono opacity-50 line-through">
                              {tier.originalPrice}
                            </span>
                          )}
                        </div>
                      </div>
                    </div>

                    <div className="flex flex-col items-end gap-2">
                       <span className="text-[12px] font-mono text-[#2D8659]">
                        {tier.savings}
                      </span>
                      <div className="px-4 py-2 border border-[#1A1C22] text-[12px] font-mono uppercase tracking-[0.1em] hover:bg-[#1A1C22] hover:text-white transition-colors duration-200">
                        Quick View
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: Large Imagery */}
          <div className="w-full lg:w-1/2 sticky top-[120px]">
            <div className="relative aspect-[4/5] w-full overflow-hidden bg-[#D1CDC4]">
              {BUNDLE_TIERS.map((tier) => (
                <div
                  key={tier.id}
                  className={cn(
                    "absolute inset-0 transition-all duration-1000 ease-in-out transform",
                    activeTier.id === tier.id 
                      ? "opacity-100 scale-100 z-10" 
                      : "opacity-0 scale-105 z-0"
                  )}
                >
                  <Image
                    src={tier.image}
                    alt={tier.title}
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover"
                  />
                  {/* Glassmorphic Pricing tag overlay */}
                  <div className="absolute bottom-8 left-8 glass-ui px-6 py-4 animate-in fade-in slide-in-from-left-4 duration-1000 delay-300">
                    <span className="text-caps-mono block mb-1">BEST VALUE</span>
                    <span className="text-[24px] font-display">{tier.title}</span>
                    <div className="flex items-baseline gap-2 mt-1">
                      <span className="text-[16px] font-mono">{tier.price}</span>
                      <span className="text-[12px] font-mono opacity-60">incl. tax</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>

      {/* Grid Divider Style from globals.css */}
      <div className="w-full h-[1px] bg-[#D1CDC4]"></div>
    </section>
  );
}