import React from 'react';
import { motion } from 'motion/react';

const cards = [
  {
    title: "About",
    content: (
      <div className="flex flex-col justify-center h-full text-base">
        <p className="font-medium text-stone-900">MBBS, DNB – Dermatology & Venereology</p>
        <p className="text-stone-500 mt-1">17 years experience overall • Dermatologist</p>
      </div>
    )
  },
  {
    title: "Qualification",
    content: (
      <div className="flex flex-col justify-center h-full text-sm space-y-1.5">
        <p><span className="font-medium text-stone-900">DNB</span> <span className="text-stone-500">(CARE Institute Of Medical Sciences – 2012)</span></p>
        <p><span className="font-medium text-stone-900">DDVL</span> <span className="text-stone-500">(Mahatma Gandhi Medical College)</span></p>
        <p><span className="font-medium text-stone-900">MBBS</span> <span className="text-stone-500">(Govt Medical College, Anantapur – 2007)</span></p>
      </div>
    )
  },
  {
    title: "Awards",
    content: (
      <div className="flex flex-col justify-center h-full text-base">
        <p className="font-medium text-stone-900">Achieved Distinction in Dermatology Residency</p>
        <p className="text-stone-500 mt-1">Mahatma Gandhi Medical College & Research Institute</p>
      </div>
    )
  },
  {
    title: "Membership",
    content: (
      <div className="flex flex-col justify-center h-full text-base space-y-1">
        <p className="font-medium text-stone-900">Cosmetic Dermatology Society Of India (CDSI)</p>
        <p className="font-medium text-stone-900">IADVL</p>
      </div>
    )
  },
  {
    title: "Registration",
    content: (
      <div className="flex flex-col justify-center h-full text-base">
        <p className="font-medium text-stone-900">58842</p>
        <p className="text-stone-500 mt-1">Andhra Pradesh Medical Council – 2007</p>
      </div>
    )
  }
];

export default function App() {
  // Duplicate cards for seamless marquee
  const marqueeCards = [...cards, ...cards, ...cards];

  return (
    <div className="h-screen w-full relative overflow-hidden font-sans selection:bg-emerald-100 selection:text-emerald-900 bg-white text-stone-900">
      {/* Full Screen Background Image */}
      <div className="absolute inset-0 z-0 bg-white">
        {/* REPLACE the src below with the path to your uploaded image (e.g., '/image.png' if placed in the public folder) */}
        <img 
          src="https://placehold.co/1920x1080/ffffff/cccccc?text=Please+add+your+image+URL+here" 
          alt="Dr. Soujanya Dhulipala" 
          className="w-full h-full object-contain object-right-bottom lg:pr-20"
        />
      </div>

      <main className="relative w-full h-full max-w-[1920px] mx-auto">
        
        {/* Left Side: Typography (Absolute Positioning for 1:1 Layout) */}
        <div className="absolute inset-0 z-20 pointer-events-none">
          
          {/* Box 1 */}
          <motion.div 
            className="absolute top-[12%] left-[8%] animate-float-slow pointer-events-auto"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <h1 className="font-serif text-4xl md:text-5xl lg:text-[64px] leading-[0.9] tracking-tight font-light text-stone-900">
              Dr. Soujanya<br/>
              <span className="ml-[10vw] lg:ml-[100px] text-emerald-700">Dhulipala</span>
            </h1>
          </motion.div>

          {/* Box 2 */}
          <motion.div 
            className="absolute top-[38%] left-[22%] animate-float-medium pointer-events-auto"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <h2 className="font-serif text-3xl md:text-4xl lg:text-[52px] leading-[1] tracking-tight font-light text-stone-900">
              Dermatologist<br/>
              <span className="ml-[6vw] lg:ml-[60px] text-stone-500">& Skin Specialist</span>
            </h2>
          </motion.div>

          {/* Box 3 */}
          <motion.div 
            className="absolute top-[62%] left-[10%] animate-float-fast pointer-events-auto"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
          >
            <h3 className="font-serif text-2xl md:text-3xl lg:text-[40px] leading-[1.1] tracking-tight font-light text-stone-900">
              17+ Years of<br/>
              <span className="ml-[4vw] lg:ml-[40px] text-emerald-600">Clinical Experience</span>
            </h3>
          </motion.div>

        </div>

        {/* The portrait component has been removed as the image is now the background */}

        {/* Bottom Carousel */}
        <div className="absolute bottom-6 md:bottom-8 left-0 w-full overflow-hidden z-30">
          <div className="flex w-max animate-marquee hover:[animation-play-state:paused] items-center">
            {marqueeCards.map((card, idx) => (
              <div 
                key={idx} 
                className="w-[600px] lg:w-[744px] h-[132px] shrink-0 bg-stone-50 text-stone-900 rounded-[24px] px-8 lg:px-10 py-0 mx-3 shadow-[0_4px_20px_rgba(28,25,23,0.05)] border border-stone-100 flex flex-row items-center gap-6 lg:gap-8 transition-transform duration-300"
              >
                <h4 className="font-serif text-xl lg:text-2xl text-emerald-700 w-1/4 text-right leading-tight">{card.title}</h4>
                <div className="w-[1px] h-16 bg-stone-200 shrink-0"></div>
                <div className="font-sans flex-1 h-full flex items-center">
                  {card.content}
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}
