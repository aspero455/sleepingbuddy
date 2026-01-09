"use client";

import React, { useState } from 'react';
import { Brain, Play, Pause, Clock, Heart, Share2, ArrowLeft, Volume2, SkipBack, SkipForward, Repeat, Timer, User } from 'lucide-react';
import Header from '@/components/sections/header';
import Footer from '@/components/sections/footer';
import Link from 'next/link';

// Meditation & Sleep Guidance tracks
const tracks = [
    {
        id: 1,
        title: 'Body Scan for Sleep',
        artist: 'Dr. Sarah Mitchell',
        duration: '25:00',
        image: 'https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=400&q=80',
        plays: '456K',
        featured: true,
        description: 'A gentle guided body scan that systematically relaxes each part of your body, preparing you for deep, restful sleep.',
        tags: ['Body Scan', 'Guided', 'Relaxation'],
        type: 'Guided Meditation'
    },
    {
        id: 2,
        title: 'Letting Go Meditation',
        artist: 'Emma Chen',
        duration: '20:00',
        image: 'https://images.unsplash.com/photo-1508672019048-805c876b67e2?w=400&q=80',
        plays: '389K',
        featured: false,
        description: 'Release the worries of the day and let your mind settle into peaceful stillness.',
        tags: ['Release', 'Mindfulness', 'Calm'],
        type: 'Guided Meditation'
    },
    {
        id: 3,
        title: 'Peaceful Journey',
        artist: 'James Walker',
        duration: '30:00',
        image: 'https://images.unsplash.com/photo-1528715471579-d1bcf0ba5e83?w=400&q=80',
        plays: '312K',
        featured: false,
        description: 'A soothing sleep story that takes you on a peaceful journey through dreamy landscapes.',
        tags: ['Sleep Story', 'Journey', 'Dreamy'],
        type: 'Sleep Story'
    },
    {
        id: 4,
        title: 'Breath Into Sleep',
        artist: 'Dr. Sarah Mitchell',
        duration: '15:00',
        image: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=400&q=80',
        plays: '278K',
        featured: false,
        description: 'Gentle breathing exercises combined with soft guidance to naturally induce sleep.',
        tags: ['Breathing', 'Exercises', 'Natural'],
        type: 'Breathing Exercise'
    },
    {
        id: 5,
        title: 'The Quiet Mind',
        artist: 'Emma Chen',
        duration: '22:00',
        image: 'https://images.unsplash.com/photo-1518241353330-0f7941c2d9b5?w=400&q=80',
        plays: '234K',
        featured: false,
        description: 'Calm the mental chatter and find the peaceful silence within.',
        tags: ['Mindfulness', 'Quiet', 'Focus'],
        type: 'Guided Meditation'
    },
    {
        id: 6,
        title: 'Moonlit Forest Walk',
        artist: 'James Walker',
        duration: '35:00',
        image: 'https://images.unsplash.com/photo-1476067897447-d0c5df27b5df?w=400&q=80',
        plays: '198K',
        featured: false,
        description: 'A gentle sleep story guiding you through a peaceful moonlit forest.',
        tags: ['Sleep Story', 'Forest', 'Night'],
        type: 'Sleep Story'
    },
    {
        id: 7,
        title: 'Gratitude for Rest',
        artist: 'Dr. Sarah Mitchell',
        duration: '18:00',
        image: 'https://images.unsplash.com/photo-1499209974431-9dddcece7f88?w=400&q=80',
        plays: '167K',
        featured: false,
        description: 'End your day with gratitude as you prepare for restorative sleep.',
        tags: ['Gratitude', 'Evening', 'Positive'],
        type: 'Guided Meditation'
    },
    {
        id: 8,
        title: 'Floating on Clouds',
        artist: 'Emma Chen',
        duration: '28:00',
        image: 'https://images.unsplash.com/photo-1534088568595-a066f410bcda?w=400&q=80',
        plays: '145K',
        featured: false,
        description: 'A visualization journey floating weightlessly through soft, peaceful clouds.',
        tags: ['Visualization', 'Floating', 'Peaceful'],
        type: 'Sleep Story'
    }
];

const guides = [
    { name: 'Dr. Sarah Mitchell', role: 'Sleep Scientist', sessions: 12, image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&q=80' },
    { name: 'Emma Chen', role: 'Meditation Guide', sessions: 15, image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&q=80' },
    { name: 'James Walker', role: 'Sleep Storyteller', sessions: 8, image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&q=80' },
];

export default function MeditationPage() {
    const [currentTrack, setCurrentTrack] = useState(tracks[0]);
    const [isPlaying, setIsPlaying] = useState(false);

    const featuredTrack = tracks.find(t => t.featured);

    return (
        <div className="min-h-screen bg-gradient-to-b from-[#0a1518] via-[#0f1a1e] to-[#0a1518]">
            <Header />

            {/* Hero Section */}
            <section className="relative pt-[140px] pb-16 overflow-hidden">
                {/* Background effects - teal/cyan tones */}
                <div className="absolute inset-0 bg-gradient-to-b from-teal-950/50 via-cyan-950/30 to-transparent" />
                <div className="absolute top-40 left-0 w-[600px] h-[600px] bg-teal-600/10 rounded-full blur-[200px]" />
                <div className="absolute top-60 right-0 w-[400px] h-[400px] bg-cyan-600/10 rounded-full blur-[150px]" />

                <div className="container relative z-10">
                    <Link
                        href="/content"
                        className="inline-flex items-center gap-2 text-white/60 hover:text-white text-[13px] font-mono uppercase tracking-widest mb-8 transition-colors"
                    >
                        <ArrowLeft size={16} />
                        All Categories
                    </Link>

                    <div className="flex items-center gap-4 mb-6">
                        <div className="w-16 h-16 rounded-2xl bg-teal-500/20 flex items-center justify-center">
                            <Brain size={32} className="text-teal-400" />
                        </div>
                        <div>
                            <p className="text-[11px] font-mono text-teal-400 uppercase tracking-widest mb-1">Category</p>
                            <h1 className="font-display text-[42px] md:text-[56px] text-white leading-[1.1]">Meditation & Guidance</h1>
                        </div>
                    </div>

                    <p className="text-[17px] text-white/60 max-w-2xl mb-8 leading-relaxed">
                        Gentle spoken guidance combined with long silences and ambient fade-outs to quiet the mind and prepare for deep sleep.
                    </p>

                    <div className="flex flex-wrap items-center gap-6 text-[13px] font-mono text-white/50">
                        <span className="flex items-center gap-2">
                            <Volume2 size={16} className="text-teal-400" />
                            {tracks.length} sessions
                        </span>
                        <span className="flex items-center gap-2">
                            <Clock size={16} className="text-teal-400" />
                            4+ hours
                        </span>
                        <span className="flex items-center gap-2">
                            <User size={16} className="text-teal-400" />
                            3 guides
                        </span>
                    </div>
                </div>
            </section>

            {/* Featured Track - BIG Audio Player */}
            {featuredTrack && (
                <section className="pb-16 relative z-10">
                    <div className="container">
                        <h2 className="text-[13px] font-mono text-teal-400 uppercase tracking-widest mb-6">Featured Session</h2>

                        <div className="relative bg-gradient-to-br from-teal-900/40 via-cyan-900/30 to-teal-950/40 backdrop-blur-xl rounded-3xl border border-teal-500/20 overflow-hidden">
                            <div className="grid md:grid-cols-2 gap-0">
                                {/* Album Art - LARGE */}
                                <div className="relative aspect-square md:aspect-auto md:min-h-[500px]">
                                    <img
                                        src={featuredTrack.image}
                                        alt={featuredTrack.title}
                                        className="absolute inset-0 w-full h-full object-cover"
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-transparent to-[#0a1518]/90" />
                                    <div className="absolute inset-0 bg-gradient-to-t from-[#0a1518]/80 via-transparent to-transparent md:hidden" />

                                    <button
                                        onClick={() => setIsPlaying(!isPlaying)}
                                        className="absolute bottom-8 left-8 md:bottom-auto md:left-auto md:top-1/2 md:left-1/2 md:-translate-x-1/2 md:-translate-y-1/2 w-24 h-24 rounded-full bg-teal-500/80 backdrop-blur-sm flex items-center justify-center hover:bg-teal-500 hover:scale-110 transition-all shadow-[0_0_60px_rgba(20,184,166,0.5)]"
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
                                        <span className="px-3 py-1 bg-teal-500/30 text-teal-200 text-[11px] font-mono uppercase tracking-widest rounded-full">
                                            {featuredTrack.type}
                                        </span>
                                        {featuredTrack.tags.slice(0, 2).map((tag) => (
                                            <span
                                                key={tag}
                                                className="px-3 py-1 bg-teal-500/20 text-teal-300 text-[11px] font-mono uppercase tracking-widest rounded-full"
                                            >
                                                {tag}
                                            </span>
                                        ))}
                                    </div>

                                    <h3 className="font-display text-[36px] md:text-[48px] text-white leading-[1.1] mb-2">
                                        {featuredTrack.title}
                                    </h3>
                                    <p className="text-[15px] text-white/50 mb-4">Guided by {featuredTrack.artist}</p>
                                    <p className="text-[15px] text-white/60 mb-8 leading-relaxed">
                                        {featuredTrack.description}
                                    </p>

                                    {/* Progress bar */}
                                    <div className="mb-6">
                                        <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                                            <div className="h-full w-2/5 bg-gradient-to-r from-teal-500 to-cyan-500 rounded-full" />
                                        </div>
                                        <div className="flex justify-between text-[12px] font-mono text-white/40 mt-2">
                                            <span>10:24</span>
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
                                                className="w-16 h-16 rounded-full bg-teal-500 hover:bg-teal-400 flex items-center justify-center transition-colors shadow-lg"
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

            {/* Our Guides */}
            <section className="pb-16 relative z-10">
                <div className="container">
                    <h2 className="text-[13px] font-mono text-teal-400 uppercase tracking-widest mb-8">Our Guides</h2>

                    <div className="grid md:grid-cols-3 gap-6">
                        {guides.map((guide) => (
                            <div key={guide.name} className="bg-white/5 backdrop-blur-sm rounded-2xl border border-teal-500/10 p-6 flex items-center gap-4 hover:border-teal-500/30 transition-all">
                                <img
                                    src={guide.image}
                                    alt={guide.name}
                                    className="w-16 h-16 rounded-full object-cover border-2 border-teal-500/30"
                                />
                                <div>
                                    <h3 className="text-[16px] text-white font-medium">{guide.name}</h3>
                                    <p className="text-[13px] text-white/50">{guide.role}</p>
                                    <p className="text-[11px] text-teal-400 font-mono mt-1">{guide.sessions} sessions</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* All Sessions - Large Cards */}
            <section className="pb-24 relative z-10">
                <div className="container">
                    <h2 className="text-[13px] font-mono text-teal-400 uppercase tracking-widest mb-8">All Sessions</h2>

                    <div className="grid md:grid-cols-2 gap-6">
                        {tracks.filter(t => !t.featured).map((track) => (
                            <div
                                key={track.id}
                                className="group relative bg-gradient-to-br from-teal-900/20 to-cyan-900/10 backdrop-blur-sm rounded-2xl border border-teal-500/10 hover:border-teal-500/30 overflow-hidden transition-all cursor-pointer"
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
                                        <div className="absolute inset-0 bg-gradient-to-r from-transparent to-[#0a1518]/60" />

                                        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                                            <div className="w-14 h-14 rounded-full bg-teal-500/80 backdrop-blur-sm flex items-center justify-center">
                                                <Play size={24} className="text-white ml-1" fill="white" />
                                            </div>
                                        </div>
                                    </div>

                                    <div className="flex-1 p-6 flex flex-col justify-center">
                                        <div className="flex flex-wrap gap-2 mb-3">
                                            <span className="px-2 py-0.5 bg-teal-500/30 text-teal-200 text-[10px] font-mono uppercase tracking-widest rounded-full">
                                                {track.type}
                                            </span>
                                        </div>

                                        <h3 className="font-display text-[22px] text-white mb-1 group-hover:text-teal-300 transition-colors">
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
                            { title: 'Nature Sounds', href: '/content/nature-sounds', color: 'from-emerald-900/40 to-green-900/20' },
                            { title: 'Frequencies', href: '/content/frequencies', color: 'from-violet-900/40 to-purple-900/20' },
                        ].map((cat) => (
                            <Link
                                key={cat.title}
                                href={cat.href}
                                className={`bg-gradient-to-br ${cat.color} rounded-xl p-6 border border-white/10 hover:border-white/20 transition-all group`}
                            >
                                <h3 className="text-[16px] text-white group-hover:text-teal-400 transition-colors">{cat.title}</h3>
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
