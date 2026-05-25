'use client';

import { Smile, Sparkles, ShieldCheck, HeartPulse } from 'lucide-react';

export default function MarqueeTicker() {
  return (
    <div className="w-full bg-[#0f224a] py-4 select-none overflow-hidden relative border-b border-white/10 z-10">
      {/* Absolute glow overlays on edges to fade text out beautifully */}
      <div className="absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-[#0f224a] to-transparent z-20 pointer-events-none" />
      <div className="absolute inset-y-0 right-0 w-16 bg-gradient-to-l from-[#0f224a] to-transparent z-20 pointer-events-none" />

      {/* Repeating double-buffered container for hardware-accelerated seamless loops */}
      <div className="flex whitespace-nowrap animate-marquee">
        {[1, 2, 3].map((batch) => (
          <div key={batch} className="flex items-center gap-12 text-sm text-white/90 font-bold uppercase tracking-widest px-6 shrink-0">
            <span className="flex items-center gap-2 text-white">
              <Smile className="h-4 w-4 text-[#00edff]" /> GENERAL DENTISTRY
            </span>
            <span className="text-white/20">|</span>
            <span className="flex items-center gap-2 text-[#00edff]">
              <Sparkles className="h-4 w-4" /> TEETH WHITENING
            </span>
            <span className="text-white/20">|</span>
            <span className="flex items-center gap-2 text-white">
              <ShieldCheck className="h-4 w-4 text-[#00edff]" /> DENTAL IMPLANT
            </span>
            <span className="text-white/20">|</span>
            <span className="flex items-center gap-2 text-[#00edff]">
              <HeartPulse className="h-4 w-4" /> DENTAL SEALANT
            </span>
            <span className="text-white/20">|</span>
            <span className="flex items-center gap-2 text-white">
              <Smile className="h-4 w-4 text-[#00edff]" /> INVISALIGN ALIGNMENT
            </span>
            <span className="text-white/20">|</span>
          </div>
        ))}
      </div>

      {/* Simple embedded stylesheet to support custom transform loops and freeze-on-hover effect */}
      <style>{`
        @keyframes marquee {
          0% { transform: translate3d(0, 0, 0); }
          100% { transform: translate3d(-33.33333%, 0, 0); }
        }
        .animate-marquee {
          animation: marquee 35s linear infinite;
        }
        .animate-marquee:hover {
          animation-play-state: paused;
        }
      `}</style>
    </div>
  );
}
