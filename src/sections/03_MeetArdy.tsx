"use client";

import { motion } from "motion/react";
import { Sparkles, Heart, Bell, CheckCircle2 } from "lucide-react";

export default function MeetArdy() {
  return (
    <section className="relative w-full bg-bg-light py-32 px-6 md:px-12 flex flex-col items-center justify-start overflow-hidden z-20">
      
      {/* ── Background Soft Accent Glow ── */}
      <div className="absolute top-[30%] left-1/2 -translate-x-1/2 w-[700px] h-[700px] bg-[#6D4AFF]/5 rounded-full blur-[100px] pointer-events-none -z-10" />

      <div className="max-w-[1280px] w-full flex flex-col items-center text-center">
        
        {/* Eyebrow */}
        <motion.span
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-sm font-bold text-[#6D4AFF] tracking-wider uppercase mb-3"
        >
          Meet Ardy
        </motion.span>

        {/* Section Headline */}
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: "easeOut", delay: 0.1 }}
          className="font-display font-bold text-[44px] md:text-[72px] leading-[1.02] tracking-[-0.03em] text-[#111111] max-w-[800px] mb-6"
        >
          Not another reminder.<br />
          <span className="text-[#6D4AFF]">Someone who follows through.</span>
        </motion.h2>

        {/* Short Editorial Copy */}
        <motion.p
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: "easeOut", delay: 0.2 }}
          className="text-base md:text-lg text-[#6B7280] font-medium leading-relaxed max-w-[560px] mb-12"
        >
          Ardy isn't just a list. Ardy learns your habits, watches your commitments, and nudges you at the exact moment you need it.
        </motion.p>

        {/* Mascot Center Stage with Floating Cards */}
        <div className="relative w-full max-w-[760px] h-[480px] md:h-[620px] flex items-center justify-center">
          
          {/* Mascot Image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ type: "spring", stiffness: 100, damping: 18, delay: 0.2 }}
            className="w-[260px] sm:w-[380px] md:w-[480px] h-auto relative z-10"
          >
            <img
              src="/assets/01_hero/ardy-main.png"
              alt="Ardy the AI Companion"
              className="w-full h-auto object-contain drop-shadow-[0_24px_48px_rgba(109,74,255,0.18)]"
              onError={(e) => {
                (e.target as HTMLImageElement).src = "/assets/00_shared/ardy-happy.png";
              }}
            />
          </motion.div>

          {/* Floating Card 1: Follow-up enabled */}
          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
            className="absolute top-[18%] left-[2%] sm:left-[8%] bg-white border border-[#ECECEC] rounded-2xl p-4 shadow-[0_8px_30px_rgba(0,0,0,0.03)] flex items-center gap-3 z-20 select-none"
          >
            <div className="w-8 h-8 rounded-full bg-[#6D4AFF]/10 flex items-center justify-center text-[#6D4AFF]">
              <CheckCircle2 className="w-4 h-4" />
            </div>
            <div className="flex flex-col text-left">
              <span className="text-[10px] font-bold text-[#6D4AFF] uppercase tracking-wider">AI Accountability</span>
              <span className="text-xs font-bold text-[#111111]">Follow-up enabled</span>
            </div>
          </motion.div>

          {/* Floating Card 2: 94% Follow-through */}
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
            className="absolute top-[55%] right-[2%] sm:right-[6%] bg-white border border-[#ECECEC] rounded-2xl p-4 shadow-[0_8px_30px_rgba(0,0,0,0.03)] flex items-center gap-3 z-20 select-none"
          >
            <div className="w-8 h-8 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-600">
              <Sparkles className="w-4 h-4" />
            </div>
            <div className="flex flex-col text-left">
              <span className="text-[10px] font-bold text-emerald-600 uppercase tracking-wider">Growth Metrics</span>
              <span className="text-xs font-bold text-[#111111]">94% success rate</span>
            </div>
          </motion.div>

          {/* Floating Card 3: Adaptive Timer */}
          <motion.div
            animate={{ y: [0, -8, 0] }}
            transition={{ duration: 4.8, repeat: Infinity, ease: "easeInOut", delay: 1 }}
            className="absolute bottom-[10%] left-[8%] sm:left-[16%] bg-white border border-[#ECECEC] rounded-2xl p-4 shadow-[0_8px_30px_rgba(0,0,0,0.03)] flex items-center gap-3 z-20 select-none"
          >
            <div className="w-8 h-8 rounded-full bg-[#6D4AFF]/10 flex items-center justify-center text-[#6D4AFF]">
              <Bell className="w-4 h-4" />
            </div>
            <div className="flex flex-col text-left">
              <span className="text-[10px] font-bold text-[#6D4AFF] uppercase tracking-wider">Notification Style</span>
              <span className="text-xs font-bold text-[#111111]">Personalized routines</span>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
