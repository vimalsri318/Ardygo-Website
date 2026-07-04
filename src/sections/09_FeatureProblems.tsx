"use client";

import { motion } from "motion/react";
import { Mic, ArrowRight, Bell, Shield, TrendingUp, Sparkles, Pin } from "lucide-react";

export default function FeatureProblems() {
  const highlights = [
    {
      title: "Just Talk",
      problem: "No more form-filling.",
      headline: "Capture tasks instantly using natural speech.",
      icon: Mic,
      visual: (
        <div className="w-full h-[240px] bg-[#6D4AFF]/5 rounded-2xl flex items-center justify-center p-6 border border-[#6D4AFF]/10">
          <div className="bg-white p-4 rounded-xl shadow-xs border border-gray-150 flex items-center gap-3 w-full max-w-[340px]">
            <div className="bg-[#6D4AFF] p-2 rounded-lg text-white">
              <Mic className="w-4.5 h-4.5" />
            </div>
            <div className="flex flex-col text-left">
              <span className="text-[10px] text-[#6D4AFF] font-bold uppercase">AI Audio Parsed</span>
              <span className="text-xs font-bold text-gray-800">Finish my portfolio tomorrow</span>
            </div>
          </div>
        </div>
      )
    },
    {
      title: "Adaptive Follow-up",
      problem: "No static alerts.",
      headline: "Ardy checks in only when you are actually free.",
      icon: Bell,
      visual: (
        <div className="w-full h-[240px] bg-amber-50/50 rounded-2xl flex items-center justify-center p-6 border border-amber-100/50">
          <div className="bg-white p-4 rounded-xl shadow-xs border border-gray-150 flex flex-col gap-2 w-full max-w-[300px] text-left">
            <span className="text-[10px] font-bold text-amber-500 uppercase">Timing Sync</span>
            <span className="text-xs font-semibold text-gray-850">Nudge delayed: Meeting in progress</span>
          </div>
        </div>
      )
    },
    {
      title: "Promise Memory",
      problem: "No forgotten drafts.",
      headline: "Stores the tiny promises you make during the day.",
      icon: Pin,
      visual: (
        <div className="w-full h-[240px] bg-violet-50/40 rounded-2xl flex items-center justify-center p-6 border border-violet-100/50">
          <div className="flex items-center gap-2">
            {["Call Mom", "Drink Water"].map((item, idx) => (
              <div key={idx} className="bg-white border border-[#ECECEC] rounded-xl px-4 py-2.5 shadow-xs text-xs font-bold text-gray-800 rotate-[-1deg]">
                {item}
              </div>
            ))}
          </div>
        </div>
      )
    },
    {
      title: "Learns Routine",
      problem: "No generic templates.",
      headline: "Adapts to your productive windows automatically.",
      icon: Sparkles,
      visual: (
        <div className="w-full h-[240px] bg-slate-50/50 rounded-2xl flex items-center justify-center p-6 border border-gray-150">
          <div className="flex flex-col gap-2 text-center items-center">
            <span className="text-[10px] font-bold text-gray-400 uppercase">Productivity Window</span>
            <span className="text-sm font-extrabold text-gray-850">Active: 7:00 PM – 9:00 PM</span>
          </div>
        </div>
      )
    },
    {
      title: "Streak Momentum",
      problem: "No loss of interest.",
      headline: "Keeps a continuous tally of completed goals.",
      icon: TrendingUp,
      visual: (
        <div className="w-full h-[240px] bg-emerald-50/40 rounded-2xl flex items-center justify-center p-6 border border-emerald-100/50">
          <div className="flex flex-col items-center gap-1">
            <span className="text-[28px] font-display font-extrabold text-emerald-600">21 Days</span>
            <span className="text-[10px] text-gray-500 font-bold uppercase tracking-wider">Accountability Streak</span>
          </div>
        </div>
      )
    },
    {
      title: "Privacy Locked",
      problem: "No data exposure.",
      headline: "All commitments are private, secure, and encrypted.",
      icon: Shield,
      visual: (
        <div className="w-full h-[240px] bg-[#111111]/5 rounded-2xl flex items-center justify-center p-6 border border-[#111111]/10">
          <div className="flex items-center gap-2 bg-[#111111] text-white px-4 py-2.5 rounded-xl shadow-md text-xs font-bold">
            <Shield className="w-4 h-4 text-emerald-400" />
            <span>End-to-end Encrypted</span>
          </div>
        </div>
      )
    }
  ];

  return (
    <section className="w-full bg-bg-light py-24 flex flex-col items-center justify-start overflow-hidden z-20">
      {/* Title Container (Centered, with horizontal margins matching layout grid) */}
      <div className="max-w-[1280px] w-full px-6 md:px-12 mb-12 self-center mx-auto">
        <div className="text-left">
          <span className="text-xs font-bold text-[#6D4AFF] tracking-wider uppercase mb-2 block">
            Product Highlights
          </span>
          <h2 className="font-display font-bold text-[48px] md:text-[64px] leading-[1.02] tracking-[-0.03em] text-[#111111]">
            Every feature solves a problem.
          </h2>
        </div>
      </div>

      {/* Horizontal scroll track (640x520px cards, overflowing fully to screen edges) */}
      <div className="w-full flex gap-6 overflow-x-auto no-scrollbar py-6 snap-x snap-mandatory pl-6 md:pl-12 xl:pl-[calc((100vw-1280px)/2+3rem)] pr-6 md:pr-12 xl:pr-[calc((100vw-1280px)/2+3rem)] scroll-pl-6 md:scroll-pl-12 xl:scroll-pl-[calc((100vw-1280px)/2+3rem)] scroll-pr-6 md:scroll-pr-12 xl:scroll-pr-[calc((100vw-1280px)/2+3rem)]">
        {highlights.map((item, index) => {
          const IconComponent = item.icon;
          return (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: 60 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, ease: "easeOut", delay: index * 0.08 }}
              className="w-[300px] sm:w-[520px] md:w-[640px] h-[480px] md:h-[520px] bg-white border border-[#ECECEC] rounded-[36px] p-6 md:p-10 shadow-[0_8px_30px_rgba(0,0,0,0.02)] flex flex-col justify-between shrink-0 snap-start select-none"
            >
              {/* Header text info (kept under 20 words) */}
              <div className="flex flex-col gap-1 text-left">
                <div className="flex items-center gap-2">
                  <div className="w-6 h-6 rounded-full bg-[#6D4AFF]/10 flex items-center justify-center text-[#6D4AFF]">
                    <IconComponent className="w-3.5 h-3.5" />
                  </div>
                  <span className="text-xs font-bold text-[#6D4AFF] uppercase tracking-wider">
                    {item.title}
                  </span>
                </div>
                <h3 className="text-2xl md:text-[34px] font-bold text-[#111111] leading-tight tracking-tight mt-3">
                  {item.headline}
                </h3>
                <span className="text-xs text-gray-400 font-semibold tracking-wide uppercase mt-1">
                  {item.problem}
                </span>
              </div>

              {/* Main Hero Graphic visual bottom */}
              <div className="w-full h-[52%] md:h-[55%] mt-4">
                {item.visual}
              </div>
            </motion.div>
          );
        })}
        {/* Spacer */}
        <div className="w-[80px] shrink-0 pointer-events-none" />
      </div>
    </section>
  );
}
