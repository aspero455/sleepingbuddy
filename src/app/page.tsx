"use client";

import React from 'react';
import HeroSection from "@/components/sections/hero";
import AdvantagesSlider from "@/components/sections/advantages-slider";
import BrandQuote from "@/components/sections/brand-quote";
import ProgramSelection from "@/components/sections/program-selection";
import BundlesSection from "@/components/sections/bundles-section";
import ClinicalTrials from "@/components/sections/clinical-trials";
import ExpertTestimonial from "@/components/sections/expert-testimonial";
import InnovationVideo from "@/components/sections/innovation-video";
import ReviewsSlider from "@/components/sections/reviews-slider";
import { ContentLibrary } from "@/components/content-library";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Check, Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";

export default function Home() {
  return (
    <div className="flex flex-col w-full">
      <HeroSection />
      
      <AdvantagesSlider />
      
      <BrandQuote />

      {/* AI Coach Promo Section */}
      <section className="bg-white py-24 md:py-32">
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
            <div>
              <span className="text-caps-mono text-[#737373] mb-4 block">Personalized Guidance</span>
              <h2 className="text-[48px] md:text-[64px] font-display leading-[1.1] mb-8 text-[#1A1C22]">
                Meet Your AI <br />Sleep Coach.
              </h2>
              <p className="text-[18px] text-[#1A1C22]/70 leading-relaxed mb-10 max-w-[500px]">
                Our intelligent coach listens to your sleep problems, asks the right questions, and builds a custom routine that adapts to your lifestyle in real-time.
              </p>
              <ul className="space-y-4 mb-10">
                {['Personalized sleep routines', 'Insomnia pattern analysis', 'Stress & anxiety mitigation', 'Text + Voice interaction'].map((item) => (
                  <li key={item} className="flex items-center gap-3 text-[14px] font-medium text-[#1A1C22]">
                    <div className="w-5 h-5 rounded-full bg-[#2C3E50] flex items-center justify-center">
                      <Check size={12} className="text-[#F5F1E9]" />
                    </div>
                    {item}
                  </li>
                ))}
              </ul>
              <Button size="lg" className="bg-[#1A1C22] text-[#F5F1E9] px-10 rounded-none h-14 uppercase tracking-widest text-[12px] font-mono">
                Try AI Coach Free
              </Button>
            </div>
            <div className="relative aspect-[4/5] bg-[#F5F1E9] rounded-2xl overflow-hidden shadow-2xl border border-[#D1CDC4]">
               <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-[#1A1C22] to-[#2C3E50]">
                  <div className="text-center p-8">
                    <div className="w-24 h-24 rounded-full bg-white/10 backdrop-blur-xl border border-white/20 flex items-center justify-center mx-auto mb-6">
                      <Sparkles size={40} className="text-white animate-pulse" />
                    </div>
                    <div className="space-y-4 max-w-[300px] mx-auto">
                      <div className="h-4 w-4/5 bg-white/20 rounded-full mx-auto" />
                      <div className="h-4 w-full bg-white/20 rounded-full" />
                      <div className="h-4 w-3/4 bg-white/20 rounded-full mx-auto" />
                    </div>
                    <div className="mt-12 text-white/40 text-[10px] font-mono uppercase tracking-widest">
                      AI Neural Engine Active
                    </div>
                  </div>
               </div>
            </div>
          </div>
        </div>
      </section>

      <ContentLibrary />

      {/* Pricing Section */}
      <section className="bg-[#F5F1E9] section-spacing" id="pricing">
        <div className="container">
          <div className="text-center mb-16">
            <span className="text-caps-mono text-[#737373] mb-4 block">Subscriptions</span>
            <h2 className="text-[48px] md:text-[64px] font-display text-[#1A1C22] mb-6">Choose Your Path.</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { name: 'Free', price: '$0', includes: ['Basic AI (Limited)', 'Few Audios'] },
              { name: 'Premium Content', price: '$9.99', includes: ['Full Audio Library', 'Full Video Library'], featured: false },
              { name: 'AI Coach Pro', price: '$4.99', includes: ['Unlimited AI', 'Voice Interaction'], featured: true },
              { name: 'All-in-One', price: '$12.99', includes: ['Content + AI Pro', 'Early Access'], featured: false },
            ].map((plan) => (
              <div 
                key={plan.name} 
                className={cn(
                  "p-8 border border-[#D1CDC4] flex flex-col bg-white transition-all hover:shadow-xl",
                  plan.featured && "border-[#1A1C22] ring-1 ring-[#1A1C22]"
                )}
              >
                <h3 className="font-display text-[24px] mb-2 text-[#1A1C22]">{plan.name}</h3>
                <div className="flex items-baseline gap-1 mb-8">
                  <span className="text-[32px] font-display font-medium text-[#1A1C22]">{plan.price}</span>
                  <span className="text-[14px] text-[#737373] font-mono">/month</span>
                </div>
                <ul className="space-y-4 mb-10 flex-1">
                  {plan.includes.map((inc) => (
                    <li key={inc} className="text-[13px] text-[#1A1C22]/70 flex items-center gap-2">
                      <div className="w-1.5 h-1.5 rounded-full bg-[#1A1C22]/30" />
                      {inc}
                    </li>
                  ))}
                </ul>
                <Button 
                  variant={plan.featured ? "default" : "outline"} 
                  className={cn(
                    "w-full rounded-none uppercase tracking-widest text-[11px] font-mono h-12",
                    plan.featured ? "bg-[#1A1C22] text-[#F5F1E9]" : "border-[#1A1C22] text-[#1A1C22] hover:bg-[#1A1C22] hover:text-[#F5F1E9]"
                  )}
                >
                  Get Started
                </Button>
              </div>
            ))}
          </div>
        </div>
      </section>

      <ProgramSelection />
      
      <InnovationVideo />
      
      <ClinicalTrials />
      
      <ExpertTestimonial />
      
      <ReviewsSlider />
    </div>
  );
}
