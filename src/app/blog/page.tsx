"use client";

import React from 'react';
import { Moon, Clock, ArrowRight, Calendar, User, TrendingUp, BookOpen, Sparkles, Play, Quote, Star, Zap, Brain, Heart, Coffee, Bed } from 'lucide-react';
import Header from '@/components/sections/header';
import Footer from '@/components/sections/footer';

// Sample blog posts data
const blogPosts = [
    {
        id: 1,
        title: "The Science of Sleep: Why Your Brain Needs Rest",
        excerpt: "Discover the fascinating mechanisms behind sleep and why it's crucial for memory consolidation, emotional regulation, and physical recovery.",
        category: "Sleep Science",
        readTime: "8 min read",
        date: "January 8, 2026",
        author: "Dr. Sarah Mitchell",
        authorImage: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&q=80",
        image: "https://images.unsplash.com/photo-1541781774459-bb2af2f05b55?w=800&q=80",
        featured: true,
        views: 12453
    },
    {
        id: 2,
        title: "5 Evening Rituals That Will Transform Your Sleep",
        excerpt: "Simple but powerful habits you can start tonight to dramatically improve your sleep quality and wake up feeling refreshed.",
        category: "Sleep Tips",
        readTime: "5 min read",
        date: "January 6, 2026",
        author: "Emma Chen",
        authorImage: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&q=80",
        image: "https://images.unsplash.com/photo-1515894203077-9cd36032142f?w=800&q=80",
        featured: false,
        views: 8921
    },
    {
        id: 3,
        title: "Blue Light and Sleep: Separating Fact from Fiction",
        excerpt: "What does the research really say about screen time before bed? We dive deep into the science behind blue light exposure.",
        category: "Research",
        readTime: "6 min read",
        date: "January 4, 2026",
        author: "Dr. James Park",
        authorImage: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&q=80",
        image: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=800&q=80",
        featured: false,
        views: 7654
    },
    {
        id: 4,
        title: "Understanding Sleep Cycles: A Complete Guide",
        excerpt: "Learn about REM and non-REM sleep stages, and why timing your wake-up can make all the difference in how you feel.",
        category: "Sleep Science",
        readTime: "10 min read",
        date: "January 2, 2026",
        author: "Dr. Sarah Mitchell",
        authorImage: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&q=80",
        image: "https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=800&q=80",
        featured: false,
        views: 6234
    },
    {
        id: 5,
        title: "The Best Foods for Better Sleep",
        excerpt: "From tryptophan-rich snacks to magnesium-packed meals, discover what to eat for a restful night's sleep.",
        category: "Nutrition",
        readTime: "7 min read",
        date: "December 30, 2025",
        author: "Lisa Thompson",
        authorImage: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&q=80",
        image: "https://images.unsplash.com/photo-1490818387583-1baba5e638af?w=800&q=80",
        featured: false,
        views: 5432
    },
    {
        id: 6,
        title: "Meditation for Sleep: Beginner's Guide",
        excerpt: "Simple meditation techniques that can help calm your mind and prepare your body for deep, restorative sleep.",
        category: "Mindfulness",
        readTime: "6 min read",
        date: "December 28, 2025",
        author: "Emma Chen",
        authorImage: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&q=80",
        image: "https://images.unsplash.com/photo-1508672019048-805c876b67e2?w=800&q=80",
        featured: false,
        views: 4876
    }
];

const trendingPosts = [
    { id: 1, title: "Why You Wake Up at 3am", views: "23.4K", trend: "+15%" },
    { id: 2, title: "The 4-7-8 Breathing Technique", views: "18.2K", trend: "+28%" },
    { id: 3, title: "Optimal Bedroom Temperature", views: "15.8K", trend: "+12%" },
    { id: 4, title: "Coffee Cutoff Time: The Science", views: "14.1K", trend: "+9%" },
];

const categories = [
    { name: "Sleep Science", icon: Brain, posts: 24, color: "from-blue-500 to-cyan-400" },
    { name: "Sleep Tips", icon: Zap, posts: 38, color: "from-amber-500 to-orange-400" },
    { name: "Nutrition", icon: Coffee, posts: 15, color: "from-green-500 to-emerald-400" },
    { name: "Mindfulness", icon: Heart, posts: 21, color: "from-pink-500 to-rose-400" },
    { name: "Research", icon: BookOpen, posts: 12, color: "from-purple-500 to-indigo-400" },
    { name: "Lifestyle", icon: Bed, posts: 19, color: "from-teal-500 to-cyan-400" },
];

const expertAuthors = [
    {
        name: "Dr. Sarah Mitchell",
        role: "Sleep Scientist",
        image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&q=80",
        articles: 47,
        specialty: "Circadian Rhythms"
    },
    {
        name: "Dr. James Park",
        role: "Neurologist",
        image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&q=80",
        articles: 32,
        specialty: "Sleep Disorders"
    },
    {
        name: "Emma Chen",
        role: "Wellness Coach",
        image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&q=80",
        articles: 56,
        specialty: "Mindful Sleep"
    },
];

const sleepTip = {
    title: "Tonight's Sleep Tip",
    content: "Try the 10-3-2-1-0 rule: No caffeine 10 hours before bed, no food 3 hours before, no work 2 hours before, no screens 1 hour before, and 0 times hitting snooze.",
    author: "Dr. Sarah Mitchell"
};

const videoContent = [
    {
        title: "5-Minute Sleep Meditation",
        duration: "5:32",
        thumbnail: "https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=400&q=80",
        views: "45K"
    },
    {
        title: "Understanding Your Sleep Cycles",
        duration: "12:18",
        thumbnail: "https://images.unsplash.com/photo-1541781774459-bb2af2f05b55?w=400&q=80",
        views: "32K"
    },
    {
        title: "Morning Routine for Better Sleep",
        duration: "8:45",
        thumbnail: "https://images.unsplash.com/photo-1515894203077-9cd36032142f?w=400&q=80",
        views: "28K"
    },
];

const filterCategories = ["All", "Sleep Science", "Sleep Tips", "Research", "Nutrition", "Mindfulness"];

export default function BlogPage() {
    const [selectedCategory, setSelectedCategory] = React.useState("All");

    const filteredPosts = selectedCategory === "All"
        ? blogPosts
        : blogPosts.filter(post => post.category === selectedCategory);

    const featuredPost = blogPosts.find(post => post.featured);
    const regularPosts = filteredPosts.filter(post => !post.featured);

    return (
        <div className="min-h-screen bg-[#0a0f1c]">
            <Header />

            {/* Hero Section */}
            <section className="relative pt-[160px] pb-16 overflow-hidden">
                {/* Background gradient */}
                <div className="absolute inset-0 bg-gradient-to-b from-[#0a0f1c] via-[#0f1628] to-[#0a0f1c]" />

                {/* Decorative elements */}
                <div className="absolute top-40 left-10 w-64 h-64 bg-[#7dd3c8]/10 rounded-full blur-[100px]" />
                <div className="absolute top-60 right-20 w-80 h-80 bg-[#6b5b95]/10 rounded-full blur-[120px]" />

                <div className="container relative z-10">
                    <div className="max-w-3xl mx-auto text-center">
                        <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/5 backdrop-blur-sm rounded-full border border-white/10 mb-6">
                            <Moon size={14} className="text-[#7dd3c8]" />
                            <span className="text-[11px] font-mono text-white/70 uppercase tracking-widest">Sleep & Wellness Blog</span>
                        </div>

                        <h1 className="font-display text-[48px] md:text-[64px] text-white leading-[1.1] mb-6">
                            Stories for Better <span className="text-[#7dd3c8]">Rest</span>
                        </h1>

                        <p className="text-[16px] md:text-[18px] text-white/60 font-sans leading-relaxed max-w-xl mx-auto">
                            Expert insights, research breakthroughs, and practical tips to help you achieve the restful sleep you deserve.
                        </p>
                    </div>
                </div>
            </section>

            {/* Sleep Tip of the Day */}
            <section className="pb-12 relative z-10">
                <div className="container">
                    <div className="relative bg-gradient-to-r from-[#7dd3c8]/20 via-[#6b5b95]/10 to-[#7dd3c8]/20 backdrop-blur-sm rounded-2xl border border-[#7dd3c8]/30 p-6 md:p-8 overflow-hidden">
                        <div className="absolute top-0 right-0 w-32 h-32 bg-[#7dd3c8]/20 rounded-full blur-[60px]" />
                        <div className="flex flex-col md:flex-row items-start md:items-center gap-6">
                            <div className="flex-shrink-0 w-14 h-14 rounded-full bg-gradient-to-br from-[#7dd3c8] to-[#6b5b95] flex items-center justify-center">
                                <Sparkles size={24} className="text-white" />
                            </div>
                            <div className="flex-1">
                                <h3 className="text-[11px] font-mono text-[#7dd3c8] uppercase tracking-widest mb-2">{sleepTip.title}</h3>
                                <p className="text-white text-[16px] md:text-[18px] leading-relaxed mb-2">{sleepTip.content}</p>
                                <span className="text-white/50 text-[13px]">— {sleepTip.author}</span>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Category Filter */}
            <section className="pb-12 relative z-10">
                <div className="container">
                    <div className="flex flex-wrap justify-center gap-3">
                        {filterCategories.map((category) => (
                            <button
                                key={category}
                                onClick={() => setSelectedCategory(category)}
                                className={`px-5 py-2.5 rounded-full text-[12px] font-mono uppercase tracking-widest transition-all ${selectedCategory === category
                                        ? 'bg-gradient-to-r from-[#7dd3c8] to-[#6b5b95] text-white'
                                        : 'bg-white/5 text-white/60 hover:bg-white/10 hover:text-white border border-white/10'
                                    }`}
                            >
                                {category}
                            </button>
                        ))}
                    </div>
                </div>
            </section>

            {/* Featured Post */}
            {selectedCategory === "All" && featuredPost && (
                <section className="pb-16 relative z-10">
                    <div className="container">
                        <div className="relative group cursor-pointer">
                            <div className="absolute inset-0 bg-gradient-to-r from-[#7dd3c8]/20 to-[#6b5b95]/20 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                            <div className="relative bg-white/5 backdrop-blur-sm rounded-3xl border border-white/10 overflow-hidden">
                                <div className="grid md:grid-cols-2 gap-0">
                                    {/* Image */}
                                    <div className="relative h-[300px] md:h-[450px] overflow-hidden">
                                        <img
                                            src={featuredPost.image}
                                            alt={featuredPost.title}
                                            className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                                        />
                                        <div className="absolute inset-0 bg-gradient-to-r from-transparent to-[#0a0f1c]/80" />
                                        <div className="absolute top-6 left-6">
                                            <span className="px-4 py-2 bg-[#7dd3c8] text-[#0a0f1c] text-[11px] font-mono font-bold uppercase tracking-widest rounded-full">
                                                Featured
                                            </span>
                                        </div>
                                    </div>

                                    {/* Content */}
                                    <div className="p-8 md:p-12 flex flex-col justify-center">
                                        <span className="text-[11px] font-mono text-[#7dd3c8] uppercase tracking-widest mb-4">
                                            {featuredPost.category}
                                        </span>

                                        <h2 className="font-display text-[28px] md:text-[36px] text-white leading-[1.2] mb-4 group-hover:text-[#7dd3c8] transition-colors">
                                            {featuredPost.title}
                                        </h2>

                                        <p className="text-[15px] text-white/60 leading-relaxed mb-6">
                                            {featuredPost.excerpt}
                                        </p>

                                        <div className="flex flex-wrap items-center gap-4 text-[12px] text-white/40 font-mono mb-8">
                                            <div className="flex items-center gap-2">
                                                <img src={featuredPost.authorImage} alt={featuredPost.author} className="w-6 h-6 rounded-full object-cover" />
                                                {featuredPost.author}
                                            </div>
                                            <div className="flex items-center gap-2">
                                                <Calendar size={14} />
                                                {featuredPost.date}
                                            </div>
                                            <div className="flex items-center gap-2">
                                                <Clock size={14} />
                                                {featuredPost.readTime}
                                            </div>
                                        </div>

                                        <a href="#" className="inline-flex items-center gap-2 text-[#7dd3c8] text-[13px] font-mono uppercase tracking-widest group/link">
                                            Read Article
                                            <ArrowRight size={16} className="transition-transform group-hover/link:translate-x-1" />
                                        </a>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>
            )}

            {/* Main Content with Sidebar */}
            <section className="pb-24 relative z-10">
                <div className="container">
                    <div className="grid lg:grid-cols-3 gap-12">
                        {/* Blog Grid - 2/3 width */}
                        <div className="lg:col-span-2">
                            <div className="grid md:grid-cols-2 gap-8">
                                {regularPosts.map((post) => (
                                    <article
                                        key={post.id}
                                        className="group cursor-pointer"
                                    >
                                        <div className="relative bg-white/5 backdrop-blur-sm rounded-2xl border border-white/10 overflow-hidden transition-all duration-300 hover:border-[#7dd3c8]/30 hover:bg-white/[0.08]">
                                            {/* Image */}
                                            <div className="relative h-[200px] overflow-hidden">
                                                <img
                                                    src={post.image}
                                                    alt={post.title}
                                                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                                                />
                                                <div className="absolute inset-0 bg-gradient-to-t from-[#0a0f1c] via-transparent to-transparent" />
                                                <div className="absolute top-4 left-4">
                                                    <span className="px-3 py-1.5 bg-white/10 backdrop-blur-sm text-white text-[10px] font-mono uppercase tracking-widest rounded-full border border-white/20">
                                                        {post.category}
                                                    </span>
                                                </div>
                                            </div>

                                            {/* Content */}
                                            <div className="p-6">
                                                <h3 className="font-display text-[20px] text-white leading-[1.3] mb-3 group-hover:text-[#7dd3c8] transition-colors line-clamp-2">
                                                    {post.title}
                                                </h3>

                                                <p className="text-[14px] text-white/50 leading-relaxed mb-4 line-clamp-2">
                                                    {post.excerpt}
                                                </p>

                                                <div className="flex items-center justify-between text-[11px] text-white/40 font-mono">
                                                    <div className="flex items-center gap-2">
                                                        <img src={post.authorImage} alt={post.author} className="w-5 h-5 rounded-full object-cover" />
                                                        <span>{post.author.split(' ')[0]}</span>
                                                    </div>
                                                    <span className="flex items-center gap-1">
                                                        <Clock size={12} />
                                                        {post.readTime}
                                                    </span>
                                                </div>
                                            </div>
                                        </div>
                                    </article>
                                ))}
                            </div>

                            {/* Load More Button */}
                            <div className="flex justify-center mt-12">
                                <button className="px-8 py-4 bg-white/5 backdrop-blur-sm border border-white/20 rounded-full text-white text-[12px] font-mono uppercase tracking-widest hover:bg-white/10 hover:border-[#7dd3c8]/30 transition-all flex items-center gap-3">
                                    Load More Articles
                                    <ArrowRight size={16} />
                                </button>
                            </div>
                        </div>

                        {/* Sidebar - 1/3 width */}
                        <div className="space-y-8">
                            {/* Trending Posts */}
                            <div className="bg-white/5 backdrop-blur-sm rounded-2xl border border-white/10 p-6">
                                <div className="flex items-center gap-2 mb-6">
                                    <TrendingUp size={18} className="text-[#7dd3c8]" />
                                    <h3 className="text-[13px] font-mono text-white uppercase tracking-widest">Trending Now</h3>
                                </div>
                                <div className="space-y-4">
                                    {trendingPosts.map((post, index) => (
                                        <a key={post.id} href="#" className="flex items-start gap-4 group">
                                            <span className="text-[24px] font-display text-[#7dd3c8]/30 group-hover:text-[#7dd3c8] transition-colors">
                                                {String(index + 1).padStart(2, '0')}
                                            </span>
                                            <div className="flex-1">
                                                <h4 className="text-[14px] text-white group-hover:text-[#7dd3c8] transition-colors leading-snug mb-1">
                                                    {post.title}
                                                </h4>
                                                <div className="flex items-center gap-3 text-[11px] text-white/40 font-mono">
                                                    <span>{post.views} views</span>
                                                    <span className="text-green-400">{post.trend}</span>
                                                </div>
                                            </div>
                                        </a>
                                    ))}
                                </div>
                            </div>

                            {/* Quick Quiz CTA */}
                            <div className="relative bg-gradient-to-br from-[#6b5b95]/30 to-[#7dd3c8]/20 backdrop-blur-sm rounded-2xl border border-[#6b5b95]/30 p-6 overflow-hidden">
                                <div className="absolute -top-10 -right-10 w-32 h-32 bg-[#6b5b95]/30 rounded-full blur-[40px]" />
                                <div className="relative">
                                    <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center mb-4">
                                        <Brain size={22} className="text-[#7dd3c8]" />
                                    </div>
                                    <h3 className="text-[18px] font-display text-white mb-2">What's Your Sleep Type?</h3>
                                    <p className="text-[13px] text-white/60 mb-4">Take our 2-minute quiz to discover your chronotype.</p>
                                    <button className="w-full py-3 bg-white/10 hover:bg-white/20 border border-white/20 rounded-full text-white text-[12px] font-mono uppercase tracking-widest transition-all">
                                        Take Quiz →
                                    </button>
                                </div>
                            </div>

                            {/* Expert Authors */}
                            <div className="bg-white/5 backdrop-blur-sm rounded-2xl border border-white/10 p-6">
                                <h3 className="text-[13px] font-mono text-white uppercase tracking-widest mb-6">Our Experts</h3>
                                <div className="space-y-4">
                                    {expertAuthors.map((author) => (
                                        <a key={author.name} href="#" className="flex items-center gap-4 group">
                                            <img
                                                src={author.image}
                                                alt={author.name}
                                                className="w-12 h-12 rounded-full object-cover border-2 border-transparent group-hover:border-[#7dd3c8] transition-all"
                                            />
                                            <div className="flex-1">
                                                <h4 className="text-[14px] text-white group-hover:text-[#7dd3c8] transition-colors">{author.name}</h4>
                                                <p className="text-[11px] text-white/50">{author.role} • {author.articles} articles</p>
                                            </div>
                                        </a>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Categories Showcase */}
            <section className="pb-24 relative z-10">
                <div className="container">
                    <div className="text-center mb-12">
                        <h2 className="font-display text-[32px] md:text-[42px] text-white mb-4">Explore by Topic</h2>
                        <p className="text-white/60 text-[16px]">Deep dive into the areas that matter most to you</p>
                    </div>

                    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
                        {categories.map((category) => (
                            <a
                                key={category.name}
                                href="#"
                                className="group relative bg-white/5 backdrop-blur-sm rounded-2xl border border-white/10 p-6 text-center hover:border-white/20 transition-all overflow-hidden"
                            >
                                <div className={`absolute inset-0 bg-gradient-to-br ${category.color} opacity-0 group-hover:opacity-10 transition-opacity`} />
                                <div className={`relative w-14 h-14 mx-auto mb-4 rounded-xl bg-gradient-to-br ${category.color} flex items-center justify-center group-hover:scale-110 transition-transform`}>
                                    <category.icon size={24} className="text-white" />
                                </div>
                                <h3 className="text-[14px] text-white font-medium mb-1">{category.name}</h3>
                                <p className="text-[11px] text-white/50 font-mono">{category.posts} articles</p>
                            </a>
                        ))}
                    </div>
                </div>
            </section>

            {/* Video Content Section */}
            <section className="pb-24 relative z-10">
                <div className="container">
                    <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-12 gap-4">
                        <div>
                            <h2 className="font-display text-[32px] md:text-[42px] text-white mb-2">Watch & Learn</h2>
                            <p className="text-white/60 text-[16px]">Video guides for better sleep</p>
                        </div>
                        <a href="#" className="text-[#7dd3c8] text-[13px] font-mono uppercase tracking-widest flex items-center gap-2 hover:gap-3 transition-all">
                            View All Videos <ArrowRight size={16} />
                        </a>
                    </div>

                    <div className="grid md:grid-cols-3 gap-6">
                        {videoContent.map((video, index) => (
                            <a key={index} href="#" className="group relative">
                                <div className="relative rounded-2xl overflow-hidden">
                                    <img
                                        src={video.thumbnail}
                                        alt={video.title}
                                        className="w-full h-[220px] object-cover transition-transform duration-500 group-hover:scale-105"
                                    />
                                    <div className="absolute inset-0 bg-black/40 group-hover:bg-black/30 transition-colors" />

                                    {/* Play button */}
                                    <div className="absolute inset-0 flex items-center justify-center">
                                        <div className="w-16 h-16 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center group-hover:bg-[#7dd3c8] transition-all group-hover:scale-110">
                                            <Play size={24} className="text-white ml-1" fill="white" />
                                        </div>
                                    </div>

                                    {/* Duration badge */}
                                    <div className="absolute bottom-4 right-4 px-3 py-1 bg-black/60 backdrop-blur-sm rounded-full text-white text-[12px] font-mono">
                                        {video.duration}
                                    </div>
                                </div>
                                <div className="mt-4">
                                    <h3 className="text-[16px] text-white group-hover:text-[#7dd3c8] transition-colors">{video.title}</h3>
                                    <p className="text-[12px] text-white/50 font-mono mt-1">{video.views} views</p>
                                </div>
                            </a>
                        ))}
                    </div>
                </div>
            </section>

            {/* Testimonial Quote */}
            <section className="pb-24 relative z-10">
                <div className="container">
                    <div className="relative bg-gradient-to-r from-[#0f1628] to-[#0a0f1c] rounded-3xl border border-white/10 p-12 md:p-16 text-center overflow-hidden">
                        <div className="absolute top-8 left-8 text-[#7dd3c8]/20">
                            <Quote size={80} />
                        </div>
                        <div className="absolute bottom-8 right-8 text-[#7dd3c8]/20 rotate-180">
                            <Quote size={80} />
                        </div>

                        <div className="relative z-10 max-w-3xl mx-auto">
                            <div className="flex justify-center gap-1 mb-6">
                                {[...Array(5)].map((_, i) => (
                                    <Star key={i} size={20} className="text-[#7dd3c8]" fill="#7dd3c8" />
                                ))}
                            </div>
                            <blockquote className="font-display text-[24px] md:text-[32px] text-white leading-relaxed mb-8">
                                "The sleep tips from this blog completely transformed my nights. I went from 4 hours of restless sleep to 7+ hours of deep, restorative rest."
                            </blockquote>
                            <div className="flex items-center justify-center gap-4">
                                <img
                                    src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&q=80"
                                    alt="Reader"
                                    className="w-12 h-12 rounded-full object-cover"
                                />
                                <div className="text-left">
                                    <p className="text-white font-medium">Michael Roberts</p>
                                    <p className="text-white/50 text-[13px]">Software Engineer, San Francisco</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Newsletter Section */}
            <section className="pb-24 relative z-10">
                <div className="container">
                    <div className="relative bg-gradient-to-r from-[#7dd3c8]/10 to-[#6b5b95]/10 backdrop-blur-sm rounded-3xl border border-white/10 p-12 md:p-16 text-center overflow-hidden">
                        {/* Background decoration */}
                        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[500px] h-[500px] bg-[#7dd3c8]/5 rounded-full blur-[100px]" />

                        <div className="relative z-10">
                            <Moon size={32} className="text-[#7dd3c8] mx-auto mb-6" />

                            <h2 className="font-display text-[32px] md:text-[42px] text-white leading-[1.2] mb-4">
                                Sleep Better Tonight
                            </h2>

                            <p className="text-[15px] text-white/60 mb-8 max-w-md mx-auto">
                                Get weekly sleep tips, research updates, and exclusive content delivered to your inbox.
                            </p>

                            <form className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
                                <input
                                    type="email"
                                    placeholder="Enter your email"
                                    className="flex-1 px-6 py-4 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full text-white text-[14px] placeholder:text-white/40 focus:outline-none focus:border-[#7dd3c8]/50"
                                />
                                <button
                                    type="submit"
                                    className="px-8 py-4 bg-gradient-to-r from-[#7dd3c8] to-[#6b5b95] text-white text-[12px] font-mono font-bold uppercase tracking-widest rounded-full hover:shadow-[0_0_30px_rgba(125,211,200,0.3)] transition-all"
                                >
                                    Subscribe
                                </button>
                            </form>

                            <p className="text-[12px] text-white/40 mt-4">
                                Join 50,000+ readers. No spam. Unsubscribe anytime.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            <Footer />
        </div>
    );
}
