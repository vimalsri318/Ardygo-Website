"use client";

import { useRef, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Car, 
  CheckCircle, 
  BellOff, 
  Plus, 
  ArrowLeft, 
  ArrowRight,
  X
} from "lucide-react";

interface FeatureCard {
  id: number;
  category: string;
  title: string;
  renderVisual: () => React.ReactNode;
}

export default function AdaptiveFollowUp() {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [expandedId, setExpandedId] = useState<number | null>(null);

  const scroll = (direction: "left" | "right") => {
    if (scrollRef.current) {
      const { scrollLeft } = scrollRef.current;
      const cardWidth = 380 + 24; // Card width + gap
      const scrollTo = direction === "left" 
        ? scrollLeft - cardWidth 
        : scrollLeft + cardWidth;
      
      scrollRef.current.scrollTo({
        left: scrollTo,
        behavior: "smooth"
      });
    }
  };

  const cards: FeatureCard[] = [
    {
      id: 0,
      category: "Routine Check-in",
      title: "Adapts checking in based on workspace hours.",
      renderVisual: () => (
        <div className="relative w-full h-[260px] bg-white rounded-2xl p-5 flex flex-col justify-end gap-3.5 border border-[#ECECEC]/70 overflow-hidden shadow-xs mt-4">
          <div className="absolute top-4.5 left-4.5 bg-[#6D4AFF]/10 text-[#6D4AFF] text-[9px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider">
            Active Check-in
          </div>
          
          <div className="bg-white border border-[#ECECEC] text-[#111111] p-3 rounded-2xl rounded-tl-none shadow-xs text-[11px] max-w-[85%] leading-normal self-start relative font-medium">
            Hey Vimal! Ready to start drafting the portfolio wireframes?
          </div>
          
          <div className="flex gap-2 w-full mt-1">
            <button className="flex-1 bg-[#6D4AFF] text-white text-[10px] font-bold py-2.5 rounded-xl shadow-xs pointer-events-none">
              Start (30m)
            </button>
            <button className="flex-1 bg-white border border-[#ECECEC] text-gray-700 text-[10px] font-bold py-2.5 rounded-xl pointer-events-none">
              Mark Busy
            </button>
          </div>
        </div>
      )
    },
    {
      id: 1,
      category: "Calendar Sync",
      title: "Syncs to hold reminders during live events.",
      renderVisual: () => (
        <div className="relative w-full h-[260px] bg-[#FFFBEB] rounded-2xl p-5 flex flex-col justify-between border border-[#FDE68A]/60 overflow-hidden mt-4">
          <div className="flex items-center justify-between">
            <span className="text-[9px] text-[#D97706] font-bold uppercase tracking-wider">Live Event</span>
            <span className="bg-[#FEF3C7] text-[#D97706] text-[8px] font-bold px-2 py-0.5 rounded-full">Muted</span>
          </div>
          
          <div className="flex flex-col items-center justify-center my-auto relative">
            <div className="w-14 h-14 rounded-full bg-white text-[#D97706] flex items-center justify-center shadow-xs relative">
              <BellOff className="w-6 h-6 animate-pulse" />
              <div className="absolute inset-0 rounded-full border border-[#F59E0B]/20 animate-ping [animation-duration:3s]" />
            </div>
            <span className="text-[10px] font-bold text-gray-500 mt-3">Notifications held automatically</span>
          </div>
        </div>
      )
    },
    {
      id: 2,
      category: "Driving Safety",
      title: "Silences prompts to keep you focused.",
      renderVisual: () => (
        <div className="relative w-full h-[260px] bg-[#0A0A0C] rounded-2xl p-5 flex flex-col justify-between border border-gray-800/80 overflow-hidden mt-4">
          <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.015)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.015)_1px,transparent_1px)] [background-size:18px_18px] pointer-events-none" />
          
          <div className="flex items-center justify-between relative z-10">
            <span className="text-[9px] text-[#3B82F6] font-bold uppercase tracking-wider">Motion Detected</span>
            <span className="bg-blue-500/10 text-blue-400 text-[8px] font-bold px-2 py-0.5 rounded-full border border-blue-500/20">Silent Mode</span>
          </div>
          
          <div className="flex flex-col items-center justify-center my-auto relative z-10">
            <div className="w-14 h-14 rounded-full bg-blue-500/10 border border-blue-500/30 flex items-center justify-center text-blue-400 shadow-[0_0_24px_rgba(59,130,246,0.12)]">
              <Car className="w-6 h-6" />
            </div>
            <span className="text-[10px] font-bold text-gray-400 mt-3">Reading summaries when parked</span>
          </div>
        </div>
      )
    },
    {
      id: 3,
      category: "Optimal Timing",
      title: "Nudges at the perfect moment in the evening.",
      renderVisual: () => (
        <div className="relative w-full h-[260px] rounded-2xl p-5 flex flex-col justify-end border border-rose-100 overflow-hidden mt-4" style={{ backgroundImage: "linear-gradient(135deg, #FFF5F5 0%, #FFE3E3 100%)" }}>
          <div className="absolute top-4.5 left-4.5 text-[9px] text-rose-500 font-bold uppercase tracking-wider">
            Smart Nudge — 7:00 PM
          </div>
          
          <div className="bg-white/80 backdrop-blur-md border border-white/50 rounded-2xl p-4 shadow-sm text-left">
            <div className="flex items-center gap-1.5 border-b border-gray-900/5 pb-1.5 mb-1.5">
              <div className="w-4.5 h-4.5 rounded-full bg-[#6D4AFF] flex items-center justify-center text-white text-[8px] font-bold">A</div>
              <span className="text-[9px] font-bold text-gray-700 uppercase tracking-wider">Ardy</span>
            </div>
            <p className="text-[11px] text-gray-600 font-semibold leading-relaxed">
              Vimal, you have 30 mins before dinner. Shall we check off the portfolio steps today?
            </p>
          </div>
        </div>
      )
    },
    {
      id: 4,
      category: "Streak Rewards",
      title: "Logs momentum to build your accountability.",
      renderVisual: () => (
        <div className="relative w-full h-[260px] bg-gradient-to-b from-[#F0FDF4] to-[#DCFCE7] rounded-2xl p-5 flex flex-col justify-between border border-emerald-100 overflow-hidden mt-4">
          <div className="flex items-center justify-between">
            <span className="text-[9px] text-emerald-600 font-bold uppercase tracking-wider">Goal Logged</span>
            <span className="bg-emerald-500 text-white text-[8px] font-bold px-2 py-0.5 rounded-full">Success</span>
          </div>
          
          <div className="flex flex-col items-center justify-center my-auto">
            <div className="w-13 h-13 rounded-full bg-emerald-500 text-white flex items-center justify-center shadow-md shadow-emerald-500/10">
              <CheckCircle className="w-6 h-6" />
            </div>
            <span className="text-[10px] font-extrabold text-emerald-800 mt-3 font-display">Daily Momentum logged</span>
            <span className="text-[8px] font-bold text-[#6D4AFF] uppercase mt-0.5">21 Day Streak Active</span>
          </div>
        </div>
      )
    }
  ];

  return (
    <section className="w-full bg-white py-24 flex flex-col items-center justify-start overflow-hidden z-20">
      <div className="w-full max-w-[1440px] px-6 md:px-12 flex flex-col items-center">
        
        {/* Title Container (Centered like Apple) */}
        <div className="text-center mb-16 w-full max-w-3xl">
          <h2 className="font-display font-bold text-[48px] md:text-[64px] leading-[1.02] tracking-[-0.03em] text-[#111111]">
            Get to know Ardy.
          </h2>
        </div>

        {/* Scrollable Feature Cards Grid */}
        <div 
          ref={scrollRef}
          className="flex gap-6 overflow-x-auto scrollbar-none snap-x snap-mandatory scroll-smooth pb-8 w-full px-6 md:px-12 -mx-6 md:-mx-12"
        >
          {cards.map((card) => {
            const isExpanded = expandedId === card.id;

            return (
              <div 
                key={card.id}
                className="bg-[#F5F5F7] rounded-[28px] p-8 flex flex-col justify-between relative overflow-hidden snap-center min-w-[320px] md:min-w-[400px] h-[580px] border border-gray-100/50 shadow-xs hover:shadow-sm transition-all duration-300 shrink-0"
              >
                <div>
                  <span className="text-[14px] font-semibold text-gray-500 tracking-wide mb-2 block">
                    {card.category}
                  </span>
                  <h3 className="text-[26px] md:text-[28px] font-bold text-[#111111] leading-tight tracking-[-0.02em] font-display">
                    {card.title}
                  </h3>
                </div>

                {/* Custom High-Fidelity Visual */}
                <div className="w-full mt-auto mb-4 relative z-0">
                  {card.renderVisual()}
                </div>

                {/* Apple Plus Action button at bottom-right corner */}
                <button 
                  onClick={() => setExpandedId(isExpanded ? null : card.id)}
                  className="absolute bottom-6 right-6 w-9 h-9 rounded-full bg-[#111111] hover:bg-gray-800 transition-colors flex items-center justify-center text-white shadow-xs select-none z-20 cursor-pointer"
                >
                  <motion.div
                    animate={{ rotate: isExpanded ? 45 : 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <Plus className="w-5 h-5" />
                  </motion.div>
                </button>

                {/* Expanded Details Overlay */}
                <AnimatePresence>
                  {isExpanded && (
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 20 }}
                      transition={{ duration: 0.3 }}
                      className="absolute inset-0 bg-[#F5F5F7]/95 backdrop-blur-md p-8 z-10 flex flex-col justify-center items-start"
                    >
                      <h4 className="text-[24px] font-bold text-[#111111] font-display mb-4">
                        {card.category}
                      </h4>
                      <p className="text-[17px] text-gray-600 leading-relaxed font-medium">
                        {card.title} This is where we can elaborate more on the specific benefits and capabilities of this feature, providing the user with deeper context.
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

        {/* Bottom Bar: Circular navigation arrow buttons */}
        <div className="flex justify-end items-center w-full mt-8 gap-4">
          <button
            onClick={() => scroll("left")}
            className="w-10 h-10 rounded-full bg-[#E8E8ED] hover:bg-[#DCDCE2] flex items-center justify-center text-[#111111] transition-colors cursor-pointer select-none"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <button
            onClick={() => scroll("right")}
            className="w-10 h-10 rounded-full bg-[#E8E8ED] hover:bg-[#DCDCE2] flex items-center justify-center text-[#111111] transition-colors cursor-pointer select-none"
          >
            <ArrowRight className="w-5 h-5" />
          </button>
        </div>
      </div>
    </section>
  );
}

