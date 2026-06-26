"use client";

import { useEffect } from "react";
import { motion } from "motion/react";
import { FileText, Bell, XCircle, Clock, RotateCcw, Volume2, Phone, Users, CheckCircle2, ArrowLeft, HelpCircle } from "lucide-react";

interface WhatHappensNextProps {
  onBack: () => void;
  onNextSection?: () => void;
}

const SPRING = { type: "spring", stiffness: 180, damping: 25, mass: 0.9 } as const;
const SPRING_SLOW = { type: "spring", stiffness: 120, damping: 20, mass: 1 } as const;

export default function WhatHappensNext({ onBack, onNextSection }: WhatHappensNextProps) {

  // Scroll navigation to go back or forward
  useEffect(() => {
    let lastScrollTime = 0;
    const scrollCooldown = 950;

    const handleWheel = (e: WheelEvent) => {
      const now = Date.now();
      if (now - lastScrollTime < scrollCooldown) return;

      // Scroll up to go back
      if (e.deltaY < -25 && window.scrollY === 0) {
        onBack();
        lastScrollTime = now;
      }

      // Scroll down to proceed
      if (e.deltaY > 25 && onNextSection) {
        onNextSection();
        lastScrollTime = now;
      }
    };

    window.addEventListener("wheel", handleWheel, { passive: true });
    return () => window.removeEventListener("wheel", handleWheel);
  }, [onBack, onNextSection]);

  // Stagger animation helpers for list items
  const containerVariants = {
    animate: {
      transition: {
        staggerChildren: 0.12,
      }
    }
  };

  const itemLeftVariants = {
    initial: { opacity: 0, x: -30, filter: "blur(4px)" },
    animate: { opacity: 1, x: 0, filter: "blur(0px)", transition: SPRING }
  };

  const itemRightVariants = {
    initial: { opacity: 0, x: 30, filter: "blur(4px)" },
    animate: { opacity: 1, x: 0, filter: "blur(0px)", transition: SPRING }
  };

  return (
    <div className="w-full flex-1 flex flex-col justify-start relative overflow-y-auto px-4 md:px-8 lg:px-16 py-6 z-20 min-h-screen">

      {/* ── Header Toolbar ─────────────────────────────────────────────────── */}
      <div className="w-full max-w-[1440px] mx-auto flex items-center justify-between py-2 z-30 mb-4">
        <button
          onClick={onBack}
          className="flex items-center space-x-2 text-sm font-semibold text-[#1c0b49]/80 hover:text-[#5b3cc4] transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Story</span>
        </button>

        {/* Proceed to next section button */}
        {onNextSection && (
          <button
            onClick={onNextSection}
            className="text-sm font-semibold text-[#5b3cc4]/70 hover:text-[#5b3cc4] transition-colors cursor-pointer flex items-center space-x-1.5"
          >
            <span>What does yours look like?</span>
            <span>→</span>
          </button>
        )}
      </div>

      {/* ── Main Section Container ────────────────────────────────────────── */}
      <div className="w-full max-w-[1200px] mx-auto flex-1 flex flex-col justify-center">

        {/* Header Titles */}
        <div className="text-center flex flex-col items-center mb-10 md:mb-12">
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={SPRING}
            className="inline-block bg-[#efe8ff] text-[#5b3cc4] border border-violet-200/50 rounded-full px-4 py-1 text-xs font-bold tracking-wider mb-3 uppercase"
          >
            What Happens Next
          </motion.div>

          {/* Main Title */}
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ ...SPRING, delay: 0.1 }}
            className="font-display font-bold text-[34px] sm:text-[44px] md:text-[52px] leading-tight tracking-[-0.03em] text-[#1c0b49]"
          >
            You ignore: <span className="text-[#5b3cc4] font-extrabold relative">Finish Portfolio</span>
          </motion.h2>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ ...SPRING, delay: 0.2 }}
            className="text-sm sm:text-base md:text-lg font-medium text-[#1c0b49]/65 max-w-[600px] mt-3 leading-relaxed"
          >
            You said this <span className="text-[#5b3cc4] font-semibold">matters</span>. Now let’s see what happens when you ignore it.
          </motion.p>
        </div>

        {/* Comparison Layout Grid */}
        <div className="flex flex-col lg:flex-row items-center lg:items-stretch justify-center gap-8 lg:gap-6 relative w-full mb-8">

          {/* ════ LEFT COLUMN: Without Ardar Card ════════════════════════════ */}
          <motion.div
            initial={{ opacity: 0, x: -50, scale: 0.98 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            transition={SPRING_SLOW}
            className="w-full max-w-[370px] bg-white/70 backdrop-blur-md rounded-[26px] border border-violet-100/80 shadow-[0_12px_36px_rgba(91,60,196,0.05)] overflow-hidden flex flex-col justify-between"
          >
            {/* Card Header */}
            <div className="bg-[#eae6f4]/80 px-6 py-4 flex items-center space-x-2 border-b border-violet-100/30">
              <div className="bg-[#c8c2db] text-[#5c5470] rounded-full w-5 h-5 flex items-center justify-center font-bold text-xs select-none">
                ✕
              </div>
              <span className="text-[#7c7590] font-semibold text-sm tracking-wide">Without Ardar</span>
            </div>

            {/* Card Body / Timeline */}
            <motion.div
              variants={containerVariants}
              initial="initial"
              animate="animate"
              className="p-6 flex-1 flex flex-col space-y-4 relative"
            >
              {/* Timeline dashed connector line */}
              <div className="absolute left-[36px] top-[40px] bottom-[40px] w-0.5 border-l-2 border-dashed border-[#d2ccd9]/70 z-0" />

              {/* Steps */}
              {[
                { time: "10:00 AM", label: "Finish Portfolio", icon: FileText },
                { time: "11:00 AM", label: "Reminder Sent", icon: Bell },
                { time: "11:05 AM", label: "Dismissed", icon: XCircle },
                { time: "12:00 PM", label: "Forgotten", icon: Clock },
                { time: "...", label: "Nothing Happens", icon: HelpCircle, isDashed: true }
              ].map((step, i) => (
                <motion.div
                  key={i}
                  variants={itemLeftVariants}
                  className="flex items-center justify-between relative z-10 w-full"
                >
                  <div className="flex items-center space-x-4">
                    <div className={`w-9 h-9 rounded-full bg-white flex items-center justify-center shadow-xs border ${
                      step.isDashed
                        ? "border-dashed border-[#d2ccd9] text-[#7c7590]/50"
                        : "border-[#d2ccd9] text-[#7c7590]"
                    }`}>
                      <step.icon className="w-4 h-4" />
                    </div>
                    <span className={`text-sm font-semibold ${step.isDashed ? "text-[#7c7590]/50 italic" : "text-[#5c5470]"}`}>
                      {step.label}
                    </span>
                  </div>
                  <span className="text-xs font-semibold text-[#7c7590]/60">
                    {step.time}
                  </span>
                </motion.div>
              ))}
            </motion.div>

            {/* Card Footer */}
            <div className="bg-[#eae6f4]/80 px-6 py-4 flex items-center space-x-4 border-t border-violet-100/30">
              <div className="bg-[#dfdaec] text-[#7c7590] rounded-full w-11 h-11 flex items-center justify-center shrink-0">
                <span className="text-2xl select-none">🙁</span>
              </div>
              <span className="text-[#7c7590] font-semibold text-xs sm:text-sm tracking-wide leading-snug">
                Stress &bull; Guilt &bull; Still Unfinished
              </span>
            </div>
          </motion.div>

          {/* ════ CENTER COLUMN: Mascot + Connecting Curves ══════════════════ */}
          <div className="flex flex-col items-center justify-center py-4 lg:py-0 w-full lg:w-[220px] shrink-0 relative z-20">

            {/* SVG Connecting Curves (Desktop Only) */}
            <div className="absolute inset-0 pointer-events-none hidden lg:block overflow-visible z-0">
              <svg className="w-full h-full overflow-visible" viewBox="0 0 220 300" fill="none" xmlns="http://www.w3.org/2000/svg">
                <motion.path
                  initial={{ pathLength: 0, opacity: 0 }}
                  animate={{ pathLength: 1, opacity: 0.6 }}
                  transition={{ duration: 1, delay: 0.6, ease: "easeInOut" }}
                  d="M 110 135 C 50 135, 10 160, -35 175"
                  stroke="#94a3b8"
                  strokeWidth="2"
                  strokeDasharray="4 4"
                  strokeLinecap="round"
                />
                <motion.path
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 0.8 }}
                  transition={{ delay: 1.5 }}
                  d="M -30 170 L -38 176 L -31 182"
                  stroke="#94a3b8"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <motion.path
                  initial={{ pathLength: 0, opacity: 0 }}
                  animate={{ pathLength: 1, opacity: 0.7 }}
                  transition={{ duration: 1, delay: 0.8, ease: "easeInOut" }}
                  d="M 110 145 C 160 145, 210 165, 255 160"
                  stroke="#5b3cc4"
                  strokeWidth="2"
                  strokeDasharray="4 4"
                  strokeLinecap="round"
                />
                <motion.path
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 0.9 }}
                  transition={{ delay: 1.7 }}
                  d="M 248 153 L 257 159 L 249 166"
                  stroke="#5b3cc4"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>

            {/* Speech bubble */}
            <motion.div
              initial={{ opacity: 0, y: 15, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ ...SPRING, delay: 0.35 }}
              className="bg-white border border-violet-100/90 rounded-[20px] px-5 py-3 shadow-[0_6px_20px_rgba(91,60,196,0.04)] text-center relative z-10 max-w-[200px]"
            >
              <span className="text-xs md:text-[13px] font-bold text-gray-800 tracking-tight leading-snug">
                I don’t stop after one swipe.
              </span>
              <div className="absolute bottom-[-6px] left-1/2 -translate-x-1/2 w-3 h-3 bg-white border-r border-b border-violet-100/90 rotate-45" />
            </motion.div>

            {/* Mascot Image */}
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ ...SPRING_SLOW, delay: 0.2 }}
              className="relative mt-5 z-10 cursor-pointer select-none"
              whileHover={{ scale: 1.06 }}
            >
              <div className="absolute inset-0 scale-[1.1] rounded-full bg-[#efe8ff]/50 blur-[50px] -z-10" />
              <img
                src="/assets/00_shared/ardy-happy.png"
                alt="Ardar mascot"
                className="w-36 sm:w-44 h-auto object-contain mix-blend-multiply drop-shadow-md"
                onError={(e) => {
                  (e.target as HTMLImageElement).src = "/assets/00_shared/ardy-sad.png";
                }}
              />
            </motion.div>

          </div>

          {/* ════ RIGHT COLUMN: With Ardar Card ══════════════════════════════ */}
          <motion.div
            initial={{ opacity: 0, x: 50, scale: 0.98 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            transition={SPRING_SLOW}
            className="w-full max-w-[370px] bg-white/80 backdrop-blur-md rounded-[26px] border-2 border-[#b599ff] shadow-[0_16px_45px_rgba(91,60,196,0.1)] overflow-hidden flex flex-col justify-between"
          >
            {/* Card Header */}
            <div className="bg-[#efe8ff] px-6 py-4 flex items-center space-x-2 border-b border-[#ebdfff]">
              <div className="bg-[#5b3cc4] text-white rounded-full w-5 h-5 flex items-center justify-center font-bold text-xs select-none">
                ✓
              </div>
              <span className="text-[#5b3cc4] font-semibold text-sm tracking-wide">With Ardar</span>
            </div>

            {/* Card Body / Timeline */}
            <motion.div
              variants={containerVariants}
              initial="initial"
              animate="animate"
              className="p-6 flex-1 flex flex-col space-y-3 relative"
            >
              <div className="absolute left-[36px] top-[40px] bottom-[40px] w-0.5 border-l-2 border-dashed border-[#b599ff]/50 z-0" />

              {[
                { time: "10:00 AM", label: "Finish Portfolio", icon: FileText },
                { time: "11:00 AM", label: "Reminder", icon: Bell },
                { time: "12:00 PM", label: "Reminder Returns", icon: RotateCcw },
                { time: "1:00 PM",  label: "Alarm", icon: Volume2 },
                { time: "3:00 PM",  label: "Call", icon: Phone },
                { time: "6:00 PM",  label: "Accountability", icon: Users },
                { time: "8:00 PM",  label: "Done 🎉", icon: CheckCircle2, isDone: true }
              ].map((step, i) => (
                <motion.div
                  key={i}
                  variants={itemRightVariants}
                  className="flex items-center justify-between relative z-10 w-full"
                >
                  <div className="flex items-center space-x-4">
                    <div className={`w-9 h-9 rounded-full flex items-center justify-center shadow-xs border transition-colors ${
                      step.isDone
                        ? "bg-[#5b3cc4] border-[#5b3cc4] text-white"
                        : "bg-white border-[#b599ff] text-[#5b3cc4]"
                    }`}>
                      <step.icon className="w-4 h-4" />
                    </div>
                    <span className={`text-sm font-semibold ${step.isDone ? "text-[#5b3cc4] font-bold" : "text-[#1c0b49]"}`}>
                      {step.label}
                    </span>
                  </div>
                  <span className={`text-xs font-semibold ${step.isDone ? "text-[#5b3cc4]/80" : "text-[#80769d]"}`}>
                    {step.time}
                  </span>
                </motion.div>
              ))}
            </motion.div>

            {/* Card Footer */}
            <div className="bg-[#efe8ff] px-6 py-4 flex items-center space-x-4 border-t border-[#ebdfff]">
              <div className="bg-emerald-100 text-emerald-600 rounded-full w-11 h-11 flex items-center justify-center shrink-0 shadow-xs">
                <span className="text-2xl select-none">🙂</span>
              </div>
              <span className="text-[#5b3cc4] font-semibold text-xs sm:text-sm tracking-wide leading-snug">
                Relief &bull; Momentum &bull; Growth
              </span>
            </div>
          </motion.div>

        </div>

        {/* Bottom pill badge + next section CTA */}
        <div className="flex flex-col items-center space-y-4 mt-2">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ ...SPRING, delay: 0.5 }}
            className="bg-white/65 backdrop-blur-xs border border-violet-100 px-6 py-3 rounded-full text-xs sm:text-sm font-bold text-[#1c0b49] flex items-center justify-center space-x-1 shadow-sm"
          >
            <span>Ardar doesn't just remind. Ardar</span>
            <span className="text-[#5b3cc4] font-extrabold">follows through.</span>
            <span className="text-violet-500">💜</span>
          </motion.div>

          {onNextSection && (
            <motion.button
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ ...SPRING, delay: 0.7 }}
              onClick={onNextSection}
              className="bg-[#5b3cc4] hover:bg-[#4d30ab] text-white text-sm font-bold px-8 py-3 rounded-full shadow-md flex items-center space-x-2 group cursor-pointer transition-all hover:scale-105"
            >
              <span>What does yours look like?</span>
              <span className="transition-transform group-hover:translate-x-1">→</span>
            </motion.button>
          )}
        </div>

      </div>

    </div>
  );
}
