"use client";

import { useRef, useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Heart, 
  Droplet, 
  Send, 
  BookOpen, 
  Coffee, 
  MessageCircle, 
  ArrowLeft, 
  ArrowRight,
  Phone,
  Check,
  CheckCheck,
  Upload,
  User,
  FileText
} from "lucide-react";

// ==========================================
// 1. Call Mom Visual (Phone Card - Kept as phone mockup but styled better)
// ==========================================
function CallMomVisual() {
  const [step, setStep] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setStep((prev) => (prev + 1) % 3);
    }, 4500);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="w-full h-[260px] flex items-center justify-center p-2">
      <div className="w-[170px] h-[230px] bg-slate-950 rounded-[28px] border-[5px] border-slate-800 shadow-xl overflow-hidden relative flex flex-col font-sans text-white text-[10px]">
        {/* Notch */}
        <div className="absolute top-1 left-1/2 -translate-x-1/2 w-12 h-3.5 bg-black rounded-full z-30" />
        
        {/* Status Bar */}
        <div className="w-full h-5 px-3 pt-1 flex justify-between items-center opacity-65 relative z-20">
          <span>9:41</span>
          <div className="flex gap-1 items-center">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
          </div>
        </div>

        {/* Screen Content */}
        <div className="flex-1 p-2 flex flex-col justify-start relative overflow-hidden bg-slate-900/50">
          <AnimatePresence mode="wait">
            {step === 0 && (
              <motion.div
                key="step0"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="flex-1 flex flex-col justify-center items-center gap-2"
              >
                <div className="w-10 h-10 rounded-full bg-rose-500/20 flex items-center justify-center text-rose-500 animate-pulse">
                  <User className="w-5 h-5" />
                </div>
                <div className="text-center">
                  <p className="font-bold text-white">Mom</p>
                  <p className="text-[8px] text-rose-400">Missed Call • Sunday</p>
                </div>
              </motion.div>
            )}

            {step === 1 && (
              <motion.div
                key="step1"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="absolute inset-0 p-2 flex flex-col justify-center"
              >
                <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-xl p-2 flex flex-col gap-1 shadow-lg">
                  <div className="flex items-center gap-1.5">
                    <div className="w-3.5 h-3.5 rounded-full bg-pink-500 flex items-center justify-center">
                      <Heart className="w-2 h-2 text-white fill-current" />
                    </div>
                    <span className="font-bold text-pink-300 text-[8px]">Ardy Check-in</span>
                  </div>
                  <p className="text-[8.5px] leading-snug text-slate-200">
                    "You promised to call Mom. Got 5 mins now?"
                  </p>
                  <div className="flex justify-end gap-1 mt-1">
                    <span className="px-2 py-0.5 rounded bg-white/10 text-[7px] font-bold">Later</span>
                    <span className="px-2 py-0.5 rounded bg-pink-500 text-white text-[7px] font-bold shadow-xs">Call</span>
                  </div>
                </div>
              </motion.div>
            )}

            {step === 2 && (
              <motion.div
                key="step2"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="flex-1 flex flex-col justify-between items-center py-2"
              >
                <div className="text-center mt-2">
                  <p className="text-[10px] font-bold text-emerald-400 animate-pulse">Calling...</p>
                  <p className="font-medium text-white text-[11px] mt-1">Mom</p>
                </div>

                <div className="relative w-14 h-14 flex items-center justify-center my-1">
                  <div className="absolute inset-0 rounded-full bg-emerald-500/20 animate-ping" />
                  <div className="w-10 h-10 rounded-full bg-emerald-500 flex items-center justify-center text-white relative z-10">
                    <User className="w-5 h-5" />
                  </div>
                </div>

                <div className="flex gap-6 mb-1">
                  <div className="w-6 h-6 rounded-full bg-rose-600 flex items-center justify-center shadow-md">
                    <Phone className="w-3 h-3 text-white rotate-[135deg]" />
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}

// ==========================================
// 2. Drink Water Visual (Element glass, no inner card container)
// ==========================================
function DrinkWaterVisual() {
  const [percent, setPercent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setPercent((prev) => {
        if (prev >= 70) return 0;
        return prev + 10;
      });
    }, 700);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="w-full h-[260px] flex flex-col items-center justify-center p-4 relative">
      {/* Target tracker HUD */}
      <div className="absolute top-2 text-center select-none">
        <span className="text-[10px] font-bold text-blue-500/80 uppercase tracking-widest block">Target: 1L</span>
        <span className="text-[16px] font-black text-slate-800 tracking-tight block">
          {percent * 10}0ml <span className="text-slate-400 font-bold text-[10px]">active</span>
        </span>
      </div>

      {/* Glass Tumbler centered directly on card background */}
      <div className="relative w-20 h-32 border-[3.5px] border-blue-400/40 border-t-0 rounded-b-3xl flex flex-col justify-end overflow-hidden bg-blue-50/20 shadow-inner mt-8">
        {/* Floating Rim reflection line */}
        <div className="absolute top-0 left-0 right-0 h-[2px] bg-blue-300/30" />

        {/* Dynamic Water fill */}
        <motion.div
          animate={{ height: `${percent}%` }}
          transition={{ type: "spring", stiffness: 90, damping: 14 }}
          className="w-full bg-gradient-to-t from-blue-500/80 via-blue-400/60 to-sky-300/60 relative"
        >
          {/* Wave ripple reflection top border */}
          <div className="absolute -top-1 left-0 right-0 h-1 bg-sky-200/50" />

          {/* Bubbles animation */}
          <div className="absolute inset-0 overflow-hidden pointer-events-none">
            <span className="absolute w-1.5 h-1.5 bg-white/70 rounded-full bottom-2 left-4 animate-bounce" style={{ animationDelay: "0.1s" }} />
            <span className="absolute w-2 h-2 bg-white/60 rounded-full bottom-6 left-10 animate-bounce" style={{ animationDelay: "0.4s" }} />
            <span className="absolute w-1 h-1 bg-white/80 rounded-full bottom-3 left-14 animate-bounce" style={{ animationDelay: "0.7s" }} />
          </div>
        </motion.div>
      </div>

      <div className="absolute bottom-2 text-center">
        <span className="text-[9px] font-bold text-blue-500/60 tracking-wider">Auto-tracking Drink Nudge</span>
      </div>
    </div>
  );
}

// ==========================================
// 3. Reply to Him Visual (Floating bubbles, no inner card container)
// ==========================================
function ReplyToHimVisual() {
  const [step, setStep] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setStep((prev) => (prev + 1) % 4);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="w-full h-[260px] flex flex-col justify-between p-4 relative font-sans">
      {/* Header Info */}
      <div className="flex items-center gap-2 border-b border-slate-100/50 pb-2">
        <div className="w-6 h-6 rounded-full bg-emerald-500 flex items-center justify-center text-white font-extrabold text-[10px]">
          H
        </div>
        <div className="flex flex-col text-left">
          <span className="text-[10px] font-extrabold text-slate-800">Him</span>
          <span className="text-[8px] text-emerald-500 font-bold">Online</span>
        </div>
      </div>

      {/* Floating Bubbles directly inside the space */}
      <div className="flex-1 py-4 flex flex-col gap-3 justify-start overflow-hidden">
        {step >= 0 && (
          <motion.div
            initial={{ opacity: 0, x: -20, scale: 0.9 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            transition={{ type: "spring", stiffness: 100 }}
            className="max-w-[85%] bg-slate-100 text-slate-800 rounded-2xl rounded-tl-xs p-3 text-[10px] font-medium self-start shadow-2xs leading-relaxed"
          >
            Did you review the project proposal yet?
          </motion.div>
        )}

        {step === 1 && (
          <motion.div
            initial={{ opacity: 0, y: 5 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex gap-1.5 items-center bg-slate-50 border border-slate-100 rounded-full px-3 py-2 self-end max-w-[50%]"
          >
            <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-bounce" style={{ animationDelay: "0.1s" }} />
            <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-bounce" style={{ animationDelay: "0.2s" }} />
            <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-bounce" style={{ animationDelay: "0.3s" }} />
          </motion.div>
        )}

        {step >= 2 && (
          <motion.div
            initial={{ opacity: 0, x: 20, scale: 0.9 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            transition={{ type: "spring", stiffness: 100 }}
            className="max-w-[85%] bg-emerald-500 text-white rounded-2xl rounded-tr-xs p-3 text-[10px] font-medium self-end shadow-xs flex flex-col gap-1"
          >
            <span>Just saw it. Reviewing right now!</span>
            <div className="flex justify-end items-center gap-1 mt-0.5 opacity-90">
              <span className="text-[7px] text-emerald-100">9:42 AM</span>
              {step === 2 ? (
                <Check className="w-3 h-3 text-emerald-100" />
              ) : (
                <CheckCheck className="w-3 h-3 text-emerald-100" />
              )}
            </div>
          </motion.div>
        )}
      </div>

      {/* Input Nudge Bar */}
      <div className="bg-slate-50 border border-slate-200/50 rounded-full px-3 py-2 flex items-center justify-between text-[9px] text-slate-400">
        <span>{step >= 2 ? "Replied automatically" : "Ardy smart reply suggestion..."}</span>
        <Send className="w-3 h-3 text-slate-400" />
      </div>
    </div>
  );
}

// ==========================================
// 4. Submit Assignment Visual (New dynamic element interaction: Folder slot upload)
// ==========================================
function SubmitAssignmentVisual() {
  const [step, setStep] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setStep((prev) => (prev + 1) % 4);
    }, 3500);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="w-full h-[260px] flex flex-col justify-between items-center p-4 relative font-sans">
      {/* HUD Header */}
      <div className="w-full flex items-center justify-between border-b border-slate-100/50 pb-2">
        <span className="text-[9px] font-bold text-amber-600 uppercase tracking-wider">Study Task</span>
        <span className="text-[9px] font-bold text-slate-400">Due 11:59 PM</span>
      </div>

      {/* Upload elements path directly inside card body */}
      <div className="flex-1 w-full relative flex items-center justify-center overflow-hidden">
        
        {/* Act 1 & 2: Document floating / dropping */}
        {step < 3 ? (
          <motion.div
            key="document-uploading"
            animate={{ 
              y: step === 0 ? -40 : step === 1 ? 0 : 30,
              scale: step === 2 ? 0.8 : 1,
              opacity: step === 2 ? 0.3 : 1
            }}
            transition={{ type: "spring", stiffness: 80, damping: 12 }}
            className="absolute z-10 w-24 p-3.5 bg-white border border-slate-200 rounded-xl shadow-md flex items-center gap-2 cursor-pointer"
          >
            <div className="w-7 h-7 rounded bg-amber-500/10 flex items-center justify-center text-amber-500">
              <FileText className="w-4 h-4" />
            </div>
            <div className="flex flex-col text-left">
              <span className="text-[9px] font-bold text-slate-800">Final_Draft</span>
              <span className="text-[7.5px] text-slate-400">PDF • 2MB</span>
            </div>
          </motion.div>
        ) : null}

        {/* The Submission Tray/Slot */}
        <div className="absolute bottom-4 w-32 h-10 border-2 border-dashed border-slate-300 rounded-xl flex items-center justify-center bg-slate-50/40 relative">
          
          <AnimatePresence>
            {step === 2 && (
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="absolute inset-0 bg-amber-500/10 rounded-xl flex items-center justify-center"
              >
                <div className="w-5 h-5 rounded-full border-2 border-amber-500 border-t-transparent animate-spin" />
              </motion.div>
            )}

            {step === 3 && (
              <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.8, opacity: 0 }}
                className="absolute inset-0 bg-emerald-500 text-white rounded-xl flex items-center justify-center gap-1.5 shadow-sm"
              >
                <Check className="w-4 h-4" />
                <span className="text-[9px] font-bold uppercase tracking-wider">Submitted</span>
              </motion.div>
            )}
          </AnimatePresence>

          {step !== 3 && step !== 2 && (
            <span className="text-[8px] font-bold text-slate-400 tracking-wider uppercase">Submission Slot</span>
          )}
        </div>
      </div>

      {/* Target feedback banner */}
      <div className={`w-full py-1.5 rounded-xl border text-center transition-all ${
        step === 3 
          ? "bg-emerald-50 border-emerald-100 text-emerald-600" 
          : "bg-amber-50 border-amber-100 text-amber-600"
      }`}>
        <span className="text-[8.5px] font-extrabold tracking-wide uppercase">
          {step === 3 ? "Ardy automated review verified" : "Pending file drop..."}
        </span>
      </div>
    </div>
  );
}

// ==========================================
// 5. Quick Coffee Break Visual (Cup element, enhanced animation details)
// ==========================================
function CoffeeBreakVisual() {
  const [secondsLeft, setSecondsLeft] = useState(900); // 15:00 minutes

  useEffect(() => {
    const timer = setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 880) return 900;
        return prev - 1;
      });
    }, 250);
    return () => clearInterval(timer);
  }, []);

  const formatTime = (totalSecs: number) => {
    const mins = Math.floor(totalSecs / 60);
    const secs = totalSecs % 60;
    return `${mins}:${secs < 10 ? "0" : ""}${secs}`;
  };

  return (
    <div className="w-full h-[260px] flex flex-col justify-between items-center p-4 relative font-sans">
      {/* HUD Tracker */}
      <div className="w-full flex items-center justify-between border-b border-slate-100/50 pb-2">
        <span className="text-[9px] font-bold text-orange-500 uppercase tracking-wider">Break Timer</span>
        <span className="text-[10px] font-black text-slate-800 tracking-tight">{formatTime(secondsLeft)}</span>
      </div>

      {/* Enhanced Coffee Cup & Ripples directly on card */}
      <div className="flex-1 w-full relative flex flex-col items-center justify-center mt-2">
        
        {/* High-fidelity custom Steam loops */}
        <div className="flex gap-3 mb-2 h-10 items-end">
          <motion.svg
            animate={{ 
              y: [0, -12, 0],
              opacity: [0.1, 0.8, 0.1],
              scaleX: [1, 1.2, 0.8, 1]
            }}
            transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
            className="w-2.5 h-8 text-orange-400/60"
            viewBox="0 0 10 30"
          >
            <path d="M5,30 C5,20 1,15 1,10 C1,5 5,0 5,0" fill="none" stroke="currentColor" strokeWidth="1.5" />
          </motion.svg>

          <motion.svg
            animate={{ 
              y: [0, -16, 0],
              opacity: [0.2, 0.9, 0.2],
              scaleX: [1, 0.7, 1.3, 1]
            }}
            transition={{ duration: 2.0, repeat: Infinity, ease: "easeInOut", delay: 0.3 }}
            className="w-2.5 h-10 text-orange-300/70"
            viewBox="0 0 10 30"
          >
            <path d="M5,30 C5,20 9,15 9,10 C9,5 5,0 5,0" fill="none" stroke="currentColor" strokeWidth="1.5" />
          </motion.svg>

          <motion.svg
            animate={{ 
              y: [0, -10, 0],
              opacity: [0.1, 0.7, 0.1]
            }}
            transition={{ duration: 3.0, repeat: Infinity, ease: "easeInOut", delay: 0.1 }}
            className="w-2.5 h-8 text-orange-400/50"
            viewBox="0 0 10 30"
          >
            <path d="M5,30 C3,20 7,15 5,10 C3,5 5,0 5,0" fill="none" stroke="currentColor" strokeWidth="1.5" />
          </motion.svg>
        </div>

        {/* Coffee Mug with handle + dynamic wiggle */}
        <motion.div 
          animate={{ rotate: [-2, 2, -2] }}
          transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
          className="flex items-center relative"
        >
          {/* Mug Core */}
          <div className="w-16 h-14 bg-gradient-to-br from-orange-500 to-orange-600 rounded-b-3xl rounded-t-xs relative shadow-md">
            {/* Coffee Hot Liquid Ring */}
            <div className="absolute top-1 left-1.5 right-1.5 h-1.5 bg-orange-800 rounded-full overflow-hidden flex items-center justify-center">
              <motion.div 
                animate={{ scale: [1, 1.15, 1], opacity: [0.6, 1, 0.6] }}
                transition={{ duration: 1.5, repeat: Infinity }}
                className="w-full h-full bg-amber-950/70 rounded-full"
              />
            </div>
          </div>
          {/* Mug Handle */}
          <div className="w-5 h-9 border-[4.5px] border-orange-500 rounded-r-2xl -ml-[1px]" />
        </motion.div>
      </div>

      {/* Coffee Nudge button status */}
      <div className="w-full bg-orange-50 border border-orange-100 py-1.5 rounded-xl text-center">
        <span className="text-[8.5px] font-extrabold text-orange-600">Rest break logging active</span>
      </div>
    </div>
  );
}

// ==========================================
// 6. Send Pitch Deck Visual (Light mode, Draggable Email element)
// ==========================================
function SendPitchDeckVisual() {
  const [step, setStep] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setStep((prev) => (prev + 1) % 4);
    }, 3800);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="w-full h-[260px] flex flex-col justify-center items-center p-2 relative">
      <span className="absolute top-2 text-[9px] font-bold text-violet-500/80 uppercase tracking-wider block">
        Interactive (Drag me!)
      </span>

      {/* Draggable Compose Email Window */}
      <motion.div
        drag
        dragConstraints={{ left: -40, right: 40, top: -40, bottom: 40 }}
        dragElastic={0.25}
        dragSnapToOrigin
        className="w-[175px] h-[190px] bg-white rounded-2xl shadow-lg border border-slate-200/80 overflow-hidden relative flex flex-col p-3 font-sans text-slate-800 text-[9px] justify-between cursor-grab active:cursor-grabbing select-none"
      >
        {/* Email Header */}
        <div className="border-b border-slate-100 pb-2 text-left">
          <div className="flex items-center justify-between text-[7px] text-slate-400 mb-1.5">
            <span className="font-semibold uppercase tracking-wider">New Message</span>
            <div className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
          </div>
          <div className="flex flex-col gap-0.5 text-left">
            <div className="flex gap-1">
              <span className="text-slate-400 font-bold">To:</span>
              <span className="text-slate-700 font-medium">investor@capital.com</span>
            </div>
            <div className="flex gap-1">
              <span className="text-slate-400 font-bold">Sub:</span>
              <span className="text-slate-700 font-medium">Updated Pitch Deck</span>
            </div>
          </div>
        </div>

        {/* Mail Body / Animation container */}
        <div className="flex-1 py-1.5 flex flex-col justify-center relative overflow-hidden">
          <AnimatePresence mode="wait">
            {step === 0 && (
              <motion.div
                key="mail0"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="text-left text-slate-500 leading-normal flex flex-col gap-0.5 font-medium"
              >
                <p>Hello,</p>
                <p>Attaching the requested pitch materials as committed...</p>
              </motion.div>
            )}

            {step === 1 && (
              <motion.div
                key="mail1"
                initial={{ opacity: 0, x: -15 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, scale: 0.9 }}
                className="bg-slate-50 border border-slate-200/80 p-2 rounded-xl flex items-center justify-between shadow-2xs"
              >
                <div className="flex items-center gap-1.5">
                  <div className="w-5 h-5 rounded-md bg-violet-500/10 border border-violet-500/20 flex items-center justify-center text-violet-600">
                    <FileText className="w-3.5 h-3.5" />
                  </div>
                  <div className="flex flex-col text-left">
                    <span className="font-bold text-slate-700">pitch_deck.pdf</span>
                    <span className="text-[7.5px] text-slate-400">3.8 MB</span>
                  </div>
                </div>
                <Check className="w-3.5 h-3.5 text-emerald-500" />
              </motion.div>
            )}

            {step >= 2 && (
              <motion.div
                key="mail2"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20, scale: 0.9 }}
                className="flex-1 flex flex-col items-center justify-center gap-2"
              >
                <motion.div
                  animate={{ 
                    y: step === 3 ? -100 : 0, 
                    x: step === 3 ? 100 : 0,
                    opacity: step === 3 ? 0 : 1,
                    scale: step === 3 ? 0.7 : 1
                  }}
                  transition={{ duration: 0.8, ease: "easeIn" }}
                  className="w-8 h-8 rounded-full bg-violet-500 flex items-center justify-center text-white shadow-md"
                >
                  <Send className="w-3.5 h-3.5" />
                </motion.div>
                <span className="text-[8.5px] font-bold tracking-wider text-slate-400">
                  {step === 3 ? "Email Dispatched" : "Ready to Send"}
                </span>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Action Bar */}
        <div className="border-t border-slate-100 pt-2 flex justify-between items-center shrink-0">
          <span className="text-[7.5px] text-slate-400 font-medium">Automatic check-in match</span>
          <div className={`px-2 py-0.5 rounded-md font-bold text-[8px] transition-colors ${
            step === 3 
              ? "bg-emerald-500 text-white" 
              : "bg-violet-500 text-white animate-pulse"
          }`}>
            {step === 3 ? "Sent!" : "Send"}
          </div>
        </div>
      </motion.div>
    </div>
  );
}

export default function SmallPromises() {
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

  const promises = [
    {
      title: "Call Mom",
      tag: "Personal",
      bgGradient: "bg-gradient-to-b from-white to-pink-50/40",
      renderVisual: () => <CallMomVisual />
    },
    {
      title: "Drink Water",
      tag: "Health",
      bgGradient: "bg-gradient-to-b from-white to-blue-50/40",
      renderVisual: () => <DrinkWaterVisual />
    },
    {
      title: "Reply to Him",
      tag: "Messages",
      bgGradient: "bg-gradient-to-b from-white to-emerald-50/40",
      renderVisual: () => <ReplyToHimVisual />
    },
    {
      title: "Submit Assignment",
      tag: "Study",
      bgGradient: "bg-gradient-to-b from-white to-amber-50/40",
      renderVisual: () => <SubmitAssignmentVisual />
    },
    {
      title: "Send Pitch Deck",
      tag: "Work",
      bgGradient: "bg-gradient-to-b from-white to-violet-50/40",
      renderVisual: () => <SendPitchDeckVisual />
    },
    {
      title: "Quick Coffee Break",
      tag: "Routine",
      bgGradient: "bg-gradient-to-b from-white to-[#efebe9]/50",
      renderVisual: () => <CoffeeBreakVisual />
    }
  ];

  return (
    <section className="w-full bg-gradient-to-b from-gray-100 to-white py-24 flex flex-col items-center justify-start overflow-hidden z-20">
      {/* Title Container */}
      <div className="w-full max-w-[1440px] px-6 md:px-12 flex flex-col items-start">
        <div className="text-left mb-16 w-full max-w-4xl">
          <h2 className="font-display text-[32px] md:text-[48px] leading-[1.05] tracking-[-0.02em] text-[#111111] font-bold">
            Small promises matter.
          </h2>
          <p className="font-medium text-gray-500 text-[20px] md:text-[26px] leading-[1.4] mt-4">
            Accountability isn't just about finishing giant career milestones. It's about maintaining trust with yourself in the minor decisions of your day.
          </p>
        </div>
      </div>

      {/* Scrollable Feature Cards Grid (Bleeds to screen edges) */}
      <div 
        ref={scrollRef}
        className="flex gap-6 overflow-x-auto scrollbar-none snap-x snap-mandatory scroll-smooth pb-8 w-full pl-6 md:pl-12 xl:pl-[calc((100vw-1440px)/2+3rem)] pr-6 md:pr-12 xl:pr-[calc((100vw-1440px)/2+3rem)] scroll-pl-6 md:scroll-pl-12 xl:scroll-pl-[calc((100vw-1440px)/2+3rem)] scroll-pr-6 md:scroll-pr-12 xl:scroll-pr-[calc((100vw-1440px)/2+3rem)]"
      >
        {promises.map((promise, index) => {
          return (
            <div 
              key={index}
              className={`rounded-[28px] p-8 flex flex-col justify-between relative overflow-hidden snap-center w-[280px] md:w-[320px] h-[520px] border border-gray-100/60 shadow-sm hover:shadow-md transition-all duration-300 shrink-0 ${promise.bgGradient}`}
            >
              <div>
                <span className="text-[12px] font-bold text-gray-400 tracking-wider uppercase mb-3 block">
                  {promise.tag}
                </span>
                <h3 className="text-[26px] md:text-[28px] font-bold text-[#111111] leading-tight tracking-[-0.02em] font-display">
                  {promise.title}
                </h3>
              </div>

              {/* Dynamic Animated Visual */}
              <div className="w-full mt-auto mb-4 relative z-10">
                {promise.renderVisual()}
              </div>
            </div>
          );
        })}
        {/* Empty spacer for trailing boundary on scroll */}
        <div className="w-[10px] md:w-[40px] shrink-0 pointer-events-none" />
      </div>

      {/* Bottom Bar: Circular navigation arrow buttons */}
      <div className="w-full max-w-[1440px] px-6 md:px-12 flex justify-end items-center mt-8 gap-4">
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
    </section>
  );
}
