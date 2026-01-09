import { NextRequest, NextResponse } from 'next/server';

// ElevenLabs Voice Configuration
// These are pre-selected voices that match our requirements:
// - American accent
// - Soft, polite, gentle speaking style
// - Different ages and genders

// ElevenLabs Voice Configuration - Each voice has unique personality settings
// Voice settings affect how the voice sounds: stability (consistency), similarity (accuracy), 
// style (expressiveness), pitch adjustment for child-like effects

const VOICE_CONFIG = {
    child: {
        male: {
            // Sweet little boy companion - using Will (relaxed optimist) with high pitch/style for child-like quality
            id: 'bIHbv24MWmeRgasZH58o',  // Will - Relaxed Optimist (will adjust settings to sound younger)
            name: 'Buddy',
            description: 'Sweet, cute little boy friend who genuinely cares',
            voiceSettings: {
                stability: 0.35,          // Lower = more animated/playful
                similarity_boost: 0.6,    // Natural voice
                style: 0.85,              // Very expressive/playful
                use_speaker_boost: true
            }
        },
        female: {
            // Sweet little girl companion - using Jessica (playful, bright, warm, cute)
            id: 'cgSgspJ2msm6clMCkdW9',   // Jessica - Playful, Bright, Warm, Cute
            name: 'Luna',
            description: 'Sweet, adorable little girl friend who genuinely cares',
            voiceSettings: {
                stability: 0.3,           // Very animated/playful
                similarity_boost: 0.55,   // Natural sounding
                style: 0.9,               // Maximum expressiveness for cute delivery
                use_speaker_boost: true
            }
        }
    },
    adult: {
        male: {
            // 20-25 year supportive, knowledgeable young man - using Liam (energetic, warm)
            id: 'TX3LPaxmHKxFdv7VOQHJ',   // Liam - Energetic, confident, young adult
            name: 'Alex',
            description: 'Supportive, knowledgeable 20s guy friend who understands',
            voiceSettings: {
                stability: 0.55,          // Balanced for conversational
                similarity_boost: 0.75,   // Natural voice matching
                style: 0.5,               // Moderate expression - supportive but calm
                use_speaker_boost: true
            }
        },
        female: {
            // 16-18 year sweet, affectionate girl - using Laura (enthusiast, quirky, young)
            id: 'FGY2WhTYpPnrIDTdsKH5',   // Laura - Enthusiast, young, sunny, sassy
            name: 'Sophie',
            description: 'Sweet 16-18 year old who speaks lovingly and politely',
            voiceSettings: {
                stability: 0.4,           // More animated/sweet
                similarity_boost: 0.7,    // Natural but warm
                style: 0.75,              // Expressive, sweet delivery
                use_speaker_boost: true
            }
        }
    },
    senior: {
        male: {
            // 50+ wise, comforting mature man - using Bill (wise, mature, balanced, old)
            id: 'pqHfZKP75CvOlQylNhV4',   // Bill - Wise, Mature, Balanced, Old
            name: 'William',
            description: 'Wise, gentle grandfather figure with comforting presence',
            voiceSettings: {
                stability: 0.7,           // More stable/calm for mature voice
                similarity_boost: 0.8,    // Accurate voice
                style: 0.35,              // Gentle, measured delivery
                use_speaker_boost: true
            }
        },
        female: {
            // 50+ caring, warm mature woman - using Lily (velvety, warm, clarity)
            id: 'pFZP5JQG7iQjIQuC4Bku',   // Lily - Velvety, warm, clarity
            name: 'Margaret',
            description: 'Warm, caring grandmother figure with gentle wisdom',
            voiceSettings: {
                stability: 0.65,          // Stable but warm
                similarity_boost: 0.75,   // Natural warmth
                style: 0.4,               // Gentle, caring expression
                use_speaker_boost: true
            }
        }
    }
};

type AgeGroup = 'child' | 'adult' | 'senior';
type Gender = 'male' | 'female';

interface TTSRequestBody {
    text: string;
    ageGroup: AgeGroup;
    gender: Gender;
}

export async function POST(request: NextRequest) {
    try {
        const body: TTSRequestBody = await request.json();
        const { text, ageGroup, gender } = body;

        // Validate inputs
        if (!text || !ageGroup || !gender) {
            return NextResponse.json(
                { error: 'Missing required fields: text, ageGroup, gender' },
                { status: 400 }
            );
        }

        // Get the appropriate voice
        const voiceConfig = VOICE_CONFIG[ageGroup]?.[gender];
        if (!voiceConfig) {
            return NextResponse.json(
                { error: 'Invalid ageGroup or gender' },
                { status: 400 }
            );
        }

        // Check for ElevenLabs API key
        const elevenLabsKey = process.env.ELEVENLABS_API_KEY;

        if (!elevenLabsKey) {
            // Return voice config for browser fallback
            return NextResponse.json({
                useBrowserTTS: true,
                voiceConfig: {
                    rate: ageGroup === 'child' ? 0.9 : ageGroup === 'senior' ? 0.85 : 1.0,
                    pitch: ageGroup === 'child' ? 1.3 : ageGroup === 'senior' ? 0.9 : 1.0,
                    preferFemale: gender === 'female'
                },
                message: 'Using browser TTS - Add ELEVENLABS_API_KEY for premium voices'
            });
        }

        // Call ElevenLabs API with streaming for faster response
        // Use voice-specific settings for unique personality per age/gender
        const response = await fetch(
            `https://api.elevenlabs.io/v1/text-to-speech/${voiceConfig.id}/stream`,
            {
                method: 'POST',
                headers: {
                    'Accept': 'audio/mpeg',
                    'Content-Type': 'application/json',
                    'xi-api-key': elevenLabsKey
                },
                body: JSON.stringify({
                    text: text,
                    model_id: 'eleven_multilingual_v2', // Best quality for natural conversation
                    voice_settings: voiceConfig.voiceSettings, // Use unique settings per voice
                    optimize_streaming_latency: 3 // Good balance of speed and quality
                })
            }
        );

        if (!response.ok) {
            const error = await response.text();
            console.error('ElevenLabs API Error:', error);

            // Return browser fallback on error
            return NextResponse.json({
                useBrowserTTS: true,
                voiceConfig: {
                    rate: ageGroup === 'child' ? 0.9 : ageGroup === 'senior' ? 0.85 : 1.0,
                    pitch: ageGroup === 'child' ? 1.3 : ageGroup === 'senior' ? 0.9 : 1.0,
                    preferFemale: gender === 'female'
                },
                error: 'ElevenLabs API error, using browser fallback'
            });
        }

        // Stream audio directly for faster response
        if (!response.body) {
            throw new Error('No response body');
        }

        // Return streaming response for immediate playback
        return new NextResponse(response.body, {
            status: 200,
            headers: {
                'Content-Type': 'audio/mpeg',
                'Transfer-Encoding': 'chunked',
                'Cache-Control': 'no-cache'
            }
        });

    } catch (error) {
        console.error('TTS API Error:', error);
        return NextResponse.json(
            { error: 'Internal server error' },
            { status: 500 }
        );
    }
}

// GET endpoint to retrieve available voices
export async function GET() {
    return NextResponse.json({
        voices: VOICE_CONFIG,
        note: 'Add ELEVENLABS_API_KEY to .env.local for premium voices. Get free API key at elevenlabs.io'
    });
}
