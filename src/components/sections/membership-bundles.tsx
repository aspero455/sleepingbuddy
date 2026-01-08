import React from 'react';
import Image from 'next/image';

interface Bundle {
  id: string;
  name: string;
  description: string;
  price: string;
  oldPrice?: string;
  savings: string;
  image: string;
}

const bundles: Bundle[] = [
  {
    id: 'couple-set',
    name: 'Couple Set',
    description: '“This elevated my entire routine.” Our Kick-Off Bundle Set unites our signature towels—each crafted for unparalleled comfort. Enjoy lasting quality, superb craftsmanship, and enhanced hygiene in one perfect package.',
    price: '$199.00',
    oldPrice: '$238.00',
    savings: '$39.00',
    image: 'https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/f86b5a40-7742-4cbb-8507-30ce24e8a109-resore-com/assets/images/Product_Page_KickOff_Set_PIC_4-16.webp'
  },
  {
    id: 'manhattan-suite',
    name: 'Manhattan Suite',
    description: 'Elevate your daily routine with eight face towels and four body towels, all crafted with our refined dobby weave for lasting comfort. Enjoy the convenience of an ample supply that keeps fresh, hygienic towels at your fingertips.',
    price: '$379.00',
    oldPrice: '$476.00',
    savings: '$97.00',
    image: 'https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/f86b5a40-7742-4cbb-8507-30ce24e8a109-resore-com/assets/images/Product_Page_KickOff_Set_PIC_3-19.webp'
  },
  {
    id: 'hamptons-home',
    name: 'Hamptons Home',
    description: 'Transform your space with ten body towels and twenty face towels, each woven for exceptional softness and durability. The generous quantity ensures you’ll always have fresh towels on hand, making everyday life feel effortlessly luxurious.',
    price: '$749.00',
    oldPrice: '$942.50',
    savings: '$193.50',
    image: 'https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/f86b5a40-7742-4cbb-8507-30ce24e8a109-resore-com/assets/images/Product_Page_KickOff_Set_PIC_4-16.webp'
  }
];

export default function MembershipBundles() {
  const [activeBundle, setActiveBundle] = React.useState<Bundle>(bundles[0]);

  return (
    <section className="bg-[#F9F7F2] py-20 md:py-32 overflow-hidden">
      <div className="container mx-auto px-6 md:px-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24 items-start">
          
          {/* Left Column: Description & Selection */}
          <div className="flex flex-col space-y-12">
            <div>
              <p className="text-caps-mono text-[#1A2B48]/60 mb-8">OUR BUNDLES</p>
              <h2 className="font-display text-[48px] md:text-[64px] leading-[1.1] text-[#1A2B48] mb-6 animate-in fade-in slide-in-from-bottom-4 duration-700">
                {activeBundle.name}
              </h2>
              <p className="text-[14px] md:text-[16px] leading-relaxed text-[#1A2B48]/80 max-w-lg transition-all duration-500">
                {activeBundle.description}
              </p>
            </div>

            <div className="space-y-4">
              <p className="text-caps-mono text-[#1A2B48]/60 mb-6">SELECT YOUR BUNDLE</p>
              <div className="space-y-3">
                {bundles.map((bundle) => (
                  <button
                    key={bundle.id}
                    onClick={() => setActiveBundle(bundle)}
                    className={`w-full text-left transition-all duration-300 border-b border-[#E5E2DA] pb-4 flex items-center justify-between group ${
                      activeBundle.id === bundle.id ? 'opacity-100' : 'opacity-50 hover:opacity-100'
                    }`}
                  >
                    <div className="flex items-center space-x-4">
                      <div className="relative w-16 h-16 overflow-hidden rounded-sm bg-white/40">
                        <Image 
                          src={bundle.image} 
                          alt={bundle.name}
                          fill
                          className="object-cover transition-transform duration-700 group-hover:scale-105"
                        />
                      </div>
                      <div>
                        <h3 className="font-display text-[20px] text-[#1A2B48]">{bundle.name}</h3>
                        <div className="flex items-center space-x-2 mt-1">
                          <span className="text-caps-mono text-[11px] font-bold text-[#1A2B48]">{bundle.price}</span>
                          {bundle.oldPrice && (
                            <span className="text-caps-mono text-[11px] text-[#1A2B48]/40 line-through">{bundle.oldPrice}</span>
                          )}
                          <span className="text-[#2D5A27] text-[10px] uppercase font-mono tracking-wider ml-2">SAVE {bundle.savings}</span>
                        </div>
                      </div>
                    </div>
                    
                    <div className="hidden md:block">
                      <span className="inline-block border border-[#1A2B48] px-6 py-2.5 text-caps-mono text-[11px] hover:bg-[#1A2B48] hover:text-white transition-colors">
                        QUICK VIEW
                      </span>
                    </div>
                  </button>
                ))}
              </div>
            </div>

            <button className="bg-[#1A2B48] text-[#F9F7F2] py-5 px-10 text-caps-mono text-[13px] w-full md:w-fit transition-transform hover:scale-[1.02] active:scale-[0.98]">
              ADD {activeBundle.name.toUpperCase()} TO CART
            </button>
          </div>

          {/* Right Column: Lifestyle Shot */}
          <div className="relative aspect-[4/5] w-full overflow-hidden rounded-sm group">
            <div className="absolute inset-0 z-10 bg-[#1A2B48]/5 pointer-events-none transition-opacity duration-700" />
            <Image
              src={activeBundle.image}
              alt={`${activeBundle.name} Lifestyle`}
              fill
              className="object-cover transition-transform duration-1000 ease-out scale-100 group-hover:scale-[1.03]"
              priority
              sizes="(max-width: 768px) 100vw, 50vw"
            />
            
            {/* Clinical Callout Overlay (Glassmorphism inspired) */}
            <div className="absolute bottom-10 left-10 z-20 backdrop-blur-md bg-white/30 border border-white/40 p-6 max-w-[200px] hidden md:block">
              <p className="text-caps-mono text-[10px] text-[#1A2B48] mb-2">HYGIENE FOCUS</p>
              <p className="font-display text-[16px] text-[#1A2B48] leading-tight">
                Eliminates 99.6% of bacteria
              </p>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}