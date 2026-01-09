"use client";

import React, { useState } from 'react';
import { Moon, Play, Pause, Clock, Heart, Share2, ArrowLeft, Volume2, SkipBack, SkipForward, Repeat, Shuffle, Timer } from 'lucide-react';
import Header from '@/components/sections/header';
import Footer from '@/components/sections/footer';
import Link from 'next/link';

// Deep Sleep Music tracks
const tracks = [
    {
        id: 1,
        title: 'Endless Night',
        artist: 'Sleep Waves Studio',
        duration: '3:00:00',
        image: 'https://images.unsplash.com/photo-1507400492013-162706c8c05e?w=400&q=80',
        plays: '245K',
        featured: true,
        description: 'A continuous journey through deep, resonant soundscapes designed for complete sleep immersion.',
        tags: ['Drone', 'Ambient', 'Long Play']
    },
    {
        id: 2,
        title: 'Deep Slumber Waves',
        artist: 'Nocturnal Sounds',
        duration: '2:00:00',
        image: 'https://images.unsplash.com/photo-1475274047050-1d0c0975c63e?w=400&q=80',
        plays: '189K',
        featured: false,
        description: 'Gentle waves of sound that ebb and flow like the tide of sleep.',
        tags: ['Waves', 'Ambient', 'Relaxing']
    },
    {
        id: 3,
        title: 'Midnight Comfort',
        artist: 'Dream Collective',
        duration: '1:30:00',
        image: 'https://images.unsplash.com/photo-1419242902214-272b3f66ee7a?w=400&q=80',
        plays: '156K',
        featured: false,
        description: 'Warm, enveloping tones that wrap around you like a comfortable blanket.',
        tags: ['Warm', 'Soft', 'Comforting']
    },
    {
        id: 4,
        title: 'Sleep Inducer 432Hz',
        artist: 'Frequency Lab',
        duration: '4:00:00',
        image: 'https://images.unsplash.com/photo-1534796636912-3b95b3ab5986?w=400&q=80',
        plays: '134K',
        featured: false,
        description: 'Tuned to 432Hz for natural harmony with your body\'s rhythms.',
        tags: ['432Hz', 'Healing', 'Extended']
    },
    {
        id: 5,
        title: 'Void of Stars',
        artist: 'Cosmic Sleep',
        duration: '2:30:00',
        image: 'https://images.unsplash.com/photo-1462331940025-496dfbfc7564?w=400&q=80',
        plays: '98K',
        featured: false,
        description: 'Float through the infinite cosmos of rest and restoration.',
        tags: ['Space', 'Ethereal', 'Deep']
    },
    {
        id: 6,
        title: 'Abyssal Rest',
        artist: 'Deep Tones',
        duration: '3:30:00',
        image: 'https://images.unsplash.com/photo-1464802686167-b939a6910659?w=400&q=80',
        plays: '87K',
        featured: false,
        description: 'Descend into the deepest layers of sleep with sub-bass frequencies.',
        tags: ['Sub-bass', 'Deep', 'Immersive']
    },
    {
        id: 7,
        title: 'Nocturnal Symphony',
        artist: 'Night Orchestra',
        duration: '2:15:00',
        image: 'https://images.unsplash.com/photo-1489549132488-d00b7eee80f1?w=400&q=80',
        plays: '76K',
        featured: false,
        description: 'Orchestral drones that paint the landscape of your dreams.',
        tags: ['Orchestral', 'Cinematic', 'Dreamy']
    },
    {
        id: 8,
        title: 'The Long Sleep',
        artist: 'Eternal Rest',
        duration: '5:00:00',
        image: 'https://images.unsplash.com/photo-1446941611757-91d2c3bd3d45?w=400&q=80',
        plays: '65K',
        featured: false,
        description: 'Our longest track for those who need uninterrupted audio through the night.',
        tags: ['Ultra Long', 'Continuous', 'All Night']
    }
];

export default function DeepSleepPage() {
    const [currentTrack, setCurrentTrack] = useState(tracks[0]);
    const [isPlaying, setIsPlaying] = useState(false);

    const featuredTrack = tracks.find(t => t.featured);

    return (
        <div className="min-h-screen bg-gradient-to-b from-[#0a0a1a] via-[#0f0f2a] to-[#0a0a1a]">
            <Header />

            {/* Hero Section */}
            <section className="relative pt-[140px] pb-16 overflow-hidden">
                {/* Background effects */}
                <div className="absolute inset-0 bg-gradient-to-b from-indigo-950/50 via-purple-950/30 to-transparent" />
                <div className="absolute top-40 left-0 w-[600px] h-[600px] bg-indigo-600/10 rounded-full blur-[200px]" />
                <div className="absolute top-60 right-0 w-[400px] h-[400px] bg-purple-600/10 rounded-full blur-[150px]" />

                <div className="container relative z-10">
                    {/* Back link */}
                    <Link
                        href="/content"
                        className="inline-flex items-center gap-2 text-white/60 hover:text-white text-[13px] font-mono uppercase tracking-widest mb-8 transition-colors"
                    >
                        <ArrowLeft size={16} />
                        All Categories
                    </Link>

                    <div className="flex items-center gap-4 mb-6">
                        <div className="w-16 h-16 rounded-2xl bg-indigo-500/20 flex items-center justify-center">
                            <Moon size={32} className="text-indigo-400" />
                        </div>
                        <div>
                            <p className="text-[11px] font-mono text-indigo-400 uppercase tracking-widest mb-1">Category</p>
                            <h1 className="font-display text-[42px] md:text-[56px] text-white leading-[1.1]">Deep Sleep Music</h1>
                        </div>
                    </div>

                    <p className="text-[17px] text-white/60 max-w-2xl mb-8 leading-relaxed">
                        Designed for insomnia and restless sleep. Continuous low-tempo soundscapes that play through the night without disruption.
                    </p>

                    <div className="flex flex-wrap items-center gap-6 text-[13px] font-mono text-white/50">
                        <span className="flex items-center gap-2">
                            <Volume2 size={16} className="text-indigo-400" />
                            {tracks.length} tracks
                        </span>
                        <span className="flex items-center gap-2">
                            <Clock size={16} className="text-indigo-400" />
                            24+ hours
                        </span>
                    </div>
                </div>
            </section>

            {/* Featured Track - BIG Audio Player */}
            {featuredTrack && (
                <section className="pb-16 relative z-10">
                    <div className="container">
                        <h2 className="text-[13px] font-mono text-indigo-400 uppercase tracking-widest mb-6">Featured Track</h2>

                        <div className="relative bg-gradient-to-br from-indigo-900/40 via-purple-900/30 to-indigo-950/40 backdrop-blur-xl rounded-3xl border border-indigo-500/20 overflow-hidden">
                            <div className="grid md:grid-cols-2 gap-0">
                                {/* Album Art - LARGE */}
                                <div className="relative aspect-square md:aspect-auto md:min-h-[500px]">
                                    <img
                                        src={featuredTrack.image}
                                        alt={featuredTrack.title}
                                        className="absolute inset-0 w-full h-full object-cover"
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-transparent to-[#0a0a1a]/90" />
                                    <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a1a]/80 via-transparent to-transparent md:hidden" />

                                    {/* Play button overlay */}
                                    <button
                                        onClick={() => setIsPlaying(!isPlaying)}
                                        className="absolute bottom-8 left-8 md:bottom-auto md:left-auto md:top-1/2 md:left-1/2 md:-translate-x-1/2 md:-translate-y-1/2 w-24 h-24 rounded-full bg-indigo-500/80 backdrop-blur-sm flex items-center justify-center hover:bg-indigo-500 hover:scale-110 transition-all shadow-[0_0_60px_rgba(99,102,241,0.5)]"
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
                                                className="px-3 py-1 bg-indigo-500/20 text-indigo-300 text-[11px] font-mono uppercase tracking-widest rounded-full"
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
                                            <div className="h-full w-1/3 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-full" />
                                        </div>
                                        <div className="flex justify-between text-[12px] font-mono text-white/40 mt-2">
                                            <span>1:02:34</span>
                                            <span>{featuredTrack.duration}</span>
                                        </div>
                                    </div>

                                    {/* Controls */}
                                    <div className="flex items-center justify-between mb-8">
                                        <div className="flex items-center gap-4">
                                            <button className="w-12 h-12 rounded-full bg-white/5 hover:bg-white/10 flex items-center justify-center transition-colors">
                                                <Shuffle size={20} className="text-white/60" />
                                            </button>
                                            <button className="w-12 h-12 rounded-full bg-white/5 hover:bg-white/10 flex items-center justify-center transition-colors">
                                                <SkipBack size={20} className="text-white/60" />
                                            </button>
                                            <button
                                                onClick={() => setIsPlaying(!isPlaying)}
                                                className="w-16 h-16 rounded-full bg-indigo-500 hover:bg-indigo-400 flex items-center justify-center transition-colors shadow-lg"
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
                    <h2 className="text-[13px] font-mono text-indigo-400 uppercase tracking-widest mb-8">All Tracks</h2>

                    <div className="grid md:grid-cols-2 gap-6">
                        {tracks.filter(t => !t.featured).map((track) => (
                            <div
                                key={track.id}
                                className="group relative bg-gradient-to-br from-indigo-900/20 to-purple-900/10 backdrop-blur-sm rounded-2xl border border-indigo-500/10 hover:border-indigo-500/30 overflow-hidden transition-all cursor-pointer"
                                onClick={() => {
                                    setCurrentTrack(track);
                                    setIsPlaying(true);
                                }}
                            >
                                <div className="flex items-stretch">
                                    {/* Album Art */}
                                    <div className="relative w-40 md:w-48 flex-shrink-0">
                                        <img
                                            src={track.image}
                                            alt={track.title}
                                            className="absolute inset-0 w-full h-full object-cover"
                                        />
                                        <div className="absolute inset-0 bg-gradient-to-r from-transparent to-[#0a0a1a]/60" />

                                        {/* Play overlay */}
                                        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                                            <div className="w-14 h-14 rounded-full bg-indigo-500/80 backdrop-blur-sm flex items-center justify-center">
                                                <Play size={24} className="text-white ml-1" fill="white" />
                                            </div>
                                        </div>
                                    </div>

                                    {/* Track Info */}
                                    <div className="flex-1 p-6 flex flex-col justify-center">
                                        <div className="flex flex-wrap gap-2 mb-3">
                                            {track.tags.slice(0, 2).map((tag) => (
                                                <span
                                                    key={tag}
                                                    className="px-2 py-0.5 bg-indigo-500/20 text-indigo-300 text-[10px] font-mono uppercase tracking-widest rounded-full"
                                                >
                                                    {tag}
                                                </span>
                                            ))}
                                        </div>

                                        <h3 className="font-display text-[22px] text-white mb-1 group-hover:text-indigo-300 transition-colors">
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
                            { title: 'Relaxation', href: '/content/relaxation', color: 'from-amber-900/40 to-orange-900/20' },
                            { title: 'Nature Sounds', href: '/content/nature-sounds', color: 'from-emerald-900/40 to-green-900/20' },
                            { title: 'Meditation', href: '/content/meditation', color: 'from-teal-900/40 to-cyan-900/20' },
                            { title: 'Frequencies', href: '/content/frequencies', color: 'from-violet-900/40 to-purple-900/20' },
                        ].map((cat) => (
                            <Link
                                key={cat.title}
                                href={cat.href}
                                className={`bg-gradient-to-br ${cat.color} rounded-xl p-6 border border-white/10 hover:border-white/20 transition-all group`}
                            >
                                <h3 className="text-[16px] text-white group-hover:text-[#7dd3c8] transition-colors">{cat.title}</h3>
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
