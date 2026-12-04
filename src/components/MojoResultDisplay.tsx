import React, { useState, useEffect, useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { 
  Share2, 
  Copy, 
  Check, 
  Sparkles, 
  Feather, 
  Compass, 
  Smile, 
  ListOrdered, 
  MessageSquare, 
  Zap
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { MojoResponse, ActionStep } from '../types';

interface MojoResultDisplayProps {
  data: MojoResponse;
  onOpenQuoteCard: (data: MojoResponse) => void;
}

export const MojoResultDisplay: React.FC<MojoResultDisplayProps> = ({
  data,
  onOpenQuoteCard,
}) => {
  const [copied, setCopied] = useState(false);
  const [activeTab, setActiveTab] = useState<'all' | 'comeback' | 'shayari' | 'action' | 'speech' | 'wisdom'>('all');
  const [actionSteps, setActionSteps] = useState<ActionStep[]>(data.actionPlan?.steps || []);
  const [allStepsCompleted, setAllStepsCompleted] = useState(false);

  const containerRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'start center'],
  });

  const cardY = useTransform(scrollYProgress, [0, 1], [50, 0]);
  const cardOpacity = useTransform(scrollYProgress, [0, 0.8], [0.3, 1]);

  useEffect(() => {
    setActionSteps(data.actionPlan?.steps || []);
    setAllStepsCompleted(false);
  }, [data]);

  const handleCopyAll = () => {
    const text = `🔥 MOTIVATION MOJO 🔥\n\nExcuse: "${data.originalExcuse}"\n\n⚡ THE COMEBACK:\n${data.wittyComeback}\n\n📜 SHAYARI:\n${data.shayari.urduHindi}\n${data.shayari.englishTranslation}\n\n🎯 3-STEP ACTION PLAN:\n${actionSteps.map(s => `${s.stepNumber}. ${s.action}`).join('\n')}\n\n💎 POWER MANTRA:\n"${data.powerMantra}"\n\nGenerated with Motivation Mojo 🌲`;
    
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const handleToggleStep = (stepNumber: number) => {
    const updated = actionSteps.map(step => {
      if (step.stepNumber === stepNumber) {
        return { ...step, completed: !step.completed };
      }
      return step;
    });
    setActionSteps(updated);

    const isFinished = updated.every(s => s.completed);
    if (isFinished && !allStepsCompleted) {
      setAllStepsCompleted(true);
      confetti({
        particleCount: 70,
        spread: 80,
        origin: { y: 0.6 },
        colors: ['#E1A95F', '#8A9A5B', '#F5EEDF', '#2D4F3C'],
      });
    }
  };

  const completedCount = actionSteps.filter(s => s.completed).length;
  const progressPercent = actionSteps.length > 0 ? (completedCount / actionSteps.length) * 100 : 0;

  return (
    <section 
      id="mojo-result-card"
      ref={containerRef}
      className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 scroll-mt-24 relative z-10"
    >
      <motion.div 
        style={{ y: cardY, opacity: cardOpacity }}
        className="relative"
      >
        {/* Top Sequence & Mood Shift Badge */}
        <div className="mb-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="h-[1px] w-8 sm:w-12 bg-[#E1A95F]/70" />
            <span className="text-[#E1A95F] text-xs sm:text-sm tracking-[0.4em] uppercase font-cinzel font-medium">
              02. The Sacred Revelation
            </span>
          </div>

          <div className="flex items-center gap-3">
            <div className="flex items-center gap-1.5 px-3.5 py-1 bg-[#08100C] border border-[#E1A95F]/40 text-[#E1A95F] text-xs font-mono uppercase tracking-wider shadow-md">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Momentum Shift: <strong className="text-white">+{data.moodShiftScore}%</strong></span>
            </div>

            <div className="text-[10px] uppercase font-mono tracking-widest px-2.5 py-1 bg-[#1A2F23] border border-[#4A5D4E] text-[#8A9A5B] hidden sm:block">
              {data.tone.replace('-', ' ')}
            </div>
          </div>
        </div>

        {/* Main Cinematic Glass Card */}
        <div className="cinematic-glass border border-[#E1A95F]/30 p-6 sm:p-10 md:p-12 relative shadow-2xl overflow-hidden">
          
          {/* Decorative Oversized Quotation Mark */}
          <div className="absolute -top-4 left-8 sm:left-12 bg-[#08100C] px-3 sm:px-4 text-[#E1A95F] text-4xl font-serif leading-none border border-[#E1A95F]/30 shadow-md">
            “
          </div>

          {/* View Tabs Selector */}
          <div className="flex flex-wrap items-center justify-between gap-3 pb-6 border-b border-[#4A5D4E]/60 mb-8 relative z-10 pt-2">
            <div className="flex flex-wrap gap-1.5 bg-[#08100C] p-1 border border-[#4A5D4E]">
              {[
                { id: 'all', label: 'Complete Revelation', icon: Sparkles },
                { id: 'comeback', label: 'Reality Check', icon: Zap },
                { id: 'shayari', label: 'Shayari Verse', icon: Feather },
                { id: 'action', label: 'Action Blueprint', icon: ListOrdered },
                { id: 'speech', label: 'Monologue', icon: MessageSquare },
                { id: 'wisdom', label: 'Stoic Insight', icon: Compass },
              ].map(tab => {
                const Icon = tab.icon;
                const isCurrent = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    onClick={() => {
                      setActiveTab(tab.id as any);
                    }}
                    className={`flex items-center gap-1.5 px-3 py-1.5 text-xs font-mono uppercase tracking-wider transition-all cursor-pointer ${
                      isCurrent
                        ? 'bg-[#1A2F23] text-[#E1A95F] border border-[#E1A95F] shadow-sm'
                        : 'text-[#8A9A5B] hover:text-white hover:bg-[#1A2F23]/50'
                    }`}
                  >
                    <Icon className="w-3.5 h-3.5" />
                    <span>{tab.label}</span>
                  </button>
                );
              })}
            </div>

            {/* Action Toolbar */}
            <div className="flex items-center gap-2">
              {/* Export Card */}
              <button
                onClick={() => {
                  onOpenQuoteCard(data);
                }}
                className="p-2.5 bg-[#08100C] border border-[#4A5D4E] text-[#8A9A5B] hover:text-[#E1A95F] hover:border-[#E1A95F] transition-all cursor-pointer"
                title="Create Share Card"
              >
                <Share2 className="w-4 h-4" />
              </button>

              {/* Copy All */}
              <button
                onClick={handleCopyAll}
                className="p-2.5 bg-[#08100C] border border-[#4A5D4E] text-[#8A9A5B] hover:text-[#E1A95F] hover:border-[#E1A95F] transition-all cursor-pointer"
                title="Copy Full Revelation"
              >
                {copied ? <Check className="w-4 h-4 text-[#E1A95F]" /> : <Copy className="w-4 h-4" />}
              </button>
            </div>
          </div>

          {/* --- SECTION 1: THE COMEBACK & REALITY CHECK --- */}
          {(activeTab === 'all' || activeTab === 'comeback') && (
            <div className="mb-10 relative z-10">
              <p className="text-2xl sm:text-3xl md:text-4xl text-white leading-relaxed italic mb-8 font-serif font-light">
                "{data.wittyComeback}"
              </p>

              <div className="space-y-4">
                <div className="flex items-center gap-4">
                  <div className="w-2.5 h-2.5 rounded-full bg-[#E1A95F] shrink-0" />
                  <p className="text-[#8A9A5B] text-sm uppercase tracking-wider font-mono">
                    <strong className="text-[#E1A95F]">Core Truth:</strong> {data.realityCheck}
                  </p>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-2.5 h-2.5 rounded-full bg-[#4A5D4E] shrink-0" />
                  <p className="text-[#8A9A5B] text-sm uppercase tracking-wider font-mono">
                    <strong className="text-[#8A9A5B]">Nature Law:</strong> {data.natureMetaphor}
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* --- SECTION 2: SOULFUL SHAYARI & POETIC FIRE --- */}
          {(activeTab === 'all' || activeTab === 'shayari') && data.shayari && (
            <div className="mb-10 relative z-10 pt-8 border-t border-[#4A5D4E]/60">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-[#E1A95F]" />
                  <span className="text-xs font-cinzel uppercase tracking-[0.25em] text-[#E1A95F]">
                    Soulful Verse • {data.shayari.poetStyle || 'Urdu / Hindi'}
                  </span>
                </div>
              </div>

              <div className="p-6 sm:p-10 bg-[#08100C]/90 border border-[#4A5D4E] text-center shadow-xl relative overflow-hidden">
                {/* Subtle Ambient Background Watermark */}
                <div className="absolute inset-0 topography-grid opacity-10 pointer-events-none" />

                {/* Original Urdu / Hindi Script */}
                <p className="font-serif text-2xl sm:text-3xl md:text-4xl text-[#F5EEDF] font-normal leading-relaxed whitespace-pre-line mb-4 font-fraunces">
                  {data.shayari.urduHindi}
                </p>

                {/* Roman Transliteration */}
                <p className="text-sm sm:text-base text-[#8A9A5B] italic font-serif leading-relaxed whitespace-pre-line mb-5 max-w-2xl mx-auto">
                  {data.shayari.transliteration}
                </p>

                {/* English Translation */}
                <div className="py-4 px-5 bg-[#1A2F23]/80 border border-[#4A5D4E] max-w-2xl mx-auto mb-4 backdrop-blur-sm">
                  <span className="block text-[10px] uppercase tracking-widest font-mono text-[#E1A95F] mb-1.5">
                    English Translation
                  </span>
                  <p className="text-sm sm:text-base text-[#F5EEDF]/90 font-serif leading-relaxed whitespace-pre-line">
                    {data.shayari.englishTranslation}
                  </p>
                </div>

                {/* Deep Meaning */}
                <p className="text-xs text-[#8A9A5B] max-w-xl mx-auto font-serif">
                  <strong className="text-[#E1A95F] font-mono uppercase tracking-wider">Philosophical Essence:</strong> {data.shayari.deepMeaning}
                </p>
              </div>
            </div>
          )}

          {/* --- SECTION 3: THE 3-STEP ACTION BLUEPRINT --- */}
          {(activeTab === 'all' || activeTab === 'action') && (
            <div className="mb-10 relative z-10 pt-8 border-t border-[#4A5D4E]/60">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-[#E1A95F]" />
                  <span className="text-xs font-cinzel uppercase tracking-[0.25em] text-[#E1A95F]">
                    03. The Blueprint • {data.actionPlan?.microWinTitle || 'Immediate Micro-Win'} ({data.actionPlan?.totalTimeMinutes || 5} Min)
                  </span>
                </div>
                <span className="text-xs font-mono text-[#8A9A5B] uppercase tracking-widest">
                  {completedCount}/{actionSteps.length} Sprints Complete
                </span>
              </div>

              {/* Progress Bar */}
              <div className="w-full h-1.5 bg-[#08100C] overflow-hidden mb-4 border border-[#4A5D4E]">
                <div 
                  className="h-full bg-gradient-to-r from-[#8A9A5B] to-[#E1A95F] transition-all duration-500 shadow-[0_0_8px_rgba(225,169,95,0.6)]"
                  style={{ width: `${progressPercent}%` }}
                />
              </div>

              {/* Interactive Steps List */}
              <div className="space-y-3">
                {actionSteps.map((step) => (
                  <div
                    key={step.stepNumber}
                    onClick={() => handleToggleStep(step.stepNumber)}
                    className={`p-4 sm:p-5 border transition-all duration-200 cursor-pointer flex items-start gap-4 ${
                      step.completed
                        ? 'bg-[#08100C] border-[#E1A95F] text-white/60 shadow-sm'
                        : 'bg-[#08100C]/80 border-[#4A5D4E] text-white hover:border-[#E1A95F]/70'
                    }`}
                  >
                    <div className={`w-6 h-6 flex items-center justify-center shrink-0 mt-0.5 font-mono text-xs font-bold border transition-all ${
                      step.completed
                        ? 'bg-[#E1A95F] text-[#08100C] border-[#E1A95F]'
                        : 'bg-[#1A2F23] text-[#8A9A5B] border-[#4A5D4E]'
                    }`}>
                      {step.completed ? <Check className="w-3.5 h-3.5 stroke-[3]" /> : step.stepNumber}
                    </div>

                    <div className="flex-1">
                      <div className="flex items-center justify-between gap-2 mb-1">
                        <h4 className={`text-sm sm:text-base font-serif ${step.completed ? 'line-through text-[#8A9A5B]' : 'text-white'}`}>
                          {step.action}
                        </h4>
                        <span className="text-xs font-mono text-[#E1A95F] px-2 py-0.5 bg-[#1A2F23] border border-[#4A5D4E] shrink-0">
                          {step.estimatedMinutes || 2}m
                        </span>
                      </div>
                      <p className="text-xs text-[#8A9A5B] font-serif">
                        <strong className="text-[#E1A95F] font-mono uppercase tracking-wider">Cognitive Anchor:</strong> {step.whyItWorks}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* --- SECTION 4: CINEMATIC SPEECH & MONOLOGUE --- */}
          {(activeTab === 'all' || activeTab === 'speech') && data.speech && (
            <div className="mb-10 relative z-10 pt-8 border-t border-[#4A5D4E]/60">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-[#E1A95F]" />
                  <span className="text-xs font-cinzel uppercase tracking-[0.25em] text-[#E1A95F]">
                    Monologue • {data.speech.headline || 'Spoken Momentum'}
                  </span>
                </div>
              </div>

              <div className="p-6 sm:p-8 bg-[#08100C]/90 border border-[#4A5D4E]">
                <p className="text-base sm:text-lg text-[#F5EEDF] leading-relaxed mb-6 font-serif whitespace-pre-line font-light">
                  {data.speech.monologue}
                </p>

                {data.speech.punchline && (
                  <div className="p-4 bg-[#1A2F23] border border-[#4A5D4E] flex items-center gap-3">
                    <div className="w-2 h-2 bg-[#E1A95F] shrink-0" />
                    <p className="text-sm font-medium text-[#E1A95F] font-serif italic">
                      "{data.speech.punchline}"
                    </p>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* --- SECTION 5: JOKE & STOIC LIFE LESSON --- */}
          {(activeTab === 'all' || activeTab === 'wisdom') && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-10 relative z-10 pt-8 border-t border-[#4A5D4E]/60">
              
              {/* Witty Joke */}
              {data.joke && (
                <div className="p-6 bg-[#08100C]/90 border border-[#4A5D4E] flex flex-col justify-between">
                  <div>
                    <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-[0.2em] text-[#8A9A5B] mb-3">
                      <Smile className="w-3.5 h-3.5 text-[#E1A95F]" />
                      <span>Satirical Reality Check</span>
                    </div>
                    <p className="text-sm sm:text-base text-white/90 leading-relaxed italic font-serif">
                      "{data.joke}"
                    </p>
                  </div>
                  <span className="text-[10px] text-[#8A9A5B] mt-4 block font-mono uppercase tracking-widest">
                    Deflating false cognitive resistance.
                  </span>
                </div>
              )}

              {/* Stoic Life Lesson */}
              {data.lifeLesson && (
                <div className="p-6 bg-[#08100C]/90 border border-[#4A5D4E] flex flex-col justify-between">
                  <div>
                    <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-[0.2em] text-[#E1A95F] mb-3">
                      <Compass className="w-3.5 h-3.5 text-[#E1A95F]" />
                      <span>{data.lifeLesson.sourceOrTradition || 'Ancient Wisdom'}</span>
                    </div>
                    <blockquote className="text-sm sm:text-base text-white font-serif leading-relaxed mb-2">
                      "{data.lifeLesson.quote}"
                    </blockquote>
                    <span className="text-xs text-[#E1A95F] font-mono uppercase tracking-wider block mb-3">
                      — {data.lifeLesson.author}
                    </span>
                    <p className="text-xs text-[#8A9A5B] leading-relaxed font-serif">
                      <strong className="text-[#E1A95F] font-mono uppercase">Stoic Principle:</strong> {data.lifeLesson.actionableInsight}
                    </p>
                  </div>
                </div>
              )}

            </div>
          )}

          {/* --- POWER MANTRA DISPLAY --- */}
          <div className="relative z-10 p-7 bg-[#08100C] border border-[#E1A95F] text-center shadow-2xl">
            <span className="text-[10px] uppercase font-cinzel tracking-[0.35em] text-[#E1A95F] mb-1.5 block">
              The Guiding Mantra
            </span>
            <h4 className="font-serif-display text-xl sm:text-2xl md:text-3xl font-light text-white tracking-wide">
              "{data.powerMantra}"
            </h4>
            <span className="text-xs text-[#8A9A5B] mt-2.5 block font-mono uppercase tracking-widest">
              — The Sanctuary of Momentum
            </span>
          </div>

        </div>
      </motion.div>
    </section>
  );
};

