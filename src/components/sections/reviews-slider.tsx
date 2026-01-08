import React from 'react';
import Image from 'next/image';
import { Star } from 'lucide-react';

/**
 * ReviewsSlider Component
 * 
 * A split-layout review section featuring a star rating and testimonial slider on the left
 * and a large lifestyle image on the right.
 * 
 * Based on the design system for "Sleeping Daily" (wellness focus, soft beige background).
 */

const REVIEWS = [
  {
    id: 1,
    author: "Linh M.",
    rating: 5,
    text: "The AI Coach is a game changer. It's like having a sleep scientist in my pocket. My deep sleep has increased by 40% since I started following the personalized protocols.",
    date: "Jan 05, 2026",
    mentioning: "AI COACH, DEEP SLEEP PROTOCOL"
  },
  {
    id: 2,
    author: "Judith H.",
    rating: 5,
    text: "I’ve struggled with insomnia for years. Sleeping Daily helped me understand my circadian rhythm and finally get the rest I need. The soundscapes are incredible.",
    date: "Dec 20, 2025",
    mentioning: "SOUNDSCAPES, CIRCADIAN ALIGNMENT"
  },
  {
    id: 3,
    author: "Anna R.",
    rating: 5,
    text: "Amazing platform! The content library is so curated and high quality. I use the evening wind down meditation every single night now. My morning brain fog is completely gone.",
    date: "Dec 15, 2025",
    mentioning: "CONTENT LIBRARY, MEDITATION"
  }
];

const ReviewsSlider: React.FC = () => {
  return (
    <section className="bg-[#F5F1E9] py-20 md:py-32 overflow-hidden">
      <div className="container mx-auto px-6 md:px-20">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-24">
          
          {/* Left Column: Reviews Content */}
          <div className="w-full lg:w-1/2">
            <div className="mb-12">
              <div className="flex items-center gap-2 mb-6">
                <div className="bg-[#F1C40F] px-3 py-1 rounded-full flex items-center gap-1.5">
                  <Star className="w-3 h-3 fill-current" />
                  <span className="text-[12px] font-mono font-medium tracking-wider">4.9/5.0</span>
                </div>
                <span className="text-[12px] font-mono font-medium text-muted-foreground tracking-widest uppercase">
                  2,840 REVIEWS
                </span>
              </div>
              
              <h2 className="text-5xl md:text-7xl font-display text-primary mb-6">
                Real Results.
              </h2>
              
              <p className="text-body-16 text-muted-foreground max-w-md">
                Join thousands of others who have transformed their cognitive recovery with Sleeping Daily.
              </p>
            </div>

            {/* Testimonial Active Slide */}
            <div className="relative min-h-[300px]">
              <div className="mb-8">
                <div className="flex items-center gap-4 mb-4">
                  <span className="font-sans font-medium text-primary">{REVIEWS[0].author}</span>
                  <div className="flex gap-1">
                    {[...Array(REVIEWS[0].rating)].map((_, i) => (
                      <Star key={i} className="w-3 h-3 fill-primary text-primary" />
                    ))}
                  </div>
                </div>
                
                <blockquote className="text-lg md:text-xl font-sans leading-relaxed text-primary mb-6 max-w-xl italic">
                  &quot;{REVIEWS[0].text}&quot;
                </blockquote>
                
                <div className="flex flex-col gap-2">
                  <span className="text-[11px] font-mono text-muted-foreground uppercase tracking-widest">
                    {REVIEWS[0].date}
                  </span>
                  <div className="flex items-center gap-2">
                    <span className="text-[11px] font-mono text-muted-foreground uppercase tracking-widest">
                      USING:
                    </span>
                    <span className="text-[11px] font-mono text-primary font-medium underline decoration-border underline-offset-4 tracking-widest">
                      {REVIEWS[0].mentioning}
                    </span>
                  </div>
                </div>
              </div>

              {/* Slider Dots */}
              <div className="flex gap-2 mt-12">
                <button className="w-1.5 h-1.5 rounded-full bg-primary" aria-label="Review page 1"></button>
                <button className="w-1.5 h-1.5 rounded-full bg-border hover:bg-muted-foreground transition-colors" aria-label="Review page 2"></button>
                <button className="w-1.5 h-1.5 rounded-full bg-border hover:bg-muted-foreground transition-colors" aria-label="Review page 3"></button>
              </div>
            </div>
          </div>

          {/* Right Column: Lifestyle Image */}
          <div className="w-full lg:w-1/2 relative aspect-[4/5] rounded-lg overflow-hidden group">
            <Image 
              src="https://images.unsplash.com/photo-1512918728675-ed7a9ecddfe0?q=80&w=2070&auto=format&fit=crop"
              alt="Peaceful luxury bedroom setting"
              fill
              className="object-cover transition-transform duration-700 group-hover:scale-105"
              sizes="(max-width: 768px) 100vw, 50vw"
            />
            
            {/* Glassmorphic Secondary Product Overlay */}
            <div className="absolute bottom-8 right-8 w-40 h-40 glass-ui rounded-lg p-4 flex items-center justify-center">
              <div className="relative w-full h-full overflow-hidden rounded-md">
                <Image 
                  src="https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?q=80&w=2070&auto=format&fit=crop"
                  fill
                  alt="Review sleep detail"
                  className="object-cover"
                />
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default ReviewsSlider;