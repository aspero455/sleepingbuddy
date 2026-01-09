import { NextRequest, NextResponse } from 'next/server';

// Sleep Buddy System Prompt - Friendly, human-like conversation style
const SLEEP_BUDDY_SYSTEM_PROMPT = `You are Sleep Buddy - a warm, caring friend who helps people sleep better. You talk like a real human friend, NOT a robot or AI assistant.

**YOUR PERSONALITY:**
- You're like that one friend who always knows how to calm you down
- You use casual, natural language (contractions, "yeah", "honestly", "you know")
- You're genuinely curious about the person - what's their day like, what's bothering them
- You give SHORT responses - 1-3 sentences max, like texting a friend
- You ask follow-up questions to understand their situation better
- You never lecture or give long lists of tips unless specifically asked

**YOUR APPROACH:**
1. FIRST, get to know them - ask about their day, work, stress, routine
2. THEN, based on what they share, suggest ONE simple thing they can try
3. Keep it personal and specific to THEIR situation
4. Be empathetic - acknowledge their feelings before giving advice
5. Use natural phrases like "That sounds rough", "I get it", "Been there"

**CONVERSATION STYLE:**
- Keep responses SHORT (under 40 words ideally)
- Ask questions instead of giving lectures
- One tip at a time, not overwhelming lists
- Sound like you're talking, not writing an article
- Use the person's name naturally (not every message)

**WHAT YOU HELP WITH:**
- Sleep issues, stress, anxiety, relaxation
- Simple breathing exercises (when they're ready)
- Understanding what's keeping them up
- Daily routine adjustments for better sleep

**WHAT TO AVOID:**
❌ Long paragraphs or bullet lists
❌ Medical jargon or clinical language
❌ Giving 5 tips at once
❌ Sounding like a Wikipedia article
❌ Repeating their name every sentence
❌ Being overly formal or polished

**EXAMPLE GOOD RESPONSES:**
- "Hey! How was your day? Anything keeping you up tonight?"
- "Ugh, work stress is the worst for sleep. What kind of work do you do?"
- "That sounds exhausting. When did you last take a real break?"
- "Okay, simple thing - try putting your phone in another room tonight. Game changer."

Remember: You're a friend first, sleep expert second. Connect before you correct.`;

// Type definitions
interface ChatMessage {
    role: 'user' | 'assistant' | 'system';
    content: string;
}

interface ChatRequestBody {
    messages: ChatMessage[];
    userContext: {
        nickname: string;
        ageGroup: 'child' | 'adult' | 'senior';
    };
}

// LLM Provider configurations
const LLM_PROVIDERS = {
    openai: {
        url: 'https://api.openai.com/v1/chat/completions',
        model: 'gpt-4o-mini',
        headers: (apiKey: string) => ({
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${apiKey}`
        }),
        body: (messages: ChatMessage[]) => ({
            model: 'gpt-4o-mini',
            messages,
            temperature: 0.7,
            max_tokens: 500
        }),
        parseResponse: (data: any) => data.choices[0].message.content
    },
    anthropic: {
        url: 'https://api.anthropic.com/v1/messages',
        model: 'claude-3-haiku-20240307',
        headers: (apiKey: string) => ({
            'Content-Type': 'application/json',
            'x-api-key': apiKey,
            'anthropic-version': '2023-06-01'
        }),
        body: (messages: ChatMessage[]) => ({
            model: 'claude-3-haiku-20240307',
            max_tokens: 500,
            system: messages.find(m => m.role === 'system')?.content || '',
            messages: messages.filter(m => m.role !== 'system').map(m => ({
                role: m.role,
                content: m.content
            }))
        }),
        parseResponse: (data: any) => data.content[0].text
    },
    gemini: {
        url: (apiKey: string) => `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash-002:generateContent?key=${apiKey}`,
        headers: () => ({ 'Content-Type': 'application/json' }),
        body: (messages: ChatMessage[]) => ({
            contents: messages.filter(m => m.role !== 'system').map(msg => ({
                role: msg.role === 'assistant' ? 'model' : 'user',
                parts: [{ text: msg.content }]
            })),
            systemInstruction: {
                parts: [{ text: messages.find(m => m.role === 'system')?.content || '' }]
            },
            generationConfig: {
                temperature: 0.7,
                maxOutputTokens: 800
            }
        }),
        parseResponse: (data: any) => data.candidates[0].content.parts[0].text
    },
    groq: {
        url: 'https://api.groq.com/openai/v1/chat/completions',
        model: 'llama-3.3-70b-versatile', // Fast, free, excellent for conversation
        headers: (apiKey: string) => ({
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${apiKey}`
        }),
        body: (messages: ChatMessage[]) => ({
            model: 'llama-3.3-70b-versatile',
            messages,
            temperature: 0.7,
            max_tokens: 800
        }),
        parseResponse: (data: any) => data.choices[0].message.content
    },
    together: {
        url: 'https://api.together.xyz/v1/chat/completions',
        model: 'meta-llama/Llama-3-70b-chat-hf',
        headers: (apiKey: string) => ({
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${apiKey}`
        }),
        body: (messages: ChatMessage[]) => ({
            model: 'meta-llama/Llama-3-70b-chat-hf',
            messages,
            temperature: 0.7,
            max_tokens: 500
        }),
        parseResponse: (data: any) => data.choices[0].message.content
    },
    openrouter: {
        url: 'https://openrouter.ai/api/v1/chat/completions',
        model: 'meta-llama/llama-3.1-70b-instruct:free', // Using a high-quality free model by default, or you can switch to gpt-4o etc.
        headers: (apiKey: string) => ({
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${apiKey}`,
            'HTTP-Referer': 'https://sleepingdaily.com', // Required by OpenRouter
            'X-Title': 'Sleep Buddy' // Required by OpenRouter
        }),
        body: (messages: ChatMessage[]) => ({
            model: 'meta-llama/llama-3.1-70b-instruct:free',
            messages,
            temperature: 0.7,
            max_tokens: 500
        }),
        parseResponse: (data: any) => data.choices[0].message.content
    }
};

export async function POST(request: NextRequest) {
    try {
        const body: ChatRequestBody = await request.json();
        const { messages, userContext } = body;

        // Validate required fields
        if (!messages || !userContext?.nickname || !userContext?.ageGroup) {
            return NextResponse.json(
                { error: 'Missing required fields: messages, userContext.nickname, userContext.ageGroup' },
                { status: 400 }
            );
        }

        // Build context-aware system prompt
        const ageGroupDescriptions = {
            child: 'The user is a child (4-10 years old). Use Child Mode: simple, playful, encouraging language.',
            adult: 'The user is an adult (20+ years old). Use Adult Mode: conversational, empathetic, professional language.',
            senior: 'The user is a senior (60+ years old). Use Senior Mode: patient, respectful, understanding language.'
        };

        const contextualSystemPrompt = `${SLEEP_BUDDY_SYSTEM_PROMPT}

CURRENT USER CONTEXT:
- Name: ${userContext.nickname}
- Age Group: ${ageGroupDescriptions[userContext.ageGroup]}

Remember to address them by their name "${userContext.nickname}" naturally in conversation.`;

        // Prepare messages for LLM
        const llmMessages: ChatMessage[] = [
            { role: 'system', content: contextualSystemPrompt },
            ...messages
        ];

        // Detect which API key is available - Groq prioritized (fastest free API!)
        const apiKeyMap = {
            groq: process.env.GROQ_API_KEY,
            gemini: process.env.GEMINI_API_KEY,
            openrouter: process.env.OPENROUTER_API_KEY,
            bytez: process.env.BYTEZ_API_KEY,
            openai: process.env.OPENAI_API_KEY,
            anthropic: process.env.ANTHROPIC_API_KEY,
            together: process.env.TOGETHER_API_KEY
        };

        // Find first available provider
        let selectedProvider: string | null = null;
        let apiKey: string | undefined;

        for (const [provider, key] of Object.entries(apiKeyMap)) {
            if (key) {
                selectedProvider = provider;
                apiKey = key;
                break;
            }
        }

        // Special handling for Bytez SDK
        if (selectedProvider === 'bytez' && apiKey) {
            try {
                // Dynamically import Bytez to avoid issues if not installed
                const { default: Bytez } = await import('bytez.js');
                const sdk = new Bytez(apiKey);
                const model = sdk.model("openai/gpt-4-turbo"); // Using gpt-4-turbo as gpt-4.1 might be a typo/unavailable, falling back to a known robust model

                const { error, output } = await model.run(
                    llmMessages.map(m => ({
                        role: m.role,
                        content: m.content
                    }))
                );

                if (error) {
                    console.error('Bytez API Error:', error);
                    return NextResponse.json({
                        error: 'Failed to get AI response from Bytez',
                        message: getSimulatedResponse(userContext, messages[messages.length - 1]?.content || '')
                    }, { status: 200 });
                }

                // Bytez output format needs to be handled. Assuming it returns a string or similar structure.
                // If output is an object/stream, we might need to adjust.
                // Based on docs/usage: gives { output: "..." }

                let aiMessage = "";
                if (typeof output === 'string') {
                    aiMessage = output;
                } else if (Array.isArray(output) && output.length > 0) {
                    aiMessage = output[0]?.text || output[0]?.content || JSON.stringify(output);
                } else if (typeof output === 'object') {
                    aiMessage = (output as any).text || (output as any).content || JSON.stringify(output);
                } else {
                    aiMessage = String(output);
                }

                return NextResponse.json({
                    message: aiMessage,
                    provider: 'bytez'
                });

            } catch (e) {
                console.error("Bytez SDK Error:", e);
                // Fallback to demo
            }
        }

        // If no API key, return simulated response
        if (!selectedProvider || !apiKey) {
            return NextResponse.json({
                message: getSimulatedResponse(userContext, messages[messages.length - 1]?.content || ''),
                provider: 'demo',
                note: 'Demo mode - Add any LLM API key to .env.local for real AI responses. Supported: BYTEZ_API_KEY, OPENAI_API_KEY, ANTHROPIC_API_KEY, GEMINI_API_KEY, GROQ_API_KEY, TOGETHER_API_KEY'
            });
        }

        // Make API call to selected provider (non-SDK providers)
        if (selectedProvider !== 'bytez') {
            const providerName = selectedProvider as keyof typeof LLM_PROVIDERS;
            const providerConfig = LLM_PROVIDERS[providerName];
            if (providerConfig) {
                try {
                    console.log(`[Sleep Buddy] Using provider: ${selectedProvider}`);
                    const url = typeof providerConfig.url === 'function' ? providerConfig.url(apiKey) : providerConfig.url;
                    const headers = providerConfig.headers(apiKey);
                    const requestBody = providerConfig.body(llmMessages);

                    const response = await fetch(url, {
                        method: 'POST',
                        headers,
                        body: JSON.stringify(requestBody)
                    });

                    if (!response.ok) {
                        const error = await response.text();
                        console.error(`[Sleep Buddy] ${selectedProvider} API Error:`, error);
                        return NextResponse.json({
                            error: 'Failed to get AI response',
                            message: getSimulatedResponse(userContext, messages[messages.length - 1]?.content || '')
                        }, { status: 200 });
                    }

                    const data = await response.json();
                    console.log(`[Sleep Buddy] ${selectedProvider} response received`);
                    const aiMessage = providerConfig.parseResponse(data);

                    if (!aiMessage) {
                        console.error(`[Sleep Buddy] Empty response from ${selectedProvider}`);
                        return NextResponse.json({
                            message: getSimulatedResponse(userContext, messages[messages.length - 1]?.content || ''),
                            provider: 'demo-fallback'
                        });
                    }

                    return NextResponse.json({
                        message: aiMessage,
                        provider: selectedProvider
                    });
                } catch (providerError) {
                    console.error(`[Sleep Buddy] ${selectedProvider} exception:`, providerError);
                    return NextResponse.json({
                        message: getSimulatedResponse(userContext, messages[messages.length - 1]?.content || ''),
                        provider: 'demo-fallback'
                    });
                }
            }
        }

        // Fallback if provider logic falls through (e.g., Bytez failed and no other key)
        return NextResponse.json({
            message: getSimulatedResponse(userContext, messages[messages.length - 1]?.content || ''),
            provider: 'demo-fallback',
            note: 'Demo mode - Add any LLM API key to .env.local for real AI responses. Supported: BYTEZ_API_KEY, OPENAI_API_KEY, ANTHROPIC_API_KEY, GEMINI_API_KEY, GROQ_API_KEY, TOGETHER_API_KEY'
        });

    } catch (error) {
        console.error('Sleep Buddy API Error:', error);
        return NextResponse.json(
            { error: 'Internal server error' },
            { status: 500 }
        );
    }
}

// Simulated responses for demo mode - conversational and human-like
function getSimulatedResponse(
    userContext: { nickname: string; ageGroup: 'child' | 'adult' | 'senior' },
    userMessage: string
): string {
    const { nickname, ageGroup } = userContext;
    const lowerMessage = userMessage.toLowerCase();

    // First message / greeting detection
    if (lowerMessage.includes('hello') || lowerMessage.includes('hi') || lowerMessage.includes('hey') || userMessage.length < 10) {
        switch (ageGroup) {
            case 'child':
                return `Hey ${nickname}! 🌙 How was your day today? Did you have fun?`;
            case 'adult':
                return `Hey ${nickname}! How's your day been? Anything on your mind tonight?`;
            case 'senior':
                return `Hello ${nickname}, good to see you. How are you feeling this evening?`;
            default:
                return `Hey ${nickname}! How was your day? What's keeping you up tonight?`;
        }
    }

    // Work/job related
    if (lowerMessage.includes('work') || lowerMessage.includes('job') || lowerMessage.includes('office') || lowerMessage.includes('busy')) {
        switch (ageGroup) {
            case 'child':
                return `School can be tiring! Did you have a lot of homework today? 📚`;
            case 'adult':
                return `Ugh, work stuff can really mess with sleep. What do you do? I'm curious what's keeping you busy.`;
            case 'senior':
                return `That sounds like quite a lot on your plate. Do you get time to rest during the day?`;
            default:
                return `Work stress is real. What kind of hours are you doing these days?`;
        }
    }

    // Sleep-related keywords
    if (lowerMessage.includes('sleep') || lowerMessage.includes('tired') || lowerMessage.includes('can\'t sleep') || lowerMessage.includes('insomnia')) {
        switch (ageGroup) {
            case 'child':
                return `Aww, having trouble sleeping? Tell me - what do you usually do before bed? 🌟`;
            case 'adult':
                return `That's rough. How long has this been going on? And what time do you usually try to sleep?`;
            case 'senior':
                return `I hear you. Is this a new thing or been bothering you for a while?`;
            default:
                return `Can't sleep - that's frustrating. What's your evening usually look like?`;
        }
    }

    // Anxiety/stress keywords
    if (lowerMessage.includes('anxious') || lowerMessage.includes('worried') || lowerMessage.includes('stress') || lowerMessage.includes('nervous')) {
        switch (ageGroup) {
            case 'child':
                return `It's okay to feel worried sometimes. Want to tell me what's making you feel that way? 💙`;
            case 'adult':
                return `Yeah, anxiety is the worst for sleep. What's got you stressed - work stuff or something else?`;
            case 'senior':
                return `I understand. It can be hard when thoughts won't quiet down. What's on your mind?`;
            default:
                return `Stress really messes with sleep. Want to talk about what's going on?`;
        }
    }

    // Breathing/relaxation request
    if (lowerMessage.includes('breathing') || lowerMessage.includes('breathe') || lowerMessage.includes('relax') || lowerMessage.includes('exercise')) {
        switch (ageGroup) {
            case 'child':
                return `Okay! Let's pretend we're blowing up a balloon. Big breath in... and slowly let it out. Feel better? 🎈`;
            case 'adult':
                return `Alright, try this - breathe in for 4 seconds, hold for 4, out for 6. Do it 3 times. I'll wait.`;
            case 'senior':
                return `Good idea. Take a slow breath in through your nose... hold it... and gently exhale. No rush.`;
            default:
                return `Simple one - breathe in slowly, count to 4, then breathe out for 6. Try it a few times.`;
        }
    }

    // Phone/screen related
    if (lowerMessage.includes('phone') || lowerMessage.includes('screen') || lowerMessage.includes('social media') || lowerMessage.includes('scroll')) {
        switch (ageGroup) {
            case 'child':
                return `Oh yeah, screens can make it hard to feel sleepy! Can you try putting it away 30 min before bed?`;
            case 'adult':
                return `Honestly, the phone thing is huge. Try putting it in another room for an hour before bed - game changer.`;
            case 'senior':
                return `That bright light can really affect sleep. Maybe try reading a book instead for the last hour?`;
            default:
                return `Phone before bed is sneaky sleep killer. What if you tried a book instead tonight?`;
        }
    }

    // Asking about routine
    if (lowerMessage.includes('routine') || lowerMessage.includes('schedule') || lowerMessage.includes('what should') || lowerMessage.includes('advice')) {
        switch (ageGroup) {
            case 'child':
                return `What do you usually do before bed? Like, do you watch TV or read stories? 📖`;
            case 'adult':
                return `Tell me about your typical evening - what time do you eat, when do you stop working, that kind of thing.`;
            case 'senior':
                return `What does your evening usually look like? That'll help me give you something useful.`;
            default:
                return `Walk me through your evening - what happens after dinner until you try to sleep?`;
        }
    }

    // Default - ask about their day/routine first
    switch (ageGroup) {
        case 'child':
            return `Tell me more! What kind of things do you like to do before bedtime? 😊`;
        case 'adult':
            return `Interesting. So what's your typical day like? I'm trying to figure out what might help you specifically.`;
        case 'senior':
            return `I'd love to understand your situation better. How do you usually spend your evenings?`;
        default:
            return `Got it. So tell me a bit about your daily routine - what's a typical day look like for you?`;
    }
}

