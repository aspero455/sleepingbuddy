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
    text: "Your products are a game changer - super soft, plush, and great for reducing frizz. It’s helped clear up my body acne and ingrown hairs. I got the white set with the face towel duo and love it.",
    date: "May 16, 2025",
    mentioning: "FACE TOWEL, BODY TOWEL"
  },
  {
    id: 2,
    author: "Judith H.",
    rating: 5,
    text: "I’ve had my towel for about four years. I’ve now gifted 9 other people with towels and face towels. I love them.",
    date: "May 20, 2025",
    mentioning: "FACE TOWEL"
  },
  {
    id: 3,
    author: "Anna R.",
    rating: 5,
    text: "Amazing product! These are incredibly soft and dry quickly, so bacteria doesn’t stick around. The material is excellent and infused with antimicrobial technology that starts working after just a few uses. My skin feels way healthier.",
    date: "Mar 10, 2025",
    mentioning: "FACE TOWEL"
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
                  289 REVIEWS
                </span>
              </div>
              
              <h2 className="text-5xl md:text-7xl font-display text-primary mb-6">
                Reviews
              </h2>
              
              <p className="text-body-16 text-muted-foreground max-w-md">
                Our overall rating is 4.9 out of 5 stars from over 289 reviews.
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
                      MENTIONING:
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
              src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/f86b5a40-7742-4cbb-8507-30ce24e8a109-resore-com/assets/images/home-page-seventh-section-1-24.webp"
              alt="Peaceful lifestyle setting with focus on wellness items"
              fill
              className="object-cover transition-transform duration-700 group-hover:scale-105"
              sizes="(max-width: 768px) 100vw, 50vw"
            />
            
            {/* Glassmorphic Secondary Product Overlay */}
            <div className="absolute bottom-8 right-8 w-40 h-40 glass-ui rounded-lg p-4 flex items-center justify-center">
              <div className="relative w-full h-full">
                <Image 
                  src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/f86b5a40-7742-4cbb-8507-30ce24e8a109-resore-com/assets/images/home-page-seventh-section-2-25.webp"
                  fill
                  alt="Review product detail"
                  className="object-contain p-2"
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