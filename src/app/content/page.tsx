"use client";

import React, { useState, useEffect } from 'react';
import { Moon, Waves, TreePine, Brain, Radio, Music, Play, Pause, Clock, Headphones, Sparkles, ArrowRight, Volume2, Heart, SkipBack, SkipForward, Shuffle, Repeat, Timer, TrendingUp, Star, Users, Disc, ListMusic, ChevronRight, Zap, Mic, BookOpen, CloudRain, Wind, Sunrise, Coffee, Gift, Shield, Award, Flame, Crown, Diamond } from 'lucide-react';
import Header from '@/components/sections/header';
import Footer from '@/components/sections/footer';
import Link from 'next/link';

// Scrolling announcements
const announcements = [
    { icon: Star, text: 'LIMITED OFFER FOR NEW SUBSCRIBERS' },
    { icon: Gift, text: 'FREE AI SLEEP CONSULTATION' },
    { icon: Shield, text: 'SCIENCE-BACKED REST' },
    { icon: Award, text: '30-DAY MONEY BACK GUARANTEE' },
    { icon: Crown, text: 'PREMIUM SOUNDS UNLOCKED' },
    { icon: Diamond, text: 'EXCLUSIVE MEMBER CONTENT' },
];

// Category data
const audioCategories = [
    {
        id: 'deep-sleep',
        title: 'Deep Sleep Music',
        description: 'Low-tempo soundscapes for deep rest',
        icon: Moon,
        trackCount: 24,
        color: 'from-indigo-600 to-purple-700',
        image: 'https://images.unsplash.com/photo-1507400492013-162706c8c05e?w=800&q=80',
        href: '/content/deep-sleep'
    },
    {
        id: 'relaxation',
        title: 'Relaxation',
        description: 'Soft piano & ambient textures',
        icon: Music,
        trackCount: 32,
        color: 'from-amber-500 to-orange-600',
        image: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=800&q=80',
        href: '/content/relaxation'
    },
    {
        id: 'nature-sounds',
        title: 'Nature Sounds',
        description: 'Rain, ocean & forest ambience',
        icon: TreePine,
        trackCount: 45,
        color: 'from-emerald-500 to-teal-600',
        image: 'https://images.unsplash.com/photo-1501854140801-50d01698950b?w=800&q=80',
        href: '/content/nature-sounds'
    },
    {
        id: 'meditation',
        title: 'Meditation',
        description: 'Guided sleep sessions',
        icon: Brain,
        trackCount: 28,
        color: 'from-teal-500 to-cyan-600',
        image: 'https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=800&q=80',
        href: '/content/meditation'
    },
    {
        id: 'frequencies',
        title: 'Frequencies',
        description: 'Delta & theta brainwaves',
        icon: Radio,
        trackCount: 18,
        color: 'from-violet-600 to-purple-700',
        image: 'https://images.unsplash.com/photo-1614149162883-504ce4d13909?w=800&q=80',
        href: '/content/frequencies'
    }
];

const nowPlaying = {
    title: 'Endless Night',
    artist: 'Sleep Waves Studio',
    duration: '3:00:00',
    currentTime: '1:24:33',
    progress: 48,
    image: 'https://images.unsplash.com/photo-1507400492013-162706c8c05e?w=800&q=80',
    category: 'Deep Sleep'
};

const topTracks = [
    { id: 1, title: 'Gentle Rain on Leaves', artist: 'Nature Recordings', plays: '523K', duration: '8:00:00', image: 'https://images.unsplash.com/photo-1515694346937-94d85e41e6f0?w=100&q=80' },
    { id: 2, title: 'Delta Waves 0.5-4Hz', artist: 'Frequency Lab', plays: '456K', duration: '2:00:00', image: 'https://images.unsplash.com/photo-1614149162883-504ce4d13909?w=100&q=80' },
    { id: 3, title: 'Body Scan for Sleep', artist: 'Dr. Sarah Mitchell', plays: '389K', duration: '25:00', image: 'https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=100&q=80' },
    { id: 4, title: 'Evening Piano Reflections', artist: 'Quiet Keys', plays: '312K', duration: '45:00', image: 'https://images.unsplash.com/photo-1520523839897-bd0b52f945a0?w=100&q=80' },
    { id: 5, title: 'Ocean Waves at Night', artist: 'Coastal Sounds', plays: '278K', duration: '6:00:00', image: 'https://images.unsplash.com/photo-1505142468610-359e7d316be0?w=100&q=80' },
];

const trendingNow = [
    { title: 'Midnight Comfort', image: 'https://images.unsplash.com/photo-1419242902214-272b3f66ee7a?w=300&q=80', category: 'Deep Sleep', plays: '45.2K', trend: '+12%' },
    { title: 'Forest Night', image: 'https://images.unsplash.com/photo-1448375240586-882707db888b?w=300&q=80', category: 'Nature', plays: '38.7K', trend: '+8%' },
    { title: 'Letting Go', image: 'https://images.unsplash.com/photo-1508672019048-805c876b67e2?w=300&q=80', category: 'Meditation', plays: '32.1K', trend: '+15%' },
    { title: 'Warm Twilight', image: 'https://images.unsplash.com/photo-1507838153414-b4b713384a76?w=300&q=80', category: 'Relaxation', plays: '28.9K', trend: '+6%' },
    { title: 'Theta Dreams', image: 'https://images.unsplash.com/photo-1534796636912-3b95b3ab5986?w=300&q=80', category: 'Frequencies', plays: '25.4K', trend: '+22%' },
    { title: 'Ocean Waves', image: 'https://images.unsplash.com/photo-1505142468610-359e7d316be0?w=300&q=80', category: 'Nature', plays: '22.8K', trend: '+9%' },
];

const newReleases = [
    { title: 'Cosmic Drift', artist: 'Astral Dreams', image: 'https://images.unsplash.com/photo-1462331940025-496dfbfc7564?w=300&q=80', isNew: true },
    { title: 'Rainfall Symphony', artist: 'Nature Recordings', image: 'https://images.unsplash.com/photo-1515694346937-94d85e41e6f0?w=300&q=80', isNew: true },
    { title: 'Zen Garden', artist: 'Peaceful Sounds', image: 'https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?w=300&q=80', isNew: true },
    { title: 'Aurora Borealis', artist: 'Nordic Sleep', image: 'https://images.unsplash.com/photo-1531366936337-7c912a4589a7?w=300&q=80', isNew: true },
    { title: 'Deep Ocean', artist: 'Underwater Sounds', image: 'https://images.unsplash.com/photo-1518837695005-2083093ee35b?w=300&q=80', isNew: true },
    { title: 'Mountain Air', artist: 'Alpine Rest', image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=300&q=80', isNew: true },
];

const curatedPlaylists = [
    { title: 'Perfect Night\'s Sleep', tracks: 12, duration: '8 hrs', image: 'https://images.unsplash.com/photo-1507400492013-162706c8c05e?w=300&q=80', gradient: 'from-[#7dd3c8] to-[#6b5b95]' },
    { title: 'Stress Relief', tracks: 18, duration: '6 hrs', image: 'https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=300&q=80', gradient: 'from-purple-600 to-pink-600' },
    { title: 'Rainy Day Dreams', tracks: 15, duration: '10 hrs', image: 'https://images.unsplash.com/photo-1515694346937-94d85e41e6f0?w=300&q=80', gradient: 'from-blue-600 to-cyan-600' },
    { title: 'Deep Focus Wind-Down', tracks: 10, duration: '4 hrs', image: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=300&q=80', gradient: 'from-amber-600 to-orange-600' },
];

const moodFilters = [
    { name: 'Calm', emoji: '😌', color: 'bg-blue-500/20 text-blue-300 border-blue-500/30' },
    { name: 'Sleepy', emoji: '😴', color: 'bg-purple-500/20 text-purple-300 border-purple-500/30' },
    { name: 'Anxious', emoji: '😰', color: 'bg-teal-500/20 text-teal-300 border-teal-500/30' },
    { name: 'Restless', emoji: '🌀', color: 'bg-amber-500/20 text-amber-300 border-amber-500/30' },
    { name: 'Stressed', emoji: '😫', color: 'bg-pink-500/20 text-pink-300 border-pink-500/30' },
    { name: 'Peaceful', emoji: '🕊️', color: 'bg-emerald-500/20 text-emerald-300 border-emerald-500/30' },
];

const featuredArtists = [
    { name: 'Sleep Waves Studio', followers: '245K', image: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=200&q=80', verified: true },
    { name: 'Nature Recordings', followers: '189K', image: 'https://images.unsplash.com/photo-1527980965255-d3b416303d12?w=200&q=80', verified: true },
    { name: 'Dr. Sarah Mitchell', followers: '156K', image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&q=80', verified: true },
    { name: 'Frequency Lab', followers: '134K', image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&q=80', verified: false },
    { name: 'Cosmic Dreams', followers: '98K', image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&q=80', verified: true },
    { name: 'Zen Masters', followers: '87K', image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&q=80', verified: false },
];

const sleepStories = [
    { title: 'The Enchanted Forest', narrator: 'James Walker', duration: '45 min', image: 'https://images.unsplash.com/photo-1448375240586-882707db888b?w=300&q=80', listens: '89K' },
    { title: 'Journey to the Stars', narrator: 'Emma Chen', duration: '38 min', image: 'https://images.unsplash.com/photo-1419242902214-272b3f66ee7a?w=300&q=80', listens: '76K' },
    { title: 'The Quiet Village', narrator: 'Dr. Sarah Mitchell', duration: '52 min', image: 'https://images.unsplash.com/photo-1501854140801-50d01698950b?w=300&q=80', listens: '65K' },
];

const quickPicks = [
    { title: '10-Minute Wind Down', icon: Timer, color: 'from-violet-500 to-purple-600', duration: '10 min' },
    { title: 'Quick Breathing', icon: Wind, color: 'from-teal-500 to-cyan-600', duration: '5 min' },
    { title: 'Power Nap', icon: Coffee, color: 'from-amber-500 to-orange-600', duration: '20 min' },
    { title: 'Morning Refresh', icon: Sunrise, color: 'from-pink-500 to-rose-600', duration: '15 min' },
];

const podcastEpisodes = [
    { title: 'The Science of Dreams', host: 'Sleep Lab Podcast', duration: '32 min', image: 'https://images.unsplash.com/photo-1614149162883-504ce4d13909?w=200&q=80', episode: 'Ep. 47' },
    { title: 'Why We Need REM Sleep', host: 'Sleep Lab Podcast', duration: '28 min', image: 'https://images.unsplash.com/photo-1614149162883-504ce4d13909?w=200&q=80', episode: 'Ep. 46' },
    { title: 'Defeating Insomnia', host: 'Rest & Restore', duration: '41 min', image: 'https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=200&q=80', episode: 'Ep. 23' },
];

const soundscapes = [
    { name: 'Rain', icon: CloudRain, active: true },
    { name: 'Ocean', icon: Waves, active: false },
    { name: 'Forest', icon: TreePine, active: false },
    { name: 'Wind', icon: Wind, active: false },
];



export default function ContentPage() {
    const [isPlaying, setIsPlaying] = useState(true);
    const [liked, setLiked] = useState(false);

    return (
        <div className="min-h-screen bg-[#0a0f1c]">
            <Header isTransparent={true} />

            <style jsx global>{`
        @keyframes scroll-left {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .animate-scroll-left {
          animation: scroll-left 30s linear infinite;
        }
        .animate-scroll-left:hover {
          animation-play-state: paused;
        }
        @keyframes scroll-right {
          0% { transform: translateX(-50%); }
          100% { transform: translateX(0); }
        }
        .animate-scroll-right {
          animation: scroll-right 25s linear infinite;
        }
        .animate-scroll-right:hover {
          animation-play-state: paused;
        }
        @keyframes scroll-artists {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .animate-scroll-artists {
          animation: scroll-artists 20s linear infinite;
        }
        .animate-scroll-artists:hover {
          animation-play-state: paused;
        }
      `}</style>

            {/* Hero Section with Featured Player */}
            <section className="relative pt-[140px] pb-8 overflow-hidden">
                {/* Animated gradient background */}
                <div className="absolute inset-0">
                    <div className="absolute inset-0 bg-gradient-to-b from-[#7dd3c8]/20 via-[#6b5b95]/10 to-[#0a0f1c]" />
                    <div className="absolute top-0 left-1/4 w-[800px] h-[800px] bg-[#7dd3c8]/10 rounded-full blur-[200px] animate-pulse" />
                    <div className="absolute top-20 right-1/4 w-[600px] h-[600px] bg-[#6b5b95]/10 rounded-full blur-[180px] animate-pulse" style={{ animationDelay: '1s' }} />
                </div>

                <div className="container relative z-10">
                    {/* Top bar with welcome */}
                    <div className="flex items-center justify-between mb-8">
                        <div>
                            <p className="text-[13px] font-mono text-[#7dd3c8] uppercase tracking-widest mb-1">Welcome back</p>
                            <h1 className="font-display text-[32px] md:text-[42px] text-white">Good Evening</h1>
                        </div>
                        <div className="flex items-center gap-4">
                            <button className="flex items-center gap-2 px-5 py-2.5 bg-white/5 hover:bg-white/10 border border-white/10 rounded-full text-white text-[12px] font-mono uppercase tracking-widest transition-all">
                                <Timer size={16} />
                                Sleep Timer
                            </button>
                        </div>
                    </div>

                    {/* Now Playing - Large Hero Player */}
                    <div className="relative bg-gradient-to-r from-[#7dd3c8]/10 via-[#6b5b95]/10 to-transparent backdrop-blur-xl rounded-3xl border border-white/10 overflow-hidden mb-8">
                        <div className="grid md:grid-cols-2 gap-0">
                            {/* Album Art */}
                            <div className="relative aspect-square md:aspect-auto md:h-[400px]">
                                <img
                                    src={nowPlaying.image}
                                    alt={nowPlaying.title}
                                    className="absolute inset-0 w-full h-full object-cover"
                                />
                                <div className="absolute inset-0 bg-gradient-to-r from-transparent to-[#0a0f1c]" />
                                <div className="absolute inset-0 bg-gradient-to-t from-[#0a0f1c]/60 via-transparent to-transparent md:hidden" />

                                {/* Vinyl record animation */}
                                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48 md:w-64 md:h-64">
                                    <div className={`w-full h-full rounded-full bg-gradient-to-br from-[#1a1a2e] to-[#0f0f1a] border-4 border-white/10 shadow-2xl flex items-center justify-center ${isPlaying ? 'animate-spin' : ''}`} style={{ animationDuration: '8s' }}>
                                        <div className="w-20 h-20 md:w-24 md:h-24 rounded-full overflow-hidden border-4 border-white/20">
                                            <img src={nowPlaying.image} alt="" className="w-full h-full object-cover" />
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Player Controls */}
                            <div className="p-8 md:p-10 flex flex-col justify-center bg-gradient-to-l from-[#0a0f1c]/80 to-transparent">
                                <div className="flex items-center gap-2 mb-4">
                                    <Disc size={16} className="text-[#7dd3c8] animate-pulse" />
                                    <span className="text-[11px] font-mono text-[#7dd3c8] uppercase tracking-widest">Now Playing</span>
                                </div>

                                <h2 className="font-display text-[36px] md:text-[48px] text-white leading-[1.1] mb-2">
                                    {nowPlaying.title}
                                </h2>
                                <p className="text-[16px] text-white/60 mb-2">{nowPlaying.artist}</p>
                                <p className="text-[13px] text-white/40 font-mono mb-6">{nowPlaying.category}</p>

                                {/* Progress bar */}
                                <div className="mb-6">
                                    <div className="h-1.5 bg-white/10 rounded-full overflow-hidden cursor-pointer group">
                                        <div
                                            className="h-full bg-gradient-to-r from-[#7dd3c8] to-[#6b5b95] rounded-full relative transition-all"
                                            style={{ width: `${nowPlaying.progress}%` }}
                                        >
                                            <div className="absolute right-0 top-1/2 -translate-y-1/2 w-4 h-4 bg-white rounded-full shadow-lg opacity-0 group-hover:opacity-100 transition-opacity" />
                                        </div>
                                    </div>
                                    <div className="flex justify-between text-[12px] font-mono text-white/40 mt-2">
                                        <span>{nowPlaying.currentTime}</span>
                                        <span>{nowPlaying.duration}</span>
                                    </div>
                                </div>

                                {/* Controls */}
                                <div className="flex items-center justify-between">
                                    <div className="flex items-center gap-3">
                                        <button className="w-10 h-10 rounded-full bg-white/5 hover:bg-white/10 flex items-center justify-center transition-colors">
                                            <Shuffle size={18} className="text-white/60" />
                                        </button>
                                        <button className="w-12 h-12 rounded-full bg-white/5 hover:bg-white/10 flex items-center justify-center transition-colors">
                                            <SkipBack size={20} className="text-white/80" />
                                        </button>
                                        <button
                                            onClick={() => setIsPlaying(!isPlaying)}
                                            className="w-16 h-16 rounded-full bg-gradient-to-r from-[#7dd3c8] to-[#6b5b95] hover:shadow-[0_0_30px_rgba(125,211,200,0.4)] flex items-center justify-center transition-all"
                                        >
                                            {isPlaying ? (
                                                <Pause size={28} className="text-white" />
                                            ) : (
                                                <Play size={28} className="text-white ml-1" fill="white" />
                                            )}
                                        </button>
                                        <button className="w-12 h-12 rounded-full bg-white/5 hover:bg-white/10 flex items-center justify-center transition-colors">
                                            <SkipForward size={20} className="text-white/80" />
                                        </button>
                                        <button className="w-10 h-10 rounded-full bg-white/5 hover:bg-white/10 flex items-center justify-center transition-colors">
                                            <Repeat size={18} className="text-white/60" />
                                        </button>
                                    </div>
                                    <div className="flex items-center gap-3">
                                        <button
                                            onClick={() => setLiked(!liked)}
                                            className={`w-10 h-10 rounded-full flex items-center justify-center transition-all ${liked ? 'bg-pink-500/20 text-pink-400' : 'bg-white/5 hover:bg-white/10 text-white/60'}`}
                                        >
                                            <Heart size={18} fill={liked ? 'currentColor' : 'none'} />
                                        </button>
                                        <button className="w-10 h-10 rounded-full bg-white/5 hover:bg-white/10 flex items-center justify-center transition-colors">
                                            <Volume2 size={18} className="text-white/60" />
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Quick Stats */}
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
                        {[
                            { label: 'Total Tracks', value: '147', icon: ListMusic },
                            { label: 'Hours of Audio', value: '256+', icon: Clock },
                            { label: 'Active Listeners', value: '12.4K', icon: Users },
                            { label: 'Categories', value: '5', icon: Disc },
                        ].map((stat) => (
                            <div key={stat.label} className="bg-white/5 backdrop-blur-sm rounded-2xl border border-white/10 p-5 flex items-center gap-4">
                                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#7dd3c8]/20 to-[#6b5b95]/20 flex items-center justify-center">
                                    <stat.icon size={22} className="text-[#7dd3c8]" />
                                </div>
                                <div>
                                    <p className="text-[24px] font-display text-white">{stat.value}</p>
                                    <p className="text-[11px] font-mono text-white/50 uppercase tracking-widest">{stat.label}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Quick Picks for Tonight */}
            <section className="pb-12 relative z-10">
                <div className="container">
                    <div className="flex items-center gap-3 mb-6">
                        <Zap size={20} className="text-[#7dd3c8]" />
                        <h2 className="text-[20px] font-display text-white">Quick Picks for Tonight</h2>
                    </div>

                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                        {quickPicks.map((pick) => (
                            <div key={pick.title} className={`group bg-gradient-to-br ${pick.color} rounded-2xl p-5 cursor-pointer hover:scale-[1.02] transition-transform`}>
                                <div className="w-12 h-12 rounded-xl bg-white/20 flex items-center justify-center mb-4">
                                    <pick.icon size={24} className="text-white" />
                                </div>
                                <h3 className="text-[16px] text-white font-medium mb-1">{pick.title}</h3>
                                <p className="text-[12px] text-white/70 font-mono">{pick.duration}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Trending Now - Horizontal Auto Scroll */}
            <section className="pb-12 relative z-10 overflow-hidden">
                <div className="container">
                    <div className="flex items-center justify-between mb-6">
                        <div className="flex items-center gap-3">
                            <Flame size={20} className="text-orange-400" />
                            <h2 className="text-[20px] font-display text-white">Trending Now</h2>
                        </div>
                    </div>
                </div>

                {/* Auto-scrolling track cards */}
                <div className="relative">
                    <div className="flex gap-4 animate-scroll-left pl-8">
                        {[...trendingNow, ...trendingNow].map((track, i) => (
                            <div key={i} className="group flex-shrink-0 w-[280px] bg-white/5 backdrop-blur-sm rounded-2xl border border-white/10 overflow-hidden hover:border-[#7dd3c8]/30 transition-all cursor-pointer">
                                <div className="relative h-40">
                                    <img src={track.image} alt={track.title} className="w-full h-full object-cover" />
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                                    <div className="absolute bottom-3 left-3 right-3 flex items-end justify-between">
                                        <div>
                                            <p className="text-[10px] text-white/60 font-mono uppercase">{track.category}</p>
                                            <p className="text-[16px] text-white font-medium">{track.title}</p>
                                        </div>
                                        <div className="w-10 h-10 rounded-full bg-[#7dd3c8] flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                                            <Play size={16} className="text-white ml-0.5" fill="white" />
                                        </div>
                                    </div>
                                </div>
                                <div className="p-4 flex items-center justify-between">
                                    <span className="text-[12px] text-white/50">{track.plays} plays</span>
                                    <span className="text-[12px] text-emerald-400 font-mono">{track.trend}</span>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>


            </section>

            {/* Ambient Sound Mixer */}
            <section className="pb-12 relative z-10">
                <div className="container">
                    <div className="bg-gradient-to-r from-[#7dd3c8]/10 to-[#6b5b95]/10 backdrop-blur-sm rounded-2xl border border-white/10 p-6">
                        <div className="flex items-center justify-between mb-6">
                            <div className="flex items-center gap-3">
                                <Volume2 size={20} className="text-[#7dd3c8]" />
                                <h2 className="text-[18px] font-display text-white">Ambient Sound Mixer</h2>
                            </div>
                            <button className="text-[11px] font-mono text-[#7dd3c8] uppercase tracking-widest">Customize</button>
                        </div>

                        <div className="flex flex-wrap gap-3">
                            {soundscapes.map((sound) => (
                                <button
                                    key={sound.name}
                                    className={`flex items-center gap-2 px-5 py-3 rounded-full text-[13px] font-medium transition-all ${sound.active
                                        ? 'bg-[#7dd3c8] text-white'
                                        : 'bg-white/5 text-white/60 hover:bg-white/10 border border-white/10'
                                        }`}
                                >
                                    <sound.icon size={16} />
                                    {sound.name}
                                </button>
                            ))}
                            <button className="px-5 py-3 rounded-full bg-white/5 text-white/40 border border-dashed border-white/20 text-[13px] hover:bg-white/10 transition-all">
                                + Add Sound
                            </button>
                        </div>
                    </div>
                </div>
            </section>

            {/* New Releases - Horizontal Scroll */}
            <section className="pb-12 relative z-10 overflow-hidden">
                <div className="container">
                    <div className="flex items-center justify-between mb-6">
                        <div className="flex items-center gap-3">
                            <Sparkles size={20} className="text-[#7dd3c8]" />
                            <h2 className="text-[20px] font-display text-white">New Releases</h2>
                        </div>
                        <button className="text-[12px] font-mono text-white/50 hover:text-[#7dd3c8] uppercase tracking-widest transition-colors flex items-center gap-1">
                            View All <ChevronRight size={14} />
                        </button>
                    </div>
                </div>

                {/* Auto-scrolling in opposite direction */}
                <div className="relative">
                    <div className="flex gap-4 animate-scroll-right pl-8">
                        {[...newReleases, ...newReleases].map((track, i) => (
                            <div key={i} className="group flex-shrink-0 w-[200px] cursor-pointer">
                                <div className="relative aspect-square rounded-2xl overflow-hidden mb-3">
                                    <img src={track.image} alt={track.title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
                                    <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                                        <div className="w-12 h-12 rounded-full bg-[#7dd3c8] flex items-center justify-center">
                                            <Play size={20} className="text-white ml-0.5" fill="white" />
                                        </div>
                                    </div>
                                    {track.isNew && (
                                        <div className="absolute top-3 left-3 px-2 py-1 bg-[#7dd3c8] rounded-full text-[10px] font-mono font-bold text-white uppercase">New</div>
                                    )}
                                </div>
                                <p className="text-[14px] text-white font-medium truncate group-hover:text-[#7dd3c8] transition-colors">{track.title}</p>
                                <p className="text-[12px] text-white/50">{track.artist}</p>
                            </div>
                        ))}
                    </div>
                </div>


            </section>

            {/* Browse by Mood */}
            <section className="pb-12 relative z-10">
                <div className="container">
                    <h2 className="text-[20px] font-display text-white mb-6">How are you feeling?</h2>

                    <div className="flex flex-wrap gap-3">
                        {moodFilters.map((mood) => (
                            <button
                                key={mood.name}
                                className={`px-5 py-3 rounded-full border ${mood.color} text-[13px] font-medium flex items-center gap-2 hover:scale-105 transition-transform`}
                            >
                                <span className="text-lg">{mood.emoji}</span>
                                {mood.name}
                            </button>
                        ))}
                    </div>
                </div>
            </section>

            {/* Sleep Stories */}
            <section className="pb-12 relative z-10">
                <div className="container">
                    <div className="flex items-center justify-between mb-6">
                        <div className="flex items-center gap-3">
                            <BookOpen size={20} className="text-[#7dd3c8]" />
                            <h2 className="text-[20px] font-display text-white">Sleep Stories</h2>
                        </div>
                        <button className="text-[12px] font-mono text-white/50 hover:text-[#7dd3c8] uppercase tracking-widest transition-colors flex items-center gap-1">
                            View All <ChevronRight size={14} />
                        </button>
                    </div>

                    <div className="grid md:grid-cols-3 gap-6">
                        {sleepStories.map((story, i) => (
                            <div key={i} className="group bg-white/5 backdrop-blur-sm rounded-2xl border border-white/10 overflow-hidden hover:border-[#7dd3c8]/30 transition-all cursor-pointer">
                                <div className="flex">
                                    <div className="relative w-32 h-32 flex-shrink-0">
                                        <img src={story.image} alt={story.title} className="w-full h-full object-cover" />
                                        <div className="absolute inset-0 bg-black/30 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                                            <Play size={24} className="text-white" fill="white" />
                                        </div>
                                    </div>
                                    <div className="p-4 flex flex-col justify-center">
                                        <h3 className="text-[16px] text-white font-medium mb-1 group-hover:text-[#7dd3c8] transition-colors">{story.title}</h3>
                                        <p className="text-[13px] text-white/50 mb-2">Narrated by {story.narrator}</p>
                                        <div className="flex items-center gap-3 text-[11px] font-mono text-white/40">
                                            <span className="flex items-center gap-1"><Clock size={12} /> {story.duration}</span>
                                            <span>{story.listens} listens</span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Categories Grid */}
            <section className="pb-12 relative z-10">
                <div className="container">
                    <div className="flex items-center justify-between mb-6">
                        <h2 className="text-[20px] font-display text-white">Browse Categories</h2>
                    </div>

                    <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
                        {audioCategories.map((category) => (
                            <Link
                                key={category.id}
                                href={category.href}
                                className="group relative aspect-square rounded-2xl overflow-hidden"
                            >
                                <img
                                    src={category.image}
                                    alt={category.title}
                                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                                />
                                <div className={`absolute inset-0 bg-gradient-to-t ${category.color} opacity-70 group-hover:opacity-80 transition-opacity`} />
                                <div className="absolute inset-0 p-5 flex flex-col justify-end">
                                    <div className="w-10 h-10 rounded-xl bg-white/20 backdrop-blur-sm flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
                                        <category.icon size={20} className="text-white" />
                                    </div>
                                    <h3 className="text-[16px] font-medium text-white mb-1">{category.title}</h3>
                                    <p className="text-[12px] text-white/70">{category.trackCount} tracks</p>
                                </div>
                            </Link>
                        ))}
                    </div>
                </div>
            </section>

            {/* Featured Artists - Scrolling */}
            <section className="pb-12 relative z-10 overflow-hidden">
                <div className="container">
                    <div className="flex items-center justify-between mb-6">
                        <h2 className="text-[20px] font-display text-white">Featured Artists</h2>
                    </div>
                </div>

                <div className="relative">
                    <div className="flex gap-8 animate-scroll-artists pl-8">
                        {[...featuredArtists, ...featuredArtists].map((artist, i) => (
                            <div key={i} className="text-center group cursor-pointer flex-shrink-0">
                                <div className="relative w-28 h-28 mx-auto mb-3">
                                    <img
                                        src={artist.image}
                                        alt={artist.name}
                                        className="w-full h-full rounded-full object-cover border-4 border-transparent group-hover:border-[#7dd3c8]/50 transition-all"
                                    />
                                    {artist.verified && (
                                        <div className="absolute -bottom-1 -right-1 w-7 h-7 bg-[#7dd3c8] rounded-full flex items-center justify-center border-2 border-[#0a0f1c]">
                                            <Shield size={12} className="text-white" />
                                        </div>
                                    )}
                                    <div className="absolute inset-0 rounded-full bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                                        <Play size={24} className="text-white" fill="white" />
                                    </div>
                                </div>
                                <h3 className="text-[14px] text-white font-medium mb-1 group-hover:text-[#7dd3c8] transition-colors">{artist.name}</h3>
                                <p className="text-[11px] text-white/50">{artist.followers}</p>
                            </div>
                        ))}
                    </div>
                </div>


            </section>

            {/* Curated Playlists */}
            <section className="pb-12 relative z-10">
                <div className="container">
                    <div className="flex items-center justify-between mb-6">
                        <h2 className="text-[20px] font-display text-white">Curated for Sleep</h2>
                        <button className="text-[12px] font-mono text-white/50 hover:text-[#7dd3c8] uppercase tracking-widest transition-colors flex items-center gap-1">
                            View All <ChevronRight size={14} />
                        </button>
                    </div>

                    <div className="grid md:grid-cols-4 gap-6">
                        {curatedPlaylists.map((playlist, i) => (
                            <div key={i} className="group cursor-pointer">
                                <div className="relative aspect-square rounded-2xl overflow-hidden mb-4">
                                    <img
                                        src={playlist.image}
                                        alt={playlist.title}
                                        className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                                    />
                                    <div className={`absolute inset-0 bg-gradient-to-br ${playlist.gradient} opacity-60`} />
                                    <div className="absolute inset-0 bg-black/20" />

                                    <button className="absolute bottom-4 right-4 w-12 h-12 rounded-full bg-[#7dd3c8] flex items-center justify-center shadow-lg opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all">
                                        <Play size={20} className="text-white ml-0.5" fill="white" />
                                    </button>

                                    <div className="absolute top-4 left-4">
                                        <Sparkles size={20} className="text-white/80" />
                                    </div>
                                </div>
                                <h3 className="text-[16px] text-white font-medium mb-1 group-hover:text-[#7dd3c8] transition-colors">{playlist.title}</h3>
                                <p className="text-[13px] text-white/50">{playlist.tracks} tracks • {playlist.duration}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Podcast / Episodes */}
            <section className="pb-12 relative z-10">
                <div className="container">
                    <div className="flex items-center justify-between mb-6">
                        <div className="flex items-center gap-3">
                            <Mic size={20} className="text-[#7dd3c8]" />
                            <h2 className="text-[20px] font-display text-white">Sleep Science Podcasts</h2>
                        </div>
                        <button className="text-[12px] font-mono text-white/50 hover:text-[#7dd3c8] uppercase tracking-widest transition-colors flex items-center gap-1">
                            View All <ChevronRight size={14} />
                        </button>
                    </div>

                    <div className="grid md:grid-cols-3 gap-4">
                        {podcastEpisodes.map((episode, i) => (
                            <div key={i} className="group bg-white/5 backdrop-blur-sm rounded-2xl border border-white/10 p-4 hover:border-[#7dd3c8]/30 transition-all cursor-pointer">
                                <div className="flex items-center gap-4">
                                    <div className="relative w-16 h-16 rounded-xl overflow-hidden flex-shrink-0">
                                        <img src={episode.image} alt={episode.title} className="w-full h-full object-cover" />
                                        <div className="absolute inset-0 bg-black/30 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                                            <Play size={18} className="text-white" fill="white" />
                                        </div>
                                    </div>
                                    <div className="flex-1 min-w-0">
                                        <p className="text-[11px] text-[#7dd3c8] font-mono mb-1">{episode.episode}</p>
                                        <h3 className="text-[15px] text-white font-medium truncate group-hover:text-[#7dd3c8] transition-colors">{episode.title}</h3>
                                        <p className="text-[12px] text-white/50">{episode.host} • {episode.duration}</p>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Top Charts */}
            <section className="pb-12 relative z-10">
                <div className="container">
                    <div className="flex items-center justify-between mb-6">
                        <div className="flex items-center gap-3">
                            <TrendingUp size={20} className="text-[#7dd3c8]" />
                            <h2 className="text-[20px] font-display text-white">Top Charts</h2>
                        </div>
                        <button className="text-[12px] font-mono text-white/50 hover:text-[#7dd3c8] uppercase tracking-widest transition-colors flex items-center gap-1">
                            View All <ChevronRight size={14} />
                        </button>
                    </div>

                    <div className="bg-white/5 backdrop-blur-sm rounded-2xl border border-white/10 overflow-hidden">
                        {topTracks.map((track, i) => (
                            <div
                                key={track.id}
                                className="flex items-center gap-4 p-4 hover:bg-white/5 transition-colors cursor-pointer group border-b border-white/5 last:border-0"
                            >
                                <span className="w-8 text-[18px] font-display text-white/30 text-center">{i + 1}</span>
                                <div className="relative w-14 h-14 rounded-lg overflow-hidden flex-shrink-0">
                                    <img src={track.image} alt={track.title} className="w-full h-full object-cover" />
                                    <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                                        <Play size={18} className="text-white" fill="white" />
                                    </div>
                                </div>
                                <div className="flex-1 min-w-0">
                                    <p className="text-[15px] text-white truncate group-hover:text-[#7dd3c8] transition-colors">{track.title}</p>
                                    <p className="text-[13px] text-white/50">{track.artist}</p>
                                </div>
                                <div className="hidden md:flex items-center gap-8 text-[13px] font-mono text-white/40">
                                    <span>{track.plays}</span>
                                    <span className="flex items-center gap-1"><Clock size={14} /> {track.duration}</span>
                                </div>
                                <button className="w-10 h-10 rounded-full bg-white/5 hover:bg-white/10 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all">
                                    <Heart size={16} className="text-white/60" />
                                </button>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Premium CTA */}
            <section className="pb-16 relative z-10">
                <div className="container">
                    <div className="relative bg-gradient-to-r from-[#7dd3c8]/20 via-[#6b5b95]/20 to-[#7dd3c8]/20 backdrop-blur-xl rounded-3xl border border-white/10 p-10 md:p-14 overflow-hidden">
                        <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-[#7dd3c8]/20 rounded-full blur-[100px]" />
                        <div className="absolute bottom-0 left-0 w-[300px] h-[300px] bg-[#6b5b95]/20 rounded-full blur-[80px]" />

                        <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-8">
                            <div className="text-center md:text-left">
                                <div className="inline-flex items-center gap-2 px-4 py-2 bg-[#7dd3c8]/20 rounded-full mb-4">
                                    <Star size={14} className="text-[#7dd3c8]" />
                                    <span className="text-[11px] font-mono text-[#7dd3c8] uppercase tracking-widest">Premium</span>
                                </div>
                                <h2 className="font-display text-[32px] md:text-[42px] text-white mb-4">Unlock All Sounds</h2>
                                <p className="text-white/60 text-[16px] max-w-md">
                                    Get unlimited access to all tracks, offline playback, and advanced sleep analytics.
                                </p>
                            </div>
                            <button className="px-10 py-5 bg-gradient-to-r from-[#7dd3c8] to-[#6b5b95] text-white text-[14px] font-mono font-bold uppercase tracking-widest rounded-full hover:shadow-[0_0_40px_rgba(125,211,200,0.4)] transition-all flex items-center gap-3">
                                <Headphones size={20} />
                                Start Free Trial
                                <ArrowRight size={18} />
                            </button>
                        </div>
                    </div>
                </div>
            </section>

            <Footer />
        </div >
    );
}
