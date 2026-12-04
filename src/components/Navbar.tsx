import React, { useState, useEffect } from 'react';
import { 
  Compass
} from 'lucide-react';

interface NavbarProps {
  onOpenOracle: () => void;
  onScrollToHero?: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  onOpenOracle,
  onScrollToHero,
}) => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header 
      id="main-navbar"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled 
          ? 'bg-[#0F1A14]/95 backdrop-blur-md border-b border-[#E1A95F]/20 shadow-2xl py-3' 
          : 'bg-[#0F1A14]/70 backdrop-blur-sm border-b border-[#E1A95F]/10 py-4'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        
        {/* Brand & Emblem */}
        <a 
          href="#hero" 
          id="nav-brand-logo"
          onClick={(e) => {
            if (onScrollToHero) {
              e.preventDefault();
              onScrollToHero();
            }
          }}
          className="flex items-center gap-3 group cursor-pointer"
        >
          {/* Diamond Emblem Motif */}
          <div className="w-9 h-9 border-2 border-[#E1A95F] rotate-45 flex items-center justify-center shrink-0 group-hover:rotate-90 transition-transform duration-500 shadow-md shadow-[#E1A95F]/10">
            <div className="w-4 h-4 bg-[#E1A95F] transform group-hover:scale-90 transition-transform" />
          </div>
          
          <div>
            <div className="flex items-center gap-2">
              <span className="text-lg sm:text-xl tracking-[0.2em] font-bold text-[#E1A95F]">
                MOTIVATION MOJO
              </span>
            </div>
            <p className="text-[10px] text-[#8A9A5B] tracking-[0.15em] uppercase hidden sm:block">
              Break the Cycle of Stasis
            </p>
          </div>
        </a>

        {/* Action Controls & Navigation */}
        <div className="flex items-center gap-2 sm:gap-3">

          {/* Oracle Card Deck Trigger */}
          <button
            id="nav-oracle-btn"
            onClick={() => {
              onOpenOracle();
            }}
            className="flex items-center gap-1.5 px-3 py-1.5 bg-[#1A2F23] hover:bg-[#E1A95F] hover:text-[#0F1A14] border border-[#E1A95F]/30 text-[#E1A95F] text-xs font-semibold uppercase tracking-wider transition-colors cursor-pointer"
            title="Daily Oracle Wisdom"
          >
            <Compass className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Oracle</span>
          </button>

        </div>
      </div>
    </header>
  );
};
