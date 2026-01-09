"use client";

import React, { useState, useRef, useEffect, useCallback } from 'react';
import { Moon, Send, Volume2, VolumeX, X, Sparkles, User, Mic, MicOff, Square, ChevronLeft, LogOut, Maximize } from 'lucide-react';

// ==================== TYPES ====================
type AgeGroup = 'child' | 'adult' | 'senior';
type Gender = 'male' | 'female';
type OnboardingStep = 'welcome' | 'nickname' | 'age' | 'gender' | 'chat';

interface Message {
    id: string;
    role: 'user' | 'assistant';
    content: string;
    timestamp: Date;
}

// ==================== CONSTANTS ====================
const AGE_GROUPS = [
    {
        id: 'child' as AgeGroup,
        label: 'Child',
        ageRange: '4-10 years',
        maleEmoji: '👦',
        femaleEmoji: '👧',
        gradient: 'from-emerald-400 to-teal-500',
        description: 'Playful & gentle guidance'
    },
    {
        id: 'adult' as AgeGroup,
        label: 'Adult',
        ageRange: '18-50 years',
        maleEmoji: '🧑',
        femaleEmoji: '👩',
        gradient: 'from-[#7dd3c8] to-[#9d8ccc]',
        description: 'Practical & supportive advice'
    },
    {
        id: 'senior' as AgeGroup,
        label: 'Senior',
        ageRange: '50+ years',
        maleEmoji: '👴',
        femaleEmoji: '👵',
        gradient: 'from-amber-400 to-orange-400',
        description: 'Patient & respectful care'
    }
];

// ==================== STARFIELD COMPONENT ====================
// Hypnotic flying-through-space starfield effect
// Use seeded pseudo-random to ensure consistent values between server and client
const seededRandom = (seed: number) => {
    const x = Math.sin(seed * 9999) * 10000;
    return x - Math.floor(x);
};

const Starfield = () => {
    // Use client-only rendering to avoid hydration mismatch from floating-point precision differences
    const [hasMounted, setHasMounted] = React.useState(false);

    React.useEffect(() => {
        setHasMounted(true);
    }, []);

    // Render empty container on server, full content on client
    if (!hasMounted) {
        return <div className="starfield-container" />;
    }

    return (
        <div className="starfield-container">
            {/* Hypnotic center vortex */}
            <div className="vortex-center" />
            <div className="vortex-ring vortex-ring-1" />
            <div className="vortex-ring vortex-ring-2" />
            <div className="vortex-ring vortex-ring-3" />

            {/* Flying stars - Layer 1 (fastest, closest) */}
            <div className="flying-stars-layer flying-layer-1">
                {[...Array(60)].map((_, i) => {
                    const angle = seededRandom(i * 1.1) * 360;
                    const delay = seededRandom(i * 2.2) * 4;
                    return (
                        <div
                            key={`fly1-${i}`}
                            className="flying-star flying-star-fast"
                            style={{
                                '--angle': `${angle}deg`,
                                '--delay': `${delay}s`,
                            } as React.CSSProperties}
                        />
                    );
                })}
            </div>

            {/* Flying stars - Layer 2 (medium speed) */}
            <div className="flying-stars-layer flying-layer-2">
                {[...Array(80)].map((_, i) => {
                    const angle = seededRandom(i * 3.3 + 100) * 360;
                    const delay = seededRandom(i * 4.4 + 100) * 6;
                    return (
                        <div
                            key={`fly2-${i}`}
                            className="flying-star flying-star-medium"
                            style={{
                                '--angle': `${angle}deg`,
                                '--delay': `${delay}s`,
                            } as React.CSSProperties}
                        />
                    );
                })}
            </div>

            {/* Flying stars - Layer 3 (slowest, distant) */}
            <div className="flying-stars-layer flying-layer-3">
                {[...Array(100)].map((_, i) => {
                    const angle = seededRandom(i * 5.5 + 200) * 360;
                    const delay = seededRandom(i * 6.6 + 200) * 10;
                    return (
                        <div
                            key={`fly3-${i}`}
                            className="flying-star flying-star-slow"
                            style={{
                                '--angle': `${angle}deg`,
                                '--delay': `${delay}s`,
                            } as React.CSSProperties}
                        />
                    );
                })}
            </div>

            {/* Hypnotic spiral overlay */}
            <div className="hypnotic-spiral" />

            {/* Pulsing nebula clouds */}
            <div className="nebula nebula-1" />
            <div className="nebula nebula-2" />
            <div className="nebula nebula-3" />

            {/* Dreamy particles floating */}
            <div className="dream-particles">
                {[...Array(20)].map((_, i) => (
                    <div
                        key={`particle-${i}`}
                        className="dream-particle"
                        style={{
                            left: `${seededRandom(i * 7.7 + 300) * 100}%`,
                            top: `${seededRandom(i * 8.8 + 300) * 100}%`,
                            animationDelay: `${seededRandom(i * 9.9 + 300) * 8}s`,
                        }}
                    />
                ))}
            </div>
        </div>
    );
};

// ==================== ANIMATED AVATAR COMPONENT ====================
const AnimatedAvatar = ({
    emoji,
    isSpeaking,
    isThinking,
    size = 'large'
}: {
    emoji: string;
    isSpeaking: boolean;
    isThinking: boolean;
    size?: 'small' | 'large';
}) => {
    const sizeClasses = size === 'large'
        ? 'w-20 h-20 text-4xl'
        : 'w-14 h-14 text-2xl';

    return (
        <div className={`avatar-container ${isSpeaking ? 'is-speaking' : ''} ${isThinking ? 'is-thinking' : ''}`}>
            {/* Sound wave rings (visible when speaking) */}
            {isSpeaking && (
                <>
                    <div className="sound-wave sound-wave-1" />
                    <div className="sound-wave sound-wave-2" />
                    <div className="sound-wave sound-wave-3" />
                </>
            )}

            {/* Thinking dots (visible when thinking) */}
            {isThinking && (
                <div className="thinking-dots">
                    <div className="thinking-dot" style={{ animationDelay: '0ms' }} />
                    <div className="thinking-dot" style={{ animationDelay: '150ms' }} />
                    <div className="thinking-dot" style={{ animationDelay: '300ms' }} />
                </div>
            )}

            {/* Avatar circle */}
            <div className={`avatar-circle ${sizeClasses}`}>
                <div className="avatar-glow" />
                <span className="avatar-emoji">{emoji}</span>
            </div>
        </div>
    );
};

// ==================== MAIN COMPONENT ====================
export default function SleepBuddyPage() {
    // State
    const [step, setStep] = useState<OnboardingStep>('welcome');
    const [nickname, setNickname] = useState('');
    const [ageGroup, setAgeGroup] = useState<AgeGroup | null>(null);
    const [gender, setGender] = useState<Gender | null>(null);
    const [messages, setMessages] = useState<Message[]>([]);
    const [inputValue, setInputValue] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [isMuted, setIsMuted] = useState(false);
    const [isListening, setIsListening] = useState(false);
    const [isSpeaking, setIsSpeaking] = useState(false);
    const [isEntering, setIsEntering] = useState(true);
    const [isFullscreen, setIsFullscreen] = useState(false);

    // Refs
    const currentAudioRef = useRef<HTMLAudioElement | null>(null);
    const messagesEndRef = useRef<HTMLDivElement>(null);
    const inputRef = useRef<HTMLInputElement>(null);
    const speechSynthesisRef = useRef<SpeechSynthesisUtterance | null>(null);
    const recognitionRef = useRef<any>(null);

    // Entry animation
    useEffect(() => {
        const timer = setTimeout(() => setIsEntering(false), 2000);
        return () => clearTimeout(timer);
    }, []);

    // Auto-scroll
    const scrollToBottom = useCallback(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, []);

    useEffect(() => {
        scrollToBottom();
    }, [messages, scrollToBottom]);

    // Focus input when entering chat
    useEffect(() => {
        if (step === 'chat') {
            setTimeout(() => inputRef.current?.focus(), 500);
        }
    }, [step]);

    // Send initial greeting
    useEffect(() => {
        if (step === 'chat' && messages.length === 0 && nickname && ageGroup) {
            sendMessage('Hello!', true);
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [step, nickname, ageGroup]);

    // Initialize speech recognition
    useEffect(() => {
        if (typeof window !== 'undefined') {
            const SpeechRecognitionAPI = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
            if (SpeechRecognitionAPI) {
                recognitionRef.current = new SpeechRecognitionAPI();
                recognitionRef.current.continuous = false;
                recognitionRef.current.interimResults = false;
                recognitionRef.current.lang = 'en-US';

                recognitionRef.current.onresult = (event: any) => {
                    const transcript = event.results[0][0].transcript;
                    setInputValue(transcript);
                    setIsListening(false);
                };

                recognitionRef.current.onerror = () => setIsListening(false);
                recognitionRef.current.onend = () => setIsListening(false);
            }
        }

        return () => {
            recognitionRef.current?.abort();
            stopSpeaking();
        };
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    // Stop speaking
    const stopSpeaking = useCallback(() => {
        if (currentAudioRef.current) {
            currentAudioRef.current.pause();
            currentAudioRef.current.currentTime = 0;
            currentAudioRef.current = null;
        }
        if (typeof window !== 'undefined' && window.speechSynthesis) {
            window.speechSynthesis.cancel();
        }
        setIsSpeaking(false);
    }, []);

    // Text-to-Speech
    const speakText = useCallback(async (text: string) => {
        if (isMuted || typeof window === 'undefined') return;

        stopSpeaking();
        setIsSpeaking(true);

        try {
            const response = await fetch('/api/sleep-buddy/tts', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    text,
                    ageGroup: ageGroup || 'adult',
                    gender: gender || 'female'
                })
            });

            if (response.ok) {
                const contentType = response.headers.get('content-type');

                if (contentType?.includes('audio/')) {
                    const audioBlob = await response.blob();
                    const audioUrl = URL.createObjectURL(audioBlob);
                    const audio = new Audio(audioUrl);
                    currentAudioRef.current = audio;

                    audio.onended = () => {
                        setIsSpeaking(false);
                        URL.revokeObjectURL(audioUrl);
                        currentAudioRef.current = null;
                    };
                    audio.onerror = () => {
                        setIsSpeaking(false);
                        URL.revokeObjectURL(audioUrl);
                        currentAudioRef.current = null;
                    };

                    await audio.play();
                    return;
                }

                const data = await response.json();
                if (data.useBrowserTTS && data.voiceConfig) {
                    useBrowserFallbackTTS(text, data.voiceConfig);
                    return;
                }
            }

            useBrowserFallbackTTS(text, {
                rate: ageGroup === 'child' ? 0.9 : ageGroup === 'senior' ? 0.85 : 1.0,
                pitch: ageGroup === 'child' ? 1.3 : ageGroup === 'senior' ? 0.9 : 1.0,
                preferFemale: gender === 'female'
            });

        } catch (error) {
            console.error('TTS Error:', error);
            setIsSpeaking(false);
        }
    }, [isMuted, ageGroup, gender, stopSpeaking]);

    // Browser TTS fallback
    const useBrowserFallbackTTS = (text: string, config: { rate: number; pitch: number; preferFemale: boolean }) => {
        if (!window.speechSynthesis) {
            setIsSpeaking(false);
            return;
        }

        const utterance = new SpeechSynthesisUtterance(text);
        const voices = window.speechSynthesis.getVoices();

        let targetVoice = voices.find(v =>
            v.lang.startsWith('en') &&
            v.name.toLowerCase().includes(config.preferFemale ? 'female' : 'male')
        );
        if (!targetVoice) {
            targetVoice = voices.find(v => v.lang.startsWith('en'));
        }
        if (targetVoice) {
            utterance.voice = targetVoice;
        }

        utterance.rate = config.rate;
        utterance.pitch = config.pitch;
        utterance.volume = 0.9;

        utterance.onend = () => setIsSpeaking(false);
        utterance.onerror = () => setIsSpeaking(false);

        speechSynthesisRef.current = utterance;
        window.speechSynthesis.speak(utterance);
    };

    // Toggle listening
    const toggleListening = () => {
        if (!recognitionRef.current) {
            alert('Speech recognition is not supported in your browser.');
            return;
        }

        if (isListening) {
            recognitionRef.current.abort();
            setIsListening(false);
        } else {
            stopSpeaking();
            setIsListening(true);
            recognitionRef.current.start();
        }
    };

    // Send message
    const sendMessage = async (content: string, isInitial = false) => {
        if (!content.trim() || isLoading) return;

        const userMessage: Message = {
            id: Date.now().toString(),
            role: 'user',
            content: content.trim(),
            timestamp: new Date()
        };

        if (!isInitial) {
            setMessages(prev => [...prev, userMessage]);
        }
        setInputValue('');
        setIsLoading(true);

        try {
            const response = await fetch('/api/sleep-buddy/chat', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    messages: [...messages, userMessage].map(m => ({
                        role: m.role,
                        content: m.content
                    })),
                    userContext: { nickname, ageGroup }
                })
            });

            if (!response.ok) throw new Error('Failed to get response');

            const data = await response.json();

            const assistantMessage: Message = {
                id: (Date.now() + 1).toString(),
                role: 'assistant',
                content: data.message,
                timestamp: new Date()
            };

            setMessages(prev => [...prev, assistantMessage]);

            if (!isMuted) {
                speakText(data.message);
            }

        } catch (error) {
            console.error('Chat error:', error);
            const errorMessage: Message = {
                id: (Date.now() + 1).toString(),
                role: 'assistant',
                content: "I'm having trouble connecting. Please try again. 💤",
                timestamp: new Date()
            };
            setMessages(prev => [...prev, errorMessage]);
        } finally {
            setIsLoading(false);
        }
    };

    // Handlers
    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        sendMessage(inputValue);
    };

    const handleNicknameSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (nickname.trim()) setStep('age');
    };

    const handleAgeSelect = (age: AgeGroup) => {
        setAgeGroup(age);
        setStep('gender');
    };

    const handleGenderSelect = (selectedGender: Gender) => {
        setGender(selectedGender);
        setStep('chat');
    };

    const handleExit = () => {
        stopSpeaking();
        // Exit fullscreen if active
        if (document.fullscreenElement) {
            document.exitFullscreen().catch(() => { });
        }
        window.location.href = '/';
    };

    // Enter fullscreen mode
    const enterFullscreen = async () => {
        try {
            if (document.documentElement.requestFullscreen) {
                await document.documentElement.requestFullscreen();
                setIsFullscreen(true);
            } else if ((document.documentElement as any).webkitRequestFullscreen) {
                // Safari
                await (document.documentElement as any).webkitRequestFullscreen();
                setIsFullscreen(true);
            } else if ((document.documentElement as any).msRequestFullscreen) {
                // IE/Edge
                await (document.documentElement as any).msRequestFullscreen();
                setIsFullscreen(true);
            }
        } catch (error) {
            console.log('Fullscreen not available');
        }
        // Continue to next step regardless
        setStep('nickname');
    };

    const goBack = () => {
        if (step === 'nickname') setStep('welcome');
        else if (step === 'age') setStep('nickname');
        else if (step === 'gender') setStep('age');
    };

    // Get avatar emoji
    const getAvatarEmoji = () => {
        if (!ageGroup || !gender) return '🌙';
        const group = AGE_GROUPS.find(g => g.id === ageGroup);
        return gender === 'male' ? group?.maleEmoji || '🌙' : group?.femaleEmoji || '🌙';
    };

    // ==================== RENDER ====================
    return (
        <div className={`sleep-buddy-wrapper ${isEntering ? 'is-entering' : ''}`}>
            {/* Starfield Background */}
            <Starfield />

            {/* Exit Button - Always visible */}
            <button
                onClick={handleExit}
                className="exit-button"
                title="Exit Sleep Buddy"
            >
                <LogOut size={18} />
            </button>

            {/* Main Content */}
            <div className="sleep-buddy-content">
                {/* ========== WELCOME SCREEN ========== */}
                {step === 'welcome' && (
                    <div className="screen welcome-screen">
                        <div className="welcome-content">
                            {/* Animated Moon */}
                            <div className="moon-container">
                                <div className="moon-glow" />
                                <div className="moon">
                                    <Moon size={56} strokeWidth={1.5} />
                                </div>
                                <div className="moon-sparkle sparkle-1">✦</div>
                                <div className="moon-sparkle sparkle-2">✧</div>
                                <div className="moon-sparkle sparkle-3">✦</div>
                            </div>

                            <h1 className="welcome-title">
                                Sleep <span className="text-gradient">Buddy</span>
                            </h1>

                            <p className="welcome-subtitle">
                                Your compassionate AI companion for better sleep
                            </p>

                            <div className="welcome-features">
                                <span>🎤 Voice Enabled</span>
                                <span>•</span>
                                <span>🔊 Premium Voices</span>
                                <span>•</span>
                                <span>🌙 Sleep Expert</span>
                            </div>

                            <button
                                onClick={enterFullscreen}
                                className="primary-button"
                            >
                                <Maximize size={20} />
                                <span>Enter Dream World</span>
                            </button>

                            <p className="fullscreen-hint">
                                🌌 Best experienced in fullscreen
                            </p>
                        </div>
                    </div>
                )}

                {/* ========== NICKNAME SCREEN ========== */}
                {step === 'nickname' && (
                    <div className="screen nickname-screen">
                        <button onClick={goBack} className="back-button">
                            <ChevronLeft size={20} />
                        </button>

                        <div className="screen-content">
                            <div className="icon-circle">
                                <User size={32} />
                            </div>

                            <h2 className="screen-title">What's your name?</h2>
                            <p className="screen-subtitle">I'd love to call you by your name</p>

                            <form onSubmit={handleNicknameSubmit} className="nickname-form">
                                <input
                                    type="text"
                                    value={nickname}
                                    onChange={(e) => setNickname(e.target.value)}
                                    placeholder="Enter your name..."
                                    className="text-input"
                                    autoFocus
                                    maxLength={20}
                                />
                                <button
                                    type="submit"
                                    disabled={!nickname.trim()}
                                    className="primary-button"
                                >
                                    Continue
                                </button>
                            </form>
                        </div>
                    </div>
                )}

                {/* ========== AGE SCREEN ========== */}
                {step === 'age' && (
                    <div className="screen age-screen">
                        <button onClick={goBack} className="back-button">
                            <ChevronLeft size={20} />
                        </button>

                        <div className="screen-content">
                            <h2 className="screen-title">
                                Hi {nickname}! <span className="wave">👋</span>
                            </h2>
                            <p className="screen-subtitle">Select your age group for personalized experience</p>

                            <div className="age-options">
                                {AGE_GROUPS.map((group) => (
                                    <button
                                        key={group.id}
                                        onClick={() => handleAgeSelect(group.id)}
                                        className="age-option"
                                    >
                                        <div className={`age-icon bg-gradient-to-br ${group.gradient}`}>
                                            {group.maleEmoji}
                                        </div>
                                        <div className="age-info">
                                            <span className="age-label">{group.label}</span>
                                            <span className="age-range">{group.ageRange}</span>
                                            <span className="age-desc">{group.description}</span>
                                        </div>
                                    </button>
                                ))}
                            </div>
                        </div>
                    </div>
                )}

                {/* ========== GENDER SCREEN ========== */}
                {step === 'gender' && (
                    <div className="screen gender-screen">
                        <button onClick={goBack} className="back-button">
                            <ChevronLeft size={20} />
                        </button>

                        <div className="screen-content">
                            <div className="icon-circle">
                                <Volume2 size={32} />
                            </div>

                            <h2 className="screen-title">Choose My Voice</h2>
                            <p className="screen-subtitle">Which voice would you prefer?</p>

                            <div className="gender-options">
                                <button
                                    onClick={() => handleGenderSelect('male')}
                                    className="gender-option male"
                                >
                                    <div className="gender-icon">
                                        {ageGroup === 'child' ? '👦' : ageGroup === 'senior' ? '👴' : '🧑'}
                                    </div>
                                    <span className="gender-label">Male Voice</span>
                                    <span className="gender-desc">
                                        {ageGroup === 'child' ? 'Friendly & playful' :
                                            ageGroup === 'senior' ? 'Warm & wise' : 'Calm & soothing'}
                                    </span>
                                </button>

                                <button
                                    onClick={() => handleGenderSelect('female')}
                                    className="gender-option female"
                                >
                                    <div className="gender-icon">
                                        {ageGroup === 'child' ? '👧' : ageGroup === 'senior' ? '👵' : '👩'}
                                    </div>
                                    <span className="gender-label">Female Voice</span>
                                    <span className="gender-desc">
                                        {ageGroup === 'child' ? 'Sweet & gentle' :
                                            ageGroup === 'senior' ? 'Caring & patient' : 'Soft & comforting'}
                                    </span>
                                </button>
                            </div>
                        </div>
                    </div>
                )}

                {/* ========== CHAT SCREEN ========== */}
                {step === 'chat' && (
                    <div className="screen chat-screen">
                        {/* Chat Header */}
                        <header className="chat-header">
                            <div className="header-left">
                                <AnimatedAvatar
                                    emoji={getAvatarEmoji()}
                                    isSpeaking={isSpeaking}
                                    isThinking={isLoading}
                                    size="small"
                                />
                                <div className="header-info">
                                    <h1 className="header-title">Sleep Buddy</h1>
                                    <p className="header-status">
                                        {isSpeaking ? '🔊 Speaking...' :
                                            isLoading ? '💭 Thinking...' :
                                                `Chatting with ${nickname}`}
                                    </p>
                                </div>
                            </div>

                            <div className="header-actions">
                                {isSpeaking && (
                                    <button onClick={stopSpeaking} className="stop-button">
                                        <Square size={14} fill="currentColor" />
                                        <span>Stop</span>
                                    </button>
                                )}

                                <button
                                    onClick={() => { stopSpeaking(); setIsMuted(!isMuted); }}
                                    className={`icon-button ${isMuted ? 'muted' : ''}`}
                                >
                                    {isMuted ? <VolumeX size={20} /> : <Volume2 size={20} />}
                                </button>
                            </div>
                        </header>

                        {/* Messages */}
                        <div className="messages-container">
                            <div className="messages-list">
                                {messages.map((message) => (
                                    <div
                                        key={message.id}
                                        className={`message ${message.role}`}
                                    >
                                        {message.role === 'assistant' && (
                                            <div className="message-avatar">
                                                {getAvatarEmoji()}
                                            </div>
                                        )}

                                        <div className="message-bubble">
                                            <p className="message-text">{message.content}</p>
                                            <span className="message-time">
                                                {message.timestamp.toLocaleTimeString([], {
                                                    hour: '2-digit',
                                                    minute: '2-digit'
                                                })}
                                            </span>
                                        </div>

                                        {message.role === 'user' && (
                                            <div className="message-avatar user-avatar">
                                                <User size={18} />
                                            </div>
                                        )}
                                    </div>
                                ))}

                                {/* Loading indicator */}
                                {isLoading && (
                                    <div className="message assistant">
                                        <div className="message-avatar">{getAvatarEmoji()}</div>
                                        <div className="message-bubble typing">
                                            <div className="typing-dots">
                                                <span />
                                                <span />
                                                <span />
                                            </div>
                                        </div>
                                    </div>
                                )}

                                <div ref={messagesEndRef} />
                            </div>
                        </div>

                        {/* Input Area */}
                        <div className="input-container">
                            <form onSubmit={handleSubmit} className="input-form">
                                <button
                                    type="button"
                                    onClick={toggleListening}
                                    className={`mic-button ${isListening ? 'listening' : ''}`}
                                >
                                    {isListening ? <MicOff size={22} /> : <Mic size={22} />}
                                </button>

                                <input
                                    ref={inputRef}
                                    type="text"
                                    value={inputValue}
                                    onChange={(e) => setInputValue(e.target.value)}
                                    placeholder={isListening ? 'Listening...' : 'Type your message...'}
                                    className="message-input"
                                    disabled={isLoading || isListening}
                                />

                                <button
                                    type="submit"
                                    disabled={!inputValue.trim() || isLoading}
                                    className="send-button"
                                >
                                    <Send size={20} />
                                </button>
                            </form>

                            <p className="input-hint">
                                🎤 Click mic to speak • {isMuted ? '🔇 Muted' : '🔊 Voice on'} • Press Enter to send
                            </p>
                        </div>
                    </div>
                )}
            </div>

            {/* ==================== STYLES ==================== */}
            <style jsx global>{`
                /* ===== BASE STYLES ===== */
                .sleep-buddy-wrapper {
                    position: fixed;
                    inset: 0;
                    background: #0a0f1c;
                    font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
                    color: #fff;
                    overflow: hidden;
                }
                
                .sleep-buddy-wrapper.is-entering {
                    animation: fadeIn 1s ease-out;
                }
                
                @keyframes fadeIn {
                    from { opacity: 0; }
                    to { opacity: 1; }
                }

                /* ===== HYPNOTIC STARFIELD - Flying Through Space ===== */
                .starfield-container {
                    position: absolute;
                    inset: 0;
                    overflow: hidden;
                    pointer-events: none;
                    perspective: 1000px;
                    background: radial-gradient(ellipse at center, #0d1526 0%, #0a0f1c 50%, #050810 100%);
                }
                
                /* Vortex Center - The hypnotic focal point */
                .vortex-center {
                    position: absolute;
                    top: 50%;
                    left: 50%;
                    width: 10px;
                    height: 10px;
                    background: radial-gradient(circle, rgba(125,211,200,0.8) 0%, rgba(125,211,200,0) 70%);
                    border-radius: 50%;
                    transform: translate(-50%, -50%);
                    box-shadow: 0 0 60px 30px rgba(125,211,200,0.3),
                                0 0 120px 60px rgba(157,140,204,0.2);
                    animation: vortexPulse 4s ease-in-out infinite;
                }
                
                @keyframes vortexPulse {
                    0%, 100% { 
                        transform: translate(-50%, -50%) scale(1);
                        opacity: 0.8;
                    }
                    50% { 
                        transform: translate(-50%, -50%) scale(1.5);
                        opacity: 1;
                    }
                }
                
                /* Vortex Rings - Expanding hypnotic circles */
                .vortex-ring {
                    position: absolute;
                    top: 50%;
                    left: 50%;
                    border: 1px solid rgba(125,211,200,0.2);
                    border-radius: 50%;
                    transform: translate(-50%, -50%);
                    animation: vortexExpand 8s linear infinite;
                }
                
                .vortex-ring-1 {
                    animation-delay: 0s;
                }
                .vortex-ring-2 {
                    animation-delay: 2.67s;
                }
                .vortex-ring-3 {
                    animation-delay: 5.33s;
                }
                
                @keyframes vortexExpand {
                    0% {
                        width: 0;
                        height: 0;
                        opacity: 0.6;
                        border-color: rgba(125,211,200,0.4);
                    }
                    100% {
                        width: 200vmax;
                        height: 200vmax;
                        opacity: 0;
                        border-color: rgba(157,140,204,0.1);
                    }
                }
                
                /* Flying Stars Layers */
                .flying-stars-layer {
                    position: absolute;
                    top: 50%;
                    left: 50%;
                    width: 0;
                    height: 0;
                }
                
                /* Individual Flying Stars */
                .flying-star {
                    position: absolute;
                    background: #fff;
                    border-radius: 50%;
                    transform-origin: center;
                    animation: flyFromCenter linear infinite;
                    animation-delay: var(--delay);
                }
                
                .flying-star::after {
                    content: '';
                    position: absolute;
                    width: 100%;
                    height: 2px;
                    background: linear-gradient(90deg, rgba(255,255,255,0.8), transparent);
                    top: 50%;
                    right: 100%;
                    transform: translateY(-50%);
                }
                
                .flying-star-fast {
                    width: 4px;
                    height: 4px;
                    animation-duration: 3s;
                    box-shadow: 0 0 6px 2px rgba(255,255,255,0.6);
                }
                .flying-star-fast::after {
                    width: 30px;
                }
                
                .flying-star-medium {
                    width: 3px;
                    height: 3px;
                    animation-duration: 5s;
                    box-shadow: 0 0 4px 1px rgba(255,255,255,0.4);
                }
                .flying-star-medium::after {
                    width: 20px;
                }
                
                .flying-star-slow {
                    width: 2px;
                    height: 2px;
                    animation-duration: 8s;
                    box-shadow: 0 0 3px 1px rgba(255,255,255,0.3);
                }
                .flying-star-slow::after {
                    width: 12px;
                }
                
                @keyframes flyFromCenter {
                    0% {
                        transform: rotate(var(--angle)) translateX(0) scale(0);
                        opacity: 0;
                    }
                    10% {
                        opacity: 1;
                        transform: rotate(var(--angle)) translateX(50px) scale(0.5);
                    }
                    100% {
                        transform: rotate(var(--angle)) translateX(150vmax) scale(1.5);
                        opacity: 0;
                    }
                }
                
                /* Hypnotic Spiral Overlay */
                .hypnotic-spiral {
                    position: absolute;
                    top: 50%;
                    left: 50%;
                    width: 200vmax;
                    height: 200vmax;
                    transform: translate(-50%, -50%);
                    background: conic-gradient(
                        from 0deg,
                        transparent 0deg,
                        rgba(125,211,200,0.02) 30deg,
                        transparent 60deg,
                        rgba(157,140,204,0.02) 90deg,
                        transparent 120deg,
                        rgba(125,211,200,0.02) 150deg,
                        transparent 180deg,
                        rgba(157,140,204,0.02) 210deg,
                        transparent 240deg,
                        rgba(125,211,200,0.02) 270deg,
                        transparent 300deg,
                        rgba(157,140,204,0.02) 330deg,
                        transparent 360deg
                    );
                    animation: spiralRotate 60s linear infinite;
                    opacity: 0.5;
                }
                
                @keyframes spiralRotate {
                    from { transform: translate(-50%, -50%) rotate(0deg); }
                    to { transform: translate(-50%, -50%) rotate(360deg); }
                }
                
                /* Nebula gradients - Dreamy clouds */
                .nebula {
                    position: absolute;
                    border-radius: 50%;
                    filter: blur(100px);
                    opacity: 0.2;
                    animation: nebulaDrift 20s ease-in-out infinite;
                }
                
                .nebula-1 {
                    width: 600px;
                    height: 600px;
                    background: radial-gradient(circle, rgba(125,211,200,0.5) 0%, transparent 70%);
                    top: -200px;
                    right: -100px;
                    animation-delay: 0s;
                }
                
                .nebula-2 {
                    width: 700px;
                    height: 700px;
                    background: radial-gradient(circle, rgba(157,140,204,0.5) 0%, transparent 70%);
                    bottom: -300px;
                    left: -200px;
                    animation-delay: 7s;
                }
                
                .nebula-3 {
                    width: 500px;
                    height: 500px;
                    background: radial-gradient(circle, rgba(107,91,149,0.4) 0%, transparent 70%);
                    top: 30%;
                    left: 60%;
                    animation-delay: 14s;
                }
                
                @keyframes nebulaDrift {
                    0%, 100% { 
                        opacity: 0.15; 
                        transform: scale(1) translate(0, 0);
                    }
                    25% {
                        opacity: 0.25;
                        transform: scale(1.1) translate(20px, -20px);
                    }
                    50% { 
                        opacity: 0.2; 
                        transform: scale(1.05) translate(-10px, 10px);
                    }
                    75% {
                        opacity: 0.25;
                        transform: scale(1.15) translate(-20px, -10px);
                    }
                }
                
                /* Dream Particles - Floating dust */
                .dream-particles {
                    position: absolute;
                    inset: 0;
                }
                
                .dream-particle {
                    position: absolute;
                    width: 6px;
                    height: 6px;
                    background: radial-gradient(circle, rgba(255,255,255,0.8) 0%, rgba(125,211,200,0.3) 50%, transparent 70%);
                    border-radius: 50%;
                    animation: dreamFloat 12s ease-in-out infinite;
                }
                
                @keyframes dreamFloat {
                    0%, 100% {
                        transform: translateY(0) translateX(0) scale(0.5);
                        opacity: 0.3;
                    }
                    25% {
                        transform: translateY(-30px) translateX(20px) scale(1);
                        opacity: 0.8;
                    }
                    50% {
                        transform: translateY(-10px) translateX(-15px) scale(0.7);
                        opacity: 0.5;
                    }
                    75% {
                        transform: translateY(-40px) translateX(10px) scale(0.9);
                        opacity: 0.7;
                    }
                }

                /* ===== EXIT BUTTON ===== */
                .exit-button {
                    position: fixed;
                    top: 24px;
                    right: 24px;
                    z-index: 1000;
                    width: 44px;
                    height: 44px;
                    background: rgba(255,255,255,0.05);
                    backdrop-filter: blur(20px);
                    border: 1px solid rgba(255,255,255,0.1);
                    border-radius: 12px;
                    color: rgba(255,255,255,0.6);
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    cursor: pointer;
                    transition: all 0.3s ease;
                }
                
                .exit-button:hover {
                    background: rgba(239,68,68,0.2);
                    border-color: rgba(239,68,68,0.3);
                    color: #ef4444;
                }

                /* ===== CONTENT ===== */
                .sleep-buddy-content {
                    position: relative;
                    z-index: 10;
                    height: 100%;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                }
                
                .screen {
                    width: 100%;
                    height: 100%;
                    display: flex;
                    flex-direction: column;
                    align-items: center;
                    justify-content: center;
                    padding: 24px;
                    animation: screenFadeIn 0.6s ease-out;
                }
                
                @keyframes screenFadeIn {
                    from { opacity: 0; transform: translateY(20px); }
                    to { opacity: 1; transform: translateY(0); }
                }

                /* ===== WELCOME SCREEN ===== */
                .welcome-content {
                    text-align: center;
                    max-width: 480px;
                }
                
                .moon-container {
                    position: relative;
                    width: 140px;
                    height: 140px;
                    margin: 0 auto 40px;
                    animation: moonFloat 4s ease-in-out infinite;
                }
                
                @keyframes moonFloat {
                    0%, 100% { transform: translateY(0); }
                    50% { transform: translateY(-10px); }
                }
                
                .moon-glow {
                    position: absolute;
                    inset: -20px;
                    background: radial-gradient(circle, rgba(125,211,200,0.4) 0%, transparent 70%);
                    border-radius: 50%;
                    animation: moonGlow 3s ease-in-out infinite;
                }
                
                @keyframes moonGlow {
                    0%, 100% { opacity: 0.5; transform: scale(1); }
                    50% { opacity: 1; transform: scale(1.1); }
                }
                
                .moon {
                    position: absolute;
                    inset: 0;
                    background: linear-gradient(135deg, #7dd3c8 0%, #9d8ccc 50%, #6b5b95 100%);
                    border-radius: 50%;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    color: #fff;
                    box-shadow: 0 0 60px rgba(125,211,200,0.3);
                }
                
                .moon-sparkle {
                    position: absolute;
                    font-size: 14px;
                    color: #fff;
                    animation: sparkle 2s ease-in-out infinite;
                }
                
                .sparkle-1 { top: 5px; right: -5px; animation-delay: 0s; }
                .sparkle-2 { top: 40%; left: -15px; animation-delay: 0.5s; }
                .sparkle-3 { bottom: 10px; right: 0; animation-delay: 1s; }
                
                @keyframes sparkle {
                    0%, 100% { opacity: 0.5; transform: scale(1); }
                    50% { opacity: 1; transform: scale(1.3); }
                }
                
                .welcome-title {
                    font-family: 'Playfair Display', serif;
                    font-size: 56px;
                    font-weight: 400;
                    letter-spacing: -0.02em;
                    margin-bottom: 16px;
                }
                
                .text-gradient {
                    background: linear-gradient(135deg, #7dd3c8 0%, #9d8ccc 100%);
                    -webkit-background-clip: text;
                    -webkit-text-fill-color: transparent;
                    background-clip: text;
                }
                
                .welcome-subtitle {
                    font-size: 18px;
                    color: #a0a8c0;
                    font-weight: 300;
                    margin-bottom: 12px;
                }
                
                .welcome-features {
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    gap: 12px;
                    font-size: 14px;
                    color: #5a6275;
                    margin-bottom: 40px;
                }
                
                .primary-button {
                    display: inline-flex;
                    align-items: center;
                    justify-content: center;
                    gap: 10px;
                    padding: 16px 32px;
                    background: linear-gradient(135deg, #7dd3c8 0%, #9d8ccc 100%);
                    border: none;
                    border-radius: 16px;
                    color: #0a0f1c;
                    font-size: 16px;
                    font-weight: 600;
                    cursor: pointer;
                    transition: all 0.3s ease;
                    box-shadow: 0 4px 20px rgba(125,211,200,0.3);
                }
                
                .primary-button:hover {
                    transform: translateY(-2px);
                    box-shadow: 0 8px 30px rgba(125,211,200,0.4);
                }
                
                .primary-button:disabled {
                    opacity: 0.4;
                    cursor: not-allowed;
                    transform: none;
                }

                /* ===== BACK BUTTON ===== */
                .back-button {
                    position: fixed;
                    top: 24px;
                    left: 24px;
                    z-index: 100;
                    width: 44px;
                    height: 44px;
                    background: rgba(255,255,255,0.05);
                    backdrop-filter: blur(20px);
                    border: 1px solid rgba(255,255,255,0.1);
                    border-radius: 12px;
                    color: rgba(255,255,255,0.6);
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    cursor: pointer;
                    transition: all 0.3s ease;
                }
                
                .back-button:hover {
                    background: rgba(255,255,255,0.1);
                    color: #fff;
                }

                /* ===== SCREEN CONTENT ===== */
                .screen-content {
                    text-align: center;
                    max-width: 500px;
                    width: 100%;
                }
                
                .icon-circle {
                    width: 80px;
                    height: 80px;
                    margin: 0 auto 24px;
                    background: rgba(125,211,200,0.1);
                    border: 1px solid rgba(125,211,200,0.2);
                    border-radius: 50%;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    color: #7dd3c8;
                }
                
                .screen-title {
                    font-family: 'Playfair Display', serif;
                    font-size: 36px;
                    font-weight: 400;
                    margin-bottom: 12px;
                }
                
                .screen-subtitle {
                    font-size: 16px;
                    color: #a0a8c0;
                    font-weight: 300;
                    margin-bottom: 32px;
                }
                
                .wave {
                    display: inline-block;
                    animation: wave 1s ease-in-out infinite;
                    transform-origin: 70% 70%;
                }
                
                @keyframes wave {
                    0%, 100% { transform: rotate(0deg); }
                    25% { transform: rotate(20deg); }
                    75% { transform: rotate(-10deg); }
                }

                /* ===== TEXT INPUT ===== */
                .text-input {
                    width: 100%;
                    padding: 18px 24px;
                    background: rgba(255,255,255,0.05);
                    border: 1px solid rgba(255,255,255,0.1);
                    border-radius: 16px;
                    color: #fff;
                    font-size: 18px;
                    font-weight: 300;
                    text-align: center;
                    outline: none;
                    transition: all 0.3s ease;
                    margin-bottom: 20px;
                }
                
                .text-input::placeholder {
                    color: #5a6275;
                }
                
                .text-input:focus {
                    border-color: rgba(125,211,200,0.5);
                    background: rgba(255,255,255,0.08);
                    box-shadow: 0 0 0 4px rgba(125,211,200,0.1);
                }

                /* ===== AGE OPTIONS ===== */
                .age-options {
                    display: flex;
                    flex-direction: column;
                    gap: 12px;
                }
                
                .age-option {
                    display: flex;
                    align-items: center;
                    gap: 16px;
                    width: 100%;
                    padding: 20px;
                    background: rgba(255,255,255,0.03);
                    border: 1px solid rgba(255,255,255,0.08);
                    border-radius: 16px;
                    cursor: pointer;
                    transition: all 0.3s ease;
                    text-align: left;
                }
                
                .age-option:hover {
                    background: rgba(255,255,255,0.06);
                    border-color: rgba(125,211,200,0.3);
                    transform: translateX(4px);
                }
                
                .age-icon {
                    width: 56px;
                    height: 56px;
                    border-radius: 16px;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    font-size: 28px;
                    flex-shrink: 0;
                }
                
                .age-info {
                    display: flex;
                    flex-direction: column;
                    gap: 2px;
                }
                
                .age-label {
                    font-size: 18px;
                    font-weight: 500;
                    color: #fff;
                }
                
                .age-range {
                    font-size: 13px;
                    color: #5a6275;
                    font-family: 'JetBrains Mono', monospace;
                }
                
                .age-desc {
                    font-size: 14px;
                    color: #a0a8c0;
                    font-weight: 300;
                }

                /* ===== GENDER OPTIONS ===== */
                .gender-options {
                    display: grid;
                    grid-template-columns: 1fr 1fr;
                    gap: 16px;
                    margin-top: 16px;
                }
                
                .gender-option {
                    display: flex;
                    flex-direction: column;
                    align-items: center;
                    gap: 12px;
                    padding: 32px 24px;
                    background: rgba(255,255,255,0.03);
                    border: 1px solid rgba(255,255,255,0.08);
                    border-radius: 20px;
                    cursor: pointer;
                    transition: all 0.3s ease;
                }
                
                .gender-option.male:hover {
                    border-color: rgba(59,130,246,0.5);
                    background: rgba(59,130,246,0.05);
                }
                
                .gender-option.female:hover {
                    border-color: rgba(236,72,153,0.5);
                    background: rgba(236,72,153,0.05);
                }
                
                .gender-icon {
                    width: 80px;
                    height: 80px;
                    border-radius: 50%;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    font-size: 40px;
                    transition: transform 0.3s ease;
                }
                
                .gender-option.male .gender-icon {
                    background: linear-gradient(135deg, #3b82f6 0%, #6366f1 100%);
                    box-shadow: 0 8px 30px rgba(59,130,246,0.3);
                }
                
                .gender-option.female .gender-icon {
                    background: linear-gradient(135deg, #ec4899 0%, #a855f7 100%);
                    box-shadow: 0 8px 30px rgba(236,72,153,0.3);
                }
                
                .gender-option:hover .gender-icon {
                    transform: scale(1.1);
                }
                
                .gender-label {
                    font-size: 18px;
                    font-weight: 500;
                    color: #fff;
                }
                
                .gender-desc {
                    font-size: 13px;
                    color: #a0a8c0;
                    font-weight: 300;
                }

                /* ===== CHAT SCREEN ===== */
                .chat-screen {
                    padding: 0;
                    justify-content: flex-start;
                }
                
                .chat-header {
                    display: flex;
                    align-items: center;
                    justify-content: space-between;
                    padding: 16px 24px;
                    background: rgba(10,15,28,0.8);
                    backdrop-filter: blur(20px);
                    border-bottom: 1px solid rgba(255,255,255,0.05);
                    flex-shrink: 0;
                }
                
                .header-left {
                    display: flex;
                    align-items: center;
                    gap: 12px;
                }
                
                .header-info {
                    display: flex;
                    flex-direction: column;
                }
                
                .header-title {
                    font-family: 'Playfair Display', serif;
                    font-size: 20px;
                    font-weight: 400;
                }
                
                .header-status {
                    font-size: 13px;
                    color: #7a8299;
                    font-weight: 300;
                }
                
                .header-actions {
                    display: flex;
                    align-items: center;
                    gap: 8px;
                }
                
                .stop-button {
                    display: flex;
                    align-items: center;
                    gap: 6px;
                    padding: 8px 14px;
                    background: rgba(239,68,68,0.15);
                    border: 1px solid rgba(239,68,68,0.3);
                    border-radius: 10px;
                    color: #ef4444;
                    font-size: 13px;
                    font-weight: 500;
                    cursor: pointer;
                    transition: all 0.2s ease;
                }
                
                .stop-button:hover {
                    background: rgba(239,68,68,0.25);
                }
                
                .icon-button {
                    width: 40px;
                    height: 40px;
                    background: rgba(255,255,255,0.05);
                    border: 1px solid rgba(255,255,255,0.1);
                    border-radius: 10px;
                    color: #7dd3c8;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    cursor: pointer;
                    transition: all 0.2s ease;
                }
                
                .icon-button:hover {
                    background: rgba(255,255,255,0.1);
                }
                
                .icon-button.muted {
                    background: rgba(239,68,68,0.15);
                    border-color: rgba(239,68,68,0.3);
                    color: #ef4444;
                }

                /* ===== AVATAR ===== */
                .avatar-container {
                    position: relative;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                }
                
                .avatar-circle {
                    position: relative;
                    background: linear-gradient(135deg, #7dd3c8 0%, #9d8ccc 100%);
                    border-radius: 16px;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    z-index: 2;
                    transition: transform 0.3s ease;
                }
                
                .avatar-container.is-speaking .avatar-circle {
                    animation: speakPulse 0.5s ease-in-out infinite;
                }
                
                @keyframes speakPulse {
                    0%, 100% { transform: scale(1); }
                    50% { transform: scale(1.05); }
                }
                
                .avatar-glow {
                    position: absolute;
                    inset: -8px;
                    background: inherit;
                    border-radius: inherit;
                    filter: blur(15px);
                    opacity: 0;
                    transition: opacity 0.3s ease;
                }
                
                .avatar-container.is-speaking .avatar-glow {
                    opacity: 0.5;
                    animation: glowPulse 1s ease-in-out infinite;
                }
                
                @keyframes glowPulse {
                    0%, 100% { opacity: 0.3; }
                    50% { opacity: 0.6; }
                }
                
                .sound-wave {
                    position: absolute;
                    border: 2px solid rgba(125,211,200,0.4);
                    border-radius: 50%;
                    animation: soundWave 1.5s ease-out infinite;
                }
                
                .sound-wave-1 { width: 70px; height: 70px; animation-delay: 0s; }
                .sound-wave-2 { width: 90px; height: 90px; animation-delay: 0.3s; }
                .sound-wave-3 { width: 110px; height: 110px; animation-delay: 0.6s; }
                
                @keyframes soundWave {
                    0% { transform: scale(0.8); opacity: 0.8; }
                    100% { transform: scale(1.3); opacity: 0; }
                }

                /* ===== MESSAGES ===== */
                .messages-container {
                    flex: 1;
                    overflow-y: auto;
                    padding: 24px;
                }
                
                .messages-list {
                    max-width: 800px;
                    margin: 0 auto;
                    display: flex;
                    flex-direction: column;
                    gap: 16px;
                }
                
                .message {
                    display: flex;
                    align-items: flex-start;
                    gap: 12px;
                    animation: messageIn 0.3s ease-out;
                }
                
                @keyframes messageIn {
                    from { opacity: 0; transform: translateY(10px); }
                    to { opacity: 1; transform: translateY(0); }
                }
                
                .message.user {
                    flex-direction: row-reverse;
                }
                
                .message-avatar {
                    width: 44px;
                    height: 44px;
                    border-radius: 14px;
                    background: linear-gradient(135deg, #7dd3c8 0%, #9d8ccc 100%);
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    font-size: 20px;
                    flex-shrink: 0;
                }
                
                .message-avatar.user-avatar {
                    background: rgba(255,255,255,0.1);
                    color: #a0a8c0;
                }
                
                .message-bubble {
                    max-width: 70%;
                    padding: 14px 18px;
                    border-radius: 18px;
                }
                
                .message.assistant .message-bubble {
                    background: rgba(255,255,255,0.05);
                    border: 1px solid rgba(255,255,255,0.08);
                    border-top-left-radius: 4px;
                }
                
                .message.user .message-bubble {
                    background: linear-gradient(135deg, #7dd3c8 0%, #9d8ccc 100%);
                    border-top-right-radius: 4px;
                }
                
                .message-text {
                    font-size: 15px;
                    line-height: 1.6;
                    font-weight: 300;
                    white-space: pre-wrap;
                }
                
                .message.user .message-text {
                    color: #0a0f1c;
                }
                
                .message-time {
                    display: block;
                    font-size: 11px;
                    margin-top: 8px;
                    opacity: 0.5;
                }
                
                /* Typing indicator */
                .message-bubble.typing {
                    padding: 18px 24px;
                }
                
                .typing-dots {
                    display: flex;
                    gap: 6px;
                }
                
                .typing-dots span {
                    width: 8px;
                    height: 8px;
                    background: #7dd3c8;
                    border-radius: 50%;
                    animation: typingBounce 1.4s ease-in-out infinite;
                }
                
                .typing-dots span:nth-child(2) { animation-delay: 0.15s; }
                .typing-dots span:nth-child(3) { animation-delay: 0.3s; }
                
                @keyframes typingBounce {
                    0%, 60%, 100% { transform: translateY(0); }
                    30% { transform: translateY(-8px); }
                }

                /* ===== INPUT AREA ===== */
                .input-container {
                    padding: 16px 24px 24px;
                    background: rgba(10,15,28,0.8);
                    backdrop-filter: blur(20px);
                    border-top: 1px solid rgba(255,255,255,0.05);
                }
                
                .input-form {
                    max-width: 800px;
                    margin: 0 auto;
                    display: flex;
                    align-items: center;
                    gap: 12px;
                }
                
                .mic-button {
                    width: 52px;
                    height: 52px;
                    background: rgba(255,255,255,0.05);
                    border: 1px solid rgba(255,255,255,0.1);
                    border-radius: 16px;
                    color: #a0a8c0;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    cursor: pointer;
                    transition: all 0.3s ease;
                    flex-shrink: 0;
                }
                
                .mic-button:hover {
                    background: rgba(255,255,255,0.1);
                    color: #fff;
                }
                
                .mic-button.listening {
                    background: #ef4444;
                    border-color: #ef4444;
                    color: #fff;
                    animation: micPulse 1s ease-in-out infinite;
                }
                
                @keyframes micPulse {
                    0%, 100% { box-shadow: 0 0 0 0 rgba(239,68,68,0.4); }
                    50% { box-shadow: 0 0 0 12px rgba(239,68,68,0); }
                }
                
                .message-input {
                    flex: 1;
                    padding: 16px 20px;
                    background: rgba(255,255,255,0.05);
                    border: 1px solid rgba(255,255,255,0.1);
                    border-radius: 16px;
                    color: #fff;
                    font-size: 16px;
                    font-weight: 300;
                    outline: none;
                    transition: all 0.3s ease;
                }
                
                .message-input::placeholder {
                    color: #5a6275;
                }
                
                .message-input:focus {
                    border-color: rgba(125,211,200,0.5);
                    background: rgba(255,255,255,0.08);
                }
                
                .send-button {
                    width: 52px;
                    height: 52px;
                    background: linear-gradient(135deg, #7dd3c8 0%, #9d8ccc 100%);
                    border: none;
                    border-radius: 16px;
                    color: #0a0f1c;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    cursor: pointer;
                    transition: all 0.3s ease;
                    flex-shrink: 0;
                }
                
                .send-button:hover {
                    transform: scale(1.05);
                    box-shadow: 0 4px 20px rgba(125,211,200,0.4);
                }
                
                .send-button:disabled {
                    opacity: 0.4;
                    cursor: not-allowed;
                    transform: none;
                }
                
                .input-hint {
                    text-align: center;
                    font-size: 12px;
                    color: #5a6275;
                    margin-top: 12px;
                }

                /* ===== MOBILE RESPONSIVE ===== */
                @media (max-width: 640px) {
                    .welcome-title {
                        font-size: 40px;
                    }
                    
                    .screen-title {
                        font-size: 28px;
                    }
                    
                    .gender-options {
                        grid-template-columns: 1fr;
                    }
                    
                    .message-bubble {
                        max-width: 85%;
                    }
                }
            `}</style>
        </div>
    );
}
