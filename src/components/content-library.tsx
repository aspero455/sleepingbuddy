"use client";

import React, { useState } from 'react';
import Image from 'next/image';
import { Play, Music, Video, Clock, Lock, Headphones, Sparkles } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

const CATEGORIES = ['All', 'Meditation', 'Breathing', 'Stories', 'Soundscapes'];

const CONTENT = [
  {
    id: 1,
    title: 'Deep Forest Rainfall',
    description: 'A 20-minute immersive soundscape of a tropical rainforest during a gentle downpour.',
    type: 'audio',
    category: 'Soundscapes',
    duration: '20:00',
    thumbnail: 'https://images.unsplash.com/photo-1511497584788-876760111969',
    isPremium: false
  },
  {
    id: 2,
    title: 'Evening Wind Down',
    description: 'A guided 10-minute meditation to help you let go of the day\'s stress.',
    type: 'audio',
    category: 'Meditation',
    duration: '10:00',
    thumbnail: 'https://images.unsplash.com/photo-1506126613408-eca07ce68773',
    isPremium: false
  },
  {
    id: 3,
    title: 'The Science of REM',
    description: 'Learn how REM sleep impacts your cognitive function and emotional health.',
    type: 'video',
    category: 'Education',
    duration: '05:30',
    thumbnail: 'https://images.unsplash.com/photo-1517841905240-472988babdf9',
    isPremium: true
  },
  {
    id: 4,
    title: 'Celestial Calm',
    description: 'Soft binaural beats designed to help you reach a state of deep tranquility.',
    type: 'audio',
    category: 'Soundscapes',
    duration: '45:00',
    thumbnail: 'https://images.unsplash.com/photo-1534796636912-3b95b3ab5986',
    isPremium: true
  }
];

export function ContentLibrary() {
  const [activeCategory, setActiveCategory] = useState('All');

  const filteredContent = activeCategory === 'All' 
    ? CONTENT 
    : CONTENT.filter(item => item.category === activeCategory);

  return (
    <section className="bg-[#1A1C22] text-[#F5F1E9] section-spacing" id="library">
      <div className="container">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-8">
          <div className="max-w-[600px]">
            <span className="text-caps-mono text-[#D1CDC4] mb-4 block">Sleep Library</span>
            <h2 className="text-[48px] md:text-[64px] font-display leading-[1.1] mb-6">
              Curated for <br />Your Calm.
            </h2>
            <p className="text-[16px] md:text-[18px] text-[#D1CDC4] leading-relaxed">
              Explore our collection of guided meditations, breathing exercises, and high-fidelity soundscapes designed to optimize your recovery.
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            {CATEGORIES.map(cat => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={cn(
                  "px-6 py-2 rounded-full border border-[#D1CDC4]/20 text-[12px] font-mono uppercase tracking-wider transition-all",
                  activeCategory === cat 
                    ? "bg-[#F5F1E9] text-[#1A1C22] border-[#F5F1E9]" 
                    : "hover:border-[#F5F1E9]/40"
                )}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredContent.map(item => (
            <div key={item.id} className="group relative flex flex-col bg-[#2C3E50]/20 rounded-xl overflow-hidden border border-white/5 hover:border-white/10 transition-all">
              {/* Thumbnail */}
              <div className="relative aspect-video overflow-hidden">
                <Image
                  src={item.thumbnail}
                  alt={item.title}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                  <div className="w-16 h-16 rounded-full bg-[#F5F1E9] text-[#1A1C22] flex items-center justify-center scale-75 group-hover:scale-100 transition-transform duration-500">
                    <Play size={24} fill="currentColor" />
                  </div>
                </div>
                
                {/* Type Badge */}
                <div className="absolute top-4 left-4">
                  <Badge variant="secondary" className="bg-black/50 backdrop-blur-md border-white/10 text-white gap-1.5 font-mono uppercase text-[10px]">
                    {item.type === 'audio' ? <Headphones size={12} /> : <Video size={12} />}
                    {item.type}
                  </Badge>
                </div>

                {/* Duration Badge */}
                <div className="absolute bottom-4 right-4 bg-black/50 backdrop-blur-md px-2 py-1 rounded text-[10px] font-mono text-white flex items-center gap-1.5">
                  <Clock size={10} />
                  {item.duration}
                </div>
              </div>

              {/* Info */}
              <div className="p-6 flex-1 flex flex-col">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-[10px] font-mono uppercase tracking-widest text-[#D1CDC4]">{item.category}</span>
                  {item.isPremium && (
                    <Badge variant="outline" className="text-[10px] border-[#F1C40F] text-[#F1C40F] font-mono flex gap-1 items-center">
                      <Sparkles size={10} />
                      PREMIUM
                    </Badge>
                  )}
                </div>
                <h3 className="font-display text-[22px] mb-2 leading-tight">{item.title}</h3>
                <p className="text-[14px] text-[#D1CDC4] leading-relaxed mb-6 flex-1">
                  {item.description}
                </p>
                
                <Button variant="secondary" className="w-full bg-white/5 hover:bg-white/10 border-white/10 text-white group-hover:bg-[#F5F1E9] group-hover:text-[#1A1C22] transition-colors">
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
