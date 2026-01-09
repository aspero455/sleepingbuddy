"use client";

import React, { useState } from 'react';
import { Music, Play, Pause, Clock, Heart, Share2, ArrowLeft, Volume2, SkipBack, SkipForward, Repeat, Timer } from 'lucide-react';
import Header from '@/components/sections/header';
import Footer from '@/components/sections/footer';
import Link from 'next/link';

// Relaxation & Wind-Down tracks
const tracks = [
    {
        id: 1,
        title: 'Evening Piano Reflections',
        artist: 'Quiet Keys',
        duration: '45:00',
        image: 'https://images.unsplash.com/photo-1520523839897-bd0b52f945a0?w=400&q=80',
        plays: '312K',
        featured: true,
        description: 'Gentle piano melodies that mirror the fading light of evening, perfect for unwinding after a long day.',
        tags: ['Piano', 'Calm', 'Evening']
    },
    {
        id: 2,
        title: 'Warm Twilight',
        artist: 'Ambient Dreams',
        duration: '1:00:00',
        image: 'https://images.unsplash.com/photo-1507838153414-b4b713384a76?w=400&q=80',
        plays: '245K',
        featured: false,
        description: 'Soft ambient textures that wrap around you like a warm blanket.',
        tags: ['Ambient', 'Warm', 'Soft']
    },
    {
        id: 3,
        title: 'Gentle Night Arrival',
        artist: 'Serene Sounds',
        duration: '30:00',
        image: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=400&q=80',
        plays: '198K',
        featured: false,
        description: 'A gentle transition from day to night through soft melodic passages.',
        tags: ['Melodic', 'Gentle', 'Transition']
    },
    {
        id: 4,
        title: 'Candle Light Sessions',
        artist: 'Firelight Ensemble',
        duration: '50:00',
        image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&q=80',
        plays: '167K',
        featured: false,
        description: 'Intimate acoustic arrangements perfect for quiet evenings at home.',
        tags: ['Acoustic', 'Intimate', 'Cozy']
    },
    {
        id: 5,
        title: 'Sunset Unwind',
        artist: 'Golden Hour',
        duration: '40:00',
        image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&q=80',
        plays: '145K',
        featured: false,
        description: 'Watch the sun set on your stress with these calming compositions.',
        tags: ['Sunset', 'Calming', 'Peaceful']
    },
    {
        id: 6,
        title: 'Soft Strings Lullaby',
        artist: 'Chamber Rest',
        duration: '35:00',
        image: 'https://images.unsplash.com/photo-1514119412350-e174d90d280e?w=400&q=80',
        plays: '123K',
        featured: false,
        description: 'Delicate string arrangements that gently guide you toward rest.',
        tags: ['Strings', 'Classical', 'Delicate']
    },
    {
        id: 7,
        title: 'Before Sleep Piano',
        artist: 'Nocturne Keys',
        duration: '55:00',
        image: 'https://images.unsplash.com/photo-1552422535-c45813c61732?w=400&q=80',
        plays: '112K',
        featured: false,
        description: 'The perfect pre-sleep soundtrack of soft piano nocturnes.',
        tags: ['Piano', 'Nocturne', 'Pre-sleep']
    },
    {
        id: 8,
        title: 'Evening Meditation',
        artist: 'Stillness Studio',
        duration: '25:00',
        image: 'https://images.unsplash.com/photo-1528715471579-d1bcf0ba5e83?w=400&q=80',
        plays: '98K',
        featured: false,
        description: 'Ambient tones designed for evening meditation and reflection.',
        tags: ['Meditation', 'Ambient', 'Reflective']
    }
];

export default function RelaxationPage() {
    const [currentTrack, setCurrentTrack] = useState(tracks[0]);
    const [isPlaying, setIsPlaying] = useState(false);

    const featuredTrack = tracks.find(t => t.featured);

    return (
        <div className="min-h-screen bg-gradient-to-b from-[#1a1408] via-[#1f1a0f] to-[#1a1408]">
            <Header />

            {/* Hero Section */}
            <section className="relative pt-[140px] pb-16 overflow-hidden">
                {/* Background effects - warm amber tones */}
                <div className="absolute inset-0 bg-gradient-to-b from-amber-950/50 via-orange-950/30 to-transparent" />
                <div className="absolute top-40 left-0 w-[600px] h-[600px] bg-amber-600/10 rounded-full blur-[200px]" />
                <div className="absolute top-60 right-0 w-[400px] h-[400px] bg-orange-600/10 rounded-full blur-[150px]" />

                <div className="container relative z-10">
                    <Link
                        href="/content"
                        className="inline-flex items-center gap-2 text-white/60 hover:text-white text-[13px] font-mono uppercase tracking-widest mb-8 transition-colors"
                    >
                        <ArrowLeft size={16} />
                        All Categories
                    </Link>

                    <div className="flex items-center gap-4 mb-6">
                        <div className="w-16 h-16 rounded-2xl bg-amber-500/20 flex items-center justify-center">
                            <Music size={32} className="text-amber-400" />
                        </div>
                        <div>
                            <p className="text-[11px] font-mono text-amber-400 uppercase tracking-widest mb-1">Category</p>
                            <h1 className="font-display text-[42px] md:text-[56px] text-white leading-[1.1]">Relaxation & Wind-Down</h1>
                        </div>
                    </div>

                    <p className="text-[17px] text-white/60 max-w-2xl mb-8 leading-relaxed">
                        Soft piano and ambient textures for evening relaxation and pre-sleep routines. Let the day gently fade away.
                    </p>

                    <div className="flex flex-wrap items-center gap-6 text-[13px] font-mono text-white/50">
                        <span className="flex items-center gap-2">
                            <Volume2 size={16} className="text-amber-400" />
                            {tracks.length} tracks
                        </span>
                        <span className="flex items-center gap-2">
                            <Clock size={16} className="text-amber-400" />
                            6+ hours
                        </span>
                    </div>
                </div>
            </section>

            {/* Featured Track - BIG Audio Player */}
            {featuredTrack && (
                <section className="pb-16 relative z-10">
                    <div className="container">
                        <h2 className="text-[13px] font-mono text-amber-400 uppercase tracking-widest mb-6">Featured Track</h2>

                        <div className="relative bg-gradient-to-br from-amber-900/40 via-orange-900/30 to-amber-950/40 backdrop-blur-xl rounded-3xl border border-amber-500/20 overflow-hidden">
                            <div className="grid md:grid-cols-2 gap-0">
                                {/* Album Art - LARGE */}
                                <div className="relative aspect-square md:aspect-auto md:min-h-[500px]">
                                    <img
                                        src={featuredTrack.image}
                                        alt={featuredTrack.title}
                                        className="absolute inset-0 w-full h-full object-cover"
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-transparent to-[#1a1408]/90" />
                                    <div className="absolute inset-0 bg-gradient-to-t from-[#1a1408]/80 via-transparent to-transparent md:hidden" />

                                    <button
                                        onClick={() => setIsPlaying(!isPlaying)}
                                        className="absolute bottom-8 left-8 md:bottom-auto md:left-auto md:top-1/2 md:left-1/2 md:-translate-x-1/2 md:-translate-y-1/2 w-24 h-24 rounded-full bg-amber-500/80 backdrop-blur-sm flex items-center justify-center hover:bg-amber-500 hover:scale-110 transition-all shadow-[0_0_60px_rgba(245,158,11,0.5)]"
                                    >
                                        {isPlaying ? (
                                            <Pause size={40} className="text-white" />
                                        ) : (
                                            <Play size={40} className="text-white ml-2" fill="white" />
                                        )}
                                    </button>
                                </div>

                                {/* Track Info & Controls */}
                                <div className="p-8 md:p-12 flex flex-col justify-center">
                                    <div className="flex flex-wrap gap-2 mb-4">
                                        {featuredTrack.tags.map((tag) => (
                                            <span
                                                key={tag}
                                                className="px-3 py-1 bg-amber-500/20 text-amber-300 text-[11px] font-mono uppercase tracking-widest rounded-full"
                                            >
                                                {tag}
                                            </span>
                                        ))}
                                    </div>

                                    <h3 className="font-display text-[36px] md:text-[48px] text-white leading-[1.1] mb-2">
                                        {featuredTrack.title}
                                    </h3>
                                    <p className="text-[15px] text-white/50 mb-4">{featuredTrack.artist}</p>
                                    <p className="text-[15px] text-white/60 mb-8 leading-relaxed">
                                        {featuredTrack.description}
                                    </p>

                                    {/* Progress bar */}
                                    <div className="mb-6">
                                        <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                                            <div className="h-full w-1/4 bg-gradient-to-r from-amber-500 to-orange-500 rounded-full" />
                                        </div>
                                        <div className="flex justify-between text-[12px] font-mono text-white/40 mt-2">
                                            <span>11:24</span>
                                            <span>{featuredTrack.duration}</span>
                                        </div>
                                    </div>

                                    {/* Controls */}
                                    <div className="flex items-center justify-between mb-8">
                                        <div className="flex items-center gap-4">
                                            <button className="w-12 h-12 rounded-full bg-white/5 hover:bg-white/10 flex items-center justify-center transition-colors">
                                                <SkipBack size={20} className="text-white/60" />
                                            </button>
                                            <button
                                                onClick={() => setIsPlaying(!isPlaying)}
                                                className="w-16 h-16 rounded-full bg-amber-500 hover:bg-amber-400 flex items-center justify-center transition-colors shadow-lg"
                                            >
                                                {isPlaying ? (
                                                    <Pause size={28} className="text-white" />
                                                ) : (
                                                    <Play size={28} className="text-white ml-1" fill="white" />
                                                )}
                                            </button>
                                            <button className="w-12 h-12 rounded-full bg-white/5 hover:bg-white/10 flex items-center justify-center transition-colors">
                                                <SkipForward size={20} className="text-white/60" />
                                            </button>
                                            <button className="w-12 h-12 rounded-full bg-white/5 hover:bg-white/10 flex items-center justify-center transition-colors">
                                                <Repeat size={20} className="text-white/60" />
                                            </button>
                                        </div>
                                    </div>

                                    {/* Actions */}
                                    <div className="flex items-center gap-4">
                                        <button className="flex items-center gap-2 px-6 py-3 bg-white/5 hover:bg-white/10 rounded-full text-white/70 text-[12px] font-mono uppercase tracking-widest transition-colors">
                                            <Heart size={16} />
                                            Save
                                        </button>
                                        <button className="flex items-center gap-2 px-6 py-3 bg-white/5 hover:bg-white/10 rounded-full text-white/70 text-[12px] font-mono uppercase tracking-widest transition-colors">
                                            <Timer size={16} />
                                            Sleep Timer
                                        </button>
                                        <button className="flex items-center gap-2 px-6 py-3 bg-white/5 hover:bg-white/10 rounded-full text-white/70 text-[12px] font-mono uppercase tracking-widest transition-colors">
                                            <Share2 size={16} />
                                            Share
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>
            )}

            {/* All Tracks - Large Cards */}
            <section className="pb-24 relative z-10">
                <div className="container">
                    <h2 className="text-[13px] font-mono text-amber-400 uppercase tracking-widest mb-8">All Tracks</h2>

                    <div className="grid md:grid-cols-2 gap-6">
                        {tracks.filter(t => !t.featured).map((track) => (
                            <div
                                key={track.id}
                                className="group relative bg-gradient-to-br from-amber-900/20 to-orange-900/10 backdrop-blur-sm rounded-2xl border border-amber-500/10 hover:border-amber-500/30 overflow-hidden transition-all cursor-pointer"
                                onClick={() => {
                                    setCurrentTrack(track);
                                    setIsPlaying(true);
                                }}
                            >
                                <div className="flex items-stretch">
                                    <div className="relative w-40 md:w-48 flex-shrink-0">
                                        <img
                                            src={track.image}
                                            alt={track.title}
                                            className="absolute inset-0 w-full h-full object-cover"
                                        />
                                        <div className="absolute inset-0 bg-gradient-to-r from-transparent to-[#1a1408]/60" />

                                        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                                            <div className="w-14 h-14 rounded-full bg-amber-500/80 backdrop-blur-sm flex items-center justify-center">
                                                <Play size={24} className="text-white ml-1" fill="white" />
                                            </div>
                                        </div>
                                    </div>

                                    <div className="flex-1 p-6 flex flex-col justify-center">
                                        <div className="flex flex-wrap gap-2 mb-3">
                                            {track.tags.slice(0, 2).map((tag) => (
                                                <span
                                                    key={tag}
                                                    className="px-2 py-0.5 bg-amber-500/20 text-amber-300 text-[10px] font-mono uppercase tracking-widest rounded-full"
                                                >
                                                    {tag}
                                                </span>
                                            ))}
                                        </div>

                                        <h3 className="font-display text-[22px] text-white mb-1 group-hover:text-amber-300 transition-colors">
                                            {track.title}
                                        </h3>
                                        <p className="text-[13px] text-white/50 mb-3">{track.artist}</p>

                                        <div className="flex items-center gap-4 text-[12px] font-mono text-white/40">
                                            <span className="flex items-center gap-1">
                                                <Clock size={14} />
                                                {track.duration}
                                            </span>
                                            <span>{track.plays} plays</span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Related Categories */}
            <section className="pb-24 relative z-10">
                <div className="container">
                    <h2 className="text-[13px] font-mono text-white/50 uppercase tracking-widest mb-8">Explore More</h2>

                    <div className="grid md:grid-cols-4 gap-4">
                        {[
                            { title: 'Deep Sleep', href: '/content/deep-sleep', color: 'from-indigo-900/40 to-purple-900/20' },
                            { title: 'Nature Sounds', href: '/content/nature-sounds', color: 'from-emerald-900/40 to-green-900/20' },
                            { title: 'Meditation', href: '/content/meditation', color: 'from-teal-900/40 to-cyan-900/20' },
                            { title: 'Frequencies', href: '/content/frequencies', color: 'from-violet-900/40 to-purple-900/20' },
                        ].map((cat) => (
                            <Link
                                key={cat.title}
                                href={cat.href}
                                className={`bg-gradient-to-br ${cat.color} rounded-xl p-6 border border-white/10 hover:border-white/20 transition-all group`}
                            >
                                <h3 className="text-[16px] text-white group-hover:text-amber-400 transition-colors">{cat.title}</h3>
                                <p className="text-[12px] text-white/40 mt-1">Explore →</p>
                            </Link>
                        ))}
                    </div>
                </div>
            </section>

            <Footer />
        </div>
    );
}
