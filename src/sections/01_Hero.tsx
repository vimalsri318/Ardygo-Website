"use client";

import { motion } from "motion/react";
import { Sparkles } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative min-h-screen w-full bg-bg-light flex flex-col items-center justify-between overflow-hidden pt-12 md:pt-16 pb-0 px-6 md:px-12 z-20">
      {/* ── Background Subtle Glow ── */}
      <div className="absolute top-[-20%] left-1/2 -translate-x-1/2 w-[800px] h-[800px] bg-[#6D4AFF]/5 rounded-full blur-[120px] pointer-events-none -z-10" />

      <div className="max-w-[1280px] w-full flex-1 flex flex-col items-center justify-between text-center">
        <div className="flex flex-col items-center text-center">
          {/* Eyebrow Badge */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="inline-flex items-center gap-1.5 bg-[#6D4AFF]/10 border border-[#6D4AFF]/20 px-4 py-1.5 rounded-full text-xs font-semibold text-[#6D4AFF] tracking-wide mb-4 uppercase"
          >
            <Sparkles className="w-3.5 h-3.5" fill="currentColor" />
            <span>Your AI Task Assistant</span>
          </motion.div>

          {/* Massive Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: "easeOut", delay: 0.1 }}
            className="font-display font-bold text-[42px] sm:text-[56px] md:text-[68px] leading-[1.05] tracking-[-0.03em] text-[#111111] max-w-[800px] mb-4 flex flex-col"
          >
            <span>Ardy.</span>
            <span className="text-[#6D4AFF]">Remembers.</span>
            <span>Follows through.</span>
          </motion.h1>

          {/* Short Description */}
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut", delay: 0.25 }}
            className="text-sm sm:text-base md:text-[17px] text-[#6B7280] font-medium leading-relaxed max-w-[480px] mb-8"
          >
            The AI companion that remembers what matters, pushes you to act, and helps you finish what you start.
          </motion.p>
        </div>

        {/* Mockup Container Wrapper with increased width, holding centered mockup */}
        <div className="w-full max-w-[820px] sm:max-w-[1080px] md:max-w-[6000px] flex justify-center items-end mt-auto pt-6 overflow-visible">
          <motion.img
            initial={{ opacity: 0, y: 120, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ type: "spring", stiffness: 100, damping: 20, delay: 0.4 }}
            src="/assets/01_hero/Hero-mobile.png"
            alt="iPhone Mockup"
            className="relative w-full max-w-[300px] sm:max-w-[580px] md:max-w-[780px] h-auto object-contain z-10 drop-shadow-[0_16px_36px_rgba(0,0,0,0.04)]"
          />
        </div>
      </div>

      {/* ── Soft bottom gradient fade and blur overlay to hide flat cut-off ── */}
      <div className="absolute bottom-0 left-0 right-0 h-[60px] sm:h-[90px] bg-gradient-to-t from-[#F5F5F7] via-[#F5F5F7]/80 to-transparent pointer-events-none z-30" />
    </section>
  );
}
