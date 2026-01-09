"use client";

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import HeroSection from "@/components/sections/hero";
import AdvantagesSlider from "@/components/sections/advantages-slider";
import BrandQuote from "@/components/sections/brand-quote";
import ProgramSelection from "@/components/sections/program-selection";
import ClinicalTrials from "@/components/sections/clinical-trials";
import ExpertTestimonial from "@/components/sections/expert-testimonial";
import InnovationVideo from "@/components/sections/innovation-video";
import ReviewsSlider from "@/components/sections/reviews-slider";
import { ContentLibrary } from "@/components/content-library";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Check, Sparkles, Moon, Brain, Headphones, Play, Clock, Users, Star, ArrowRight, MessageCircle, Mic, Volume2, Heart, Award, Shield, Zap, CloudMoon, Music, Radio, TreePine, BookOpen, Timer, TrendingUp, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

// Featured Content Categories
const featuredCategories = [
  { id: 'deep-sleep', title: 'Deep Sleep Music', tracks: 24, image: 'https://images.unsplash.com/photo-1507400492013-162706c8c05e?w=400&q=80', color: 'from-indigo-600 to-purple-700', icon: Moon, href: '/content/deep-sleep' },
  { id: 'nature', title: 'Nature Sounds', tracks: 45, image: 'https://images.unsplash.com/photo-1501854140801-50d01698950b?w=400&q=80', color: 'from-emerald-500 to-teal-600', icon: TreePine, href: '/content/nature-sounds' },
  { id: 'meditation', title: 'Meditation', tracks: 28, image: 'https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=400&q=80', color: 'from-teal-500 to-cyan-600', icon: Brain, href: '/content/meditation' },
  { id: 'frequencies', title: 'Frequencies', tracks: 18, image: 'https://images.unsplash.com/photo-1614149162883-504ce4d13909?w=400&q=80', color: 'from-violet-600 to-purple-700', icon: Radio, href: '/content/frequencies' },
];

// Sleep Stats
const sleepStats = [
  { value: '2M+', label: 'Hours of Sleep Improved', icon: Clock },
  { value: '500K+', label: 'Happy Sleepers', icon: Users },
  { value: '97%', label: 'Report Better Sleep', icon: TrendingUp },
  { value: '4.9', label: 'App Store Rating', icon: Star },
];

// Testimonials
const testimonials = [
  { name: 'Sarah M.', role: 'Working Professional', quote: 'The AI coach completely transformed my sleep routine. I went from 4 hours to a solid 8 hours every night.', image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&q=80', rating: 5 },
  { name: 'James R.', role: 'Parent of 2', quote: 'Finally found something that helps me fall asleep quickly after the kids go to bed. Life changing!', image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&q=80', rating: 5 },
  { name: 'Emily W.', role: 'Shift Worker', quote: 'Perfect for my irregular schedule. The personalized routines adapt to whenever I need to sleep.', image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&q=80', rating: 5 },
];

// Sleep Buddy Features
const sleepBuddyFeatures = [
  { icon: MessageCircle, title: 'Natural Conversations', desc: 'Talk about your sleep problems just like you would with a friend' },
  { icon: Mic, title: 'Voice Enabled', desc: 'Speak naturally - no typing needed when you\'re drowsy' },
  { icon: Brain, title: 'Personalized Advice', desc: 'AI that learns your patterns and adapts recommendations' },
  { icon: Heart, title: 'Emotional Support', desc: 'Comforting presence when sleep anxiety strikes' },
];

// How It Works Steps  
const howItWorks = [
  { step: '01', title: 'Tell Us About Your Sleep', desc: 'Share your sleep struggles with our AI coach through text or voice chat.', icon: MessageCircle },
  { step: '02', title: 'Get Your Custom Plan', desc: 'Receive a personalized sleep program tailored to your lifestyle and goals.', icon: Brain },
  { step: '03', title: 'Access Premium Content', desc: 'Unlock hundreds of sleep sounds, meditations, and guided sessions.', icon: Headphones },
  { step: '04', title: 'Track Your Progress', desc: 'Watch your sleep quality improve with detailed insights and analytics.', icon: TrendingUp },
];

export default function Home() {
  return (
    <div className="flex flex-col w-full">
      <HeroSection />

      <AdvantagesSlider />

      <BrandQuote />

      {/* Sleep Buddy AI Section - Enhanced */}
      <section className="relative bg-gradient-to-br from-[#0a0f1c] via-[#1a1f3a] to-[#0d1528] py-24 md:py-32 overflow-hidden">
        {/* Background Elements */}
        <div className="absolute top-1/4 right-0 w-[500px] h-[500px] bg-[#6b5b95]/10 rounded-full blur-[150px]" />
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-[#7dd3c8]/10 rounded-full blur-[120px]" />

        <div className="container relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#6b5b95]/20 backdrop-blur-sm border border-[#6b5b95]/30 text-[#c4b7e0] text-[11px] font-mono tracking-widest uppercase mb-6">
                <Sparkles size={12} className="animate-pulse" />
                Meet Sleep Buddy
              </span>
              <h2 className="text-[40px] md:text-[56px] font-display leading-[1.1] mb-6 text-white">
                Your Personal AI <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#7dd3c8] to-[#9d8ccc]">Sleep Companion.</span>
              </h2>
              <p className="text-[17px] text-[#a0a8c0] leading-relaxed mb-8 max-w-[500px]">
                More than just an AI — Sleep Buddy is your 24/7 sleep companion who listens, understands, and guides you to better rest through natural conversation.
              </p>

              <div className="grid grid-cols-2 gap-4 mb-10">
                {sleepBuddyFeatures.map((feature) => (
                  <div key={feature.title} className="flex items-start gap-3 p-4 bg-white/5 rounded-xl border border-white/10">
                    <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-[#7dd3c8]/20 to-[#6b5b95]/20 flex items-center justify-center flex-shrink-0">
                      <feature.icon size={18} className="text-[#7dd3c8]" />
                    </div>
                    <div>
                      <h4 className="text-[14px] font-medium text-white mb-1">{feature.title}</h4>
                      <p className="text-[12px] text-white/50 leading-relaxed">{feature.desc}</p>
                    </div>
                  </div>
                ))}
              </div>

              <Link href="/sleep-buddy">
                <Button size="lg" className="bg-gradient-to-r from-[#6b5b95] to-[#4c3f91] text-white px-10 rounded-full h-14 uppercase tracking-widest text-[12px] font-mono border-0 hover:shadow-[0_0_30px_rgba(107,91,149,0.4)] transition-all">
                  <MessageCircle size={16} className="mr-2" />
                  Start Talking to Sleep Buddy
                </Button>
              </Link>
            </div>

            <div className="relative">
              {/* Chat Preview Card */}
              <div className="relative bg-gradient-to-br from-[#1a1f3a]/90 to-[#0a0f1c]/90 backdrop-blur-xl rounded-3xl border border-white/10 p-8 shadow-2xl shadow-[#6b5b95]/20">
                {/* Header */}
                <div className="flex items-center gap-4 mb-6 pb-6 border-b border-white/10">
                  <div className="w-14 h-14 rounded-full bg-gradient-to-br from-[#7dd3c8] to-[#6b5b95] flex items-center justify-center">
                    <Moon size={24} className="text-white" />
                  </div>
                  <div>
                    <h3 className="text-[18px] font-medium text-white">Sleep Buddy</h3>
                    <div className="flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-[#7dd3c8] animate-pulse" />
                      <span className="text-[12px] text-[#7dd3c8]">Online now</span>
                    </div>
                  </div>
                </div>

                {/* Messages */}
                <div className="space-y-4 mb-6">
                  <div className="flex justify-end">
                    <div className="bg-[#6b5b95]/30 rounded-2xl rounded-br-sm px-4 py-3 max-w-[80%]">
                      <p className="text-[14px] text-white/90">I can't seem to fall asleep before 2 AM...</p>
                    </div>
                  </div>
                  <div className="flex justify-start">
                    <div className="bg-white/5 rounded-2xl rounded-bl-sm px-4 py-3 max-w-[80%]">
                      <p className="text-[14px] text-white/90">I understand how frustrating that can be. Let's work on this together! 💫</p>
                      <p className="text-[14px] text-[#7dd3c8] mt-2">First, tell me about your evening routine...</p>
                    </div>
                  </div>
                </div>

                {/* Input */}
                <div className="flex items-center gap-3 bg-white/5 rounded-full px-4 py-2">
                  <input type="text" placeholder="Type or speak..." className="flex-1 bg-transparent text-white/60 text-[14px] outline-none" />
                  <button className="w-10 h-10 rounded-full bg-gradient-to-br from-[#7dd3c8] to-[#6b5b95] flex items-center justify-center">
                    <Mic size={16} className="text-white" />
                  </button>
                </div>
              </div>

              {/* Floating Elements */}
              <div className="absolute -top-4 -right-4 w-20 h-20 rounded-full bg-gradient-to-br from-[#7dd3c8]/20 to-transparent blur-xl" />
              <div className="absolute -bottom-8 -left-8 w-28 h-28 rounded-full bg-gradient-to-br from-[#6b5b95]/20 to-transparent blur-xl" />
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="relative bg-[#0a0f1c] py-16 border-y border-white/5">
        <div className="container">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {sleepStats.map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#7dd3c8]/10 to-[#6b5b95]/10 flex items-center justify-center mx-auto mb-4">
                  <stat.icon size={24} className="text-[#7dd3c8]" />
                </div>
                <p className="text-[36px] md:text-[42px] font-display text-white mb-1">{stat.value}</p>
                <p className="text-[12px] font-mono text-white/50 uppercase tracking-widest">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Audio Categories */}
      <section className="relative bg-gradient-to-b from-[#0a0f1c] to-[#0d1528] py-24 overflow-hidden">
        <div className="absolute top-0 left-1/4 w-[600px] h-[600px] bg-[#7dd3c8]/5 rounded-full blur-[200px]" />

        <div className="container relative z-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
            <div>
              <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#7dd3c8]/10 border border-[#7dd3c8]/20 text-[#7dd3c8] text-[11px] font-mono tracking-widest uppercase mb-4">
                <Headphones size={12} />
                Audio Library
              </span>
              <h2 className="text-[40px] md:text-[56px] font-display text-white leading-[1.1]">
                Sleep Sounds <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#7dd3c8] to-[#9d8ccc]">Library</span>
              </h2>
            </div>
            <Link href="/content" className="inline-flex items-center gap-2 text-[12px] font-mono text-white/50 hover:text-[#7dd3c8] uppercase tracking-widest transition-colors">
              Explore All Categories <ChevronRight size={14} />
            </Link>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredCategories.map((cat) => (
              <Link key={cat.id} href={cat.href} className="group relative aspect-[4/5] rounded-2xl overflow-hidden">
                <img src={cat.image} alt={cat.title} className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                <div className={`absolute inset-0 bg-gradient-to-t ${cat.color} opacity-70 group-hover:opacity-80 transition-opacity`} />
                <div className="absolute inset-0 p-6 flex flex-col justify-end">
                  <div className="w-12 h-12 rounded-xl bg-white/20 backdrop-blur-sm flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                    <cat.icon size={24} className="text-white" />
                  </div>
                  <h3 className="text-[20px] font-display text-white mb-1">{cat.title}</h3>
                  <p className="text-[13px] text-white/70">{cat.tracks} tracks</p>
                  <div className="mt-4 opacity-0 translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all">
                    <span className="inline-flex items-center gap-2 text-[11px] font-mono text-white uppercase tracking-widest">
                      <Play size={12} fill="white" /> Listen Now
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="relative bg-gradient-to-b from-[#0d1528] to-[#0a0f1c] py-24 overflow-hidden">
        <div className="container relative z-10">
          <div className="text-center mb-16">
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#6b5b95]/10 border border-[#6b5b95]/20 text-[#c4b7e0] text-[11px] font-mono tracking-widest uppercase mb-4">
              How It Works
            </span>
            <h2 className="text-[40px] md:text-[56px] font-display text-white mb-4">
              Your Path to <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#7dd3c8] to-[#9d8ccc]">Better Sleep</span>
            </h2>
            <p className="text-[17px] text-white/60 max-w-[600px] mx-auto">
              Getting started is simple. Our AI-powered platform guides you every step of the way.
            </p>
          </div>

          <div className="grid md:grid-cols-4 gap-6">
            {howItWorks.map((step, i) => (
              <div key={step.step} className="relative group">
                {i < 3 && (
                  <div className="hidden md:block absolute top-12 left-full w-full h-px bg-gradient-to-r from-[#7dd3c8]/30 to-transparent z-0" />
                )}
                <div className="relative bg-white/5 backdrop-blur-sm rounded-2xl border border-white/10 p-6 hover:border-[#7dd3c8]/30 transition-all h-full">
                  <div className="text-[48px] font-display text-[#7dd3c8]/20 mb-4">{step.step}</div>
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#7dd3c8]/20 to-[#6b5b95]/20 flex items-center justify-center mb-4">
                    <step.icon size={22} className="text-[#7dd3c8]" />
                  </div>
                  <h3 className="text-[18px] font-display text-white mb-2">{step.title}</h3>
                  <p className="text-[14px] text-white/50 leading-relaxed">{step.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <ContentLibrary />

      {/* Testimonials Section */}
      <section className="relative bg-gradient-to-b from-[#0a0f1c] via-[#1a1f3a] to-[#0d1528] py-24 overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-[#6b5b95]/5 rounded-full blur-[200px]" />

        <div className="container relative z-10">
          <div className="text-center mb-16">
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#7dd3c8]/10 border border-[#7dd3c8]/20 text-[#7dd3c8] text-[11px] font-mono tracking-widest uppercase mb-4">
              <Users size={12} />
              Success Stories
            </span>
            <h2 className="text-[40px] md:text-[56px] font-display text-white mb-4">
              Real Results from <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#7dd3c8] to-[#9d8ccc]">Real People</span>
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((t) => (
              <div key={t.name} className="bg-white/5 backdrop-blur-sm rounded-2xl border border-white/10 p-8 hover:border-[#7dd3c8]/20 transition-all">
                <div className="flex items-center gap-1 mb-6">
                  {[...Array(t.rating)].map((_, i) => (
                    <Star key={i} size={16} className="text-[#7dd3c8]" fill="currentColor" />
                  ))}
                </div>
                <p className="text-[16px] text-white/80 leading-relaxed mb-8 italic">"{t.quote}"</p>
                <div className="flex items-center gap-4">
                  <img src={t.image} alt={t.name} className="w-12 h-12 rounded-full object-cover" />
                  <div>
                    <p className="text-[15px] font-medium text-white">{t.name}</p>
                    <p className="text-[12px] text-white/50">{t.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section - Enhanced */}
      <section className="relative bg-gradient-to-b from-[#0d1528] via-[#1a1f3a] to-[#0a0f1c] py-24 overflow-hidden" id="pricing">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-[#6b5b95]/5 rounded-full blur-[150px]" />

        <div className="container relative z-10">
          <div className="text-center mb-16">
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#7dd3c8]/10 backdrop-blur-sm border border-[#7dd3c8]/20 text-[#7dd3c8] text-[11px] font-mono tracking-widest uppercase mb-6">
              Subscriptions
            </span>
            <h2 className="text-[40px] md:text-[56px] font-display text-white mb-4">
              Choose Your <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#7dd3c8] to-[#9d8ccc]">Path.</span>
            </h2>
            <p className="text-[17px] text-white/60 max-w-[500px] mx-auto">
              Start free and upgrade anytime. 30-day money-back guarantee on all plans.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-[1200px] mx-auto">
            {[
              { name: 'Free', price: '$0', includes: ['Basic AI (10 messages/day)', '5 Free Audio Tracks', 'Sleep Tips Blog Access'], featured: false },
              { name: 'Premium Content', price: '$9.99', includes: ['Full Audio Library (200+)', 'All Video Content', 'Offline Downloads', 'No Ads'], featured: false },
              { name: 'AI Coach Pro', price: '$4.99', includes: ['Unlimited AI Conversations', 'Voice Interaction', 'Personalized Plans', '24/7 Support'], featured: true },
              { name: 'All-in-One', price: '$12.99', includes: ['Everything in Premium + AI Pro', 'Early Access Features', 'Priority Support', 'Family Sharing (5)'], featured: false },
            ].map((plan) => (
              <div
                key={plan.name}
                className={cn(
                  "p-8 rounded-2xl flex flex-col backdrop-blur-xl transition-all hover:scale-[1.02] hover:shadow-2xl",
                  plan.featured
                    ? "bg-gradient-to-br from-[#6b5b95]/40 to-[#4c3f91]/40 border-2 border-[#9d8ccc]/50 shadow-[0_0_40px_rgba(107,91,149,0.3)]"
                    : "bg-white/5 border border-white/10"
                )}
              >
                {plan.featured && (
                  <span className="text-[10px] font-mono uppercase tracking-widest text-[#7dd3c8] mb-4">Most Popular</span>
                )}
                <h3 className="font-display text-[24px] mb-2 text-white">{plan.name}</h3>
                <div className="flex items-baseline gap-1 mb-8">
                  <span className="text-[40px] font-display font-medium text-transparent bg-clip-text bg-gradient-to-r from-[#7dd3c8] to-[#9d8ccc]">{plan.price}</span>
                  <span className="text-[14px] text-[#7a8299] font-mono">/month</span>
                </div>
                <ul className="space-y-4 mb-10 flex-1">
                  {plan.includes.map((inc) => (
                    <li key={inc} className="text-[13px] text-[#a0a8c0] flex items-start gap-3">
                      <Check size={16} className="text-[#7dd3c8] mt-0.5 flex-shrink-0" />
                      {inc}
                    </li>
                  ))}
                </ul>
                <Button
                  variant={plan.featured ? "default" : "outline"}
                  className={cn(
                    "w-full rounded-full uppercase tracking-widest text-[11px] font-mono h-12 transition-all",
                    plan.featured
                      ? "bg-gradient-to-r from-[#7dd3c8] to-[#6b5b95] text-white border-0 hover:shadow-[0_0_20px_rgba(125,211,200,0.4)]"
                      : "bg-white/5 border-white/20 text-white hover:bg-white/10"
                  )}
                >
                  Get Started
                </Button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Trust Badges */}
      <section className="relative bg-[#0a0f1c] py-16 border-y border-white/5">
        <div className="container">
          <div className="flex flex-wrap items-center justify-center gap-12">
            {[
              { icon: Shield, text: 'Secure & Private' },
              { icon: Award, text: 'Clinically Validated' },
              { icon: Heart, text: '500K+ Happy Users' },
              { icon: Star, text: '4.9 App Rating' },
              { icon: Zap, text: '24/7 AI Support' },
            ].map((badge) => (
              <div key={badge.text} className="flex items-center gap-3 text-white/60">
                <badge.icon size={20} className="text-[#7dd3c8]" />
                <span className="text-[13px] font-mono uppercase tracking-widest">{badge.text}</span>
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

      {/* Final CTA */}
      <section className="relative bg-gradient-to-b from-[#0a0f1c] to-[#0d1528] py-24 overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-0 left-1/4 w-[600px] h-[600px] bg-[#7dd3c8]/10 rounded-full blur-[200px]" />
          <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] bg-[#6b5b95]/10 rounded-full blur-[150px]" />
        </div>

        <div className="container relative z-10">
          <div className="max-w-[800px] mx-auto text-center">
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#7dd3c8]/10 border border-[#7dd3c8]/20 text-[#7dd3c8] text-[11px] font-mono tracking-widest uppercase mb-6">
              <CloudMoon size={12} />
              Start Tonight
            </span>
            <h2 className="text-[40px] md:text-[64px] font-display text-white leading-[1.1] mb-6">
              Ready for Your Best <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#7dd3c8] to-[#9d8ccc]">Night's Sleep?</span>
            </h2>
            <p className="text-[18px] text-white/60 mb-10 max-w-[500px] mx-auto">
              Join over 500,000 people who have transformed their sleep with our AI-powered wellness platform.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link href="/sleep-buddy">
                <Button size="lg" className="bg-gradient-to-r from-[#7dd3c8] to-[#6b5b95] text-white px-10 rounded-full h-14 uppercase tracking-widest text-[12px] font-mono border-0 hover:shadow-[0_0_30px_rgba(125,211,200,0.4)] transition-all">
                  <MessageCircle size={16} className="mr-2" />
                  Start Free Today
                </Button>
              </Link>
              <Link href="/content">
                <Button variant="outline" size="lg" className="bg-white/5 border-white/20 text-white px-10 rounded-full h-14 uppercase tracking-widest text-[12px] font-mono hover:bg-white/10 transition-all">
                  <Headphones size={16} className="mr-2" />
                  Explore Content
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
