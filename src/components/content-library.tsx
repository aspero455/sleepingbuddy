"use client";

import React, { useState } from 'react';
import Image from 'next/image';
import dynamic from 'next/dynamic';
import { Play, Video, Clock, Headphones, Sparkles } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

// Dynamic import Aurora to avoid SSR issues with WebGL
const Aurora = dynamic(() => import('@/components/ui/aurora'), { ssr: false });

const CATEGORIES = ['All', 'Meditation', 'Breathing', 'Stories', 'Soundscapes'];

const CONTENT = [
  {
    id: 1,
    title: 'Deep Forest Rainfall',
    description: 'A 20-minute immersive soundscape of a tropical rainforest during a gentle downpour.',
    type: 'audio',
    category: 'Soundscapes',
    duration: '20:00',
    thumbnail: '/images/meditation.png',
    isPremium: false
  },
  {
    id: 2,
    title: 'Evening Wind Down',
    description: 'A guided 10-minute meditation to help you let go of the day\'s stress.',
    type: 'audio',
    category: 'Meditation',
    duration: '10:00',
    thumbnail: '/images/dreamscape.png',
    isPremium: false
  },
  {
    id: 3,
    title: 'The Science of REM',
    description: 'Learn how REM sleep impacts your cognitive function and emotional health.',
    type: 'video',
    category: 'Education',
    duration: '05:30',
    thumbnail: '/images/sleep-waves.png',
    isPremium: true
  },
  {
    id: 4,
    title: 'Celestial Calm',
    description: 'Soft binaural beats designed to help you reach a state of deep tranquility.',
    type: 'audio',
    category: 'Soundscapes',
    duration: '45:00',
    thumbnail: '/images/deep-sleep.png',
    isPremium: true
  }
];

export function ContentLibrary() {
  const [activeCategory, setActiveCategory] = useState('All');

  const filteredContent = activeCategory === 'All'
    ? CONTENT
    : CONTENT.filter(item => item.category === activeCategory);

  return (
    <section className="relative bg-gradient-to-b from-[#0a0f1c] via-[#1a1f3a] to-[#0d1528] section-spacing overflow-hidden" id="library">
      {/* Aurora Background Animation */}
      <div className="absolute inset-0 opacity-30">
        <Aurora
          color1="#0b1166"
          color2="#736b8e"
          color3="#3f0fff"
          speed={1.2}
          blend={0.89}
        />
      </div>

      {/* Additional Background Elements */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-[#6b5b95]/5 rounded-full blur-[150px]" />
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-[#2d6a73]/5 rounded-full blur-[120px]" />

      <div className="container relative z-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-8">
          <div className="max-w-[600px]">
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#6b5b95]/20 backdrop-blur-sm border border-[#6b5b95]/30 text-[#c4b7e0] text-[11px] font-mono tracking-widest uppercase mb-6">
              <Headphones size={12} />
              Sleep Library
            </span>
            <h2 className="text-[48px] md:text-[64px] font-display leading-[1.1] mb-6 text-white">
              Curated for <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#7dd3c8] to-[#9d8ccc]">Your Calm.</span>
            </h2>
            <p className="text-[16px] md:text-[18px] text-[#a0a8c0] leading-relaxed">
              Explore our collection of guided meditations, breathing exercises, and high-fidelity soundscapes designed to optimize your recovery.
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            {CATEGORIES.map(cat => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={cn(
                  "px-5 py-2 rounded-full border text-[11px] font-mono uppercase tracking-wider transition-all",
                  activeCategory === cat
                    ? "bg-gradient-to-r from-[#7dd3c8] to-[#6b5b95] text-white border-transparent shadow-lg shadow-[#6b5b95]/20"
                    : "bg-white/5 border-white/10 text-[#a0a8c0] hover:bg-white/10 hover:text-white"
                )}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredContent.map(item => (
            <div key={item.id} className="group relative flex flex-col bg-white/5 backdrop-blur-sm rounded-2xl overflow-hidden border border-white/10 hover:border-white/20 transition-all hover:shadow-2xl hover:shadow-[#6b5b95]/10">
              {/* Thumbnail */}
              <div className="relative aspect-video overflow-hidden">
                <Image
                  src={item.thumbnail}
                  alt={item.title}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0a0f1c]/80 via-transparent to-transparent" />
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                  <div className="w-16 h-16 rounded-full bg-gradient-to-br from-[#7dd3c8] to-[#6b5b95] text-white flex items-center justify-center scale-75 group-hover:scale-100 transition-transform duration-500 shadow-lg">
                    <Play size={24} fill="currentColor" />
                  </div>
                </div>

                {/* Type Badge */}
                <div className="absolute top-4 left-4">
                  <Badge variant="secondary" className="bg-white/10 backdrop-blur-md border-white/10 text-white gap-1.5 font-mono uppercase text-[10px]">
                    {item.type === 'audio' ? <Headphones size={12} /> : <Video size={12} />}
                    {item.type}
                  </Badge>
                </div>

                {/* Duration Badge */}
                <div className="absolute bottom-4 right-4 bg-black/50 backdrop-blur-md px-3 py-1.5 rounded-full text-[10px] font-mono text-white flex items-center gap-1.5">
                  <Clock size={10} />
                  {item.duration}
                </div>
              </div>

              {/* Info */}
              <div className="p-6 flex-1 flex flex-col">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-[10px] font-mono uppercase tracking-widest text-[#7a8299]">{item.category}</span>
                  {item.isPremium && (
                    <Badge variant="outline" className="text-[10px] border-[#9d8ccc]/50 text-[#c4b7e0] font-mono flex gap-1 items-center bg-[#6b5b95]/20">
                      <Sparkles size={10} />
                      PREMIUM
                    </Badge>
                  )}
                </div>
                <h3 className="font-display text-[22px] mb-2 leading-tight text-white">{item.title}</h3>
                <p className="text-[14px] text-[#a0a8c0] leading-relaxed mb-6 flex-1">
                  {item.description}
                </p>

                <Button
                  variant="secondary"
                  className={cn(
                    "w-full bg-white/5 border border-white/10 text-white rounded-full h-11 font-mono text-[11px] uppercase tracking-wider transition-all",
                    item.isPremium
                      ? "hover:bg-gradient-to-r hover:from-[#9d8ccc] hover:to-[#6b5b95] hover:border-transparent"
                      : "hover:bg-gradient-to-r hover:from-[#7dd3c8] hover:to-[#6b5b95] hover:border-transparent"
                  )}
                >
                  {item.isPremium ? 'Unlock with Pro' : 'Start Listening'}
                </Button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
