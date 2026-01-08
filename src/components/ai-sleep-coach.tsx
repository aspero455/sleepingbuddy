"use client";

import React, { useState, useRef, useEffect } from 'react';
import { Send, User, Bot, Sparkles, X, MessageCircle } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { ScrollArea } from '@/components/ui/scroll-area';

interface Message {
  role: 'user' | 'assistant';
  content: string;
}

export function AISleepCoach() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      role: 'assistant',
      content: "Hello! I'm your AI Sleep Coach. How can I help you improve your rest today? You can ask me about routines, insomnia, or general sleep hygiene."
    }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMessage = input.trim();
    setInput('');
    setMessages(prev => [...prev, { role: 'user', content: userMessage }]);
    setIsLoading(true);

    // Simulated AI Response logic (Since we don't have a real LLM endpoint configured yet)
    // In a real app, this would call a Server Action or API route
    setTimeout(() => {
      let response = "That sounds like a common issue. Have you tried adjusting your screen time before bed? I can create a personalized routine for you if you tell me more about your schedule.";
      
      if (userMessage.toLowerCase().includes('routine')) {
        response = "Based on your interest in routines, I recommend a 3-step wind-down: 1) Dim lights 30 mins before bed, 2) 5 minutes of box breathing, and 3) Listening to a calming soundscape from our library.";
      } else if (userMessage.toLowerCase().includes('anxiety') || userMessage.toLowerCase().includes('stress')) {
        response = "I understand. Stress and anxiety are major sleep disruptors. I recommend trying our 'Evening Wind Down' meditation. Would you like me to find it for you?";
      }

      setMessages(prev => [...prev, { role: 'assistant', content: response }]);
      setIsLoading(false);
    }, 1500);
  };

  return (
    <>
      {/* Floating Toggle Button */}
      <button
        onClick={() => setIsOpen(true)}
        className={cn(
          "fixed bottom-8 right-8 w-16 h-16 rounded-full bg-[#1A1C22] text-[#F5F1E9] shadow-2xl flex items-center justify-center transition-all duration-300 hover:scale-110 z-50",
          isOpen && "scale-0 opacity-0"
        )}
      >
        <MessageCircle size={28} />
      </button>

      {/* Chat Window */}
      <div
        className={cn(
          "fixed bottom-8 right-8 w-[400px] max-w-[calc(100vw-2rem)] h-[600px] max-h-[calc(100vh-4rem)] bg-[#F5F1E9] border border-[#D1CDC4] rounded-2xl shadow-2xl flex flex-col z-50 transition-all duration-500 origin-bottom-right",
          !isOpen && "scale-0 opacity-0 pointer-events-none"
        )}
      >
        {/* Header */}
        <div className="p-4 border-b border-[#D1CDC4] flex items-center justify-between bg-[#1A1C22] rounded-t-2xl">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-[#2C3E50] flex items-center justify-center">
              <Sparkles size={20} className="text-[#F5F1E9]" />
            </div>
            <div>
              <h3 className="font-display text-[18px] text-[#F5F1E9]">AI Sleep Coach</h3>
              <p className="text-[10px] font-mono uppercase tracking-wider text-[#F5F1E9]/60">Wellness Guidance</p>
            </div>
          </div>
          <button onClick={() => setIsOpen(false)} className="text-[#F5F1E9]/60 hover:text-[#F5F1E9]">
            <X size={20} />
          </button>
        </div>

        {/* Messages */}
        <ScrollArea className="flex-1 p-4">
          <div className="space-y-4">
            {messages.map((m, i) => (
              <div
                key={i}
                className={cn(
                  "flex gap-3 max-w-[85%]",
                  m.role === 'user' ? "ml-auto flex-row-reverse" : ""
                )}
              >
                <div className={cn(
                  "w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0",
                  m.role === 'user' ? "bg-[#D1CDC4]" : "bg-[#2C3E50]"
                )}>
                  {m.role === 'user' ? <User size={14} /> : <Bot size={14} className="text-[#F5F1E9]" />}
                </div>
                <div className={cn(
                  "p-3 rounded-2xl text-[14px] leading-relaxed",
                  m.role === 'user' 
                    ? "bg-[#1A1C22] text-[#F5F1E9] rounded-tr-none" 
                    : "bg-white border border-[#D1CDC4] rounded-tl-none"
                )}>
                  {m.content}
                </div>
              </div>
            ))}
            {isLoading && (
              <div className="flex gap-3">
                <div className="w-8 h-8 rounded-full bg-[#2C3E50] flex items-center justify-center">
                  <Bot size={14} className="text-[#F5F1E9]" />
                </div>
                <div className="bg-white border border-[#D1CDC4] p-3 rounded-2xl rounded-tl-none flex gap-1">
                  <div className="w-1.5 h-1.5 bg-[#D1CDC4] rounded-full animate-bounce" />
                  <div className="w-1.5 h-1.5 bg-[#D1CDC4] rounded-full animate-bounce [animation-delay:0.2s]" />
                  <div className="w-1.5 h-1.5 bg-[#D1CDC4] rounded-full animate-bounce [animation-delay:0.4s]" />
                </div>
              </div>
            )}
            <div ref={scrollRef} />
          </div>
        </ScrollArea>

        {/* Footer */}
        <div className="p-4 border-t border-[#D1CDC4] bg-white rounded-b-2xl">
          <p className="text-[10px] text-center text-[#737373] mb-3 italic">
            This is wellness guidance, not medical advice.
          </p>
          <div className="relative">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSend()}
              placeholder="How can I sleep better?"
              className="w-full px-4 py-3 pr-12 bg-[#F5F1E9] border border-[#D1CDC4] rounded-xl text-[14px] outline-none focus:border-[#1A1C22] transition-colors"
            />
            <button
              onClick={handleSend}
              disabled={!input.trim() || isLoading}
              className="absolute right-2 top-1/2 -translate-y-1/2 p-2 text-[#1A1C22] hover:bg-[#D1CDC4] rounded-lg transition-colors disabled:opacity-30"
            >
              <Send size={18} />
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
