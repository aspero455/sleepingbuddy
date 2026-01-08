import React from 'react';
import Image from 'next/image';

const UserReviews = () => {
  const reviews = [
    {
      id: 1,
      name: "Linh M.",
      rating: 5,
      content: "Your products are a game changer - super soft, plush, and great for reducing frizz. It’s helped clear up my body acne and ingrown hairs. I got the white set with the face towel duo and love it.",
      date: "MAY 16, 2025",
      mentioning: ["FACE TOWEL", "BODY TOWEL"]
    },
    {
      id: 2,
      name: "Judith H.",
      rating: 5,
      content: "I’ve had my towel for about four years. I’ve now gifted 9 other people with towels and face towels. I love them.",
      date: "MAY 20, 2025",
      mentioning: ["FACE TOWEL"]
    },
    {
      id: 3,
      name: "Anna R.",
      rating: 5,
      content: "Amazing product! These are incredibly soft and dry quickly, so bacteria doesn’t stick around. The material is excellent and infused with antimicrobial technology that starts working after just a few uses. My skin feels way healthier.",
      date: "MAR 10, 2025",
      mentioning: ["FACE TOWEL"]
    }
  ];

  return (
    <section className="section-padding bg-[#F9F7F2]">
      <div className="container">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-start">
          {/* Left Column: Testimonials */}
          <div className="flex flex-col max-w-xl">
            {/* Rating Summary Badge */}
            <div className="flex items-center gap-4 mb-10">
              <div className="bg-[#F9D949] rounded-full px-4 py-1.5 flex items-center gap-1.5">
                <span className="text-[12px] font-mono font-medium leading-none">★ 4.9/5.0</span>
              </div>
              <span className="text-caps-mono text-[#1A2B48] opacity-60">
                289 REVIEWS
              </span>
            </div>

            <h2 className="text-[84px] font-display text-[#1A2B48] leading-[0.9] mb-6">
              Reviews
            </h2>
            
            <p className="body-standard text-[#1A2B48] opacity-80 mb-16">
              Our overall rating is 4.9 out of 5 stars from over 289 reviews.
            </p>

            {/* Testimonials List */}
            <div className="space-y-16">
              {reviews.slice(0, 1).map((review) => (
                <div key={review.id} className="flex flex-col">
                  <div className="flex items-center gap-4 mb-4">
                    <span className="text-[14px] font-sans font-medium text-[#1A2B48]">
                      {review.name}
                    </span>
                    <div className="flex text-[10px] tracking-tight">
                      {"★★★★★".split("").map((star, i) => (
                        <span key={i} className="text-[#1A2B48]">{star}</span>
                      ))}
                    </div>
                  </div>
                  
                  <blockquote className="text-[20px] font-sans leading-relaxed text-[#1A2B48] mb-8">
                    &quot;{review.content}&quot;
                  </blockquote>

                  <div className="flex flex-col gap-2">
                    <span className="text-caps-mono text-[#1A2B48] opacity-40">
                      {review.date}
                    </span>
                    <div className="flex items-center gap-2 text-caps-mono tracking-wider">
                      <span className="opacity-40">MENTIONING:</span>
                      {review.mentioning.map((item, idx) => (
                        <React.Fragment key={item}>
                          <span className="underline decoration-1 underline-offset-4 opacity-60">
                            {item}
                          </span>
                          {idx < review.mentioning.length - 1 && <span className="opacity-40">,</span>}
                        </React.Fragment>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Pagination Dots */}
            <div className="flex gap-2 mt-16">
              <span className="w-1.5 h-1.5 rounded-full bg-[#1A2B48]"></span>
              <span className="w-1.5 h-1.5 rounded-full bg-[#1A2B48] opacity-20"></span>
              <span className="w-1.5 h-1.5 rounded-full bg-[#1A2B48] opacity-20"></span>
            </div>
          </div>

          {/* Right Column: Calming Lifestyle Image */}
          <div className="relative aspect-[3/4] w-full lg:aspect-auto lg:h-[800px] overflow-hidden rounded-[8px]">
            <Image
              src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/f86b5a40-7742-4cbb-8507-30ce24e8a109-resore-com/assets/images/home-page-seventh-section-1-24.webp"
              alt="Lifestyle photography showing a person using a soft towel"
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 50vw"
              priority
            />
            {/* Glossy Product Highlight Overlay */}
            <div className="absolute bottom-10 right-10 glass-card p-6 rounded-lg flex items-center gap-6 max-w-[280px]">
              <div className="relative w-20 h-20 bg-white/50 rounded p-1">
                <Image 
                  src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/f86b5a40-7742-4cbb-8507-30ce24e8a109-resore-com/assets/images/home-page-seventh-section-1-24.webp"
                  alt="Product preview"
                  width={80}
                  height={80}
                  className="object-cover rounded-sm"
                />
              </div>
              <div className="flex flex-col gap-1">
                <p className="text-[14px] font-sans font-medium text-[#1A2B48]">Body Towel</p>
                <div className="flex gap-1 text-[10px]">
                  <span>★</span><span>★</span><span>★</span><span>★</span><span>★</span>
                </div>
                <p className="text-caps-mono text-[#1A2B48] text-[10px] mt-1">$69.50</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default UserReviews;