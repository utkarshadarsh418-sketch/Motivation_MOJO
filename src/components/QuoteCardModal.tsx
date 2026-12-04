import React, { useState, useRef } from 'react';
import { X, Download, Copy, Check, Sparkles, Flame, Trees, Share2 } from 'lucide-react';
import { MojoResponse } from '../types';

interface QuoteCardModalProps {
  isOpen: boolean;
  onClose: () => void;
  data: MojoResponse | null;
}

export const QuoteCardModal: React.FC<QuoteCardModalProps> = ({
  isOpen,
  onClose,
  data,
}) => {
  const [copied, setCopied] = useState(false);
  const [styleMode, setStyleMode] = useState<'forest' | 'amber' | 'zen'>('forest');
  const cardRef = useRef<HTMLDivElement>(null);

  if (!isOpen || !data) return null;

  const handleCopyCardText = () => {
    const text = `🔥 MOTIVATION MOJO 🔥\n\n"${data.wittyComeback}"\n\n— Power Mantra: "${data.powerMantra}"\n\n(Generated on Motivation Mojo 🌲)`;
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownloadImage = () => {
    const canvas = document.createElement('canvas');
    canvas.width = 1200;
    canvas.height = 1200;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Background Gradient based on theme
    let gradient = ctx.createLinearGradient(0, 0, 1200, 1200);
    if (styleMode === 'forest') {
      gradient.addColorStop(0, '#0f291c');
      gradient.addColorStop(0.5, '#183b28');
      gradient.addColorStop(1, '#0c1a12');
    } else if (styleMode === 'amber') {
      gradient.addColorStop(0, '#2e1809');
      gradient.addColorStop(0.5, '#4a260f');
      gradient.addColorStop(1, '#1f1006');
    } else {
      gradient.addColorStop(0, '#1a241e');
      gradient.addColorStop(0.5, '#28362d');
      gradient.addColorStop(1, '#121a15');
    }
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, 1200, 1200);

    // Border
    ctx.strokeStyle = styleMode === 'amber' ? '#f59e0b' : '#52b788';
    ctx.lineWidth = 12;
    ctx.strokeRect(40, 40, 1120, 1120);

    // Inner subtle border
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.15)';
    ctx.lineWidth = 2;
    ctx.strokeRect(60, 60, 1080, 1080);

    // Header Tag
    ctx.fillStyle = '#d97706';
    ctx.font = 'bold 24px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('MOTIVATION MOJO • NATURE SPARK', 600, 130);

    // Top Nature Metaphor
    ctx.fillStyle = '#a7f3d0';
    ctx.font = 'italic 22px serif';
    ctx.fillText(`"${data.natureMetaphor}"`, 600, 190);

    // Divider Line
    ctx.strokeStyle = 'rgba(217, 119, 6, 0.4)';
    ctx.beginPath();
    ctx.moveTo(400, 230);
    ctx.lineTo(800, 230);
    ctx.stroke();

    // Comeback Main Text (dynamically calculated for height)
    ctx.fillStyle = '#fef3c7';
    const rawQuote = `"${data.wittyComeback || data.realityCheck}"`;
    const words = rawQuote.split(' ');
    
    // Choose font size based on text length
    const fontSize = rawQuote.length > 140 ? 34 : rawQuote.length > 90 ? 40 : 46;
    const lineHeight = fontSize * 1.45;
    ctx.font = `italic 300 ${fontSize}px Georgia, serif`;
    ctx.textAlign = 'center';
    
    const lines: string[] = [];
    let currentLine = '';
    const maxWidth = 960;

    for (let n = 0; n < words.length; n++) {
      const testLine = currentLine + words[n] + ' ';
      const metrics = ctx.measureText(testLine);
      if (metrics.width > maxWidth && n > 0) {
        lines.push(currentLine.trim());
        currentLine = words[n] + ' ';
      } else {
        currentLine = testLine;
      }
    }
    lines.push(currentLine.trim());

    // Center the block vertically between y=300 and y=850
    const totalBlockHeight = lines.length * lineHeight;
    let startY = 560 - totalBlockHeight / 2;

    for (let i = 0; i < lines.length; i++) {
      ctx.fillText(lines[i], 600, startY + i * lineHeight);
    }

    // Mantra at bottom
    ctx.fillStyle = '#E1A95F';
    ctx.font = 'bold 24px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
    ctx.fillText(`MANTRA: "${data.powerMantra || 'Momentum Over Stasis'}"`, 600, 950);

    // Footer Watermark
    ctx.fillStyle = '#8ca893';
    ctx.font = '18px sans-serif';
    ctx.fillText('Created with Motivation Mojo • Crush Excuses & Ignite Flow', 600, 1050);

    // Download Trigger
    const link = document.createElement('a');
    link.download = `motivation-mojo-card-${Date.now()}.png`;
    link.href = canvas.toDataURL('image/png');
    link.click();
  };

  return (
    <div 
      id="quote-modal-overlay"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0F1A14]/90 backdrop-blur-xl animate-in fade-in duration-200"
    >
      <div 
        id="quote-modal-card"
        className="relative w-full max-w-lg bg-[#1A2F23] border border-[#E1A95F]/40 shadow-2xl p-6 sm:p-8 text-center text-[#F5EEDF] overflow-hidden"
      >
        {/* Close Button */}
        <button
          onClick={() => {
            onClose();
          }}
          className="absolute top-4 right-4 p-2 bg-[#0F1A14] border border-[#4A5D4E] text-[#8A9A5B] hover:text-[#E1A95F] hover:border-[#E1A95F] transition-all cursor-pointer z-10"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Header */}
        <div className="mb-4">
          <span className="text-[#E1A95F] text-xs tracking-[0.4em] uppercase font-mono mb-2 block">
            Artifact Generator
          </span>
          <h3 className="font-serif-display text-2xl font-light text-white">
            Export <span className="italic text-[#E1A95F]">Motivation Card</span>
          </h3>
        </div>

        {/* Style Selector */}
        <div className="flex items-center justify-center gap-2 mb-4">
          <span className="text-xs font-mono uppercase tracking-wider text-[#8A9A5B] mr-1">Palette:</span>
          {(['forest', 'amber', 'zen'] as const).map(style => (
            <button
              key={style}
              onClick={() => {
                setStyleMode(style);
              }}
              className={`px-3 py-1 text-xs font-mono uppercase tracking-wider border transition-all cursor-pointer ${
                styleMode === style
                  ? 'bg-[#0F1A14] border-[#E1A95F] text-[#E1A95F]'
                  : 'bg-[#0F1A14] border-[#4A5D4E] text-[#8A9A5B]'
              }`}
            >
              {style}
            </button>
          ))}
        </div>

        {/* Card Visual Preview */}
        <div 
          ref={cardRef}
          className={`w-full aspect-square p-6 sm:p-8 flex flex-col justify-between text-center relative overflow-hidden border shadow-2xl mb-6 ${
            styleMode === 'forest'
              ? 'bg-[#0F1A14] border-[#E1A95F] text-[#F5EEDF]'
              : styleMode === 'amber'
              ? 'bg-[#1A2F23] border-[#E1A95F] text-white'
              : 'bg-[#0F1A14] border-[#4A5D4E] text-[#F5EEDF]'
          }`}
        >
          {/* Top Brand */}
          <div className="border-b border-[#4A5D4E] pb-3">
            <span className="font-cinzel text-xs tracking-[0.3em] text-[#E1A95F] font-bold block uppercase">
              MOTIVATION MOJO
            </span>
            <span className="text-[10px] text-[#8A9A5B] font-mono uppercase tracking-wider">
              "{data.natureMetaphor}"
            </span>
          </div>

          {/* Quote Body */}
          <div className="my-auto py-3">
            <h4 className="font-serif-display text-lg sm:text-xl font-light leading-relaxed text-white">
              "{data.wittyComeback}"
            </h4>
          </div>

          {/* Mantra & Footer */}
          <div className="border-t border-[#4A5D4E] pt-3 text-[11px] text-[#8A9A5B]">
            <p className="font-serif italic text-[#E1A95F] mb-1">
              "{data.powerMantra}"
            </p>
            <span className="text-[9px] text-[#8A9A5B] uppercase font-mono tracking-widest">
              Conquer Inertia • Flow State
            </span>
          </div>
        </div>

        {/* Controls */}
        <div className="flex items-center justify-center gap-3">
          <button
            onClick={handleCopyCardText}
            className="px-4 py-2.5 bg-[#0F1A14] hover:bg-[#1A2F23] border border-[#4A5D4E] text-xs font-mono uppercase tracking-wider text-[#8A9A5B] hover:text-[#E1A95F] hover:border-[#E1A95F] flex items-center gap-1.5 transition-all cursor-pointer"
          >
            {copied ? <Check className="w-4 h-4 text-[#E1A95F]" /> : <Copy className="w-4 h-4" />}
            <span>{copied ? 'Copied' : 'Copy Text'}</span>
          </button>

          <button
            onClick={handleDownloadImage}
            className="px-6 py-2.5 bg-[#E1A95F] hover:bg-white text-[#0F1A14] text-xs font-bold uppercase tracking-[0.2em] flex items-center gap-1.5 transition-colors cursor-pointer"
          >
            <Download className="w-4 h-4" />
            <span>Download PNG</span>
          </button>
        </div>

      </div>
    </div>
  );
};
