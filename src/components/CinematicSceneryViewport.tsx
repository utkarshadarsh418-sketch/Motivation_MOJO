import React, { useState, useEffect } from 'react';
import { motion, useScroll, useTransform, AnimatePresence } from 'motion/react';
import { Mountain, Trees, Sparkles, Sun, Compass, Eye, Waves } from 'lucide-react';

import alpineImg from '../assets/images/majestic_alpine_ridge_1787428689526.jpg';
import goldenMistImg from '../assets/images/golden_mist_lake_1787428704501.jpg';
import celestialForestImg from '../assets/images/cinematic_celestial_forest_1787425896662.jpg';
import amberGladeImg from '../assets/images/amber_glade_twilight_1787421159861.jpg';

export interface SceneryTheme {
  id: string;
  name: string;
  subtitle: string;
  imageSrc: string;
  accentColor: string;
  glowColor: string;
  atmosphereHue: number; // For particle glow
}

export const SCENERY_THEMES: SceneryTheme[] = [
  {
    id: 'alpine-summit',
    name: 'Alpine Ridge Summit',
    subtitle: 'Stoic Twilight & Pure Altitude',
    imageSrc: alpineImg,
    accentColor: '#E1A95F',
    glowColor: 'rgba(225, 169, 95, 0.25)',
    atmosphereHue: 40,
  },
  {
    id: 'golden-mist-lake',
    name: 'Golden Mist Lake',
    subtitle: 'Dawn Reflection & Serene Focus',
    imageSrc: goldenMistImg,
    accentColor: '#F5EEDF',
    glowColor: 'rgba(245, 238, 223, 0.22)',
    atmosphereHue: 48,
  },
  {
    id: 'celestial-canopy',
    name: 'Celestial Pine Canopy',
    subtitle: 'Ancient Forest & Starlight',
    imageSrc: celestialForestImg,
    accentColor: '#8A9A5B',
    glowColor: 'rgba(138, 154, 91, 0.25)',
    atmosphereHue: 145,
  },
  {
    id: 'amber-glade',
    name: 'Amber Glade Twilight',
    subtitle: 'Autumn Radiance & Quiet Warmth',
    imageSrc: amberGladeImg,
    accentColor: '#E1A95F',
    glowColor: 'rgba(225, 169, 95, 0.3)',
    atmosphereHue: 35,
  },
];

interface CinematicSceneryViewportProps {
  activeThemeId: string;
  onThemeChange: (themeId: string) => void;
}

export const CinematicSceneryViewport: React.FC<CinematicSceneryViewportProps> = ({
  activeThemeId,
  onThemeChange,
}) => {
  const [isSelectorOpen, setIsSelectorOpen] = useState(false);
  const currentTheme = SCENERY_THEMES.find(t => t.id === activeThemeId) || SCENERY_THEMES[0];

  const { scrollYProgress } = useScroll();

  // Scroll-driven multi-layer parallax mappings
  const backgroundY = useTransform(scrollYProgress, [0, 1], ['0%', '22%']);
  const backgroundScale = useTransform(scrollYProgress, [0, 1], [1.02, 1.16]);
  const lightRayAngle = useTransform(scrollYProgress, [0, 1], [-12, 14]);
  const lightRayOpacity = useTransform(scrollYProgress, [0, 0.4, 0.8, 1], [0.35, 0.6, 0.45, 0.25]);
  const topographyShift = useTransform(scrollYProgress, [0, 1], ['0%', '14%']);
  const elevationMeter = useTransform(scrollYProgress, [0, 1], [1250, 3840]);
  const [elevationDisplay, setElevationDisplay] = useState(1250);

  useEffect(() => {
    return elevationMeter.on('change', (latest) => {
      setElevationDisplay(Math.round(latest));
    });
  }, [elevationMeter]);

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      {/* 1. Base Dark Canvas */}
      <div className="absolute inset-0 bg-[#08100C]" />

      {/* 2. Panoramic Cinematic Scenery Layers with Crossfade Transitions */}
      <AnimatePresence mode="sync">
        <motion.div
          key={currentTheme.id}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.2, ease: 'easeInOut' }}
          style={{ y: backgroundY, scale: backgroundScale }}
          className="absolute -top-[10%] -bottom-[10%] -left-[5%] -right-[5%] will-change-transform"
        >
          <img
            src={currentTheme.imageSrc}
            alt={currentTheme.name}
            className="w-full h-full object-cover object-center filter brightness-[0.55] contrast-[1.18] saturate-[1.08]"
            referrerPolicy="no-referrer"
          />
        </motion.div>
      </AnimatePresence>

      {/* 3. Cinematic Volumetric God Rays & Ambient Sunbeam Sweep (Scroll-Driven) */}
      <motion.div
        style={{
          rotate: lightRayAngle,
          opacity: lightRayOpacity,
        }}
        className="absolute -top-[60%] -left-[20%] w-[140vw] h-[140vw] origin-top-left pointer-events-none mix-blend-screen"
      >
        <div className="w-full h-full bg-[radial-gradient(ellipse_at_top_left,_var(--tw-gradient-stops))] from-[#E1A95F]/20 via-[#E1A95F]/5 to-transparent blur-3xl" />
        <div className="absolute top-[20%] left-[10%] w-[80vw] h-[25vw] bg-gradient-to-r from-[#E1A95F]/15 via-transparent to-transparent -rotate-45 blur-2xl" />
      </motion.div>

      {/* 4. Atmospheric Topographic Elevation Contours (Parallax) */}
      <motion.div
        style={{ y: topographyShift }}
        className="absolute inset-0 opacity-[0.14] pointer-events-none"
      >
        <svg
          className="w-full h-full"
          xmlns="http://www.w3.org/2000/svg"
          preserveAspectRatio="none"
          viewBox="0 0 1440 900"
        >
          <path
            d="M0,320 C240,240 460,400 720,290 C980,180 1200,340 1440,240 L1440,900 L0,900 Z"
            fill="none"
            stroke="#E1A95F"
            strokeWidth="1.2"
            strokeDasharray="4 6"
          />
          <path
            d="M0,460 C320,380 580,520 860,420 C1140,320 1300,480 1440,400 L1440,900 L0,900 Z"
            fill="none"
            stroke="#8A9A5B"
            strokeWidth="1"
          />
          <path
            d="M0,620 C280,560 540,680 880,580 C1220,480 1360,640 1440,580 L1440,900 L0,900 Z"
            fill="none"
            stroke="#E1A95F"
            strokeWidth="0.8"
            opacity="0.7"
          />
        </svg>
      </motion.div>

      {/* 5. Vignette & Deep Forest Edge Gradient Blending */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#08100C]/75 via-transparent to-[#08100C]/90 pointer-events-none" />
      <div className="absolute inset-0 bg-gradient-to-r from-[#08100C]/85 via-transparent to-[#08100C]/85 pointer-events-none" />

      {/* 6. Classy Scroll-Driven Top Elevation & Progress Bar */}
      <div className="fixed top-0 left-0 right-0 h-[2px] bg-[#1A2F23] z-50 pointer-events-none">
        <motion.div
          className="h-full bg-gradient-to-r from-[#8A9A5B] via-[#E1A95F] to-white shadow-[0_0_8px_rgba(225,169,95,0.8)] origin-left"
          style={{ scaleX: scrollYProgress }}
        />
      </div>

      {/* 7. Floating Classy Scenery Sanctuary Switcher HUD (Interactive) */}
      <div className="fixed bottom-6 right-6 z-40 pointer-events-auto flex flex-col items-end gap-2">
        {/* Scenery Selector Popover */}
        <AnimatePresence>
          {isSelectorOpen && (
            <motion.div
              initial={{ opacity: 0, y: 15, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 15, scale: 0.95 }}
              transition={{ duration: 0.2 }}
              className="bg-[#08100C]/95 border border-[#E1A95F]/50 p-3 shadow-2xl backdrop-blur-xl w-64 text-left mb-2"
            >
              <div className="flex items-center justify-between pb-2 mb-2 border-b border-[#4A5D4E]/60 text-[10px] font-mono uppercase tracking-widest text-[#E1A95F]">
                <span className="flex items-center gap-1.5">
                  <Compass className="w-3.5 h-3.5" />
                  Natural Sanctuary View
                </span>
                <span className="text-[#8A9A5B]">{SCENERY_THEMES.length} Vistas</span>
              </div>

              <div className="flex flex-col gap-1.5">
                {SCENERY_THEMES.map((theme) => {
                  const isActive = theme.id === currentTheme.id;
                  return (
                    <button
                      key={theme.id}
                      onClick={() => {
                        onThemeChange(theme.id);
                        setIsSelectorOpen(false);
                      }}
                      className={`flex items-center gap-2.5 p-2 transition-all cursor-pointer text-left border ${
                        isActive
                          ? 'bg-[#1A2F23] border-[#E1A95F] text-[#F5EEDF] shadow-sm'
                          : 'bg-[#0F1A14]/70 border-transparent hover:border-[#4A5D4E] text-[#8A9A5B] hover:text-[#F5EEDF]'
                      }`}
                    >
                      <div className="w-8 h-8 rounded-sm overflow-hidden border border-[#4A5D4E] shrink-0">
                        <img
                          src={theme.imageSrc}
                          alt={theme.name}
                          className="w-full h-full object-cover"
                          referrerPolicy="no-referrer"
                        />
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="text-xs font-serif font-medium truncate text-[#F5EEDF]">
                          {theme.name}
                        </div>
                        <div className="text-[9px] font-mono text-[#8A9A5B] truncate">
                          {theme.subtitle}
                        </div>
                      </div>
                      {isActive && (
                        <div className="w-1.5 h-1.5 rounded-full bg-[#E1A95F] shadow-[0_0_6px_#E1A95F]" />
                      )}
                    </button>
                  );
                })}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Toggle HUD Button */}
        <button
          onClick={() => setIsSelectorOpen(!isSelectorOpen)}
          className="flex items-center gap-2.5 px-3.5 py-2 bg-[#08100C]/90 hover:bg-[#1A2F23] border border-[#E1A95F]/60 text-[#E1A95F] shadow-xl backdrop-blur-md transition-all cursor-pointer group hover:scale-[1.03]"
          title="Change Cinematic Scenery"
        >
          <div className="flex items-center gap-1.5 text-xs font-mono tracking-wider uppercase">
            <Eye className="w-3.5 h-3.5 text-[#E1A95F] group-hover:rotate-45 transition-transform" />
            <span className="hidden sm:inline font-cinzel text-[11px] text-[#F5EEDF] font-semibold">
              {currentTheme.name}
            </span>
          </div>

          <div className="h-3 w-[1px] bg-[#4A5D4E]" />

          <div className="text-[10px] font-mono text-[#8A9A5B]">
            {elevationDisplay}m
          </div>
        </button>
      </div>
    </div>
  );
};
