"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Mic, Sparkles, Calendar, Clock, Volume2, ChevronRight, Play } from "lucide-react";

export default function VoiceFirst() {
  const [animationStep, setAnimationStep] = useState(0);

  // Auto-play the voice tutorial simulation loop
  useEffect(() => {
    const timer = setInterval(() => {
      setAnimationStep((prev) => (prev + 1) % 5);
    }, 3800);
    return () => clearInterval(timer);
  }, []);

  const renderPhoneCaptureScreen = () => {
    switch (animationStep) {
      case 0:
        // Widget Home Screen
        return (
          <div className="flex-1 bg-slate-900 p-6 flex flex-col justify-center items-center h-full text-center relative">
            <div className="absolute inset-0 bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:20px_20px] opacity-[0.05]" />
            <motion.div
              whileHover={{ scale: 1.03 }}
              className="bg-white/10 backdrop-blur-md border border-white/20 rounded-[28px] p-6 flex flex-col items-center justify-center gap-3 w-[180px] h-[180px] cursor-pointer shadow-lg"
              onClick={() => setAnimationStep(1)}
            >
              <div className="w-12 h-12 rounded-full bg-[#6D4AFF] flex items-center justify-center text-white shadow-md shadow-[#6D4AFF]/30">
                <Mic className="w-6 h-6" />
              </div>
              <div className="flex flex-col">
                <span className="text-white text-xs font-bold">Ask Ardy</span>
                <span className="text-white/60 text-[9px] font-medium mt-0.5">Tap to record</span>
              </div>
            </motion.div>
          </div>
        );
      case 1:
        // Active Mic Screen
        return (
          <div className="flex-1 bg-white p-6 flex flex-col justify-between h-full text-left">
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-bold text-[#6D4AFF] uppercase tracking-wider">Listening</span>
              <span className="text-[10px] text-gray-400 font-semibold">0:03</span>
            </div>
            
            <div className="flex flex-col items-center justify-center py-10 gap-4 text-center">
              <div className="w-16 h-16 rounded-full bg-[#6D4AFF]/10 flex items-center justify-center text-[#6D4AFF] animate-ping absolute" />
              <div className="w-16 h-16 rounded-full bg-[#6D4AFF] flex items-center justify-center text-white shadow-md relative z-10">
                <Mic className="w-7 h-7" />
              </div>
              <span className="text-xs font-bold text-gray-800 animate-pulse">Say your commitment...</span>
            </div>

            <div className="bg-[#F7F7FA] p-3.5 rounded-2xl border border-[#ECECEC] text-[11px] text-gray-500 font-semibold italic text-center">
              "Finish my portfolio tomorrow evening"
            </div>
          </div>
        );
      case 2:
        // Waveform Screen
        return (
          <div className="flex-1 bg-white p-6 flex flex-col justify-between h-full text-left">
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-bold text-[#6D4AFF] uppercase tracking-wider">Processing Audio</span>
              <span className="text-[10px] text-gray-400 font-semibold">0:04</span>
            </div>

            {/* Pulsing Waveform Lines */}
            <div className="flex-1 flex items-center justify-center gap-1.5 px-4">
              {[25, 45, 75, 55, 85, 95, 65, 75, 45, 55, 35].map((val, idx) => (
                <motion.div
                  key={idx}
                  animate={{ height: [`${val - 20}px`, `${val}px`, `${val - 20}px`] }}
                  transition={{ duration: 1.2, repeat: Infinity, ease: "easeInOut", delay: idx * 0.08 }}
                  className="w-1.5 bg-[#6D4AFF] rounded-full"
                  style={{ height: `${val}px` }}
                />
              ))}
            </div>

            <div className="bg-[#6D4AFF]/5 border border-[#6D4AFF]/10 p-3.5 rounded-2xl text-[11px] text-[#6D4AFF] font-bold text-center">
              "Finish my portfolio tomorrow evening"
            </div>
          </div>
        );
      case 3:
        // Parsed Information
        return (
          <div className="flex-1 bg-white p-6 flex flex-col justify-between h-full text-left">
            <div>
              <span className="text-[10px] font-bold text-[#6D4AFF] uppercase tracking-wider">AI Parsing Engine</span>
              <h4 className="text-sm font-bold text-gray-800 mt-0.5">Extracting timeline parameters...</h4>
            </div>

            <div className="flex flex-col gap-2">
              <div className="bg-[#F7F7FA] border border-[#ECECEC] p-3 rounded-xl flex items-center justify-between text-xs">
                <span className="text-gray-500 font-semibold">Task Title</span>
                <span className="font-bold text-gray-800">Finish portfolio</span>
              </div>
              <div className="bg-[#F7F7FA] border border-[#ECECEC] p-3 rounded-xl flex items-center justify-between text-xs">
                <span className="text-gray-500 font-semibold">Due Date</span>
                <span className="font-bold text-gray-800">Tomorrow</span>
              </div>
              <div className="bg-[#F7F7FA] border border-[#ECECEC] p-3 rounded-xl flex items-center justify-between text-xs">
                <span className="text-gray-500 font-semibold">Time Slot</span>
                <span className="font-bold text-gray-800">6:00 PM</span>
              </div>
            </div>

            <div className="flex items-center justify-center text-xs font-bold text-gray-400 py-1 gap-1">
              <span className="w-2 h-2 rounded-full bg-[#6D4AFF] animate-ping" />
              <span>Formatting commitment card</span>
            </div>
          </div>
        );
      case 4:
        // Created Task Card
        return (
          <div className="flex-1 bg-[#F7F7FA] p-6 flex flex-col justify-between h-full text-left">
            <div>
              <div className="flex items-center gap-1.5 text-[10px] font-bold text-[#6D4AFF] uppercase tracking-wider mb-1">
                <Sparkles className="w-3.5 h-3.5" fill="currentColor" />
                <span>Task Created</span>
              </div>
              <h4 className="text-[17px] font-bold text-gray-800 leading-tight">Added to list</h4>
            </div>

            <div className="bg-white border border-[#ECECEC] rounded-2xl p-4 shadow-sm flex flex-col gap-3">
              <h5 className="text-sm font-bold text-gray-800">Finish portfolio</h5>
              <div className="flex items-center gap-3 text-[10px] font-semibold text-gray-500">
                <div className="flex items-center gap-1">
                  <Calendar className="w-3.5 h-3.5 text-[#6D4AFF]" />
                  <span>Tomorrow</span>
                </div>
                <div className="flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5 text-[#6D4AFF]" />
                  <span>6:00 PM</span>
                </div>
              </div>
              <div className="bg-[#6D4AFF]/5 border border-[#6D4AFF]/10 p-2.5 rounded-xl flex items-center gap-2">
                <Volume2 className="w-3.5 h-3.5 text-[#6D4AFF]" />
                <span className="text-[9px] font-bold text-[#6D4AFF] uppercase tracking-wider">AI Follow-up setup active</span>
              </div>
            </div>

            <button
              className="w-full bg-[#6D4AFF] text-white text-[11px] font-semibold py-2 rounded-lg cursor-pointer"
              onClick={() => setAnimationStep(0)}
            >
              Reset Simulation
            </button>
          </div>
        );
      default:
        return null;
    }
  };

  const labels = [
    "1. Home Screen Widget",
    "2. Microphone Active",
    "3. Pulsing Waveform",
    "4. AI Semantic Analysis",
    "5. Commitment Created"
  ];

  return (
    <section className="w-full bg-bg-light py-24 px-6 md:px-12 flex flex-col items-center justify-start overflow-hidden z-20">
      <div className="max-w-[1280px] w-full flex flex-col lg:flex-row items-center justify-between gap-16">
        
        {/* Left Column: Minimal Text */}
        <div className="w-full lg:w-[45%] text-left flex flex-col justify-center">
          <span className="text-xs font-bold text-[#6D4AFF] tracking-wider uppercase mb-2 block">
            Voice First
          </span>
          <h2 className="font-display font-bold text-[48px] md:text-[64px] leading-[1.02] tracking-[-0.03em] text-[#111111] mb-6">
            Just talk.<br />
            Ardy does the rest.
          </h2>
          <p className="text-base md:text-lg text-[#6B7280] font-medium leading-relaxed max-w-[480px] mb-8">
            Tell Ardy what's on your mind naturally—like speaking to a close friend. The semantic processing engine parses deadlines, context, and priorities to form a solid task.
          </p>

          {/* Staggered text tracking steps */}
          <div className="flex flex-col gap-3 border-l border-gray-100 pl-6">
            {labels.map((lbl, idx) => (
              <span
                key={idx}
                className={`text-xs font-bold tracking-wide transition-colors ${
                  animationStep === idx ? "text-[#6D4AFF]" : "text-gray-400"
                }`}
              >
                {lbl}
              </span>
            ))}
          </div>
        </div>

        {/* Right Column: Phone Screen with active voice waveform */}
        <div className="w-full lg:w-[55%] flex items-center justify-center relative">
          
          {/* Animated decorative ring */}
          <div className="absolute inset-0 bg-[radial-gradient(#6D4AFF_1px,transparent_1px)] [background-size:24px_24px] opacity-[0.03]" />

          <div
            className="relative w-[280px] sm:w-[320px] h-[520px] sm:h-[560px] bg-white rounded-[40px] border-8 border-[#111111] shadow-[0_24px_64px_rgba(109,74,255,0.08)] overflow-hidden flex flex-col z-10"
          >
            {/* Status Bar */}
            <div className="w-full bg-[#FFFFFF] px-6 py-3 flex items-center justify-between shrink-0 select-none border-b border-[#ECECEC]/30">
              <span className="text-[10px] font-bold text-gray-500">9:41</span>
              <div className="w-[80px] h-[18px] bg-[#111111] rounded-full absolute left-1/2 -translate-x-1/2 top-2 shadow-inner" />
              <div className="w-3 h-3 rounded-full bg-emerald-500" />
            </div>

            {/* Device Screen dynamic animation templates */}
            <div className="flex-1 flex flex-col overflow-hidden relative">
              <AnimatePresence mode="wait">
                <motion.div
                  key={animationStep}
                  variants={{
                    initial: { opacity: 0, scale: 0.96, y: 8 },
                    animate: { opacity: 1, scale: 1, y: 0 },
                    exit: { opacity: 0, scale: 0.98, y: -8 }
                  }}
                  initial="initial"
                  animate="animate"
                  exit="exit"
                  transition={{ duration: 0.3, ease: "easeInOut" }}
                  className="w-full h-full flex flex-col"
                >
                  {renderPhoneCaptureScreen()}
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
