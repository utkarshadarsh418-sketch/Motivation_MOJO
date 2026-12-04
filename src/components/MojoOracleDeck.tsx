import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  X, 
  RotateCw, 
  Flame, 
  Trees, 
  Waves, 
  Wind, 
  Sun, 
  Copy, 
  Check, 
  Sparkles,
  Mountain,
  Compass,
  Layers
} from 'lucide-react';
import confetti from 'canvas-confetti';
import celestialForestImg from '../assets/images/cinematic_celestial_forest_1787425896662.jpg';
import { OracleCard } from '../types';
import { ORACLE_CARDS } from '../data/excusePresets';

interface MojoOracleDeckProps {
  isOpen: boolean;
  onClose: () => void;
}

export const MojoOracleDeck: React.FC<MojoOracleDeckProps> = ({
  isOpen,
  onClose,
}) => {
  const [selectedFilter, setSelectedFilter] = useState<string>('All');
  const [drawnHistory, setDrawnHistory] = useState<string[]>([]);
  const [selectedCard, setSelectedCard] = useState<OracleCard>(() => {
    const initialCard = ORACLE_CARDS[0];
    return initialCard;
  });
  const [isDrawing, setIsDrawing] = useState(false);
  const [copied, setCopied] = useState(false);

  // Initialize drawn history on first open
  useEffect(() => {
    if (isOpen && drawnHistory.length === 0) {
      const firstCard = ORACLE_CARDS[Math.floor(Math.random() * ORACLE_CARDS.length)];
      setSelectedCard(firstCard);
      setDrawnHistory([firstCard.id]);
    }
  }, [isOpen]);

  if (!isOpen) return null;

  // Filter pool based on selected element
  const getPool = (filter: string) => {
    if (filter === 'All') return ORACLE_CARDS;
    return ORACLE_CARDS.filter(c => 
      c.natureElement.toLowerCase().includes(filter.toLowerCase()) ||
      c.title.toLowerCase().includes(filter.toLowerCase())
    );
  };

  const currentPool = getPool(selectedFilter);

  // Draw a guaranteed unique card without repetition
  const handleDrawCard = async () => {
    setIsDrawing(true);

    // 1. Find cards in the pool that have NOT been drawn yet
    const unshownCards = currentPool.filter(c => !drawnHistory.includes(c.id));

    if (unshownCards.length > 0) {
      // Pick randomly among unseen cards
      const nextCard = unshownCards[Math.floor(Math.random() * unshownCards.length)];
      
      setTimeout(() => {
        setSelectedCard(nextCard);
        setDrawnHistory(prev => [...prev, nextCard.id]);
        setIsDrawing(false);
        confetti({
          particleCount: 50,
          spread: 60,
          origin: { y: 0.65 },
          colors: ['#E1A95F', '#8A9A5B', '#F5EEDF'],
        });
      }, 350);
      return;
    }

    // 2. If all local cards in this category have been exhausted, request a dynamically generated new card from AI
    try {
      const response = await fetch('/api/mojo/oracle', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ 
          element: selectedFilter,
          excludeTitles: ORACLE_CARDS.map(c => c.title)
        }),
      });

      if (response.ok) {
        const dynamicCard: OracleCard = await response.json();
        setSelectedCard(dynamicCard);
        setDrawnHistory(prev => [...prev, dynamicCard.id]);
        setIsDrawing(false);
        confetti({
          particleCount: 55,
          spread: 70,
          origin: { y: 0.65 },
          colors: ['#E1A95F', '#8A9A5B', '#F5EEDF'],
        });
        return;
      }
    } catch (e) {
      console.warn('AI Oracle draw fallback:', e);
    }

    // 3. Fallback: If AI fails and pool was exhausted, recycle pool excluding the current card
    const nonImmediateCards = currentPool.filter(c => c.id !== selectedCard.id);
    const fallbackNext = nonImmediateCards[Math.floor(Math.random() * nonImmediateCards.length)] || currentPool[0];
    
    setTimeout(() => {
      setSelectedCard(fallbackNext);
      setDrawnHistory(prev => [...prev, fallbackNext.id]);
      setIsDrawing(false);
      confetti({
        particleCount: 40,
        spread: 50,
        origin: { y: 0.65 },
        colors: ['#E1A95F', '#8A9A5B', '#F5EEDF'],
      });
    }, 350);
  };

  const handleCopyFortune = () => {
    const fortuneText = `🔮 MOTIVATION MOJO ORACLE: ${selectedCard.title} (${selectedCard.natureElement})\n\n"${selectedCard.mantra}"\n\n🌿 Wisdom Insight: ${selectedCard.insight}\n\n🏛️ Stoic Quote: "${selectedCard.stoicQuote}" — ${selectedCard.author}\n\n🎯 Actionable Quest: ${selectedCard.microQuest}`;
    navigator.clipboard.writeText(fortuneText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const getElementIcon = (iconName: string) => {
    switch (iconName) {
      case 'Flame': return <Flame className="w-5 h-5 text-[#E1A95F]" />;
      case 'Waves': return <Waves className="w-5 h-5 text-[#38bdf8]" />;
      case 'Wind': return <Wind className="w-5 h-5 text-[#8A9A5B]" />;
      case 'Sun': return <Sun className="w-5 h-5 text-[#fbbf24]" />;
      case 'Mountain': return <Mountain className="w-5 h-5 text-[#E1A95F]" />;
      default: return <Trees className="w-5 h-5 text-[#8A9A5B]" />;
    }
  };

  const elements = ['All', 'Earth', 'Fire', 'Water', 'Air', 'Light', 'Cosmos'];

  return (
    <div 
      id="oracle-modal-overlay"
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-[#08100C]/90 backdrop-blur-2xl animate-in fade-in duration-300 overflow-y-auto"
    >
      <div 
        id="oracle-modal-card"
        className="relative w-full max-w-xl bg-[#0F1A14] border border-[#E1A95F]/40 shadow-2xl p-5 sm:p-7 text-center text-[#F5EEDF] overflow-hidden my-auto flex flex-col justify-between"
      >
        {/* Subtle Nature Backdrop Layer */}
        <div className="absolute inset-0 z-0 opacity-20 pointer-events-none">
          <img
            src={celestialForestImg}
            alt="Celestial Nature"
            className="w-full h-full object-cover filter brightness-50 contrast-125"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0F1A14] via-[#0F1A14]/80 to-[#0F1A14]" />
        </div>

        {/* Close Button */}
        <button
          onClick={() => {
            onClose();
          }}
          className="absolute top-4 right-4 p-2 bg-[#08100C] border border-[#4A5D4E] text-[#8A9A5B] hover:text-[#E1A95F] hover:border-[#E1A95F] transition-all cursor-pointer z-20 shadow-md"
          title="Close Oracle"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Header */}
        <div className="relative z-10 mb-3">
          <div className="flex items-center justify-center gap-2 mb-1">
            <Compass className="w-3.5 h-3.5 text-[#E1A95F] animate-spin" style={{ animationDuration: '24s' }} />
            <span className="text-[#E1A95F] text-[10px] sm:text-xs tracking-[0.4em] uppercase font-mono">
              The Oracle Sanctuary
            </span>
          </div>
          <h3 className="font-serif-display text-2xl sm:text-3xl text-white font-light">
            Wisdom & Stoic <span className="italic gold-shimmer-text">Fortune Deck</span>
          </h3>
          
          <div className="flex items-center justify-center gap-3 mt-1.5 text-[11px] text-[#8A9A5B] font-mono">
            <span className="flex items-center gap-1">
              <Layers className="w-3 h-3 text-[#E1A95F]" />
              {ORACLE_CARDS.length}+ Unique Archetypes
            </span>
            <span>•</span>
            <span className="text-[#E1A95F]">
              Unique Drawn: {drawnHistory.length}
            </span>
          </div>
        </div>

        {/* Element Filter Tags */}
        <div className="relative z-10 flex items-center justify-center gap-1.5 flex-wrap mb-3.5">
          {elements.map((elem) => (
            <button
              key={elem}
              onClick={() => {
                setSelectedFilter(elem);
              }}
              className={`px-3 py-1 text-[10px] font-mono uppercase tracking-wider border transition-all cursor-pointer ${
                selectedFilter === elem
                  ? 'bg-[#1A2F23] border-[#E1A95F] text-[#E1A95F] shadow-[0_0_10px_rgba(225,169,95,0.3)]'
                  : 'bg-[#08100C]/70 border-[#4A5D4E] text-[#8A9A5B] hover:text-[#E1A95F] hover:border-[#E1A95F]/50'
              }`}
            >
              {elem}
            </button>
          ))}
        </div>

        {/* Card Display with Smooth Flip & Entry Animations */}
        <AnimatePresence mode="wait">
          <motion.div
            key={selectedCard.id}
            initial={{ opacity: 0, scale: 0.95, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: -10 }}
            transition={{ duration: 0.3 }}
            className="relative z-10 w-full max-w-md mx-auto bg-[#08100C]/90 border border-[#E1A95F] p-5 sm:p-6 shadow-2xl flex flex-col justify-between my-2 text-left backdrop-blur-md"
          >
            {/* Card Top: Nature Element & Unique Identifier */}
            <div className="flex items-center justify-between border-b border-[#4A5D4E]/60 pb-3">
              <div className="flex items-center gap-2">
                {getElementIcon(selectedCard.elementIcon)}
                <span className="font-mono text-xs uppercase tracking-wider font-bold text-[#E1A95F]">
                  {selectedCard.natureElement}
                </span>
              </div>
              <span className="text-[9px] font-mono text-[#8A9A5B] uppercase tracking-widest px-2 py-0.5 border border-[#4A5D4E] bg-[#0F1A14]">
                UNIQUE FORTUNE
              </span>
            </div>

            {/* Card Center: Title & Mantra */}
            <div className="my-3.5">
              <h4 className="font-serif-display text-xl sm:text-2xl font-light text-white mb-1">
                {selectedCard.title}
              </h4>
              <p className="text-xs sm:text-sm font-serif italic text-[#E1A95F] mb-3 leading-relaxed">
                "{selectedCard.mantra}"
              </p>

              <div className="p-3.5 bg-[#1A2F23]/80 border border-[#4A5D4E]/70 text-xs sm:text-[13px] text-[#F5EEDF]/90 leading-relaxed font-serif">
                <strong className="text-[#8A9A5B] block mb-1 font-mono uppercase tracking-wider text-[10px]">
                  Root Insight
                </strong>
                {selectedCard.insight}
              </div>
            </div>

            {/* Card Bottom: Stoic Quote & Micro Quest */}
            <div className="border-t border-[#4A5D4E]/60 pt-3 text-left">
              <blockquote className="text-xs text-[#F5EEDF]/85 italic mb-2 font-serif">
                "{selectedCard.stoicQuote}" — <span className="text-[#E1A95F] not-italic font-mono uppercase text-[10px]">{selectedCard.author}</span>
              </blockquote>
              
              <div className="text-[11px] text-[#E1A95F] bg-[#1A2F23] px-3 py-2 border border-[#E1A95F]/30 font-mono flex items-start gap-2">
                <Sparkles className="w-3.5 h-3.5 text-[#E1A95F] shrink-0 mt-0.5" />
                <div>
                  <strong className="text-white uppercase tracking-wider text-[9px] block">Daily Micro-Quest</strong>
                  <span>{selectedCard.microQuest}</span>
                </div>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Bottom Actions: Draw Unique Card & Copy Fortune */}
        <div className="relative z-10 flex flex-col sm:flex-row items-center justify-center gap-3 pt-3">
          <button
            onClick={handleCopyFortune}
            className="w-full sm:w-auto px-4 py-2.5 bg-[#08100C] hover:bg-[#1A2F23] border border-[#4A5D4E] hover:border-[#E1A95F] text-[#8A9A5B] hover:text-[#E1A95F] text-xs font-mono uppercase tracking-wider flex items-center justify-center gap-1.5 transition-all cursor-pointer"
          >
            {copied ? <Check className="w-3.5 h-3.5 text-[#E1A95F]" /> : <Copy className="w-3.5 h-3.5" />}
            <span>{copied ? 'Copied Card' : 'Copy Card'}</span>
          </button>

          <button
            id="oracle-draw-another-btn"
            onClick={handleDrawCard}
            disabled={isDrawing}
            className="w-full sm:w-auto px-7 py-2.5 bg-[#E1A95F] hover:bg-white text-[#08100C] font-bold text-xs uppercase tracking-[0.25em] font-cinzel flex items-center justify-center gap-2 transition-all cursor-pointer shadow-[0_0_15px_rgba(225,169,95,0.35)] hover:scale-[1.02]"
          >
            <RotateCw className={`w-3.5 h-3.5 ${isDrawing ? 'animate-spin' : ''}`} />
            <span>{isDrawing ? 'Divining...' : 'Draw Another Card'}</span>
          </button>
        </div>

      </div>
    </div>
  );
};
