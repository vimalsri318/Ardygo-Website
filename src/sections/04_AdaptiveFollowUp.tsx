"use client";

import { useRef, useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Car, 
  CheckCircle, 
  BellOff, 
  ArrowLeft, 
  ArrowRight,
  Flame,
  Activity,
  Zap,
  TrendingUp,
  Sliders,
  Sparkles,
  ChevronDown,
  Navigation
} from "lucide-react";

// ==========================================
// 1. Knows when you're actually free (3D Timeline - TEST CARD on light background)
// ==========================================
function FreeTimeVisual() {
  return (
    <div className="w-full h-[260px] flex flex-col justify-between p-5 relative overflow-hidden font-sans select-none">
      <div className="flex justify-between items-center border-b border-slate-200/60 pb-2">
        <span className="text-[10px] font-bold text-slate-600 uppercase tracking-wider">Dynamic Schedule</span>
        <span className="text-[10px] font-bold text-[#111111] bg-emerald-500/20 border border-emerald-500/30 px-2 py-0.5 rounded-full">Live Scan</span>
      </div>

      {/* 3D Groove Timeline Track */}
      <div className="flex-1 w-full flex flex-col justify-center gap-4 my-2 [perspective:800px]">
        <div 
          style={{ transform: "rotateX(15deg)" }}
          className="relative w-full h-9 bg-black/20 rounded-xl flex items-center p-1.5 shadow-[inset_0_3px_6px_rgba(0,0,0,0.2),_0_1px_2px_rgba(255,255,255,0.1)] border border-white/10"
        >
          {/* 3D extrusion Blocks */}
          <motion.div 
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="w-[30%] h-full bg-gradient-to-b from-white/10 to-white/5 rounded-md flex items-center justify-center text-[7px] font-bold text-emerald-100 shadow-[0_2px_3px_rgba(0,0,0,0.15),_inset_0_1px_0_rgba(255,255,255,0.1)] border-b-2 border-white/10 origin-left"
          >
            Work Hours
          </motion.div>
          <motion.div 
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
            className="w-[20%] h-full bg-gradient-to-b from-amber-500/20 to-amber-500/10 rounded-md flex items-center justify-center text-[7px] font-bold text-amber-300 mx-1 shadow-[0_2px_3px_rgba(0,0,0,0.15),_inset_0_1px_0_rgba(255,255,255,0.1)] border-b-2 border-amber-500/20 origin-left"
          >
            Meeting
          </motion.div>
          <motion.div 
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            transition={{ duration: 0.8, ease: "easeOut", delay: 0.4 }}
            className="w-[15%] h-full bg-gradient-to-b from-white/10 to-white/5 rounded-md flex items-center justify-center text-[7px] font-bold text-emerald-100 mr-1 shadow-[0_2px_3px_rgba(0,0,0,0.15),_inset_0_1px_0_rgba(255,255,255,0.1)] border-b-2 border-white/10 origin-left"
          >
            Break
          </motion.div>
          <motion.div 
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            transition={{ duration: 0.8, ease: "easeOut", delay: 0.6 }}
            className="flex-1 h-full bg-gradient-to-b from-emerald-500 to-emerald-600 rounded-md flex items-center justify-center text-[7px] font-bold text-white shadow-[0_3px_6px_rgba(16,185,129,0.4),_inset_0_1px_0_rgba(255,255,255,0.3)] border-b-2 border-emerald-700 relative origin-left"
          >
            Free Window
          </motion.div>

          {/* Floating 3D Nudge Pin indicator */}
          <motion.div
            animate={{ y: [-3, 3, -3] }}
            transition={{ repeat: Infinity, duration: 1.8, ease: "easeInOut" }}
            className="absolute -top-6 right-6 flex flex-col items-center z-20"
          >
            <div className="bg-emerald-500 text-white font-extrabold text-[7px] px-1.5 py-0.5 rounded-md shadow-md border border-emerald-400 flex items-center gap-0.5">
              <span>Ardy Nudge</span>
            </div>
            <ChevronDown className="w-3.5 h-3.5 text-emerald-500 -mt-1 drop-shadow-md" />
          </motion.div>
        </div>

        {/* HUD Info */}
        <div className="flex justify-between text-[9px] text-emerald-100/70 font-semibold px-1">
          <span>9:00 AM</span>
          <span>1:00 PM</span>
          <span className="text-emerald-300 font-bold">5:30 PM (Free Slot matched)</span>
        </div>
      </div>

      {/* Trust Metric Banner */}
      <div className="bg-black/20 border border-white/10 p-2.5 rounded-xl flex items-center gap-2 shadow-2xs">
        <Sliders className="w-4 h-4 text-emerald-300 shrink-0 animate-pulse" />
        <div className="text-left leading-normal">
          <span className="text-[12px] font-extrabold text-white tracking-tight block">↑ 67% of check-ins</span>
          <span className="text-[8.5px] text-emerald-200 font-semibold block">land outside of meeting hours.</span>
        </div>
      </div>
    </div>
  );
}

// ==========================================
// 2. Muted Notification Stack (3D Stack)
// ==========================================
function LiveEventSyncVisual() {
  const [step, setStep] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setStep((prev) => (prev + 1) % 3);
    }, 3200);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="w-full h-[260px] flex flex-col justify-between p-5 relative overflow-hidden font-sans select-none">
      <div className="flex justify-between items-center border-b border-white/10 pb-2">
        <span className="text-[10px] font-bold text-amber-255 uppercase tracking-wider">Calendar Sync</span>
        <span className="text-[10px] font-bold text-amber-300 bg-amber-500/20 border border-amber-500/30 px-2 py-0.5 rounded-full">Held</span>
      </div>

      {/* Overlapping 3D stacked cards */}
      <div className="flex-1 w-full relative flex flex-col justify-center items-center h-28 my-2 [perspective:1000px]">
        <div 
          style={{ transform: "rotateX(15deg) rotateY(-5deg)" }}
          className="relative w-full max-w-[200px] h-20 flex flex-col items-center justify-center"
        >
          <AnimatePresence mode="wait">
            {step === 0 && (
              <motion.div 
                key="held-stack"
                initial={{ opacity: 0, scale: 0.95, z: -10 }}
                animate={{ opacity: 1, scale: 1, z: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="relative w-full flex flex-col gap-2"
              >
                {/* Under Card */}
                <div className="absolute top-2 w-full bg-white/5 border border-white/10 rounded-xl p-2 flex items-center justify-between opacity-40 shadow-xs translate-z-[-10px] scale-[0.95]">
                  <span className="text-[8px] font-bold text-amber-100">Ardy: Check on goal</span>
                  <BellOff className="w-3 h-3 text-amber-355" />
                </div>
                {/* Top Card */}
                <div className="relative w-full bg-white/10 backdrop-blur-md border border-white/20 rounded-xl p-2.5 flex items-center justify-between opacity-80 shadow-md translate-z-[10px]">
                  <div className="flex flex-col text-left">
                    <span className="text-[8px] font-black text-white">Meeting: Product Launch</span>
                    <span className="text-[7px] text-amber-300 font-bold">Auto-muted by Ardy</span>
                  </div>
                  <BellOff className="w-3.5 h-3.5 text-amber-300" />
                </div>
              </motion.div>
            )}

            {step >= 1 && (
              <motion.div 
                key="released-card"
                initial={{ opacity: 0, y: 20, rotateX: -20 }}
                animate={{ opacity: 1, y: 0, rotateX: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ type: "spring", stiffness: 90 }}
                className="w-full bg-gradient-to-r from-amber-400 to-orange-500 text-white rounded-xl p-3 flex items-center justify-between shadow-[0_12px_24px_rgba(217,119,6,0.25)] border-b-2 border-orange-600 relative z-20"
              >
                <div className="flex flex-col text-left">
                  <span className="text-[9.5px] font-extrabold tracking-wide uppercase">Meeting Cleared</span>
                  <span className="text-[8px] opacity-90 font-semibold mt-0.5">Nudges released smoothly.</span>
                </div>
                <div className="w-6 h-6 rounded-full bg-white/20 flex items-center justify-center text-white shadow-inner font-black text-[10px]">
                  ✓
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Trust Metric Banner */}
      <div className="bg-black/20 border border-white/10 p-2.5 rounded-xl flex items-center gap-2 shadow-2xs">
        <Zap className="w-4 h-4 text-amber-350 shrink-0" />
        <div className="text-left leading-normal">
          <span className="text-[12px] font-extrabold text-white tracking-tight block">0 Interruptions</span>
          <span className="text-[8.5px] text-amber-200 font-semibold block">during 847 tracked calendar events.</span>
        </div>
      </div>
    </div>
  );
}

// ==========================================
// 3. Driving Safety GPS Map (Interactive & Animating Map Route)
// ==========================================
function DrivingSafetyVisual() {
  const [step, setStep] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setStep((prev) => (prev + 1) % 3);
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="w-full h-[260px] flex flex-col justify-between p-5 relative overflow-hidden font-sans select-none">
      <div className="flex justify-between items-center border-b border-white/10 pb-2 relative z-10">
        <span className="text-[10px] font-bold text-blue-200 uppercase tracking-wider flex items-center gap-1">
          <Car className="w-3.5 h-3.5 text-blue-300" /> Driving Scan
        </span>
        <span className="text-[9px] font-bold text-blue-300 bg-blue-500/20 border border-blue-500/30 px-2 py-0.5 rounded-full">GPS Link</span>
      </div>

      {/* 3D GPS map visual */}
      <div className="flex-1 w-full relative flex flex-col justify-center items-center my-2 z-10 [perspective:600px]">
        <div 
          style={{ transform: "rotateX(25deg)" }}
          className="w-[180px] h-[100px] bg-slate-900 rounded-2xl border border-white/10 shadow-md relative overflow-hidden flex items-center justify-center"
        >
          {/* Map Grid Gridlines */}
          <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] [background-size:16px_16px] pointer-events-none" />

          {/* Road Path Lines */}
          <svg className="absolute inset-0 w-full h-full text-slate-800" fill="none" stroke="currentColor" strokeWidth="6" strokeLinecap="round">
            <path d="M 20 80 Q 90 20 160 80" />
            <path d="M 20 80 Q 90 20 160 80" className="text-blue-500/40" strokeWidth="4" />
          </svg>

          {/* GPS Location Dot traveling along path */}
          <motion.div
            animate={{
              x: step === 0 ? -60 : step === 1 ? 0 : 60,
              y: step === 0 ? 30 : step === 1 ? -25 : 30
            }}
            transition={{ duration: 3, ease: "easeInOut" }}
            className="absolute w-3.5 h-3.5 bg-blue-400 rounded-full z-20 flex items-center justify-center"
          >
            {/* GPS pulse rings */}
            <span className="absolute inset-0 w-full h-full rounded-full bg-blue-400/50 animate-ping" />
            <Navigation className="w-2 h-2 text-white rotate-45" />
          </motion.div>

          {/* Speed Indicator overlay */}
          <div className="absolute bottom-1 right-2 bg-slate-950/80 border border-slate-800 px-2 py-0.5 rounded-lg text-white font-bold text-[7.5px] flex gap-1 items-center">
            <span className="w-1.5 h-1.5 rounded-full bg-blue-400 animate-pulse" />
            <span>{step === 0 ? "0" : "45"} MPH</span>
          </div>

          {/* Geo Nudge notification overlay */}
          <AnimatePresence>
            {step >= 1 && (
              <motion.div
                initial={{ opacity: 0, y: -20, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -20 }}
                className="absolute top-1.5 left-1.5 right-1.5 bg-slate-950/95 border border-blue-500/20 text-white rounded-xl p-2 flex items-center justify-between shadow-lg"
              >
                <div className="flex flex-col text-left">
                  <span className="text-[7.5px] font-black text-blue-400">Silent Nudges Active</span>
                  <span className="text-[6.5px] text-slate-300">Driving movement detected.</span>
                </div>
                <BellOff className="w-3 h-3 text-blue-400 animate-bounce" />
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Trust Metric Banner */}
      <div className="bg-black/20 border border-white/10 p-2.5 rounded-xl flex items-center gap-2 relative z-10">
        <Activity className="w-4 h-4 text-blue-300 shrink-0" />
        <div className="text-left leading-normal">
          <span className="text-[12px] font-extrabold text-white tracking-tight block">Zero prompt alerts</span>
          <span className="text-[8.5px] text-blue-200 font-semibold block">are delivered until parked safely.</span>
        </div>
      </div>
    </div>
  );
}

// ==========================================
// 4. Evening Brain Load (3D Glass Tubes)
// ==========================================
function BrainLoadVisual() {
  return (
    <div className="w-full h-[260px] flex flex-col justify-between p-5 relative overflow-hidden font-sans select-none">
      <div className="flex justify-between items-center border-b border-white/10 pb-2">
        <span className="text-[10px] font-bold text-rose-250 uppercase tracking-wider">Cognitive Load</span>
        <span className="text-[10px] font-bold text-rose-300 bg-rose-500/20 border border-rose-500/30 px-2 py-0.5 rounded-full">Optimal Timing</span>
      </div>

      {/* 3D Glass cylinders representing load */}
      <div className="flex-1 w-full flex flex-col justify-center gap-4 my-2">
        {/* Day Load cylinder */}
        <div className="flex flex-col gap-1 text-left">
          <div className="flex justify-between text-[8px] font-bold text-rose-100 uppercase">
            <span>Daytime Hours</span>
            <span className="text-amber-300 font-bold">92% Loaded</span>
          </div>
          {/* Cylinder Tube */}
          <div className="w-full h-3 bg-black/20 rounded-full border border-white/10 shadow-[inset_0_2px_4px_rgba(0,0,0,0.3)] overflow-hidden p-0.5 relative">
            <motion.div 
              initial={{ width: 0 }}
              whileInView={{ width: "92%" }}
              transition={{ duration: 1.2, ease: "easeOut" }}
              className="h-full bg-gradient-to-r from-rose-500 via-rose-400 to-rose-600 rounded-full shadow-[0_1px_2px_rgba(239,68,68,0.4),_inset_0_1px_0_rgba(255,255,255,0.4)] w-[92%]" 
            />
          </div>
        </div>

        {/* Evening Load cylinder */}
        <div className="flex flex-col gap-1 text-left">
          <div className="flex justify-between text-[8px] font-bold text-rose-100 uppercase">
            <span>Evening (7:00 PM)</span>
            <span className="text-emerald-300 font-bold">28% Loaded</span>
          </div>
          {/* Cylinder Tube */}
          <div className="w-full h-3 bg-black/20 rounded-full border border-white/10 shadow-[inset_0_2px_4px_rgba(0,0,0,0.3)] overflow-hidden p-0.5 relative">
            <motion.div 
              initial={{ width: 0 }}
              whileInView={{ width: "28%" }}
              transition={{ duration: 1.2, ease: "easeOut", delay: 0.3 }}
              className="h-full bg-gradient-to-r from-emerald-400 via-emerald-350 to-emerald-500 rounded-full shadow-[0_1px_2px_rgba(16,185,129,0.4),_inset_0_1px_0_rgba(255,255,255,0.4)] w-[28%]" 
            />
            {/* 3D glowing pinpoint check-in circle marker */}
            <motion.span
              animate={{ scale: [0.9, 1.25, 0.9] }}
              transition={{ repeat: Infinity, duration: 1.5 }}
              className="absolute top-0.5 left-[24%] w-2.5 h-2.5 rounded-full bg-emerald-100 border border-emerald-500 shadow-md shadow-emerald-500/20"
            />
          </div>
        </div>
      </div>

      {/* Trust Metric Banner */}
      <div className="bg-black/20 border border-white/10 p-2.5 rounded-xl flex items-center gap-2 shadow-2xs">
        <TrendingUp className="w-4 h-4 text-rose-355 shrink-0 animate-pulse" />
        <div className="text-left leading-normal">
          <span className="text-[12px] font-extrabold text-white tracking-tight block">2.4× Higher Response</span>
          <span className="text-[8.5px] text-rose-200 font-semibold block">registered during evening hours.</span>
        </div>
      </div>
    </div>
  );
}

// ==========================================
// 5. Streak rewards (DOMINANT Flagship Card - 3D Isometric Board)
// ==========================================
function StreakGridVisual() {
  const [pulse, setPulse] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      setPulse((p) => !p);
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="w-full h-[260px] flex flex-col justify-between p-5 relative overflow-hidden font-sans select-none">
      <div className="flex justify-between items-center border-b border-white/10 pb-2 relative z-10">
        <span className="text-[10px] font-bold text-purple-200 uppercase tracking-wider">Accountability Grid</span>
        <span className="text-[10px] font-bold text-emerald-300 bg-emerald-500/20 border border-emerald-500/30 px-2 py-0.5 rounded-full flex items-center gap-0.5">
          <Flame className="w-3 h-3 text-emerald-400 fill-current" /> Active
        </span>
      </div>

      {/* 3D Isometric Tilted Contribution Grid */}
      <div className="flex-1 w-full relative flex items-center justify-center my-2 z-10 [perspective:800px]">
        <div 
          style={{ transform: "rotateX(25deg) rotateY(-15deg) rotateZ(5deg)" }}
          className="flex items-center gap-4 bg-white/5 border border-white/10 p-3 rounded-2xl shadow-xl shadow-black/20"
        >
          {/* Tiles board */}
          <div className="grid grid-cols-7 gap-1">
            {Array.from({ length: 28 }).map((_, i) => {
              const isCompleted = i % 5 !== 0 && i < 24;
              const isCurrent = i === 24;
              return (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, scale: 0.5 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.3, delay: i * 0.015 }}
                  animate={isCurrent ? { scale: [1, 1.2, 1] } : {}}
                  className={`w-3.5 h-3.5 rounded-[4px] border ${
                    isCurrent 
                      ? "bg-purple-300 border-white shadow-[0_0_12px_rgba(255,255,255,0.6)]" 
                      : isCompleted 
                      ? "bg-emerald-400 border-emerald-500 shadow-[0_1.5px_0_rgba(16,185,129,0.5)]" 
                      : "bg-white/10 border-white/5"
                  }`}
                />
              );
            })}
          </div>

          {/* Flame statistics popup box */}
          <div className="flex flex-col items-center bg-white/15 backdrop-blur-md border border-white/20 px-2.5 py-2.5 rounded-xl shadow-md shrink-0">
            <motion.div
              animate={{ 
                scale: pulse ? 1.25 : 1,
                rotate: pulse ? [0, -5, 5, 0] : 0
              }}
              className="text-amber-300 drop-shadow-[0_0_10px_rgba(253,230,138,0.5)]"
            >
              <Flame className="w-5 h-5 fill-current" />
            </motion.div>
            <span className="text-[13px] font-black text-white tracking-tight mt-1">21 Days</span>
            <span className="text-[6.5px] text-purple-200 font-bold uppercase tracking-wider">Streak</span>
          </div>
        </div>
      </div>

      {/* Trust Metric Banner */}
      <div className="bg-black/25 border border-white/10 p-2.5 rounded-xl flex items-center gap-2 shadow-sm relative z-10">
        <Sparkles className="w-4 h-4 text-emerald-300 shrink-0" />
        <div className="text-left leading-normal">
          <span className="text-[12px] font-extrabold text-white tracking-tight block">3× More Completion</span>
          <span className="text-[8.5px] text-purple-100 font-semibold block">registered after logging a 7-day streak.</span>
        </div>
      </div>
    </div>
  );
}

export default function AdaptiveFollowUp() {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: "left" | "right") => {
    if (scrollRef.current) {
      const { scrollLeft } = scrollRef.current;
      const cardWidth = 320 + 24; // Card width + gap
      const scrollTo = direction === "left" 
        ? scrollLeft - cardWidth 
        : scrollLeft + cardWidth;
      
      scrollRef.current.scrollTo({
        left: scrollTo,
        behavior: "smooth"
      });
    }
  };

  const cards = [
    {
      id: 0,
      category: "Workspace Hours",
      title: "Knows when you're actually free.",
      bgGradient: "", 
      renderVisual: () => <FreeTimeVisual />,
      categoryColor: "text-slate-400",
      titleColor: "text-[#111111]",
      isTestGradient: true
    },
    {
      id: 1,
      category: "Calendar Sync",
      title: "Goes quiet. Returns when you are free.",
      bgGradient: "bg-gradient-to-br from-[#78350F] via-[#D97706] to-[#F59E0B]", // Amber/Orange
      renderVisual: () => <LiveEventSyncVisual />,
      categoryColor: "text-amber-255",
      titleColor: "text-white",
      isTestGradient: false
    },
    {
      id: 2,
      category: "Driving Safety",
      title: "Knows when you're driving. Pauses prompts.",
      bgGradient: "bg-gradient-to-br from-[#0F172A] via-[#1E293B] to-[#334155]", // Slate/Blue
      renderVisual: () => <DrivingSafetyVisual />,
      categoryColor: "text-blue-300",
      titleColor: "text-white",
      isTestGradient: false
    },
    {
      id: 3,
      category: "Optimal Timing",
      title: "Reminds you when your brain is free.",
      bgGradient: "bg-gradient-to-br from-[#991B1B] via-[#E11D48] to-[#F43F5E]", // Rose/Red
      renderVisual: () => <BrainLoadVisual />,
      categoryColor: "text-rose-255",
      titleColor: "text-white",
      isTestGradient: false
    },
    {
      id: 4,
      category: "Streak Rewards",
      title: "Every done. Logged. Remembered.",
      bgGradient: "bg-gradient-to-br from-[#7C3AED] via-[#6D4AFF] to-[#4F46E5]", // Purple/Indigo
      renderVisual: () => <StreakGridVisual />,
      categoryColor: "text-purple-200",
      titleColor: "text-white",
      isTestGradient: false
    }
  ];

  return (
    <section className="w-full bg-white py-24 flex flex-col items-center justify-start overflow-hidden z-20">
      
      {/* Title Container (Centered like Apple) */}
      <div className="w-full max-w-[1440px] px-6 md:px-12 flex flex-col items-center mx-auto">
        <div className="text-center mb-16 w-full max-w-4xl">
          <h2 className="font-display font-bold text-[36px] md:text-[56px] leading-[1.02] tracking-[-0.03em] text-[#111111]">
            Reminders That Don't Let Go.
          </h2>
          <p className="font-medium text-gray-500 text-[18px] md:text-[22px] leading-[1.4] mt-4 max-w-2xl mx-auto">
            Ardy remembers what you said you'd do, adapting check-ins around your real schedule so nothing quietly disappears.
          </p>
        </div>
      </div>

      {/* Horizontal Scrolling Card Track (Overflows fully to screen edges) */}
      <div className="w-full relative">
        <div 
          ref={scrollRef}
          className="w-full flex gap-6 overflow-x-auto scrollbar-none snap-x snap-mandatory scroll-smooth pb-8 pl-6 md:pl-12 xl:pl-[calc((100vw-1440px)/2+3rem)] pr-6 md:pr-12 xl:pr-[calc((100vw-1440px)/2+3rem)] scroll-pl-6 md:scroll-pl-12 xl:scroll-pl-[calc((100vw-1440px)/2+3rem)] scroll-pr-6 md:scroll-pr-12 xl:scroll-pr-[calc((100vw-1440px)/2+3rem)]"
        >
          {cards.map((card) => {
            return (
              <div 
                key={card.id}
                style={card.isTestGradient ? { background: "linear-gradient(to bottom, #ffffff 0%, #ffffff 25%, #047857 70%)" } : undefined}
                className={`rounded-[28px] p-8 flex flex-col justify-between relative overflow-hidden snap-center w-[280px] md:w-[320px] h-[520px] shadow-xl shadow-slate-900/10 shrink-0 ${
                  card.isTestGradient ? "border-none" : "border-t border-white/20"
                } ${
                  card.isTestGradient ? "" : card.bgGradient
                } ${
                  card.isTestGradient ? "text-slate-800" : "text-white"
                }`}
              >
                {/* Shiny white gradient light source overlay at the top */}
                <div className="absolute inset-0 bg-gradient-to-b from-white/25 via-transparent to-transparent pointer-events-none" />

                <div>
                  <span className={`text-[12px] font-bold tracking-wider uppercase mb-2 block ${card.categoryColor}`}>
                    {card.category}
                  </span>
                  <h3 className={`text-[24px] md:text-[26px] font-bold leading-tight tracking-[-0.02em] font-display ${card.titleColor}`}>
                    {card.title}
                  </h3>
                </div>

                {/* Custom High-Fidelity 3D Element Visual */}
                <div className="w-full mt-auto mb-4 relative z-0">
                  {card.renderVisual()}
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom Bar: Circular navigation arrow buttons */}
        <div className="flex justify-end items-center w-full max-w-[1440px] mx-auto mt-4 px-6 md:px-12 gap-4">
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
