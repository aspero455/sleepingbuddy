import React from 'react';
import Image from 'next/image';

/**
 * ProductGridSimple Component
 * Clones the dual-column image-heavy section with hovering product labels and "Quick View" buttons.
 * Adapted for the digital sleep wellness brand "Sleeping Daily".
 */

const products = [
  {
    id: 'face-towel',
    title: 'Face Towel',
    price: '$28.50',
    pricePrefix: 'STARTING AT ',
    image: 'https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/f86b5a40-7742-4cbb-8507-30ce24e8a109-resore-com/assets/images/product-face-towel-2-14.webp',
    alt: 'Face Towel',
  },
  {
    id: 'body-towel',
    title: 'Body Towel',
    price: '$69.50',
    pricePrefix: '',
    image: 'https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/f86b5a40-7742-4cbb-8507-30ce24e8a109-resore-com/assets/images/Product_Page_Body_Towel_White_4-15.webp',
    alt: 'Body Towel',
  }
];

export default function ProductGridSimple() {
  return (
    <section className="bg-[#F9F7F2] py-[80px] md:py-[120px]">
      <div className="container px-6 md:px-20 mx-auto">
        {/* Editorial Quote Header */}
        <div className="text-center mb-16 md:mb-24">
          <h2 className="font-display text-[32px] md:text-[48px] leading-[1.2] text-[#1A2B48] max-w-[800px] mx-auto mb-6">
            “A super-soft washcloth that also fights acne? I&apos;ll take it.”
          </h2>
          <p className="text-caps-mono tracking-[0.2em] text-[#1A2B48] font-medium text-[12px]">
            BYRDIE
          </p>
        </div>

        {/* Dual Column Product Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-10">
          {products.map((product) => (
            <div 
              key={product.id} 
              className="group relative aspect-[4/5] overflow-hidden rounded-lg cursor-pointer transition-all duration-700"
            >
              {/* Product Image */}
              <div className="w-full h-full relative transform transition-transform duration-1000 group-hover:scale-105">
                <Image
                  src={product.image}
                  alt={product.alt}
                  fill
                  style={{ objectFit: 'cover' }}
                  className="brightness-[0.95] group-hover:brightness-100 transition-all duration-700"
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
              </div>

              {/* Frosted Glass Overlay - Bottom Positioned */}
              <div className="absolute bottom-6 left-1/2 -translate-x-1/2 w-[90%] md:w-[85%] overflow-hidden">
                <div className="glass-card flex items-center justify-between p-4 md:p-6 transition-all duration-500 ease-in-out">
                  <div className="flex-1">
                    <h3 className="font-display text-[20px] md:text-[24px] text-[#1A2B48] mb-1">
                      {product.title}
                    </h3>
                    <div className="flex items-center gap-1">
                      {product.pricePrefix && (
                        <span className="text-caps-mono text-[10px] text-[#6B7280]">
                          {product.pricePrefix}
                        </span>
                      )}
                      <span className="text-caps-mono text-[12px] text-[#1A2B48]">
                        {product.price}
                      </span>
                    </div>
                  </div>

                  {/* Quick View Button */}
                  <button className="hidden sm:block border border-dashed border-[#1A2B48]/30 px-5 py-2 hover:bg-[#1A2B48] hover:text-white transition-colors duration-300 text-caps-mono text-[11px] font-medium tracking-widest whitespace-nowrap">
                    QUICK VIEW
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <style jsx global>{`
        .glass-card {
          background: rgba(255, 255, 255, 0.4);
          backdrop-filter: blur(12px);
          -webkit-backdrop-filter: blur(12px);
          border: 1px solid rgba(255, 255, 255, 0.5);
          border-radius: 8px;
          box-shadow: 0 4px 30px rgba(0, 0, 0, 0.05);
        }
        
        .text-caps-mono {
          font-family: var(--font-mono, "JetBrains Mono", monospace);
          text-transform: uppercase;
          letter-spacing: 0.1em;
        }

        @media (max-width: 768px) {
          .glass-card {
            padding: 16px;
          }
        }
      `}</style>
    </section>
  );
}