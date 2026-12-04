import React, { useEffect, useState, useRef } from 'react';
import { motion, useScroll, useTransform, useMotionValue, useSpring } from 'motion/react';
import { Sparkles, ArrowDown, Flame, Compass, Mountain, Trees, Sun, Layers } from 'lucide-react';
import defaultAlpineImg from '../assets/images/majestic_alpine_ridge_1787428689526.jpg';

interface HeroSectionProps {
  onSelectExcuse: (excuse: string) => void;
  onScrollToGenerator: () => void;
  activeThemeImage?: string;
}

const ROTATING_EXCUSES = [
  { 
    barrier: 'I\'ll start fresh next Monday morning...', 
    nature: 'The Mighty Oak', 
    insight: 'The forest does not wait for a calendar to grow. The seed breaks ground the moment rain touches the dirt.' 
  },
  { 
    barrier: 'I don\'t have 2 uninterrupted hours right now...', 
    nature: 'The Alpine Brook', 
    insight: 'Rivers do not carve canyons with sudden floods, but with a relentless, uninterrupted 10-minute trickle.' 
  },
  { 
    barrier: 'What if I fail and look like a fool?', 
    nature: 'The Mountain Ridge', 
    insight: 'The mountain peak endures gale-force winds in pure silence. Stop seeking applause from the valley.' 
  },
  { 
    barrier: 'I don\'t feel inspired or in the zone yet...', 
    nature: 'The Wildfire Spark', 
    insight: 'Flint does not wait to feel warm before striking. Momentum generates the heat—not the other way around.' 
  },
];

export const HeroSection: React.FC<HeroSectionProps> = ({
  onSelectExcuse,
  onScrollToGenerator,
  activeThemeImage,
}) => {
  const [activeIdx, setActiveIdx] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);

  // Mouse tilt interactivity
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const springX = useSpring(mouseX, { stiffness: 40, damping: 20 });
  const springY = useSpring(mouseY, { stiffness: 40, damping: 20 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect) return;
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    mouseX.set(x * 24);
    mouseY.set(y * 24);
  };

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start'],
  });

  // Multi-layer scroll-driven parallax transforms
  const backgroundY = useTransform(scrollYProgress, [0, 1], ['0%', '38%']);
  const backgroundScale = useTransform(scrollYProgress, [0, 1], [1.02, 1.2]);
  const mistY = useTransform(scrollYProgress, [0, 1], ['0%', '20%']);
  const topographyY = useTransform(scrollYProgress, [0, 1], ['0%', '28%']);
  const textY = useTransform(scrollYProgress, [0, 1], ['0%', '50%']);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 0.92]);
  const opacity = useTransform(scrollYProgress, [0, 0.78], [1, 0]);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % ROTATING_EXCUSES.length);
    }, 5200);
    return () => clearInterval(timer);
  }, []);

  const heroImage = activeThemeImage || defaultAlpineImg;

  return (
    <section 
      id="hero"
      ref={containerRef}
      onMouseMove={handleMouseMove}
      className="relative min-h-[96vh] sm:min-h-screen flex items-center justify-center overflow-hidden pt-28 pb-20 px-4 sm:px-6 lg:px-8 bg-[#08100C]"
    >
      {/* 1. Cinematic Alpine Foreground & Parallax Canvas */}
      <motion.div 
        style={{ y: backgroundY, scale: backgroundScale, x: springX }}
        className="absolute inset-0 z-0 opacity-60 pointer-events-none will-change-transform"
      >
        <img
          src={heroImage}
          alt="Cinematic Alpine Panoramic Vista"
          className="w-full h-full object-cover object-center filter brightness-[0.62] contrast-[1.2] saturate-[1.1]"
          referrerPolicy="no-referrer"
        />
        {/* Cinematic Vignette, Horizon Depth, and Amber Light Falloff */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#08100C] via-[#08100C]/50 to-[#08100C]/85" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#08100C]/90 via-transparent to-[#08100C]/90" />
      </motion.div>

      {/* 2. Dynamic Scroll-Driven Topographic Mountain Curves */}
      <motion.div 
        style={{ y: topographyY, x: springX }}
        className="absolute inset-0 z-0 opacity-20 pointer-events-none"
      >
        <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none" viewBox="0 0 1440 900">
          <path d="M0,420 C320,340 480,520 800,380 C1120,240 1280,440 1440,320 L1440,900 L0,900 Z" fill="none" stroke="#E1A95F" strokeWidth="1.2" strokeDasharray="5 7" />
          <path d="M0,500 C360,430 520,590 900,470 C1200,350 1340,510 1440,440 L1440,900 L0,900 Z" fill="none" stroke="#8A9A5B" strokeWidth="1" />
          <path d="M0,580 C280,520 600,660 960,560 C1260,460 1380,600 1440,530 L1440,900 L0,900 Z" fill="none" stroke="#E1A95F" strokeWidth="0.8" opacity="0.6" />
        </svg>
      </motion.div>

      {/* 3. Volumetric Sunbeams & Ethereal Dawn Mist (Scroll-Driven Parallax) */}
      <motion.div 
        style={{ y: mistY, x: springY }}
        className="absolute inset-0 opacity-35 pointer-events-none z-0"
      >
        <div className="absolute top-[10%] left-[15%] w-[45vw] h-[45vw] rounded-full bg-[#E1A95F]/20 blur-[130px] mix-blend-screen" />
        <div className="absolute bottom-[15%] right-[10%] w-[50vw] h-[50vw] rounded-full bg-[#1A3828]/50 blur-[150px]" />
      </motion.div>

      {/* 4. Subtle Topography Grid Overlay */}
      <div className="absolute inset-0 topography-grid opacity-20 pointer-events-none z-0" />

      {/* 5. Main Hero Editorial Content with 3D Depth */}
      <motion.div 
        style={{ y: textY, scale, opacity }}
        className="relative z-20 max-w-4xl mx-auto text-center flex flex-col items-center"
      >
        {/* Cinematic Eyebrow with Amber Foil Border */}
        <motion.div 
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="flex items-center gap-3 mb-6"
        >
          <div className="h-[1px] w-8 sm:w-16 bg-gradient-to-r from-transparent via-[#E1A95F] to-[#E1A95F]" />
          <span className="text-[#E1A95F] text-xs sm:text-sm tracking-[0.45em] uppercase font-cinzel font-medium flex items-center gap-2">
            <Trees className="w-3.5 h-3.5 text-[#8A9A5B]" />
            Natural Stoic Momentum
          </span>
          <div className="h-[1px] w-8 sm:w-16 bg-gradient-to-l from-transparent via-[#E1A95F] to-[#E1A95F]" />
        </motion.div>

        {/* Majestic Display Headline */}
        <motion.h1 
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="font-serif-display text-4xl sm:text-6xl md:text-7xl lg:text-8xl text-[#F5EEDF] leading-[1.08] font-light mb-6 tracking-tight drop-shadow-lg"
        >
          Silence the Noise. <br />
          <span className="italic font-normal gold-shimmer-text">Awaken Your Mojo.</span>
        </motion.h1>

        {/* Poetic Subtitle */}
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-base sm:text-lg md:text-xl text-[#8A9A5B] max-w-2xl mx-auto mb-10 leading-relaxed font-serif font-light"
        >
          When resistance stalls your spirit, draw power from nature’s unyielding momentum. Dissolve friction with razor-sharp insight, soulful verse, and a 3-step action blueprint.
        </motion.p>

        {/* Live Resistance Transformation Box (Cinematic Glass with 3D Depth) */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="w-full max-w-2xl cinematic-glass p-6 sm:p-7 mb-10 shadow-2xl relative text-left group hover:border-[#E1A95F] transition-all cursor-pointer backdrop-blur-2xl"
          onClick={() => {
            onSelectExcuse(ROTATING_EXCUSES[activeIdx].barrier);
            onScrollToGenerator();
          }}
        >
          {/* Top Decorative Floating Tag */}
          <div className="absolute -top-3 left-6 bg-[#08100C] px-3 py-0.5 text-[#E1A95F] text-[10px] font-mono tracking-[0.3em] uppercase border border-[#E1A95F]/40 flex items-center gap-1.5 shadow-md">
            <Sun className="w-3 h-3 text-[#E1A95F] animate-spin" style={{ animationDuration: '24s' }} />
            <span>Echoes of the Canopy</span>
          </div>

          <div className="mt-1">
            {/* The Barrier */}
            <div className="flex items-start gap-3 mb-3.5">
              <span className="text-[9px] uppercase font-mono tracking-widest text-[#8A9A5B] bg-[#08100C] px-2 py-0.5 border border-[#4A5D4E] shrink-0 mt-0.5">
                Barrier
              </span>
              <p className="text-[#F5EEDF]/85 text-sm sm:text-base font-serif italic line-clamp-1">
                "{ROTATING_EXCUSES[activeIdx].barrier}"
              </p>
            </div>

            {/* The Nature-Rooted Insight */}
            <div className="flex items-start gap-3 pt-3.5 border-t border-[#4A5D4E]/40">
              <span className="text-[9px] uppercase font-mono tracking-widest text-[#08100C] bg-[#E1A95F] px-2 py-0.5 font-bold shrink-0 mt-0.5">
                {ROTATING_EXCUSES[activeIdx].nature}
              </span>
              <p className="text-[#E1A95F] text-sm sm:text-base font-serif font-medium line-clamp-2 leading-relaxed">
                "{ROTATING_EXCUSES[activeIdx].insight}"
              </p>
            </div>
          </div>
        </motion.div>

        {/* Primary Action Buttons */}
        <motion.div 
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.4 }}
          className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto"
        >
          <button
            id="hero-ignite-btn"
            onClick={() => {
              onScrollToGenerator();
            }}
            className="w-full sm:w-auto bg-[#E1A95F] text-[#08100C] px-9 py-4 text-xs font-bold uppercase tracking-[0.3em] font-cinzel hover:bg-white hover:text-[#08100C] transition-all duration-300 cursor-pointer shadow-[0_0_25px_rgba(225,169,95,0.4)] flex items-center justify-center gap-3 hover:scale-[1.02]"
          >
            <Flame className="w-4 h-4 fill-[#08100C]" />
            <span>Summon Mojo</span>
          </button>

          <button
            id="hero-browse-btn"
            onClick={() => {
              onScrollToGenerator();
            }}
            className="w-full sm:w-auto bg-[#1A2F23]/60 hover:bg-[#1A2F23] border border-[#4A5D4E] hover:border-[#E1A95F]/70 text-[#8A9A5B] hover:text-[#E1A95F] px-9 py-4 text-xs font-bold uppercase tracking-[0.25em] font-mono transition-all duration-300 cursor-pointer flex items-center justify-center gap-2"
          >
            <span>State Barrier</span>
            <ArrowDown className="w-3.5 h-3.5 text-[#E1A95F] animate-bounce" />
          </button>
        </motion.div>

        {/* Nature Pillars Footer Marker */}
        <div className="mt-10 flex flex-wrap justify-center items-center gap-4 text-[10px] text-[#8A9A5B] tracking-[0.35em] uppercase font-mono">
          <span className="flex items-center gap-1.5"><Trees className="w-3 h-3 text-[#E1A95F]" /> Forest Grounding</span>
          <span>•</span>
          <span className="flex items-center gap-1.5"><Mountain className="w-3 h-3 text-[#E1A95F]" /> Alpine Stoicism</span>
          <span>•</span>
          <span className="flex items-center gap-1.5"><Sparkles className="w-3 h-3 text-[#E1A95F]" /> Soulful Verse</span>
        </div>

      </motion.div>

      {/* Floating Scroll Indicator */}
      <motion.div 
        style={{ opacity }}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20 hidden sm:flex flex-col items-center gap-2 opacity-70 hover:opacity-100 transition-opacity cursor-pointer" 
        onClick={onScrollToGenerator}
      >
        <span className="text-[8px] uppercase font-mono tracking-[0.35em] text-[#8A9A5B]">Ascend Sanctuary</span>
        <div className="w-4 h-7 border border-[#E1A95F]/50 flex items-start justify-center p-0.5">
          <div className="w-1 h-1.5 bg-[#E1A95F] animate-bounce" />
        </div>
      </motion.div>
    </section>
  );
};

