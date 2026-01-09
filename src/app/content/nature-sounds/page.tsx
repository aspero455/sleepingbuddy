"use client";

import React, { useState } from 'react';
import { TreePine, Play, Pause, Clock, Heart, Share2, ArrowLeft, Volume2, SkipBack, SkipForward, Repeat, Timer, CloudRain, Waves, Wind } from 'lucide-react';
import Header from '@/components/sections/header';
import Footer from '@/components/sections/footer';
import Link from 'next/link';

// Nature Sleep Sounds tracks
const tracks = [
    {
        id: 1,
        title: 'Gentle Rain on Leaves',
        artist: 'Nature Recordings',
        duration: '8:00:00',
        image: 'https://images.unsplash.com/photo-1515694346937-94d85e41e6f0?w=400&q=80',
        plays: '523K',
        featured: true,
        description: 'Soft rainfall on a forest canopy, with no thunder or sudden changes. Perfect for sleeping through the night.',
        tags: ['Rain', 'Forest', 'Long Play'],
        icon: CloudRain
    },
    {
        id: 2,
        title: 'Ocean Waves at Night',
        artist: 'Coastal Sounds',
        duration: '6:00:00',
        image: 'https://images.unsplash.com/photo-1505142468610-359e7d316be0?w=400&q=80',
        plays: '412K',
        featured: false,
        description: 'Rhythmic waves gently breaking on a sandy shore under starlight.',
        tags: ['Ocean', 'Waves', 'Beach'],
        icon: Waves
    },
    {
        id: 3,
        title: 'Forest Night Symphony',
        artist: 'Wilderness Audio',
        duration: '4:00:00',
        image: 'https://images.unsplash.com/photo-1448375240586-882707db888b?w=400&q=80',
        plays: '298K',
        featured: false,
        description: 'Crickets, owls, and rustling leaves create a peaceful forest atmosphere.',
        tags: ['Forest', 'Crickets', 'Night'],
        icon: TreePine
    },
    {
        id: 4,
        title: 'Distant Thunder',
        artist: 'Storm Chasers',
        duration: '3:00:00',
        image: 'https://images.unsplash.com/photo-1605727216801-e27ce1d0cc28?w=400&q=80',
        plays: '234K',
        featured: false,
        description: 'Gentle rolling thunder from miles away, with soft rain creating a cozy atmosphere.',
        tags: ['Thunder', 'Rain', 'Storm'],
        icon: CloudRain
    },
    {
        id: 5,
        title: 'Mountain Stream',
        artist: 'Alpine Recordings',
        duration: '5:00:00',
        image: 'https://images.unsplash.com/photo-1501785888041-af3ef285b470?w=400&q=80',
        plays: '189K',
        featured: false,
        description: 'Crystal clear water flowing over smooth stones in a mountain setting.',
        tags: ['Stream', 'Water', 'Mountain'],
        icon: Waves
    },
    {
        id: 6,
        title: 'Soft Wind Through Pines',
        artist: 'Forest Ambience',
        duration: '4:30:00',
        image: 'https://images.unsplash.com/photo-1542202229-7d93c33f5d07?w=400&q=80',
        plays: '156K',
        featured: false,
        description: 'The gentle whisper of wind through pine needles on a calm night.',
        tags: ['Wind', 'Pine', 'Forest'],
        icon: Wind
    },
    {
        id: 7,
        title: 'Nighttime Garden',
        artist: 'Backyard Nature',
        duration: '3:30:00',
        image: 'https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?w=400&q=80',
        plays: '134K',
        featured: false,
        description: 'Crickets, gentle breezes, and distant night birds in a peaceful garden.',
        tags: ['Garden', 'Crickets', 'Peaceful'],
        icon: TreePine
    },
    {
        id: 8,
        title: 'Tropical Rain',
        artist: 'Jungle Sounds',
        duration: '6:00:00',
        image: 'https://images.unsplash.com/photo-1534274988757-a28bf1a57c17?w=400&q=80',
        plays: '123K',
        featured: false,
        description: 'Warm tropical rain falling on broad leaves in a lush rainforest.',
        tags: ['Tropical', 'Rain', 'Jungle'],
        icon: CloudRain
    },
    {
        id: 9,
        title: 'Lake at Dawn',
        artist: 'Waterside Audio',
        duration: '4:00:00',
        image: 'https://images.unsplash.com/photo-1439066615861-d1af74d74000?w=400&q=80',
        plays: '98K',
        featured: false,
        description: 'Gentle lapping of water with early morning bird songs in the distance.',
        tags: ['Lake', 'Birds', 'Dawn'],
        icon: Waves
    }
];

export default function NatureSoundsPage() {
    const [currentTrack, setCurrentTrack] = useState(tracks[0]);
    const [isPlaying, setIsPlaying] = useState(false);

    const featuredTrack = tracks.find(t => t.featured);

    return (
        <div className="min-h-screen bg-gradient-to-b from-[#0a1a14] via-[#0f1f18] to-[#0a1a14]">
            <Header />

            {/* Hero Section */}
            <section className="relative pt-[140px] pb-16 overflow-hidden">
                {/* Background effects - forest green tones */}
                <div className="absolute inset-0 bg-gradient-to-b from-emerald-950/50 via-green-950/30 to-transparent" />
                <div className="absolute top-40 left-0 w-[600px] h-[600px] bg-emerald-600/10 rounded-full blur-[200px]" />
                <div className="absolute top-60 right-0 w-[400px] h-[400px] bg-teal-600/10 rounded-full blur-[150px]" />

                <div className="container relative z-10">
                    <Link
                        href="/content"
                        className="inline-flex items-center gap-2 text-white/60 hover:text-white text-[13px] font-mono uppercase tracking-widest mb-8 transition-colors"
                    >
                        <ArrowLeft size={16} />
                        All Categories
                    </Link>

                    <div className="flex items-center gap-4 mb-6">
                        <div className="w-16 h-16 rounded-2xl bg-emerald-500/20 flex items-center justify-center">
                            <TreePine size={32} className="text-emerald-400" />
                        </div>
                        <div>
                            <p className="text-[11px] font-mono text-emerald-400 uppercase tracking-widest mb-1">Category</p>
                            <h1 className="font-display text-[42px] md:text-[56px] text-white leading-[1.1]">Nature Sleep Sounds</h1>
                        </div>
                    </div>

                    <p className="text-[17px] text-white/60 max-w-2xl mb-8 leading-relaxed">
                        Rain, ocean, forest, and night ambience with smooth looping and no sudden sound spikes. Pure nature for peaceful sleep.
                    </p>

                    <div className="flex flex-wrap items-center gap-6 text-[13px] font-mono text-white/50">
                        <span className="flex items-center gap-2">
                            <Volume2 size={16} className="text-emerald-400" />
                            {tracks.length} tracks
                        </span>
                        <span className="flex items-center gap-2">
                            <Clock size={16} className="text-emerald-400" />
                            44+ hours
                        </span>
                    </div>
                </div>
            </section>

            {/* Featured Track - BIG Audio Player */}
            {featuredTrack && (
                <section className="pb-16 relative z-10">
                    <div className="container">
                        <h2 className="text-[13px] font-mono text-emerald-400 uppercase tracking-widest mb-6">Featured Track</h2>

                        <div className="relative bg-gradient-to-br from-emerald-900/40 via-green-900/30 to-emerald-950/40 backdrop-blur-xl rounded-3xl border border-emerald-500/20 overflow-hidden">
                            <div className="grid md:grid-cols-2 gap-0">
                                {/* Album Art - LARGE */}
                                <div className="relative aspect-square md:aspect-auto md:min-h-[500px]">
                                    <img
                                        src={featuredTrack.image}
                                        alt={featuredTrack.title}
                                        className="absolute inset-0 w-full h-full object-cover"
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-transparent to-[#0a1a14]/90" />
                                    <div className="absolute inset-0 bg-gradient-to-t from-[#0a1a14]/80 via-transparent to-transparent md:hidden" />

                                    <button
                                        onClick={() => setIsPlaying(!isPlaying)}
                                        className="absolute bottom-8 left-8 md:bottom-auto md:left-auto md:top-1/2 md:left-1/2 md:-translate-x-1/2 md:-translate-y-1/2 w-24 h-24 rounded-full bg-emerald-500/80 backdrop-blur-sm flex items-center justify-center hover:bg-emerald-500 hover:scale-110 transition-all shadow-[0_0_60px_rgba(16,185,129,0.5)]"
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
                                                className="px-3 py-1 bg-emerald-500/20 text-emerald-300 text-[11px] font-mono uppercase tracking-widest rounded-full"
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
                                            <div className="h-full w-1/6 bg-gradient-to-r from-emerald-500 to-teal-500 rounded-full" />
                                        </div>
                                        <div className="flex justify-between text-[12px] font-mono text-white/40 mt-2">
                                            <span>1:20:45</span>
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
                                                className="w-16 h-16 rounded-full bg-emerald-500 hover:bg-emerald-400 flex items-center justify-center transition-colors shadow-lg"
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
                    <h2 className="text-[13px] font-mono text-emerald-400 uppercase tracking-widest mb-8">All Tracks</h2>

                    <div className="grid md:grid-cols-2 gap-6">
                        {tracks.filter(t => !t.featured).map((track) => (
                            <div
                                key={track.id}
                                className="group relative bg-gradient-to-br from-emerald-900/20 to-green-900/10 backdrop-blur-sm rounded-2xl border border-emerald-500/10 hover:border-emerald-500/30 overflow-hidden transition-all cursor-pointer"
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
                                        <div className="absolute inset-0 bg-gradient-to-r from-transparent to-[#0a1a14]/60" />

                                        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                                            <div className="w-14 h-14 rounded-full bg-emerald-500/80 backdrop-blur-sm flex items-center justify-center">
                                                <Play size={24} className="text-white ml-1" fill="white" />
                                            </div>
                                        </div>
                                    </div>

                                    <div className="flex-1 p-6 flex flex-col justify-center">
                                        <div className="flex flex-wrap gap-2 mb-3">
                                            {track.tags.slice(0, 2).map((tag) => (
                                                <span
                                                    key={tag}
                                                    className="px-2 py-0.5 bg-emerald-500/20 text-emerald-300 text-[10px] font-mono uppercase tracking-widest rounded-full"
                                                >
                                                    {tag}
                                                </span>
                                            ))}
                                        </div>

                                        <h3 className="font-display text-[22px] text-white mb-1 group-hover:text-emerald-300 transition-colors">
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
                            { title: 'Relaxation', href: '/content/relaxation', color: 'from-amber-900/40 to-orange-900/20' },
                            { title: 'Meditation', href: '/content/meditation', color: 'from-teal-900/40 to-cyan-900/20' },
                            { title: 'Frequencies', href: '/content/frequencies', color: 'from-violet-900/40 to-purple-900/20' },
                        ].map((cat) => (
                            <Link
                                key={cat.title}
                                href={cat.href}
                                className={`bg-gradient-to-br ${cat.color} rounded-xl p-6 border border-white/10 hover:border-white/20 transition-all group`}
                            >
                                <h3 className="text-[16px] text-white group-hover:text-emerald-400 transition-colors">{cat.title}</h3>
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
