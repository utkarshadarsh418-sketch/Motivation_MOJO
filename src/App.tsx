import React, { useState, useEffect, useRef } from 'react';
import Lenis from 'lenis';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { ExcuseInputEngine } from './components/ExcuseInputEngine';
import { MojoResultDisplay } from './components/MojoResultDisplay';
import { MojoOracleDeck } from './components/MojoOracleDeck';
import { QuoteCardModal } from './components/QuoteCardModal';
import { Footer } from './components/Footer';
import { NatureAtmosphereCanvas } from './components/NatureAtmosphereCanvas';
import { CinematicSceneryViewport, SCENERY_THEMES } from './components/CinematicSceneryViewport';
import { MojoResponse, MojoMode, MojoTone } from './types';
import { EXCUSE_SCENARIOS } from './data/excusePresets';

export default function App() {
  // Default to first scenario so app opens with a complete, inspiring spark
  const [activeMojo, setActiveMojo] = useState<MojoResponse>(EXCUSE_SCENARIOS[0].sampleResponse);
  const [isLoading, setIsLoading] = useState(false);
  const [externalExcuse, setExternalExcuse] = useState('');
  const lenisRef = useRef<Lenis | null>(null);

  // Initialize kinetic smooth scrolling engine
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.25,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), // Exponential smooth easing curve
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
      wheelMultiplier: 0.95,
      touchMultiplier: 1.5,
      infinite: false,
    });

    lenisRef.current = lenis;

    function raf(time: number) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    const rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);
  
  // Cinematic Scenery Sanctuary state
  const [activeThemeId, setActiveThemeId] = useState<string>('alpine-summit');
  const currentTheme = SCENERY_THEMES.find(t => t.id === activeThemeId) || SCENERY_THEMES[0];

  // Modals & Drawers
  const [isOracleOpen, setIsOracleOpen] = useState(false);
  const [isQuoteCardOpen, setIsQuoteCardOpen] = useState(false);
  const [quoteCardData, setQuoteCardData] = useState<MojoResponse | null>(null);

  // Smooth scroll utility using Lenis
  const scrollToTarget = (target: string | HTMLElement | number, offset = 0) => {
    if (lenisRef.current) {
      lenisRef.current.scrollTo(target, {
        offset,
        duration: 1.4,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      });
    } else {
      if (typeof target === 'number') {
        window.scrollTo({ top: target, behavior: 'smooth' });
      } else {
        const elem = typeof target === 'string' ? document.querySelector(target) : target;
        if (elem) {
          elem.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }
    }
  };

  // Generate Mojo via API with fallback
  const handleGenerateMojo = async (excuse: string, tone: MojoTone, mode: MojoMode) => {
    setIsLoading(true);

    try {
      const response = await fetch('/api/mojo/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ excuse, tone, mode }),
      });

      if (!response.ok) {
        throw new Error('API request failed');
      }

      const data: MojoResponse = await response.json();
      setActiveMojo(data);
      setIsLoading(false);

      // Smoothly glide down to result
      setTimeout(() => {
        scrollToTarget('#mojo-result-card', -20);
      }, 120);
    } catch (error) {
      console.warn('Using client-side fallback generator:', error);
      
      // Look for a matching or randomized scenario fallback
      const matchingPreset = EXCUSE_SCENARIOS.find(s => 
        excuse.toLowerCase().includes(s.label.toLowerCase()) || 
        s.excuseText.toLowerCase().includes(excuse.toLowerCase())
      ) || EXCUSE_SCENARIOS[Math.floor(Math.random() * EXCUSE_SCENARIOS.length)];

      const fallbackResult: MojoResponse = {
        ...matchingPreset.sampleResponse,
        id: `mojo-fallback-${Date.now()}`,
        originalExcuse: excuse,
        tone: tone,
        timestamp: Date.now(),
      };

      setActiveMojo(fallbackResult);
      setIsLoading(false);

      setTimeout(() => {
        scrollToTarget('#mojo-result-card', -20);
      }, 120);
    }
  };

  // Quote Card Modal trigger
  const handleOpenQuoteCard = (data: MojoResponse) => {
    setQuoteCardData(data);
    setIsQuoteCardOpen(true);
  };

  const handleScrollToGenerator = () => {
    scrollToTarget('#generator-section', -30);
  };

  const handleSelectExcuseFromHero = (excuse: string) => {
    setExternalExcuse(excuse);
    handleScrollToGenerator();
  };

  return (
    <div className="min-h-screen bg-[#08100C] text-[#F5EEDF] selection:bg-[#E1A95F] selection:text-[#08100C] relative overflow-x-hidden font-serif">
      
      {/* Dynamic Multi-Layer Cinematic Scenery Viewport & Scroll-Driven Parallax */}
      <CinematicSceneryViewport
        activeThemeId={activeThemeId}
        onThemeChange={setActiveThemeId}
      />

      {/* Dynamic Ambient Nature & Starlight Particles Canvas */}
      <NatureAtmosphereCanvas primaryHue={currentTheme.atmosphereHue} />

      {/* Top Fixed Header Navbar */}
      <Navbar
        onOpenOracle={() => setIsOracleOpen(true)}
        onScrollToHero={() => scrollToTarget(0)}
      />

      {/* Hero Section with Multi-layer Parallax & Scroll-driven Visuals */}
      <HeroSection
        onSelectExcuse={handleSelectExcuseFromHero}
        onScrollToGenerator={handleScrollToGenerator}
        activeThemeImage={currentTheme.imageSrc}
      />

      {/* Main Excuse Input Chamber & Tone/Mode Selectors */}
      <ExcuseInputEngine
        onGenerate={handleGenerateMojo}
        isLoading={isLoading}
        externalExcuse={externalExcuse}
      />

      {/* Result Display: Witty Comebacks, Soulful Shayari, 3-Step Plan, Speeches, Mantras */}
      {activeMojo && (
        <MojoResultDisplay
          data={activeMojo}
          onOpenQuoteCard={handleOpenQuoteCard}
        />
      )}

      {/* Nature Wisdom Oracle Deck Modal */}
      <MojoOracleDeck
        isOpen={isOracleOpen}
        onClose={() => setIsOracleOpen(false)}
      />

      {/* Social Quote Card Generator Modal */}
      <QuoteCardModal
        isOpen={isQuoteCardOpen}
        onClose={() => setIsQuoteCardOpen(false)}
        data={quoteCardData}
      />

      {/* Nature Sanctuary Footer */}
      <Footer onScrollToTop={() => scrollToTarget(0)} />
      
    </div>
  );
}

