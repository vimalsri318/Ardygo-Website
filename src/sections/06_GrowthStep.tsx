"use client";

import { useEffect, useState } from "react";
import { motion } from "motion/react";
import { Check, Flame, TrendingUp, Zap, Target, Star, BarChart2, Diamond, ChevronRight, ArrowLeft } from "lucide-react";

import { Transition } from "motion/react";

const SPRING_SLOW: Transition = {
  type: "spring",
  stiffness: 40,
  damping: 15,
};

export default function ArdysGrowth({ onBack, onNextSection }: { onBack?: () => void, onNextSection?: () => void }) {
  const [scale, setScale] = useState(1);

  // Auto-scaling logic to fit the 1440x1024 canvas perfectly into the screen without wrapping
  useEffect(() => {
    const handleResize = () => {
      const windowWidth = window.innerWidth;
      const windowHeight = window.innerHeight;

      // Base canvas size
      const CANVAS_WIDTH = 1440;
      const CANVAS_HEIGHT = 1024;

      // Calculate the scale needed to fit width and height
      const scaleX = windowWidth / CANVAS_WIDTH;
      const scaleY = windowHeight / CANVAS_HEIGHT;

      // Use the smaller scale to ensure the whole canvas fits
      let finalScale = Math.min(scaleX, scaleY);

      // Prevent scaling up beyond 1.2 to avoid blurriness on massive screens
      if (finalScale > 1.2) finalScale = 1.2;

      // For very tall/narrow screens, allow it to fill width better
      if (windowWidth < 1024) {
        finalScale = scaleX;
      }

      setScale(finalScale);
    };

    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <div className="relative w-full h-screen bg-[#f8f7fb] overflow-hidden flex items-center justify-center font-sans">
      
      {/* ── Toolbar Back Arrow ── */}
      {onBack && (
        <div className="absolute top-4 left-4 md:top-8 md:left-8 z-50">
          <button
            onClick={onBack}
            className="flex items-center space-x-2 text-sm font-semibold text-[#1c0b49]/80 hover:text-[#5b3cc4] transition-colors cursor-pointer bg-white/50 backdrop-blur-md px-4 py-2 rounded-full shadow-sm"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back</span>
          </button>
        </div>
      )}

      {/* ── Continue CTA ── */}
      {onNextSection && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 8.5, duration: 0.8 }}
          className="absolute bottom-6 left-1/2 -translate-x-1/2 z-50"
        >
          <button
            onClick={onNextSection}
            className="bg-[#5b3cc4] hover:bg-[#4d30ab] text-white text-sm font-bold px-8 py-3 rounded-full shadow-lg flex items-center space-x-2 group cursor-pointer transition-all hover:scale-105"
          >
            <span>See How Ardy Adapts to You</span>
            <ChevronRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
          </button>
        </motion.div>
      )}

      {/* ── SCALING CANVAS ── */}
      <div
        className="relative shrink-0"
        style={{
          width: 1440,
          height: 1024,
          transform: `scale(${scale})`,
          transformOrigin: "center center",
        }}
      >
        {/* ── HEADER ── */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={SPRING_SLOW as any}
          className="absolute w-full flex flex-col items-center justify-center z-10"
          style={{ top: 80 }}
        >
          <h2 className="text-[#1a1140] text-[48px] font-black tracking-tight leading-[1.1]">
            You're not doing this <span className="text-[#5b3cc4]">alone.</span>
          </h2>
          <p className="text-[#3b3259] text-[18px] font-medium mt-[16px] text-center max-w-[400px]">
            Every commitment you keep <br />
            makes our partnership <span className="text-[#5b3cc4] font-bold">stronger.</span>
          </p>
        </motion.div>

        {/* ── TOP RIGHT: ACTIVE COMMITMENT ── */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ ...(SPRING_SLOW as any), delay: 0.2 }}
          className="absolute z-20 bg-white rounded-[24px] p-[20px] shadow-[0_12px_40px_-12px_rgba(91,60,196,0.15)] border border-white/60"
          style={{ right: 80, top: 80, width: 280 }}
        >
          <div className="flex items-center gap-[6px] text-[#8a81a4] font-semibold text-[13px] mb-[12px]">
            <Target className="w-[14px] h-[14px]" />
            <span>Active Commitment</span>
          </div>
          <div className="flex items-center justify-between mb-[12px]">
            <p className="text-[#1a1140] font-bold text-[18px]">Finish Portfolio</p>
            <div className="w-[12px] h-[12px] rounded-full bg-[#5b3cc4]" />
          </div>
          <div className="flex items-center gap-[16px] text-[#8a81a4] text-[13px] font-medium">
            <span className="flex items-center gap-[4px]">
              <span className="opacity-50">🕒</span> -- : -- : --
            </span>
            <span className="flex items-center gap-[4px]">
              <span className="opacity-50">🏳️</span> P1
            </span>
          </div>
        </motion.div>

        {/* ── LEFT MAIN ARDY ── */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ ...(SPRING_SLOW as any), delay: 0.3 }}
          className="absolute z-20 bg-white rounded-[24px] rounded-bl-[8px] p-[20px] shadow-[0_12px_40px_-12px_rgba(91,60,196,0.15)] border border-white/60"
          style={{ left: 290, top: 160, width: 220 }}
        >
          <p className="text-[#3b3259] text-[16px] font-semibold leading-snug">
            Every promise you keep helps me grow.
          </p>
          <div className="absolute bottom-3 right-4 text-[#5b3cc4]">♥</div>
        </motion.div>
        
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ ...(SPRING_SLOW as any), delay: 0.3 }}
          className="absolute z-10 flex justify-center items-center"
          style={{ left: -10, top: 260, width: 400, height: 400 }}
        >
          <div className="absolute inset-0 bg-[#5b3cc4] blur-[40px] rounded-full opacity-20 scale-110" />
          <motion.img src="/assets/00_shared/ardy-happy.png" alt="Ardy Main" className="w-[360px] relative z-10 drop-shadow-xl" animate={{ y: [0, -8, 0] }} transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }} />
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="absolute z-20 text-[#8a81a4] font-medium text-[16px] text-center leading-snug w-[300px]"
          style={{ left: 40, top: 660 }}
        >
          Your <span className="text-[#5b3cc4] font-bold">consistency</span> shapes <br/>who I become.
        </motion.p>

        {/* ── TIMELINE LINE ── */}
        {/* Inactive Base Line */}
        <div className="absolute bg-[#e0d9ff] h-[4px] rounded-full z-0" style={{ left: 340, right: 60, top: 580 }} />
        {/* Animated Active Line */}
        <motion.div 
           className="absolute bg-[#5b3cc4] h-[4px] rounded-full z-0 origin-left" 
           style={{ left: 340, right: 60, top: 580 }}
           initial={{ scaleX: 0 }}
           animate={{ scaleX: 1 }}
           transition={{ duration: 7, ease: "linear", delay: 1 }}
        >
           <div className="absolute right-[-8px] top-[-6px] w-0 h-0 border-t-[8px] border-t-transparent border-l-[12px] border-l-[#5b3cc4] border-b-[8px] border-b-transparent" />
        </motion.div>

        {/* ── TIMELINE STEPS ── */}
        
        {/* STEP 1: First Day (X = 460) */}
        <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.8, duration: 0.8 }} className="absolute flex flex-col items-center z-10" style={{ left: 460, top: 260, transform: 'translateX(-50%)' }}>
           <div className="w-[24px] h-[24px] rounded-full bg-[#ede8ff] text-[#5b3cc4] text-[12px] font-bold flex items-center justify-center mb-[4px]">1</div>
           <p className="text-[#5b3cc4] font-bold text-[13px] text-center whitespace-nowrap">First Day</p>
        </motion.div>
        
        <motion.div initial={{ opacity: 0, scale: 0.8, x: -20 }} animate={{ opacity: 1, scale: 1, x: 0 }} transition={{ type: "spring", delay: 2.0, bounce: 0.4 }} className="absolute bg-white rounded-[20px] rounded-bl-[6px] p-[14px] shadow-sm border border-white/60 z-20" style={{ left: 490, top: 400, width: 140 }}>
           <p className="text-[#3b3259] text-[13px] font-semibold">Hi.<br/>I’m here if you need me.</p>
           <div className="absolute bottom-2 right-2 text-[#5b3cc4] text-[10px]">♥</div>
        </motion.div>
        
        <motion.div 
          initial={{ filter: "brightness(0)", opacity: 0.15 }} 
          animate={{ filter: "brightness(1)", opacity: 1 }} 
          transition={{ delay: 1.8, duration: 1.2 }} 
          className="absolute flex justify-center items-end z-10" 
          style={{ left: 460, bottom: 444, transform: 'translateX(-50%)', width: 140, height: 160 }}
        >
          <motion.img src="/assets/00_shared/ardy-baby.png" alt="Baby Ardy" className="w-[100px] drop-shadow-md" animate={{ y: [0, -4, 0] }} transition={{ repeat: Infinity, duration: 3.2 }} />
        </motion.div>
        
        <motion.div initial={{ backgroundColor: "#e0d9ff" }} animate={{ backgroundColor: "#5b3cc4" }} transition={{ delay: 1.8 }} className="absolute rounded-full border-[4px] border-[#f8f7fb] z-10" style={{ left: 460, top: 582, width: 20, height: 20, transform: 'translate(-50%, -50%)' }} />
        
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.9, duration: 0.8 }} className="absolute flex flex-col items-center z-10" style={{ left: 460, top: 620, transform: 'translateX(-50%)', width: 230 }}>
          <p className="text-[#8a81a4] font-bold text-[11px] uppercase tracking-wider mb-[12px]">First Commitment</p>
          <div className="bg-white rounded-[24px] p-[16px] shadow-[0_12px_40px_-12px_rgba(91,60,196,0.1)] border border-white/60 w-full">
             <div className="flex items-center gap-[10px] mb-[10px]">
               <div className="w-[32px] h-[32px] rounded-[10px] bg-[#f0edfa] flex items-center justify-center shrink-0">
                 <Target className="w-[16px] h-[16px] text-[#5b3cc4]" />
               </div>
               <p className="text-[#1a1140] font-bold text-[13px] text-left">We just met.</p>
             </div>
             <p className="text-[#645d7a] text-[12px] text-left leading-snug">Let's take it one step at a time.</p>
          </div>
        </motion.div>

        {/* STEP 2: After Some Commitments (X = 720) */}
        <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 3.5, duration: 0.8 }} className="absolute flex flex-col items-center z-10" style={{ left: 720, top: 260, transform: 'translateX(-50%)' }}>
           <div className="w-[24px] h-[24px] rounded-full bg-[#ede8ff] text-[#5b3cc4] text-[12px] font-bold flex items-center justify-center mb-[4px]">2</div>
           <p className="text-[#5b3cc4] font-bold text-[13px] text-center whitespace-nowrap">After Some Commitments</p>
        </motion.div>
        
        <motion.div initial={{ opacity: 0, scale: 0.8, x: -20 }} animate={{ opacity: 1, scale: 1, x: 0 }} transition={{ type: "spring", delay: 3.7, bounce: 0.4 }} className="absolute bg-white rounded-[20px] rounded-bl-[6px] p-[14px] shadow-sm border border-white/60 z-20" style={{ left: 760, top: 380, width: 140 }}>
           <p className="text-[#3b3259] text-[13px] font-semibold">I’m starting to understand you.</p>
           <div className="absolute bottom-2 right-2 text-[#5b3cc4] text-[10px]">♥</div>
        </motion.div>
        
        <motion.div 
          initial={{ filter: "brightness(0)", opacity: 0.15 }} 
          animate={{ filter: "brightness(1)", opacity: 1 }} 
          transition={{ delay: 3.5, duration: 1.2 }} 
          className="absolute flex justify-center items-end z-10" 
          style={{ left: 720, bottom: 444, transform: 'translateX(-50%)', width: 160, height: 180 }}
        >
          <motion.img src="/assets/06_growth/ardy-level-1.png" alt="Ardy Stage 1" className="w-[130px] drop-shadow-md" animate={{ y: [0, -5, 0] }} transition={{ repeat: Infinity, duration: 3.5 }} />
        </motion.div>
        
        <motion.div initial={{ backgroundColor: "#e0d9ff" }} animate={{ backgroundColor: "#5b3cc4" }} transition={{ delay: 3.5 }} className="absolute rounded-full border-[4px] border-[#f8f7fb] z-10" style={{ left: 720, top: 582, width: 20, height: 20, transform: 'translate(-50%, -50%)' }} />
        
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 3.6, duration: 0.8 }} className="absolute flex flex-col items-center z-10" style={{ left: 720, top: 620, transform: 'translateX(-50%)', width: 230 }}>
          <p className="text-[#5b3cc4] font-bold text-[11px] uppercase tracking-wider mb-[12px] flex items-center justify-center gap-[4px]">
            <Star className="w-[12px] h-[12px] fill-[#5b3cc4]" /> First Win
          </p>
          <div className="bg-white rounded-[24px] p-[16px] shadow-[0_12px_40px_-12px_rgba(91,60,196,0.1)] border border-white/60 w-full flex flex-col gap-[10px]">
             <div className="flex items-center gap-[10px]">
               <div className="w-[20px] h-[20px] rounded-full bg-[#f0edfa] flex items-center justify-center shrink-0">
                 <Check className="w-[12px] h-[12px] text-[#5b3cc4]" strokeWidth={3} />
               </div>
               <p className="text-[#3b3259] font-medium text-[12px]">Learns your schedule</p>
             </div>
             <div className="flex items-center gap-[10px]">
               <div className="w-[20px] h-[20px] rounded-full bg-[#f0edfa] flex items-center justify-center shrink-0">
                 <Check className="w-[12px] h-[12px] text-[#5b3cc4]" strokeWidth={3} />
               </div>
               <p className="text-[#3b3259] font-medium text-[12px]">Learns your habits</p>
             </div>
             <div className="flex items-center gap-[10px]">
               <div className="w-[20px] h-[20px] rounded-full bg-[#f0edfa] flex items-center justify-center shrink-0">
                 <Check className="w-[12px] h-[12px] text-[#5b3cc4]" strokeWidth={3} />
               </div>
               <p className="text-[#3b3259] font-medium text-[12px]">Learns your patterns</p>
             </div>
          </div>
        </motion.div>

        {/* STEP 3: Consistency (X = 980) */}
        <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 5.3, duration: 0.8 }} className="absolute flex flex-col items-center z-10" style={{ left: 980, top: 260, transform: 'translateX(-50%)' }}>
           <div className="w-[24px] h-[24px] rounded-full bg-[#ede8ff] text-[#5b3cc4] text-[12px] font-bold flex items-center justify-center mb-[4px]">3</div>
           <p className="text-[#5b3cc4] font-bold text-[13px] text-center whitespace-nowrap">After Consistent<br/>Follow Through</p>
        </motion.div>
        
        <motion.div initial={{ opacity: 0, scale: 0.8, x: -20 }} animate={{ opacity: 1, scale: 1, x: 0 }} transition={{ type: "spring", delay: 5.5, bounce: 0.4 }} className="absolute bg-white rounded-[20px] rounded-bl-[6px] p-[14px] shadow-sm border border-white/60 z-20" style={{ left: 1040, top: 350, width: 140 }}>
           <p className="text-[#3b3259] text-[13px] font-semibold">We've done a lot together.</p>
           <div className="absolute bottom-2 right-2 text-[#5b3cc4] text-[10px]">♥</div>
        </motion.div>
        
        <motion.div 
          initial={{ filter: "brightness(0)", opacity: 0.15 }} 
          animate={{ filter: "brightness(1)", opacity: 1 }} 
          transition={{ delay: 5.3, duration: 1.2 }} 
          className="absolute flex justify-center items-end z-10" 
          style={{ left: 980, bottom: 444, transform: 'translateX(-50%)', width: 180, height: 200 }}
        >
          <motion.img src="/assets/06_growth/ardy-level-2.png" alt="Ardy Stage 2" className="w-[160px] drop-shadow-md" animate={{ y: [0, -6, 0] }} transition={{ repeat: Infinity, duration: 3.8 }} />
        </motion.div>
        
        <motion.div initial={{ backgroundColor: "#e0d9ff" }} animate={{ backgroundColor: "#5b3cc4" }} transition={{ delay: 5.3 }} className="absolute rounded-full border-[4px] border-[#f8f7fb] z-10" style={{ left: 980, top: 582, width: 20, height: 20, transform: 'translate(-50%, -50%)' }} />
        
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 5.4, duration: 0.8 }} className="absolute flex flex-col items-center z-10" style={{ left: 980, top: 620, transform: 'translateX(-50%)', width: 240 }}>
          <p className="text-[#5b3cc4] font-bold text-[11px] uppercase tracking-wider mb-[12px] flex items-center justify-center gap-[4px]">
            <BarChart2 className="w-[12px] h-[12px]" /> Consistency
          </p>
          <div className="bg-white rounded-[24px] p-[16px] shadow-[0_12px_40px_-12px_rgba(91,60,196,0.1)] border border-white/60 w-full flex flex-col gap-[12px]">
             <div className="flex items-center gap-[10px]">
               <div className="w-[28px] h-[28px] rounded-[8px] bg-[#fff3e0] flex items-center justify-center shrink-0">
                 <Flame className="w-[14px] h-[14px] text-[#f59e0b]" />
               </div>
               <p className="text-[#3b3259] font-medium text-[12px] leading-tight">27 Commitments Completed</p>
             </div>
             <div className="flex items-center gap-[10px]">
               <div className="w-[28px] h-[28px] rounded-[8px] bg-[#e0f2fe] flex items-center justify-center shrink-0">
                 <TrendingUp className="w-[14px] h-[14px] text-[#0ea5e9]" />
               </div>
               <p className="text-[#3b3259] font-medium text-[12px] leading-tight">Better Follow Through</p>
             </div>
             <div className="flex items-center gap-[10px]">
               <div className="w-[28px] h-[28px] rounded-[8px] bg-[#e0e7ff] flex items-center justify-center shrink-0">
                 <Zap className="w-[14px] h-[14px] text-[#5b3cc4]" />
               </div>
               <p className="text-[#3b3259] font-medium text-[12px] leading-tight">Stronger Habits</p>
             </div>
          </div>
        </motion.div>

        {/* STEP 4: Future Ardy (X = 1260) */}
        <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 7.2, duration: 0.8 }} className="absolute flex flex-col items-center z-10" style={{ left: 1260, top: 260, transform: 'translateX(-50%)' }}>
           <div className="w-[24px] h-[24px] rounded-full bg-[#ede8ff] text-[#5b3cc4] text-[12px] font-bold flex items-center justify-center mb-[4px]">4</div>
           <p className="text-[#5b3cc4] font-bold text-[13px] text-center whitespace-nowrap">Future Ardy</p>
        </motion.div>
        
        <motion.div initial={{ opacity: 0, scale: 0.8, x: -20 }} animate={{ opacity: 1, scale: 1, x: 0 }} transition={{ type: "spring", delay: 7.4, bounce: 0.4 }} className="absolute bg-white rounded-[20px] rounded-bl-[6px] p-[14px] shadow-sm border border-white/60 z-20" style={{ left: 1320, top: 320, width: 140 }}>
           <p className="text-[#3b3259] text-[13px] font-semibold">Look how far we’ve come.</p>
           <div className="absolute bottom-2 right-2 text-[#5b3cc4] text-[10px]">♥</div>
        </motion.div>
        
        <motion.div 
          initial={{ filter: "brightness(0)", opacity: 0.15 }} 
          animate={{ filter: "brightness(1)", opacity: 1 }} 
          transition={{ delay: 7.2, duration: 1.2 }} 
          className="absolute flex justify-center items-end z-10" 
          style={{ left: 1260, bottom: 444, transform: 'translateX(-50%)', width: 220, height: 240 }}
        >
          <div className="absolute inset-0 bg-[#fef08a] blur-[50px] rounded-full opacity-30 scale-110 mb-[20px]" />
          <motion.img src="/assets/06_growth/ardy-legendary.png" alt="Legendary Ardy" className="w-[200px] relative z-10 drop-shadow-lg" animate={{ y: [0, -7, 0] }} transition={{ repeat: Infinity, duration: 4.1 }} />
        </motion.div>
        
        <motion.div initial={{ backgroundColor: "#e0d9ff" }} animate={{ backgroundColor: "#5b3cc4" }} transition={{ delay: 7.2 }} className="absolute rounded-full border-[4px] border-[#f8f7fb] z-10" style={{ left: 1260, top: 582, width: 20, height: 20, transform: 'translate(-50%, -50%)' }} />
        
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 7.3, duration: 0.8 }} className="absolute flex flex-col items-center z-10" style={{ left: 1260, top: 620, transform: 'translateX(-50%)', width: 240 }}>
          <p className="text-[#5b3cc4] font-bold text-[11px] uppercase tracking-wider mb-[12px] flex items-center justify-center gap-[4px]">
            <Diamond className="w-[12px] h-[12px]" /> Transformation
          </p>
          <div className="bg-white rounded-[24px] p-[16px] shadow-[0_12px_40px_-12px_rgba(91,60,196,0.1)] border border-white/60 w-full flex flex-col gap-[12px]">
             <div className="flex items-center gap-[10px]">
               <div className="w-[28px] h-[28px] rounded-full bg-[#f0edfa] flex items-center justify-center shrink-0">
                 <div className="w-2 h-2 rounded-full bg-[#5b3cc4]" />
               </div>
               <p className="text-[#3b3259] font-medium text-[12px]">Unstoppable Momentum</p>
             </div>
             <div className="flex items-center gap-[10px]">
               <div className="w-[28px] h-[28px] rounded-full bg-[#f0edfa] flex items-center justify-center shrink-0">
                 <div className="w-2 h-2 rounded-full bg-[#5b3cc4]" />
               </div>
               <p className="text-[#3b3259] font-medium text-[12px]">Deep Accountability</p>
             </div>
             <div className="flex items-center gap-[10px]">
               <div className="w-[28px] h-[28px] rounded-full bg-[#f0edfa] flex items-center justify-center shrink-0">
                 <div className="w-2 h-2 rounded-full bg-[#5b3cc4]" />
               </div>
               <p className="text-[#3b3259] font-medium text-[12px]">Transformation Together</p>
             </div>
          </div>
        </motion.div>

        {/* ── FOOTER ── */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ ...(SPRING_SLOW as any), delay: 0.9 }}
          className="absolute w-[860px] bg-[#efe9fb] rounded-[40px] py-[24px] px-[40px] flex items-center justify-between"
          style={{ left: '50%', transform: 'translateX(-50%)', bottom: 40 }}
        >
           <div className="text-left ml-[20px]">
             <p className="text-[#645d7a] text-[18px] font-medium mb-[4px]">Most apps track what you do.</p>
             <p className="text-[#5b3cc4] font-black text-[40px] leading-[1.1] tracking-tight">
               I grow alongside you. <span className="text-[#c4b5fd]">♥</span>
             </p>
           </div>
           
           {/* Footer Ardy */}
           <div className="flex items-center gap-[20px] relative">
              <div className="bg-white rounded-[24px] rounded-br-[8px] p-[16px] shadow-[0_12px_30px_-10px_rgba(91,60,196,0.15)] border border-white/60 relative w-[220px]">
                 <p className="text-[#3b3259] text-[15px] font-semibold leading-snug">Every promise you kept made both of us stronger.</p>
                 <div className="absolute bottom-2 right-3 text-[#c4b5fd]">♥</div>
              </div>
              <motion.img src="/assets/00_shared/ardy-excited.png" alt="Ardy" className="w-[110px] drop-shadow-lg" animate={{ y: [0, -5, 0] }} transition={{ repeat: Infinity, duration: 3.2 }} />
           </div>
        </motion.div>

      </div>
    </div>
  );
}
