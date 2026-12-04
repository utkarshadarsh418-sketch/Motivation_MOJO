import React from 'react';
import { ArrowUp } from 'lucide-react';

interface FooterProps {
  onScrollToTop?: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onScrollToTop }) => {
  const scrollToTop = () => {
    if (onScrollToTop) {
      onScrollToTop();
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <footer className="relative bg-[#0F1A14] border-t border-[#4A5D4E] text-[#8A9A5B] pt-16 pb-12 px-4 sm:px-6 lg:px-8 overflow-hidden font-serif">
      
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-8 pb-12 border-b border-[#4A5D4E]">
        
        {/* Brand & Manifesto */}
        <div className="flex flex-col items-center md:items-start text-center md:text-left max-w-md">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-7 h-7 border border-[#E1A95F] flex items-center justify-center bg-[#1A2F23] rotate-45">
              <div className="w-2.5 h-2.5 bg-[#E1A95F] -rotate-45" />
            </div>
            <span className="font-cinzel text-lg text-white tracking-[0.25em] font-light">
              MOTIVATION <span className="text-[#E1A95F]">MOJO</span>
            </span>
          </div>

          <p className="text-xs text-[#8A9A5B] leading-relaxed">
            A sanctuary where human resistance meets nature-grounded wisdom, razor-sharp comebacks, soulful Urdu/Hindi verse, and micro-momentum blueprints.
          </p>
        </div>

        {/* Philosophy Quote */}
        <div className="text-center md:text-right max-w-sm">
          <blockquote className="italic text-sm text-white/90 mb-1">
            "The forest does not ask if it is ready to bloom. It simply roots deep into the earth and reaches toward the sun."
          </blockquote>
          <span className="text-[10px] font-mono uppercase tracking-widest text-[#E1A95F]">
            — Ancient Arbor Principle
          </span>
        </div>

        {/* Scroll Back to Top */}
        <button
          onClick={scrollToTop}
          className="px-4 py-2.5 bg-[#1A2F23] hover:bg-[#0F1A14] border border-[#4A5D4E] hover:border-[#E1A95F] text-[#8A9A5B] hover:text-[#E1A95F] flex items-center gap-2 text-xs font-mono uppercase tracking-widest transition-all cursor-pointer"
        >
          <span>Ascend</span>
          <ArrowUp className="w-3.5 h-3.5 text-[#E1A95F]" />
        </button>

      </div>

      {/* Bottom Sub-bar */}
      <div className="max-w-7xl mx-auto pt-6 flex flex-col sm:flex-row items-center justify-between text-[11px] text-[#8A9A5B] gap-4 font-mono uppercase tracking-wider">
        <p>
          Motivation Mojo — Timeless Momentum Sanctuary
        </p>

        <div className="flex items-center gap-3 text-[10px] text-[#8A9A5B]">
          <span>Grounded in Nature</span>
          <span>•</span>
          <span>Unshakable Stoic Resolve</span>
        </div>
      </div>
    </footer>
  );
};

