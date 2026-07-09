"use client";

import { motion } from "motion/react";
import { ChevronRight, Play } from "lucide-react";

// ==========================================
// 1. Daily Energy
// ==========================================
const DailyEnergyVisual = () => (
  <div className="w-full h-full flex flex-col items-center justify-end px-8 relative">
    {/* Blurred background calendar grid */}
    <div className="absolute inset-0 flex flex-col gap-3 p-8 opacity-30 blur-[2px] pointer-events-none select-none">
      <div className="w-full h-12 bg-gray-300 rounded-lg" />
      <div className="w-3/4 h-16 bg-gray-300 rounded-lg" />
      <div className="w-full h-20 bg-gray-300 rounded-lg" />
      <div className="w-1/2 h-10 bg-gray-300 rounded-lg" />
    </div>

    {/* 3D Glass Battery Container */}
    <div className="relative w-36 h-60 bg-white/40 backdrop-blur-md rounded-[40px] border-4 border-white shadow-[inset_0_-10px_20px_rgba(0,0,0,0.05),0_20px_40px_rgba(236,72,153,0.15)] overflow-hidden z-10 flex flex-col justify-end translate-y-8">
      {/* Liquid Fill */}
      <motion.div 
        initial={{ height: "15%" }}
        whileInView={{ height: "70%" }}
        viewport={{ once: true }}
        transition={{ duration: 1.5, ease: "easeOut" }}
        className="w-full relative bg-gradient-to-t from-pink-500 to-pink-400"
      >
        {/* Wave Top */}
        <div className="absolute top-0 left-0 right-0 h-4 -mt-[14px]">
          <svg viewBox="0 0 100 20" preserveAspectRatio="none" className="w-full h-full text-pink-400 fill-current opacity-90">
            <path d="M0,10 C30,25 70,0 100,10 L100,20 L0,20 Z" />
          </svg>
        </div>
      </motion.div>
      {/* Glare effect */}
      <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/50 to-transparent w-full h-full rounded-[36px] pointer-events-none" />
    </div>
  </div>
);

// ==========================================
// 2. Smart Timing
// ==========================================
const SmartTimingVisual = () => (
  <div className="w-full h-full flex items-center justify-center relative overflow-hidden [perspective:1000px]">
    {/* Isometric Container */}
    <div className="relative w-[280px] h-[280px] flex items-center justify-center translate-y-4" style={{ transform: "rotateX(60deg) rotateZ(-45deg)" }}>
      {/* Grid base */}
      <div className="grid grid-cols-3 gap-5 p-4">
        {[...Array(9)].map((_, i) => {
          const isGolden = i === 4; // Center block
          return (
            <motion.div 
              key={i}
              initial={isGolden ? { z: 0 } : false}
              whileInView={isGolden ? { z: 60 } : false}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2, type: "spring", bounce: 0.4 }}
              className={`w-[70px] h-[70px] rounded-2xl relative ${isGolden ? "bg-amber-400" : "bg-slate-100"}`}
              style={{
                transformStyle: "preserve-3d",
                boxShadow: isGolden ? "none" : "-4px 4px 10px rgba(0,0,0,0.03)"
              }}
            >
              {isGolden && (
                <>
                  {/* Left Face */}
                  <div className="absolute top-0 right-full w-[60px] h-full bg-amber-500 origin-right rounded-l-2xl" style={{ transform: "rotateY(-90deg)" }} />
                  {/* Bottom Face */}
                  <div className="absolute top-full left-0 w-full h-[60px] bg-amber-600 origin-top rounded-b-2xl" style={{ transform: "rotateX(-90deg)" }} />
                  {/* Golden Glow & Shadow projected down */}
                  <div className="absolute inset-0 bg-amber-400 blur-2xl opacity-60 rounded-2xl" style={{ transform: "translateZ(-30px)" }} />
                  <div className="absolute inset-0 bg-black/10 blur-xl rounded-2xl" style={{ transform: "translateZ(-60px)" }} />
                </>
              )}
            </motion.div>
          );
        })}
      </div>
    </div>
  </div>
);

// ==========================================
// 3. First Steps
// ==========================================
const FirstStepsVisual = () => (
  <div className="w-full h-full flex items-center justify-center relative px-8">
    {/* Messy Background */}
    <div className="absolute inset-0 flex items-center justify-center opacity-40 blur-[5px] scale-95 z-0">
      <div className="w-full h-full flex flex-wrap gap-4 p-8 items-center justify-center transform -rotate-3">
        {[...Array(8)].map((_, i) => (
          <div key={i} className="w-32 h-16 bg-gray-200 rounded-xl shadow-sm" style={{ transform: `rotate(${Math.random() * 30 - 15}deg) translateY(${Math.random() * 20 - 10}px)` }} />
        ))}
      </div>
    </div>

    {/* Big Action Nudge */}
    <motion.div 
      initial={{ scale: 0.8, opacity: 0, y: 30 }}
      whileInView={{ scale: 1, opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ type: "spring", bounce: 0.5, duration: 0.8, delay: 0.1 }}
      className="relative z-10 px-8 py-5 bg-emerald-500 rounded-3xl flex items-center justify-center shadow-[0_20px_40px_rgba(16,185,129,0.3),inset_0_4px_0_rgba(255,255,255,0.2),inset_0_-6px_0_rgba(0,0,0,0.15)] group hover:scale-105 transition-transform"
    >
      <div className="flex items-center gap-3">
        <Play className="w-8 h-8 text-white fill-white" />
        <span className="text-white font-bold text-[22px] tracking-tight">Start Here</span>
      </div>
      {/* Ripple/Glow */}
      <div className="absolute inset-0 bg-emerald-400 rounded-3xl blur-2xl opacity-40 group-hover:opacity-60 transition-opacity -z-10" />
    </motion.div>
  </div>
);

// ==========================================
// 4. Tiny Promises
// ==========================================
const TinyPromisesVisual = () => (
  <div className="w-full h-full flex items-center justify-center relative [perspective:1200px]">
    {/* Floating Note */}
    <motion.div 
      initial={{ rotateY: -15, rotateX: 15, y: 30, z: -50 }}
      whileInView={{ rotateY: 5, rotateX: 5, y: -10, z: 20 }}
      viewport={{ once: true }}
      transition={{ duration: 1.2, ease: "easeOut" }}
      className="relative w-56 h-64 bg-[#FEF08A] rounded-2xl rounded-br-[48px] shadow-[-15px_25px_40px_rgba(0,0,0,0.08)] p-6 flex flex-col gap-4 [transform-style:preserve-3d]"
    >
      {/* Curled Corner effect */}
      <div className="absolute bottom-0 right-0 w-16 h-16 bg-gradient-to-tl from-transparent via-[#FDE047] to-[#FEF08A] rounded-tl-3xl shadow-[-4px_-4px_10px_rgba(0,0,0,0.05)] z-20" />
      
      {/* Note Content */}
      <div className="w-12 h-12 bg-amber-400 rounded-full flex items-center justify-center shadow-inner mb-2">
        <span className="text-white font-bold text-xl font-display">M</span>
      </div>
      <div className="space-y-3 flex-1">
        <h4 className="font-bold text-amber-900 text-[22px] leading-none tracking-tight">Call Mom</h4>
        <div className="w-3/4 h-2 bg-amber-200/60 rounded-full mt-4" />
        <div className="w-1/2 h-2 bg-amber-200/60 rounded-full" />
      </div>

      {/* 3D Pin */}
      <div className="absolute -top-4 left-1/2 -translate-x-1/2 w-8 h-8 bg-red-500 rounded-full shadow-[0_10px_10px_rgba(239,68,68,0.3),inset_0_-4px_6px_rgba(0,0,0,0.2),inset_0_4px_6px_rgba(255,255,255,0.4)] flex items-center justify-center z-30">
        <div className="w-3 h-3 bg-white/60 rounded-full -mt-1 -ml-1 blur-[1px]" />
      </div>
    </motion.div>
  </div>
);

// ==========================================
// 5. Build Momentum
// ==========================================
const BuildMomentumVisual = () => {
  const heights = [1, 2, 4, 7, 11]; // Exponential curve for momentum
  return (
    <div className="w-full h-full flex items-end justify-center pb-16 [perspective:1000px]">
      <div className="relative flex gap-5 translate-x-4" style={{ transform: "rotateX(60deg) rotateZ(-45deg)" }}>
        {heights.map((h, i) => (
          <motion.div 
            key={i}
            initial={{ z: 0 }}
            whileInView={{ z: h * 8 }} // 8px per height unit
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: i * 0.15, type: "spring", bounce: 0.3 }}
            className="w-14 h-14 bg-orange-400 relative"
            style={{ transformStyle: "preserve-3d" }}
          >
            {/* Top Face */}
            <div className="absolute inset-0 bg-gradient-to-tr from-orange-400 to-orange-300 border border-orange-200/40" />
            {/* Left Face */}
            <div className="absolute top-0 right-full w-full h-full bg-orange-500 origin-right border-r border-orange-600/30" style={{ transform: "rotateY(-90deg)", width: `${h * 8}px` }} />
            {/* Bottom Face */}
            <div className="absolute top-full left-0 w-full h-full bg-orange-600 origin-top border-t border-orange-700/30" style={{ transform: "rotateX(-90deg)", height: `${h * 8}px` }} />
            {/* Cast Shadow */}
            <div className="absolute inset-0 bg-black/15 blur-[8px]" style={{ transform: `translateZ(-${h * 8 + 5}px) translate(-10px, 10px)` }} />
          </motion.div>
        ))}
      </div>
    </div>
  );
};

// ==========================================
// 6. Productive Growth
// ==========================================
const ProductiveGrowthVisual = () => (
  <div className="w-full h-full flex items-center justify-center relative [perspective:1000px]">
    <div className="relative w-[200px] h-[200px] flex items-center justify-center translate-y-8" style={{ transform: "rotateX(65deg)" }}>
      {/* Base Layer */}
      <div className="absolute w-[260px] h-[260px] bg-purple-100/50 rounded-full border-4 border-purple-200/50" style={{ transform: "translateZ(0px)" }} />
      
      {/* Mid Layer */}
      <motion.div 
        initial={{ z: 0 }} whileInView={{ z: 30 }} viewport={{ once: true }} transition={{ duration: 1, type: "spring", bounce: 0.2 }}
        className="absolute w-[180px] h-[180px] bg-purple-200 rounded-full border border-purple-300 shadow-[0_20px_30px_rgba(168,85,247,0.15)]" 
      />
      
      {/* Top Layer */}
      <motion.div 
        initial={{ z: 0 }} whileInView={{ z: 60 }} viewport={{ once: true }} transition={{ duration: 1, delay: 0.15, type: "spring", bounce: 0.2 }}
        className="absolute w-[100px] h-[100px] bg-purple-300 rounded-full border border-purple-400 shadow-[0_20px_30px_rgba(168,85,247,0.2)]" 
      />
      
      {/* Center Plant/Gem */}
      <motion.div 
        initial={{ z: 0, scale: 0 }} whileInView={{ z: 100, scale: 1 }} viewport={{ once: true }} transition={{ duration: 1.2, delay: 0.4, type: "spring", bounce: 0.4 }}
        className="absolute w-16 h-16 bg-gradient-to-tr from-purple-600 to-purple-400 rounded-t-full rounded-br-full shadow-[0_20px_40px_rgba(147,51,234,0.4)] border border-purple-300/50"
        style={{ transformOrigin: "bottom left", rotate: "-45deg" }}
      />
    </div>
  </div>
);

// ==========================================
// Main Component
// ==========================================
export default function TaskAppShould() {
  const beliefs = [
    {
      title: "Daily Energy.",
      subtitle: "Understand your daily energy, not just your time slots.",
      visual: <DailyEnergyVisual />
    },
    {
      title: "Smart Timing.",
      subtitle: "Know when to hold back and wait for the right moment.",
      visual: <SmartTimingVisual />
    },
    {
      title: "First Steps.",
      subtitle: "Help you start the first step, instead of staring at the screen.",
      visual: <FirstStepsVisual />
    },
    {
      title: "Tiny Promises.",
      subtitle: "Remember the tiny promises that matter to you.",
      visual: <TinyPromisesVisual />
    },
    {
      title: "Build Momentum.",
      subtitle: "Celebrate your streaks and build long-term momentum.",
      visual: <BuildMomentumVisual />
    },
    {
      title: "Productive Growth.",
      subtitle: "Grow with your habits as you become more productive.",
      visual: <ProductiveGrowthVisual />
    }
  ];

  return (
    <section className="w-full bg-[#F5F5F7] py-28 px-6 md:px-12 flex flex-col items-center justify-start overflow-hidden z-20">
      <div className="max-w-[1280px] w-full flex flex-col items-center gap-16">
        
        {/* Header Title */}
        <div className="flex flex-col items-center text-center">
          <span className="text-xs font-bold text-[#6D4AFF] tracking-wider uppercase mb-2">
            Our Beliefs
          </span>
          <h2 className="font-display font-bold text-[44px] md:text-[64px] leading-[1.02] tracking-[-0.03em] text-[#111111] max-w-[800px] mb-4">
            A task app should...
          </h2>
        </div>

        {/* 2-Column Grid of Large Apple-Style Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 w-full justify-center">
          {beliefs.map((belief, index) => {
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, ease: "easeOut", delay: index * 0.1 }}
                className="w-full h-[500px] md:h-[580px] bg-white border border-[#ECECEC] rounded-[32px] pt-12 flex flex-col justify-between items-center text-center overflow-hidden shadow-sm hover:shadow-md transition-shadow select-none group"
              >
                {/* Top Text Content */}
                <div className="flex flex-col items-center px-8 max-w-[400px] relative z-20">
                  <h3 className="text-[28px] md:text-[36px] font-display font-bold text-[#111111] leading-tight tracking-tight mb-3">
                    {belief.title}
                  </h3>
                  <p className="text-[17px] md:text-[19px] font-medium text-gray-500 leading-snug mb-5">
                    {belief.subtitle}
                  </p>
                  <button className="flex items-center gap-1 text-[#6D4AFF] text-[15px] font-semibold hover:underline">
                    Learn more <ChevronRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                  </button>
                </div>

                {/* Large Bottom Visual */}
                <div className="w-full flex-1 flex items-end justify-center relative z-10">
                  {belief.visual}
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Ending block */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="mt-8 text-2xl sm:text-3xl font-display font-extrabold text-[#6D4AFF] tracking-tight text-center"
        >
          That's why we built Ardy. 💜
        </motion.div>

      </div>
    </section>
  );
}
