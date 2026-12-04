import React, { useState, useEffect, useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { 
  Flame, 
  Sparkles, 
  Scissors, 
  Shuffle, 
  Layers, 
  Feather, 
  Zap, 
  MessageSquare, 
  Compass, 
  Smile, 
  ListOrdered, 
  ArrowRight, 
  Trees
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { MojoMode, MojoTone } from '../types';
import { EXCUSE_SCENARIOS } from '../data/excusePresets';

interface ExcuseInputEngineProps {
  onGenerate: (excuse: string, tone: MojoTone, mode: MojoMode) => Promise<void>;
  isLoading: boolean;
  externalExcuse?: string;
}

const TONES: { id: MojoTone; label: string; icon: string; desc: string }[] = [
  { id: 'drill-sergeant', label: 'Tough Love', icon: '🪖', desc: 'Raw reality check without excuses' },
  { id: 'witty-best-friend', label: 'Witty Friend', icon: '😏', desc: 'Playful roasts & sharp clarity' },
  { id: 'zen-sage', label: 'Zen Sage', icon: '🧘', desc: 'Ancient calm & stoic stillness' },
  { id: 'poetic-philosopher', label: 'Poetic Soul (Shayari)', icon: '📜', desc: 'Soulful verse & deep reflection' },
  { id: 'empathetic-coach', label: 'Empathetic Guide', icon: '🤝', desc: 'Gentle nervous-system grounding' },
];

const MODES: { id: MojoMode; label: string; icon: any }[] = [
  { id: 'all-in-one', label: 'All-in-One Revelation', icon: Layers },
  { id: 'shayari', label: 'Soulful Verse', icon: Feather },
  { id: 'excuse-buster', label: 'Friction Breaker', icon: Zap },
  { id: 'action-plan', label: '3-Step Blueprint', icon: ListOrdered },
  { id: 'speech', label: 'Cinematic Monologue', icon: MessageSquare },
  { id: 'wisdom', label: 'Stoic Insight', icon: Compass },
  { id: 'jokes', label: 'Satire & Wit', icon: Smile },
];

export const ExcuseInputEngine: React.FC<ExcuseInputEngineProps> = ({
  onGenerate,
  isLoading,
  externalExcuse = '',
}) => {
  const [excuse, setExcuse] = useState(externalExcuse);
  const [tone, setTone] = useState<MojoTone>('drill-sergeant');
  const [mode, setMode] = useState<MojoMode>('all-in-one');
  const [isShredding, setIsShredding] = useState(false);

  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'center center'],
  });

  const cardY = useTransform(scrollYProgress, [0, 1], [60, 0]);
  const cardOpacity = useTransform(scrollYProgress, [0, 0.8], [0.3, 1]);

  useEffect(() => {
    if (externalExcuse) {
      setExcuse(externalExcuse);
    }
  }, [externalExcuse]);

  const handleRandomExcuse = () => {
    const randomScenario = EXCUSE_SCENARIOS[Math.floor(Math.random() * EXCUSE_SCENARIOS.length)];
    setExcuse(randomScenario.excuseText);
  };

  const handleSubmit = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!excuse.trim() || isLoading) return;

    // Trigger Excuse Shredder Animation
    setIsShredding(true);

    setTimeout(async () => {
      try {
        await onGenerate(excuse.trim(), tone, mode);
        setIsShredding(false);
        confetti({
          particleCount: 50,
          spread: 60,
          origin: { y: 0.7 },
          colors: ['#E1A95F', '#8A9A5B', '#F5EEDF', '#2D4F3C'],
        });
      } catch (err) {
        setIsShredding(false);
      }
    }, 650);
  };

  return (
    <section 
      id="generator-section"
      ref={sectionRef}
      className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-16 scroll-mt-24 relative z-10"
    >
      <motion.div 
        style={{ y: cardY, opacity: cardOpacity }}
        className="relative cinematic-glass border border-[#E1A95F]/30 p-6 sm:p-10 md:p-12 shadow-2xl backdrop-blur-2xl overflow-hidden"
      >
        
        {/* Glow ambient background aura */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-[#E1A95F]/10 rounded-full blur-3xl pointer-events-none -mr-24 -mt-24" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#2D4F3C]/35 rounded-full blur-3xl pointer-events-none -ml-24 -mb-24" />

        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-10 relative z-10">
          <div className="flex items-center justify-center gap-3 mb-3">
            <div className="h-[1px] w-8 sm:w-12 bg-[#E1A95F]/60" />
            <span className="text-[#E1A95F] text-xs tracking-[0.4em] uppercase font-cinzel font-medium">
              01. The Crucible of Momentum
            </span>
            <div className="h-[1px] w-8 sm:w-12 bg-[#E1A95F]/60" />
          </div>

          <h2 className="font-serif-display text-3xl sm:text-4xl md:text-5xl text-[#F5EEDF] font-light tracking-tight">
            Transmute Friction into <span className="italic gold-shimmer-text">Action.</span>
          </h2>
          <p className="text-sm sm:text-base text-[#8A9A5B] mt-2.5 font-serif font-light max-w-xl mx-auto">
            Name your hesitation, fatigue, or self-doubt. The engine will shred the barrier and forge clear forward velocity.
          </p>
        </div>

        {/* Quick Scenario Pills */}
        <div className="mb-6 relative z-10">
          <div className="flex items-center justify-between text-xs font-mono uppercase tracking-wider text-[#8A9A5B] mb-3">
            <span className="flex items-center gap-1.5">
              <Trees className="w-3.5 h-3.5 text-[#E1A95F]" />
              Select Common Barrier:
            </span>
            <button
              type="button"
              onClick={handleRandomExcuse}
              className="flex items-center gap-1.5 text-[#E1A95F] hover:text-white transition-colors cursor-pointer"
            >
              <Shuffle className="w-3.5 h-3.5" />
              <span>Shuffle Prompt</span>
            </button>
          </div>

          <div className="flex flex-wrap gap-2">
            {EXCUSE_SCENARIOS.map((sc) => (
              <button
                key={sc.id}
                type="button"
                id={`scenario-pill-${sc.id}`}
                onClick={() => {
                  setExcuse(sc.excuseText);
                }}
                className={`px-3.5 py-1.5 text-xs font-mono uppercase tracking-wider border transition-all duration-200 cursor-pointer ${
                  excuse === sc.excuseText
                    ? 'bg-[#08100C] border-[#E1A95F] text-[#E1A95F] shadow-[0_0_12px_rgba(225,169,95,0.25)]'
                    : 'bg-[#08100C]/60 border-[#4A5D4E] text-[#8A9A5B] hover:border-[#E1A95F]/70 hover:text-[#F5EEDF]'
                }`}
              >
                {sc.label}
              </button>
            ))}
          </div>
        </div>

        {/* Interactive Text Input Chamber with Shredder Animation */}
        <form onSubmit={handleSubmit} className="relative z-10 mb-8">
          <div 
            className={`relative border transition-all duration-300 ${
              isShredding 
                ? 'border-red-500 bg-red-950/40' 
                : 'border-[#4A5D4E] focus-within:border-[#E1A95F] bg-[#08100C]/80 shadow-2xl'
            }`}
          >
            {/* Shredding Overlay */}
            {isShredding && (
              <div className="absolute inset-0 bg-[#08100C]/90 backdrop-blur-sm z-30 flex flex-col items-center justify-center text-center p-4 animate-pulse">
                <Scissors className="w-8 h-8 text-[#E1A95F] animate-bounce mb-2" />
                <span className="text-base font-bold text-[#E1A95F] font-mono uppercase tracking-widest">
                  DISSOLVING RESISTANCE & CHANNELLING MOJO...
                </span>
                <span className="text-xs text-[#8A9A5B] mt-1 font-serif">Aligning with natural momentum...</span>
              </div>
            )}

            <textarea
              id="excuse-textarea"
              value={excuse}
              onChange={(e) => setExcuse(e.target.value)}
              placeholder="e.g. 'I feel paralyzed because this project is intimidating and I do not know where to start...'"
              rows={4}
              className="w-full bg-transparent text-[#E1A95F] placeholder-[#8A9A5B]/40 p-5 text-base sm:text-lg focus:outline-none resize-none font-serif leading-relaxed"
              disabled={isLoading || isShredding}
            />

            {/* Input bottom utility bar */}
            <div className="flex items-center justify-between px-4 py-3 bg-[#08100C] border-t border-[#4A5D4E]">
              <div className="flex items-center gap-2">
                {excuse.length > 0 && (
                  <button
                    type="button"
                    onClick={() => setExcuse('')}
                    className="text-xs font-mono uppercase tracking-wider text-[#8A9A5B] hover:text-red-400 transition-colors cursor-pointer"
                  >
                    Clear Text
                  </button>
                )}
              </div>

              <span className="text-[11px] text-[#8A9A5B] font-mono tracking-widest uppercase">
                {excuse.length} CHARACTERS
              </span>
            </div>
          </div>

          {/* Tone Selector */}
          <div className="mt-8">
            <label className="block text-xs font-mono uppercase tracking-[0.2em] text-[#8A9A5B] mb-3">
              Select Mojo Tone Archetype:
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
              {TONES.map((t) => (
                <button
                  key={t.id}
                  type="button"
                  id={`tone-btn-${t.id}`}
                  onClick={() => {
                    setTone(t.id);
                  }}
                  className={`p-3.5 text-left border transition-all duration-200 cursor-pointer ${
                    tone === t.id
                      ? 'bg-[#08100C] border-[#E1A95F] text-[#E1A95F] shadow-[0_0_15px_rgba(225,169,95,0.2)]'
                      : 'bg-[#08100C]/50 border-[#4A5D4E] text-[#8A9A5B] hover:border-[#E1A95F]/60 hover:text-white'
                  }`}
                >
                  <div className="flex items-center gap-1.5 mb-1.5">
                    <span className="text-base">{t.icon}</span>
                    <span className={`text-xs font-bold font-serif ${tone === t.id ? 'text-[#E1A95F]' : 'text-[#F5EEDF]'}`}>
                      {t.label}
                    </span>
                  </div>
                  <p className="text-[10px] text-[#8A9A5B] line-clamp-1 font-mono uppercase">
                    {t.desc}
                  </p>
                </button>
              ))}
            </div>
          </div>

          {/* Mode Selector */}
          <div className="mt-7">
            <label className="block text-xs font-mono uppercase tracking-[0.2em] text-[#8A9A5B] mb-3">
              Select Revelation Scope:
            </label>
            <div className="flex flex-wrap gap-2">
              {MODES.map((m) => {
                const Icon = m.icon;
                const isSelected = mode === m.id;
                return (
                  <button
                    key={m.id}
                    type="button"
                    id={`mode-btn-${m.id}`}
                    onClick={() => {
                      setMode(m.id);
                    }}
                    className={`flex items-center gap-2 px-4 py-2.5 text-xs font-mono uppercase tracking-wider border transition-all cursor-pointer ${
                      isSelected
                        ? 'bg-[#08100C] border-[#E1A95F] text-[#E1A95F] shadow-[0_0_12px_rgba(225,169,95,0.25)]'
                        : 'bg-[#08100C]/50 border-[#4A5D4E] text-[#8A9A5B] hover:text-white hover:border-[#E1A95F]/60'
                    }`}
                  >
                    <Icon className="w-3.5 h-3.5" />
                    <span>{m.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Action Submit Button */}
          <div className="mt-9 flex flex-col sm:flex-row items-center justify-between gap-4 pt-5 border-t border-[#4A5D4E]/50">
            <div className="text-xs text-[#8A9A5B] flex items-center gap-2 font-serif italic">
              <Sparkles className="w-4 h-4 text-[#E1A95F]" />
              <span>Includes witty comeback, Urdu/Hindi verse, monologue & 3-step action sprint</span>
            </div>

            <button
              type="submit"
              id="shred-and-ignite-btn"
              disabled={!excuse.trim() || isLoading || isShredding}
              className={`w-full sm:w-auto px-9 py-4 text-xs font-bold uppercase tracking-[0.3em] font-cinzel flex items-center justify-center gap-3 transition-all duration-300 cursor-pointer shadow-xl ${
                !excuse.trim() || isLoading || isShredding
                  ? 'bg-[#1C3326] text-[#8A9A5B] cursor-not-allowed border border-[#4A5D4E]'
                  : 'bg-[#E1A95F] text-[#08100C] hover:bg-white hover:text-[#08100C] shadow-[0_0_20px_rgba(225,169,95,0.4)] hover:scale-[1.02]'
              }`}
            >
              {isLoading || isShredding ? (
                <>
                  <div className="w-4 h-4 border-2 border-[#08100C] border-t-transparent rounded-full animate-spin" />
                  <span>Channeling Revelation...</span>
                </>
              ) : (
                <>
                  <Flame className="w-4 h-4 fill-[#08100C]" />
                  <span>Summon Mojo</span>
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
          </div>
        </form>

      </motion.div>
    </section>
  );
};

