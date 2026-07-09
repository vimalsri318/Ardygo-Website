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
        <div className="w-full h-full flex items-end justify-center px-4">
          <div className="w-full max-w-[340px] h-[240px] bg-white rounded-t-3xl border border-gray-200 border-b-0 shadow-[0_8px_30px_rgba(0,0,0,0.04)] flex flex-col items-center justify-end relative overflow-hidden pt-6 pb-6 [perspective:800px]">
             <div className="absolute inset-0 bg-gradient-to-b from-[#6D4AFF]/10 to-transparent" />
             
             {/* Waveform to Task */}
             <div className="relative w-[90%] h-full flex flex-col items-center justify-center gap-4 z-10">
               
               {/* Waveform */}
               <div className="flex items-center gap-1.5 h-12">
                 <motion.div animate={{ height: [16, 32, 16] }} transition={{ duration: 1.2, repeat: Infinity, ease: "easeInOut", delay: 0 }} className="w-2 bg-[#6D4AFF]/60 rounded-full shadow-[0_0_8px_rgba(109,74,255,0.3)]" />
                 <motion.div animate={{ height: [24, 48, 24] }} transition={{ duration: 1.2, repeat: Infinity, ease: "easeInOut", delay: 0.2 }} className="w-2 bg-[#6D4AFF]/80 rounded-full shadow-[0_0_8px_rgba(109,74,255,0.4)]" />
                 <motion.div animate={{ height: [12, 40, 12] }} transition={{ duration: 1.2, repeat: Infinity, ease: "easeInOut", delay: 0.4 }} className="w-2 bg-[#6D4AFF] rounded-full shadow-[0_0_10px_rgba(109,74,255,0.5)]" />
                 <motion.div animate={{ height: [20, 36, 20] }} transition={{ duration: 1.2, repeat: Infinity, ease: "easeInOut", delay: 0.6 }} className="w-2 bg-[#6D4AFF]/80 rounded-full shadow-[0_0_8px_rgba(109,74,255,0.4)]" />
                 <motion.div animate={{ height: [16, 28, 16] }} transition={{ duration: 1.2, repeat: Infinity, ease: "easeInOut", delay: 0.8 }} className="w-2 bg-[#6D4AFF]/60 rounded-full shadow-[0_0_8px_rgba(109,74,255,0.3)]" />
               </div>
               
               <ArrowRight className="w-5 h-5 text-slate-300 transform rotate-90 my-1" />
               
               {/* Result Card */}
               <div className="bg-white border border-slate-200/60 shadow-[0_4px_16px_rgba(0,0,0,0.06)] rounded-xl p-3 w-full flex flex-col gap-2 transform rotate-x-6" style={{ transform: "rotateX(6deg)" }}>
                 <div className="flex items-center gap-2">
                   <div className="w-5 h-5 rounded bg-[#6D4AFF]/10 flex items-center justify-center shrink-0">
                     <svg viewBox="0 0 24 24" fill="none" stroke="#6D4AFF" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className="w-3 h-3"><polyline points="20 6 9 17 4 12"></polyline></svg>
                   </div>
                   <span className="text-[13px] font-bold text-slate-800">Finish my portfolio</span>
                 </div>
                 <div className="flex items-center gap-1.5 ml-7">
                   <Clock className="w-3 h-3 text-amber-500" />
                   <span className="text-[10px] font-semibold text-slate-500">Tomorrow evening</span>
                 </div>
               </div>
               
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
        <div className="w-full h-full flex items-end justify-center px-4">
          <div className="w-full max-w-[340px] h-[240px] bg-white rounded-t-3xl border border-gray-200 border-b-0 shadow-[0_8px_30px_rgba(0,0,0,0.04)] flex flex-col items-center justify-end relative overflow-hidden pt-6 pb-6 [perspective:800px]">
             <div className="absolute inset-0 bg-gradient-to-b from-amber-50/50 to-transparent" />
             
             {/* Timeline Ladder */}
             <div className="relative w-[90%] h-full flex flex-col items-center justify-end gap-3 z-10 pb-2">
               
               {/* Level 1 */}
               <div className="w-[85%] bg-white/60 border border-slate-200/50 rounded-lg p-2.5 flex items-center gap-2 shadow-sm transform -translate-y-4 opacity-50">
                 <span className="text-[9px] font-bold text-slate-400 uppercase w-12 shrink-0">9:00 AM</span>
                 <div className="w-px h-6 bg-slate-200 mx-1" />
                 <span className="text-[10px] font-medium text-slate-500 line-clamp-1">Gentle nudge: Finish portfolio?</span>
               </div>
               
               {/* Level 2 */}
               <div className="w-[92%] bg-white/80 border border-amber-200/60 rounded-lg p-3 flex items-center gap-2 shadow-sm transform -translate-y-2 opacity-80">
                 <span className="text-[10px] font-bold text-amber-500/70 uppercase w-12 shrink-0">2:00 PM</span>
                 <div className="w-px h-6 bg-amber-100 mx-1" />
                 <span className="text-[11px] font-medium text-slate-600 line-clamp-1">Still waiting... Checking back</span>
               </div>
               
               {/* Level 3 */}
               <div className="w-full bg-white border border-emerald-400/50 rounded-xl p-3.5 flex items-center gap-2.5 shadow-[0_8px_24px_rgba(16,185,129,0.15)] transform translate-z-4 relative overflow-hidden">
                 <div className="absolute inset-0 bg-emerald-50/30" />
                 <span className="text-[11px] font-extrabold text-emerald-600 uppercase w-14 shrink-0 relative z-10">6:30 PM</span>
                 <div className="w-px h-8 bg-emerald-200 mx-1 relative z-10" />
                 <span className="text-[12.5px] font-bold text-slate-800 relative z-10">You're free — shall we finish it?</span>
               </div>
               
             </div>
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
        <div className="w-full h-full flex items-end justify-center px-4">
          <div className="w-full max-w-[340px] h-[240px] bg-white rounded-t-3xl border border-gray-200 border-b-0 shadow-[0_8px_30px_rgba(0,0,0,0.04)] flex flex-col items-center justify-end relative overflow-hidden pt-6 pb-6 [perspective:800px]">
             <div className="absolute inset-0 bg-gradient-to-b from-violet-50/50 to-transparent" />
             
             {/* Sticky Stack */}
             <div className="relative w-full h-full flex items-center justify-center z-10 mt-4">
               
               {/* Note 3 */}
               <div className="absolute top-4 right-10 w-[140px] h-[100px] bg-blue-50 border border-blue-100 shadow-sm rounded-md p-3 flex flex-col transform rotate-6 opacity-60">
                 <span className="text-[10px] font-bold text-blue-400 uppercase mb-1">Later</span>
                 <span className="text-[12px] font-semibold text-slate-600">Reply to Rithik</span>
               </div>
               
               {/* Note 2 */}
               <div className="absolute top-8 left-12 w-[140px] h-[100px] bg-amber-50 border border-amber-100 shadow-sm rounded-md p-3 flex flex-col transform -rotate-3 opacity-80">
                 <span className="text-[10px] font-bold text-amber-400 uppercase mb-1">Daily</span>
                 <span className="text-[12px] font-semibold text-slate-700">Drink Water</span>
               </div>
               
               {/* Note 1 */}
               <div className="absolute top-14 left-1/2 -translate-x-1/2 w-[150px] h-[110px] bg-white border border-slate-200 shadow-[0_12px_24px_rgba(0,0,0,0.08)] rounded-md p-3.5 flex flex-col transform -rotate-1 z-20">
                 <div className="w-4 h-4 rounded-full bg-rose-100 flex items-center justify-center absolute -top-2 left-1/2 -translate-x-1/2 shadow-sm border border-rose-200">
                   <div className="w-1.5 h-1.5 bg-rose-400 rounded-full" />
                 </div>
                 <span className="text-[10px] font-bold text-slate-400 uppercase mb-1.5 mt-1">Important</span>
                 <span className="text-[14px] font-bold text-slate-800 leading-tight">Call Mom tonight</span>
               </div>
               
             </div>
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
        <div className="w-full h-full flex items-end justify-center px-4">
          <div className="w-full max-w-[340px] h-[240px] bg-white rounded-t-3xl border border-gray-200 border-b-0 shadow-[0_8px_30px_rgba(0,0,0,0.04)] flex flex-col items-center justify-end relative overflow-hidden pt-6 pb-6 [perspective:800px]">
             <div className="absolute inset-0 bg-gradient-to-b from-slate-50 to-transparent" />
             
             {/* Heatmap & Pattern */}
             <div className="relative w-[90%] h-full flex flex-col items-center justify-end gap-3 z-10 pb-4">
               
               {/* Heatmap Mini */}
               <div className="flex items-end gap-1 p-2.5 bg-white/60 border border-slate-200/50 rounded-xl shadow-sm">
                 {['M', 'T', 'W', 'T', 'F', 'S', 'S'].map((day, i) => (
                   <div key={i} className="flex flex-col items-center gap-1.5">
                     <div className="flex flex-col-reverse gap-0.5">
                       {/* Blocks for the day */}
                       <div className={`w-3.5 h-3.5 sm:w-4 sm:h-4 rounded-[2px] ${i === 3 || i === 4 ? 'bg-[#6D4AFF]' : (i === 1 || i === 2 ? 'bg-[#6D4AFF]/60' : 'bg-[#6D4AFF]/20')}`} />
                       <div className={`w-3.5 h-3.5 sm:w-4 sm:h-4 rounded-[2px] ${i === 2 || i === 3 || i === 4 ? 'bg-[#6D4AFF]' : (i === 1 ? 'bg-[#6D4AFF]/40' : 'bg-[#6D4AFF]/10')}`} />
                       <div className={`w-3.5 h-3.5 sm:w-4 sm:h-4 rounded-[2px] ${i === 4 ? 'bg-[#6D4AFF]' : 'bg-[#6D4AFF]/10'}`} />
                     </div>
                     <span className="text-[8px] font-bold text-slate-400">{day}</span>
                   </div>
                 ))}
               </div>
               
               {/* Arrow Connector */}
               <svg viewBox="0 0 100 40" className="w-16 h-8 text-[#6D4AFF] opacity-80 mt-[-4px]">
                 <motion.path 
                   initial={{ pathLength: 0 }} 
                   whileInView={{ pathLength: 1 }} 
                   transition={{ duration: 1, ease: "easeOut", delay: 0.2 }}
                   d="M 50,0 Q 50,25 50,35" 
                   fill="none" 
                   stroke="currentColor" 
                   strokeWidth="2" 
                   strokeDasharray="4 4"
                 />
                 <motion.polygon 
                   initial={{ opacity: 0 }} 
                   whileInView={{ opacity: 1 }} 
                   transition={{ duration: 0.2, delay: 1 }}
                   points="45,30 55,30 50,40" 
                   fill="currentColor" 
                 />
               </svg>
               
               <div className="bg-white border border-[#6D4AFF]/20 shadow-sm px-3 py-1.5 rounded-full flex items-center gap-2">
                 <Sparkles className="w-3 h-3 text-[#6D4AFF]" />
                 <span className="text-[10px] font-bold text-[#6D4AFF] uppercase">Productive window: 7-9 PM</span>
               </div>
               
             </div>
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
        <div className="w-full h-full flex items-end justify-center px-4">
          <div className="w-full max-w-[340px] h-[240px] bg-white rounded-t-3xl border border-gray-200 border-b-0 shadow-[0_8px_30px_rgba(0,0,0,0.04)] flex flex-col items-center justify-end relative overflow-hidden pt-6 pb-6 [perspective:800px]">
             <div className="absolute inset-0 bg-gradient-to-b from-emerald-50/40 to-transparent" />
             
             {/* Ring Container */}
             <div className="relative w-full h-full flex flex-col items-center justify-center z-10">
               
               <div className="relative w-[130px] h-[130px] flex items-center justify-center rounded-full bg-white shadow-[0_8px_24px_rgba(16,185,129,0.15)] border border-emerald-50">
                 
                 {/* Conic background ring (using CSS for the fill) */}
                 <div className="absolute inset-1.5 rounded-full" style={{ background: "conic-gradient(#10b981 75%, #ecfdf5 75%)" }} />
                 <div className="absolute inset-[10px] rounded-full bg-white flex flex-col items-center justify-center pt-1 shadow-inner">
                   <span className="text-4xl font-display font-extrabold text-emerald-500 leading-none">21</span>
                   <span className="text-[11px] font-bold text-slate-400 uppercase tracking-widest mt-0.5">Days</span>
                 </div>
                 
                 {/* Flame indicator at 75% (approx 270deg rotation) */}
                 <div className="absolute top-[15px] right-[10px] bg-white w-6 h-6 rounded-full shadow-md border border-emerald-100 flex items-center justify-center z-10 transform">
                   <span className="text-[12px]">🔥</span>
                 </div>
               </div>
               
             </div>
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
        <div className="w-full h-full flex items-end justify-center px-4">
          <div className="w-full max-w-[340px] h-[240px] bg-[#111111] rounded-t-3xl border border-[#222222] border-b-0 shadow-[0_8px_30px_rgba(0,0,0,0.3)] flex flex-col items-center justify-end relative overflow-hidden pt-6 pb-6 [perspective:800px]">
             <div className="absolute inset-0 bg-gradient-to-b from-[#1a1a1a] to-[#0a0a0a]" />
             
             {/* Scanline texture */}
             <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: "repeating-linear-gradient(0deg, transparent, transparent 2px, #ffffff 2px, #ffffff 4px)" }} />
             
             {/* Vault UI */}
             <div className="relative w-full h-full flex flex-col items-center justify-center gap-5 z-10 mt-2">
               
               {/* Glowing Lock */}
               <div className="relative">
                 <div className="absolute inset-0 bg-emerald-500/20 blur-xl rounded-full" />
                 <div className="w-14 h-14 rounded-2xl border border-[#333] bg-black shadow-[inset_0_1px_0_rgba(255,255,255,0.1)] flex items-center justify-center relative z-10">
                   <Shield className="w-6 h-6 text-emerald-400 drop-shadow-[0_0_8px_rgba(52,211,153,0.6)]" />
                 </div>
               </div>
               
               <div className="flex flex-col items-center gap-1.5">
                 <span className="text-xs font-bold text-white tracking-wide">256-bit Encrypted</span>
                 <div className="flex items-center gap-3 mt-1">
                   <div className="flex items-center gap-1"><div className="w-1 h-1 rounded-full bg-emerald-500 animate-pulse" /><span className="text-[9px] font-semibold text-gray-500 uppercase">On-device</span></div>
                   <div className="flex items-center gap-1"><div className="w-1 h-1 rounded-full bg-emerald-500 animate-pulse" /><span className="text-[9px] font-semibold text-gray-500 uppercase">No Sync</span></div>
                 </div>
               </div>
               
             </div>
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
