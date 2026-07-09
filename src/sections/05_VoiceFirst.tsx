"use client";

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Mic, Sparkles, Calendar, Clock, Volume2, Layout, Activity, CheckCircle } from "lucide-react";

export default function VoiceFirst() {
  const [animationStep, setAnimationStep] = useState(0);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  const startAutoPlay = () => {
    if (timerRef.current) clearInterval(timerRef.current);
    timerRef.current = setInterval(() => {
      setAnimationStep((prev) => (prev + 1) % 5);
    }, 4500);
  };

  useEffect(() => {
    startAutoPlay();
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, []);

  const handleStepClick = (step: number) => {
    setAnimationStep(step);
    startAutoPlay(); // Reset timer on manual click
  };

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
              onClick={() => handleStepClick(1)}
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

            <div className="flex flex-col gap-2 mt-4">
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

            <div className="flex items-center justify-center text-xs font-bold text-gray-400 py-1 gap-1 mt-auto">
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

            <div className="bg-white border border-[#ECECEC] rounded-2xl p-4 shadow-sm flex flex-col gap-3 mt-4">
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
              className="w-full bg-[#6D4AFF] text-white text-[11px] font-semibold py-2.5 mt-auto rounded-xl cursor-pointer shadow-md hover:bg-[#5b3ce0] transition-colors"
              onClick={() => handleStepClick(0)}
            >
              Reset Simulation
            </button>
          </div>
        );
      default:
        return null;
    }
  };

  const steps = [
    {
      id: 0,
      icon: Layout,
      title: "Widget",
      description: "A single tap from your home screen drops you straight into listening mode."
    },
    {
      id: 1,
      icon: Mic,
      title: "Active",
      description: "Speak naturally. Ardy listens without interrupting your train of thought."
    },
    {
      id: 2,
      icon: Activity,
      title: "Processing",
      description: "Real-time visual feedback confirms your audio is being captured."
    },
    {
      id: 3,
      icon: Sparkles,
      title: "Analysis",
      description: "Advanced AI instantly extracts tasks, deadlines, and context from your voice."
    },
    {
      id: 4,
      icon: CheckCircle,
      title: "Created",
      description: "Your words are transformed into a structured commitment, ready when you need it."
    }
  ];

  return (
    <section className="w-full bg-white py-24 md:py-32 px-6 md:px-12 flex flex-col items-center justify-start overflow-hidden z-20">
      
      {/* Centered Header */}
      <div className="w-full max-w-3xl flex flex-col items-center text-center mb-16">
        <span className="text-xs font-bold text-[#6D4AFF] tracking-wider uppercase mb-3 block">
          Voice First
        </span>
        <h2 className="font-display font-bold text-[48px] md:text-[64px] leading-[1.05] tracking-tighter text-[#111111] mb-6">
          Just talk.<br />
          Ardy does the rest.
        </h2>
        <p className="text-lg md:text-xl text-[#6B7280] font-medium leading-relaxed max-w-[600px]">
          Tell Ardy what's on your mind naturally—like speaking to a close friend. The semantic processing engine parses deadlines, context, and priorities to form a solid task.
        </p>
      </div>

      {/* Center Phone Mockup */}
      <div className="w-full flex items-center justify-center relative mb-16">
        <div className="absolute inset-0 bg-[radial-gradient(#6D4AFF_1px,transparent_1px)] [background-size:24px_24px] opacity-[0.03]" />
        
        <div className="relative w-[300px] sm:w-[320px] h-[600px] sm:h-[640px] bg-white rounded-[44px] border-[10px] border-[#111111] shadow-[0_32px_64px_rgba(109,74,255,0.12)] overflow-hidden flex flex-col z-10">
            {/* Status Bar */}
            <div className="w-full bg-[#FFFFFF] px-6 py-3.5 flex items-center justify-between shrink-0 select-none border-b border-[#ECECEC]/30 z-20">
              <span className="text-[11px] font-bold text-gray-500">9:41</span>
              <div className="w-[90px] h-[22px] bg-[#111111] rounded-full absolute left-1/2 -translate-x-1/2 top-2.5 shadow-inner" />
              <div className="w-3.5 h-3.5 rounded-full bg-emerald-500" />
            </div>

            {/* Screen Content */}
            <div className="flex-1 flex flex-col overflow-hidden relative bg-[#F7F7FA]">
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

      {/* Segmented Controls (Apple Style) */}
      <div className="w-full max-w-2xl flex flex-col items-center relative z-10">
        <div className="bg-[#F5F5F7] p-2 rounded-[20px] flex items-center overflow-x-auto w-full max-w-full no-scrollbar snap-x snap-mandatory shadow-sm border border-gray-100">
          {steps.map((step) => {
            const isActive = animationStep === step.id;
            const Icon = step.icon;
            
            return (
              <button
                key={step.id}
                onClick={() => handleStepClick(step.id)}
                className={`flex-1 min-w-[80px] sm:min-w-0 snap-center relative flex flex-col items-center justify-center gap-2 py-3 px-2 rounded-xl transition-all duration-300 ${
                  isActive ? "text-[#111111]" : "text-gray-500 hover:text-gray-700"
                }`}
              >
                {isActive && (
                  <motion.div
                    layoutId="active-pill-voice"
                    className="absolute inset-0 bg-white rounded-xl shadow-[0_2px_8px_rgba(0,0,0,0.06)]"
                    transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                  />
                )}
                <Icon className={`w-5 h-5 relative z-10 ${isActive ? "text-[#111111]" : "text-gray-400"}`} />
                <span className={`text-[10px] sm:text-[11px] font-bold relative z-10 whitespace-nowrap tracking-wide uppercase ${isActive ? "text-[#111111]" : "text-gray-500"}`}>
                  {step.title}
                </span>
              </button>
            );
          })}
        </div>
        
        {/* Dynamic Subtext */}
        <div className="mt-8 text-center px-6 h-12 flex items-center justify-center overflow-hidden">
          <AnimatePresence mode="wait">
            <motion.p
              key={animationStep}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3 }}
              className="text-[#6B7280] font-medium text-[15px] max-w-[420px]"
            >
              {steps[animationStep].description}
            </motion.p>
          </AnimatePresence>
        </div>
      </div>

    </section>
  );
}
