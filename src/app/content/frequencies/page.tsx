"use client";

import React, { useState } from 'react';
import { Radio, Play, Pause, Clock, Heart, Share2, ArrowLeft, Volume2, SkipBack, SkipForward, Repeat, Timer, Zap, Activity } from 'lucide-react';
import Header from '@/components/sections/header';
import Footer from '@/components/sections/footer';
import Link from 'next/link';

// Frequency-Based Sleep Music tracks
const tracks = [
    {
        id: 1,
        title: 'Delta Waves 0.5-4Hz',
        artist: 'Frequency Lab',
        duration: '2:00:00',
        image: 'https://images.unsplash.com/photo-1614149162883-504ce4d13909?w=400&q=80',
        plays: '678K',
        featured: true,
        description: 'Deep delta frequency waves designed to induce the deepest stages of sleep and promote physical healing and restoration.',
        tags: ['Delta', 'Deep Sleep', 'Healing'],
        frequency: '0.5-4 Hz',
        effect: 'Deep Sleep & Healing'
    },
    {
        id: 2,
        title: 'Theta Dreams 4-8Hz',
        artist: 'Brainwave Audio',
        duration: '1:30:00',
        image: 'https://images.unsplash.com/photo-1534796636912-3b95b3ab5986?w=400&q=80',
        plays: '456K',
        featured: false,
        description: 'Theta frequencies to enhance REM sleep, vivid dreams, and deep relaxation.',
        tags: ['Theta', 'REM', 'Dreams'],
        frequency: '4-8 Hz',
        effect: 'REM Sleep & Dreams'
    },
    {
        id: 3,
        title: '528Hz Love Frequency',
        artist: 'Solfeggio Masters',
        duration: '1:00:00',
        image: 'https://images.unsplash.com/photo-1462331940025-496dfbfc7564?w=400&q=80',
        plays: '389K',
        featured: false,
        description: 'The miracle tone known for DNA repair, positive transformation, and deep healing.',
        tags: ['528Hz', 'Solfeggio', 'Healing'],
        frequency: '528 Hz',
        effect: 'Healing & Transformation'
    },
    {
        id: 4,
        title: 'Schumann Resonance 7.83Hz',
        artist: 'Earth Frequencies',
        duration: '3:00:00',
        image: 'https://images.unsplash.com/photo-1419242902214-272b3f66ee7a?w=400&q=80',
        plays: '312K',
        featured: false,
        description: 'Earth\'s natural electromagnetic frequency for grounding and deep relaxation.',
        tags: ['Schumann', 'Earth', 'Grounding'],
        frequency: '7.83 Hz',
        effect: 'Grounding & Balance'
    },
    {
        id: 5,
        title: '432Hz Cosmic Harmony',
        artist: 'Universal Tones',
        duration: '2:00:00',
        image: 'https://images.unsplash.com/photo-1464802686167-b939a6910659?w=400&q=80',
        plays: '278K',
        featured: false,
        description: 'Music tuned to 432Hz, believed to be in harmony with the universe.',
        tags: ['432Hz', 'Harmony', 'Universal'],
        frequency: '432 Hz',
        effect: 'Universal Harmony'
    },
    {
        id: 6,
        title: 'Alpha Relaxation 8-12Hz',
        artist: 'Mindwave',
        duration: '45:00',
        image: 'https://images.unsplash.com/photo-1507400492013-162706c8c05e?w=400&q=80',
        plays: '234K',
        featured: false,
        description: 'Alpha waves for pre-sleep relaxation and stress reduction.',
        tags: ['Alpha', 'Relaxation', 'Stress'],
        frequency: '8-12 Hz',
        effect: 'Relaxation & Calm'
    },
    {
        id: 7,
        title: '396Hz Liberation',
        artist: 'Solfeggio Masters',
        duration: '1:15:00',
        image: 'https://images.unsplash.com/photo-1475274047050-1d0c0975c63e?w=400&q=80',
        plays: '189K',
        featured: false,
        description: 'Release guilt, fear, and negative beliefs for peaceful sleep.',
        tags: ['396Hz', 'Liberation', 'Release'],
        frequency: '396 Hz',
        effect: 'Fear Release'
    },
    {
        id: 8,
        title: 'Binaural Deep Rest',
        artist: 'Frequency Lab',
        duration: '2:30:00',
        image: 'https://images.unsplash.com/photo-1446941611757-91d2c3bd3d45?w=400&q=80',
        plays: '156K',
        featured: false,
        description: 'Binaural beats designed to synchronize brain hemispheres for optimal rest.',
        tags: ['Binaural', 'Sync', 'Rest'],
        frequency: 'Variable',
        effect: 'Brain Synchronization'
    }
];

const frequencyInfo = [
    { name: 'Delta', range: '0.5-4 Hz', benefit: 'Deep sleep, healing, regeneration', color: 'from-violet-600 to-purple-600' },
    { name: 'Theta', range: '4-8 Hz', benefit: 'REM sleep, dreams, deep relaxation', color: 'from-indigo-600 to-violet-600' },
    { name: 'Alpha', range: '8-12 Hz', benefit: 'Relaxation, pre-sleep calm', color: 'from-blue-600 to-indigo-600' },
    { name: 'Solfeggio', range: 'Various', benefit: 'Healing, transformation, balance', color: 'from-purple-600 to-pink-600' },
];

export default function FrequenciesPage() {
    const [currentTrack, setCurrentTrack] = useState(tracks[0]);
    const [isPlaying, setIsPlaying] = useState(false);

    const featuredTrack = tracks.find(t => t.featured);

    return (
        <div className="min-h-screen bg-gradient-to-b from-[#0d0a18] via-[#120f22] to-[#0d0a18]">
            <Header />

            {/* Hero Section */}
            <section className="relative pt-[140px] pb-16 overflow-hidden">
                {/* Background effects - cosmic purple tones */}
                <div className="absolute inset-0 bg-gradient-to-b from-violet-950/50 via-purple-950/30 to-transparent" />
                <div className="absolute top-40 left-0 w-[600px] h-[600px] bg-violet-600/10 rounded-full blur-[200px]" />
                <div className="absolute top-60 right-0 w-[400px] h-[400px] bg-purple-600/10 rounded-full blur-[150px]" />

                {/* Animated frequency wave decoration */}
                <div className="absolute bottom-0 left-0 right-0 h-24 opacity-30 overflow-hidden">
                    <svg className="w-full h-full" viewBox="0 0 1200 100" preserveAspectRatio="none">
                        <path
                            d="M0,50 Q150,20 300,50 T600,50 T900,50 T1200,50"
                            stroke="url(#waveGradient)"
                            strokeWidth="2"
                            fill="none"
                            className="animate-pulse"
                        />
                        <defs>
                            <linearGradient id="waveGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                                <stop offset="0%" stopColor="#8b5cf6" />
                                <stop offset="50%" stopColor="#a855f7" />
                                <stop offset="100%" stopColor="#8b5cf6" />
                            </linearGradient>
                        </defs>
                    </svg>
                </div>

                <div className="container relative z-10">
                    <Link
                        href="/content"
                        className="inline-flex items-center gap-2 text-white/60 hover:text-white text-[13px] font-mono uppercase tracking-widest mb-8 transition-colors"
                    >
                        <ArrowLeft size={16} />
                        All Categories
                    </Link>

                    <div className="flex items-center gap-4 mb-6">
                        <div className="w-16 h-16 rounded-2xl bg-violet-500/20 flex items-center justify-center">
                            <Radio size={32} className="text-violet-400" />
                        </div>
                        <div>
                            <p className="text-[11px] font-mono text-violet-400 uppercase tracking-widest mb-1">Category</p>
                            <h1 className="font-display text-[42px] md:text-[56px] text-white leading-[1.1]">Frequency-Based Music</h1>
                        </div>
                    </div>

                    <p className="text-[17px] text-white/60 max-w-2xl mb-8 leading-relaxed">
                        Delta and theta frequency compositions designed for deep neurological relaxation. Binaural beats, isochronic tones, and solfeggio frequencies.
                    </p>

                    <div className="flex flex-wrap items-center gap-6 text-[13px] font-mono text-white/50">
                        <span className="flex items-center gap-2">
                            <Volume2 size={16} className="text-violet-400" />
                            {tracks.length} tracks
                        </span>
                        <span className="flex items-center gap-2">
                            <Clock size={16} className="text-violet-400" />
                            14+ hours
                        </span>
                        <span className="flex items-center gap-2">
                            <Activity size={16} className="text-violet-400" />
                            Science-based
                        </span>
                    </div>
                </div>
            </section>

            {/* Frequency Types */}
            <section className="pb-12 relative z-10">
                <div className="container">
                    <div className="grid md:grid-cols-4 gap-4">
                        {frequencyInfo.map((freq) => (
                            <div
                                key={freq.name}
                                className={`bg-gradient-to-br ${freq.color} bg-opacity-20 rounded-2xl p-5 border border-white/10`}
                            >
                                <div className="flex items-center gap-2 mb-2">
                                    <Zap size={16} className="text-white" />
                                    <span className="text-white font-medium">{freq.name}</span>
                                </div>
                                <p className="text-[12px] text-white/60 font-mono mb-1">{freq.range}</p>
                                <p className="text-[13px] text-white/80">{freq.benefit}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Featured Track - BIG Audio Player */}
            {featuredTrack && (
                <section className="pb-16 relative z-10">
                    <div className="container">
                        <h2 className="text-[13px] font-mono text-violet-400 uppercase tracking-widest mb-6">Featured Track</h2>

                        <div className="relative bg-gradient-to-br from-violet-900/40 via-purple-900/30 to-violet-950/40 backdrop-blur-xl rounded-3xl border border-violet-500/20 overflow-hidden">
                            <div className="grid md:grid-cols-2 gap-0">
                                {/* Album Art - LARGE */}
                                <div className="relative aspect-square md:aspect-auto md:min-h-[500px]">
                                    <img
                                        src={featuredTrack.image}
                                        alt={featuredTrack.title}
                                        className="absolute inset-0 w-full h-full object-cover"
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-transparent to-[#0d0a18]/90" />
                                    <div className="absolute inset-0 bg-gradient-to-t from-[#0d0a18]/80 via-transparent to-transparent md:hidden" />

                                    {/* Frequency badge */}
                                    <div className="absolute top-6 left-6 px-4 py-2 bg-violet-500/80 backdrop-blur-sm rounded-full">
                                        <span className="text-[12px] font-mono text-white font-bold">{featuredTrack.frequency}</span>
                                    </div>

                                    <button
                                        onClick={() => setIsPlaying(!isPlaying)}
                                        className="absolute bottom-8 left-8 md:bottom-auto md:left-auto md:top-1/2 md:left-1/2 md:-translate-x-1/2 md:-translate-y-1/2 w-24 h-24 rounded-full bg-violet-500/80 backdrop-blur-sm flex items-center justify-center hover:bg-violet-500 hover:scale-110 transition-all shadow-[0_0_60px_rgba(139,92,246,0.5)]"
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
                                        <span className="px-3 py-1 bg-violet-500/30 text-violet-200 text-[11px] font-mono uppercase tracking-widest rounded-full flex items-center gap-1">
                                            <Activity size={12} />
                                            {featuredTrack.effect}
                                        </span>
                                        {featuredTrack.tags.slice(0, 2).map((tag) => (
                                            <span
                                                key={tag}
                                                className="px-3 py-1 bg-violet-500/20 text-violet-300 text-[11px] font-mono uppercase tracking-widest rounded-full"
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
                                            <div className="h-full w-1/4 bg-gradient-to-r from-violet-500 to-purple-500 rounded-full" />
                                        </div>
                                        <div className="flex justify-between text-[12px] font-mono text-white/40 mt-2">
                                            <span>30:15</span>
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
                                                className="w-16 h-16 rounded-full bg-violet-500 hover:bg-violet-400 flex items-center justify-center transition-colors shadow-lg"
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
                    <h2 className="text-[13px] font-mono text-violet-400 uppercase tracking-widest mb-8">All Tracks</h2>

                    <div className="grid md:grid-cols-2 gap-6">
                        {tracks.filter(t => !t.featured).map((track) => (
                            <div
                                key={track.id}
                                className="group relative bg-gradient-to-br from-violet-900/20 to-purple-900/10 backdrop-blur-sm rounded-2xl border border-violet-500/10 hover:border-violet-500/30 overflow-hidden transition-all cursor-pointer"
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
                                        <div className="absolute inset-0 bg-gradient-to-r from-transparent to-[#0d0a18]/60" />

                                        {/* Frequency badge */}
                                        <div className="absolute top-3 left-3 px-2 py-1 bg-violet-500/80 backdrop-blur-sm rounded-full">
                                            <span className="text-[10px] font-mono text-white font-bold">{track.frequency}</span>
                                        </div>

                                        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                                            <div className="w-14 h-14 rounded-full bg-violet-500/80 backdrop-blur-sm flex items-center justify-center">
                                                <Play size={24} className="text-white ml-1" fill="white" />
                                            </div>
                                        </div>
                                    </div>

                                    <div className="flex-1 p-6 flex flex-col justify-center">
                                        <div className="flex flex-wrap gap-2 mb-3">
                                            <span className="px-2 py-0.5 bg-violet-500/30 text-violet-200 text-[10px] font-mono uppercase tracking-widest rounded-full">
                                                {track.effect}
                                            </span>
                                        </div>

                                        <h3 className="font-display text-[22px] text-white mb-1 group-hover:text-violet-300 transition-colors">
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

            {/* Headphones Notice */}
            <section className="pb-24 relative z-10">
                <div className="container">
                    <div className="bg-gradient-to-r from-violet-900/30 to-purple-900/30 rounded-2xl border border-violet-500/20 p-8 text-center">
                        <div className="w-16 h-16 rounded-full bg-violet-500/20 flex items-center justify-center mx-auto mb-4">
                            <Volume2 size={28} className="text-violet-400" />
                        </div>
                        <h3 className="font-display text-[24px] text-white mb-3">Best Experience with Headphones</h3>
                        <p className="text-white/60 max-w-lg mx-auto">
                            For the full effect of binaural beats and frequency-based audio, we recommend using stereo headphones in a quiet environment.
                        </p>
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
                            { title: 'Nature Sounds', href: '/content/nature-sounds', color: 'from-emerald-900/40 to-green-900/20' },
                            { title: 'Meditation', href: '/content/meditation', color: 'from-teal-900/40 to-cyan-900/20' },
                        ].map((cat) => (
                            <Link
                                key={cat.title}
                                href={cat.href}
                                className={`bg-gradient-to-br ${cat.color} rounded-xl p-6 border border-white/10 hover:border-white/20 transition-all group`}
                            >
                                <h3 className="text-[16px] text-white group-hover:text-violet-400 transition-colors">{cat.title}</h3>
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
