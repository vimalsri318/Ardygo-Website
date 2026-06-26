"use client";

import { motion } from "motion/react";
import Image from "next/image";
import { ArrowRight, ArrowLeft, Heart, Pin, Flag, ShieldCheck, ArrowDown } from "lucide-react";

export default function FinalCommitment({ onBack, onNextSection }: { onBack?: () => void, onNextSection?: () => void }) {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onNextSection?.();
  };

  return (
    <section className="relative min-h-screen w-full bg-[#f8f7ff] overflow-hidden flex flex-col items-center pt-8">

      {/* ── Toolbar Back Arrow ── */}
      {onBack && (
        <div className="absolute top-4 left-4 md:top-8 md:left-8 z-50">
          <button
            onClick={onBack}
            className="flex items-center space-x-2 text-sm font-semibold text-[#1c0b49]/80 hover:text-[#5b3cc4] transition-colors cursor-pointer bg-white/50 backdrop-blur-md px-4 py-2 rounded-full shadow-sm"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back</span>
          </button>
        </div>
      )}

      <div className="flex-1 w-full max-w-[1400px] mx-auto flex flex-col lg:flex-row items-center justify-between px-6 py-12 gap-8 lg:gap-4 relative z-10">
        
        {/* Left Column: Ardy */}
        <div className="flex-1 flex justify-center lg:justify-start w-full relative pt-12 lg:pt-0">
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="relative"
          >
            {/* Speech Bubble */}
            <motion.div 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="absolute -top-16 right-0 lg:-right-12 bg-white rounded-[24px] rounded-br-[4px] p-5 shadow-[0_15px_30px_-10px_rgba(0,0,0,0.1)] z-20 border border-[#f5f5f7] min-w-[240px]"
            >
              <p className="text-[14px] sm:text-[15px] font-medium text-[#1d1d1f] mb-1 leading-snug">
                You've made a lot <br />of promises to yourself.
              </p>
              <p className="text-[15px] sm:text-[16px] font-bold text-[#5b3cc4]">
                What if this wasn’t <br />another one?
              </p>
              <div className="absolute -bottom-2 right-6 w-4 h-4 bg-white border-b border-r border-[#f5f5f7] transform rotate-45 translate-y-1/2"></div>
              <Heart className="w-3.5 h-3.5 text-[#5b3cc4] absolute bottom-3 right-3" fill="currentColor" />
            </motion.div>

            <motion.div 
              animate={{ y: [0, -15, 0] }}
              transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
              className="relative w-[340px] h-[340px] sm:w-[460px] sm:h-[460px] mt-8 lg:-ml-4"
            >
              <Image 
                src="/assets/00_shared/ardy-future.png" 
                alt="Ardy Companion" 
                fill 
                className="object-contain drop-shadow-2xl" 
                priority
              />
            </motion.div>
          </motion.div>
        </div>

        {/* Center Column: Text & Success Card */}
        <div className="flex-[1.2] flex flex-col items-center justify-center text-center px-4 mt-12 lg:mt-0">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-[36px] sm:text-[44px] font-display font-bold text-[#1d1d1f] leading-[1.1] tracking-tight mb-6"
          >
            Don't let this become <br />
            another <span className="text-[#5b3cc4]">
              forgotten commitment.
            </span>
          </motion.h1>

          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="text-[16px] sm:text-[18px] font-medium text-[#86868b]"
          >
            I’ll remember it. <br />
            Until you can <span className="text-[#5b3cc4] font-bold">use Ardar</span> yourself.
          </motion.div>

          <div className="w-full flex flex-col items-center mt-16 relative">
            <p className="text-[12px] font-medium text-[#86868b] uppercase tracking-wider mb-2 z-10">After you hit the button...</p>
            
            {/* Curved dashed arrow SVG */}
            <svg width="120" height="60" viewBox="0 0 120 60" fill="none" className="absolute top-4 left-[55%] opacity-40">
              <path d="M0,10 Q60,10 90,30 T110,60" stroke="#5b3cc4" strokeWidth="2" strokeDasharray="4 4" fill="none" />
              <polygon points="105,50 115,50 110,60" fill="#5b3cc4" />
            </svg>

            {/* Success Card */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="mt-6 bg-white/80 backdrop-blur-xl border border-white shadow-[0_15px_30px_-10px_rgba(91,60,196,0.1)] rounded-[24px] p-5 flex items-center gap-4 w-full max-w-[320px] relative"
            >
              <div className="absolute top-4 right-4 w-2 h-2 text-[#c5b6fb]"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 0l2 8 8 2-8 2-2 8-2-8-8-2 8-2z"/></svg></div>
              <div className="w-12 h-12 relative shrink-0">
                <Image src="/assets/00_shared/ardy-baby.png" alt="Ardy" fill className="object-contain" />
              </div>
              <div className="text-left flex-1">
                <p className="text-[15px] font-bold text-[#1d1d1f] leading-tight">Got it.</p>
                <p className="text-[13px] font-medium text-[#86868b] mb-2">I’ll remember:</p>
                <div className="bg-[#f2ecfc] border border-[#e2d5fa] rounded-md px-2 py-1 inline-flex items-center gap-1.5 text-[#5b3cc4] text-[12px] font-semibold">
                  <Pin className="w-3 h-3 fill-current" /> Finish Portfolio
                </div>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Right Column: Form Card */}
        <div className="flex-1 flex justify-center lg:justify-end w-full mt-12 lg:mt-0 relative z-20">
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
            className="w-full max-w-[420px] bg-white/60 backdrop-blur-3xl border-2 border-white shadow-[0_30px_60px_-15px_rgba(91,60,196,0.1)] rounded-[32px] p-8 sm:p-10 flex flex-col relative"
          >
            {/* Top Ardy avatar */}
            <div className="absolute -top-6 left-1/2 -translate-x-1/2 w-12 h-12 bg-white rounded-full p-1.5 shadow-[0_5px_15px_-5px_rgba(0,0,0,0.1)] border border-[#f5f5f7]">
              <div className="w-full h-full relative rounded-full overflow-hidden bg-[#fbfbfd]">
                <Image src="/assets/00_shared/ardy-baby.png" alt="Ardy" fill className="object-cover" />
              </div>
            </div>

            <div className="text-center mt-6 mb-6">
              <h3 className="text-[18px] font-bold text-[#1d1d1f]">Want me to remember this?</h3>
              <p className="text-[13px] font-medium text-[#86868b] mt-1">Show Commitment Again</p>
            </div>

            {/* Commitment Pill */}
            <div className="bg-[#f0ebfc] rounded-[16px] p-4 flex items-center justify-between mb-6 shadow-inner border border-[#e0d6fc]/50">
              <div className="flex items-center gap-3">
                <Pin className="w-4 h-4 text-[#5b3cc4] fill-current" />
                <span className="text-[15px] font-semibold text-[#1d1d1f]">Finish Portfolio</span>
              </div>
              <div className="w-2.5 h-2.5 rounded-full bg-[#5b3cc4]"></div>
            </div>

            <form onSubmit={handleSubmit} className="w-full flex flex-col gap-4">
              <input
                type="email"
                placeholder="you@example.com"
                className="w-full bg-white border border-[#e5e5e5] rounded-[16px] px-4 py-3.5 text-[15px] font-medium text-[#1d1d1f] focus:outline-none focus:border-[#5b3cc4] focus:ring-4 focus:ring-[#5b3cc4]/10 transition-all placeholder:text-[#a1a1aa]"
                required
              />
              <button 
                type="submit"
                className="w-full bg-[#5b3cc4] text-white px-6 py-4 rounded-[16px] flex items-center justify-center gap-2 shadow-[0_8px_20px_-4px_rgba(91,60,196,0.3)] hover:bg-[#4a2eb0] hover:shadow-[0_12px_24px_-6px_rgba(91,60,196,0.4)] transition-all font-semibold text-[15px] group"
              >
                Keep Me Accountable
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
            </form>

            <div className="mt-8 text-center px-4">
              <p className="text-[12px] font-medium text-[#86868b] leading-relaxed">
                Be among the first people <br />to experience adaptive accountability.
              </p>
            </div>

            <div className="mt-6 flex items-center justify-center gap-2 text-[11px] font-medium text-[#a1a1aa] border-t border-[#f5f5f7] pt-4">
              <ShieldCheck className="w-3.5 h-3.5" />
              <p>No spam. No productivity hacks. Just a reminder when Ardar is ready.</p>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Footer / Down Arrow */}
      <div className="w-full flex flex-col items-center justify-center pb-12 mt-auto">
        <div className="flex items-center gap-2 mb-4">
           <div className="w-8 h-[2px] bg-[#5b3cc4] rounded-full"></div>
           <div className="w-8 h-[2px] bg-[#5b3cc4]/30 rounded-full"></div>
           <div className="w-8 h-[2px] bg-[#5b3cc4]/30 rounded-full"></div>
           <div className="w-8 h-[2px] bg-[#5b3cc4]/30 rounded-full"></div>
        </div>
        <p className="text-[14px] font-medium text-[#86868b] mb-4">One last thing before we go...</p>
        <button className="w-10 h-10 rounded-full bg-white shadow-md flex items-center justify-center text-[#5b3cc4] hover:-translate-y-1 hover:shadow-lg transition-all border border-[#f5f5f7]">
          <ArrowDown className="w-5 h-5" />
        </button>
      </div>

      {/* Decorative background plants/waves would go here if we extract the SVG */}
    </section>
  );
}
