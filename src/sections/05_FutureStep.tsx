"use client";

import { useEffect, useRef } from "react";
import { motion, animate, useInView } from "motion/react";
import { Heart, UserPlus, CheckCircle2, Smile, Sun, Trophy, Target, Flag, CalendarDays, Flame, Play, Clock, ChevronRight, ArrowLeft } from "lucide-react";

const SPRING = { type: "spring", stiffness: 180, damping: 25, mass: 0.9 } as const;

export default function FutureYou({ onBack, onNextSection }: { onBack?: () => void, onNextSection?: () => void }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: true, margin: "-10%" });

  // Refs for number ticking animation
  const tasksRef = useRef<HTMLSpanElement>(null);
  const streakRef = useRef<HTMLSpanElement>(null);
  const followRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (!isInView) return;

    // Ticking animations (Starts AFTER the cards appear)
    const c1 = animate(0, 128, {
      duration: 2.5,
      ease: "easeOut",
      delay: 2.0,
      onUpdate: (v) => { if (tasksRef.current) tasksRef.current.textContent = Math.round(v).toString(); }
    });
    
    const c2 = animate(0, 21, {
      duration: 2.5,
      ease: "easeOut",
      delay: 2.2,
      onUpdate: (v) => { if (streakRef.current) streakRef.current.textContent = Math.round(v).toString(); }
    });
    
    const c3 = animate(0, 94, {
      duration: 2.5,
      ease: "easeOut",
      delay: 2.4,
      onUpdate: (v) => { if (followRef.current) followRef.current.textContent = Math.round(v).toString() + "%"; }
    });

    return () => {
      c1.stop(); c2.stop(); c3.stop();
    };
  }, [isInView]);

  return (
    <div ref={containerRef} className="w-full h-[100vh] overflow-hidden flex flex-col relative px-4 md:px-8 lg:px-12 py-4 z-20 font-sans">
      
      {/* ── Background Elements ── */}
      <div className="absolute top-10 left-10 w-[400px] h-[400px] bg-[#d2c4f8]/30 rounded-full blur-[100px] -z-10 pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-[500px] h-[500px] bg-[#e9dfff]/40 rounded-full blur-[120px] -z-10 pointer-events-none" />
      
      {/* ── Header Toolbar ── */}
      <div className="w-full max-w-[1440px] mx-auto flex items-center justify-between py-1 z-30 shrink-0">
        <div className="flex items-center">
          {onBack && (
            <button
              onClick={onBack}
              className="flex items-center space-x-2 text-sm font-semibold text-[#1c0b49]/80 hover:text-[#5b3cc4] transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back</span>
            </button>
          )}
        </div>
        <button className="bg-[#5b3cc4] hover:bg-[#4d30ab] text-white text-sm font-bold px-5 py-2 rounded-full shadow-md flex items-center space-x-2 transition-all hover:scale-105 cursor-pointer">
          <span>Join Early Access</span>
          <span>→</span>
        </button>
      </div>

      <div className="w-full max-w-[1200px] mx-auto flex-1 flex flex-col justify-between relative min-h-0 pt-2 pb-2">
        
        {/* ── Top Layout: Left Ardy & Right Content ── */}
        <div className="flex flex-col lg:flex-row items-center justify-between w-full flex-1 min-h-0 gap-8">
          
          {/* ════ LEFT COLUMN: Ardy on Podium ════ */}
          <div className="relative w-full lg:w-[45%] h-full flex flex-col items-center justify-end pb-12">
            
            {/* Top Left Bubble */}
            <motion.div 
              initial={{ opacity: 0, y: 20, scale: 0.9 }}
              animate={isInView ? { opacity: 1, y: 0, scale: 1 } : {}}
              transition={{ ...SPRING, delay: 1.0 }}
              className="absolute top-[10%] left-[5%] bg-white border border-violet-100/90 rounded-[24px] rounded-br-md p-4 shadow-[0_8px_30px_rgba(91,60,196,0.08)] z-20 max-w-[200px]"
            >
              <p className="text-[12px] font-semibold text-[#5c5470] leading-snug mb-1.5">
                Imagine six months from now.
              </p>
              <p className="text-[14px] font-extrabold text-[#5b3cc4] leading-snug tracking-tight">
                What if you actually followed through?
              </p>
              {/* Bubble Tail */}
              <div className="absolute -bottom-[6px] right-6 w-4 h-4 bg-white border-b border-r border-violet-100/90 rotate-45" />
            </motion.div>

            {/* Mascot Image floating - "Slide up and slide bigger" */}
            <motion.div 
              initial={{ opacity: 0, y: 150, scale: 0.7 }}
              animate={isInView ? { opacity: 1, y: 0, scale: 1 } : {}}
              transition={{ type: "spring", bounce: 0.3, duration: 1.2, delay: 0.3 }}
              className="relative z-10 w-[420px] lg:w-[580px] drop-shadow-2xl flex justify-center -mb-8"
            >
              <motion.div
                animate={{ y: [0, -15, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="w-full flex justify-center"
              >
                <img 
                  src="/assets/00_shared/ardy-future.png" 
                  alt="Future Ardar" 
                  className="w-full h-auto object-contain mix-blend-multiply" 
                  onError={(e) => { (e.target as HTMLImageElement).src = "/assets/00_shared/ardy-happy.png"; }}
                />
              </motion.div>
            </motion.div>

            {/* Podium Base */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.8, y: 50 }}
              animate={isInView ? { opacity: 1, scale: 1, y: 0 } : {}}
              transition={{ duration: 1, ease: "easeOut", delay: 0.6 }}
              className="absolute bottom-[20px] w-[460px] lg:w-[640px] flex flex-col items-center z-0"
            >
              {/* Top Step */}
              <div className="w-[65%] h-[40px] bg-gradient-to-b from-[#f2ecff] to-[#e6d8ff] rounded-[100%] shadow-[inset_0_-2px_10px_rgba(91,60,196,0.1),_0_10px_20px_rgba(91,60,196,0.15)] relative z-30" />
              {/* Middle Step */}
              <div className="w-[85%] h-[50px] bg-gradient-to-b from-[#ede2ff] to-[#dfceff] rounded-[100%] shadow-[inset_0_-2px_10px_rgba(91,60,196,0.1),_0_15px_30px_rgba(91,60,196,0.1)] -mt-[25px] relative z-20" />
              {/* Bottom Step */}
              <div className="w-full h-[60px] bg-gradient-to-b from-[#e8dbff] to-[#d4bfff] rounded-[100%] shadow-[inset_0_-2px_10px_rgba(91,60,196,0.1),_0_20px_40px_rgba(91,60,196,0.15)] -mt-[30px] relative z-10" />
              {/* Floor Shadow */}
              <div className="w-[110%] h-[20px] bg-[#5b3cc4]/10 blur-[15px] rounded-[100%] mt-[-10px] z-0" />
            </motion.div>
          </div>

          {/* ════ RIGHT COLUMN: Title & Dashboard ════ */}
          <div className="w-full lg:w-[50%] h-full flex flex-col justify-center relative z-20 pt-8 lg:pt-0">
            
            {/* Active Commitment Card (Moved right and up) */}
            <motion.div 
              initial={{ opacity: 0, x: 40, y: -20 }}
              animate={isInView ? { opacity: 1, x: 0, y: 0 } : {}}
              transition={{ ...SPRING, delay: 1.5 }}
              className="absolute top-[0px] -right-[40px] xl:-right-[80px] bg-white/90 backdrop-blur-md rounded-2xl p-3 shadow-[0_12px_40px_rgba(91,60,196,0.08)] border border-white max-w-[220px] z-20 hidden lg:block"
            >
              <div className="flex items-center space-x-2 mb-1.5">
                <Target className="w-3.5 h-3.5 text-[#5b3cc4]" />
                <span className="text-[10px] font-bold text-[#7c7590] uppercase tracking-wider">Active Commitment</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="font-extrabold text-[#1c0b49] text-sm">Finish Portfolio</span>
                <div className="w-2.5 h-2.5 bg-[#5b3cc4] rounded-full shadow-[0_0_8px_rgba(91,60,196,0.6)]" />
              </div>
              <div className="flex items-center space-x-3 mt-1.5 text-[#7c7590] text-xs font-semibold">
                <div className="flex items-center space-x-1"><Clock className="w-3 h-3" /><span>--:--:--</span></div>
                <div className="flex items-center space-x-1"><Flag className="w-3 h-3" /><span>P1</span></div>
              </div>
            </motion.div>

            {/* Main Title Section */}
            <div className="mb-4 lg:mb-6 text-center lg:text-left relative z-10 pl-0 lg:pl-6">
              <motion.div 
                initial={{ opacity: 0, y: 10 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.0 }}
                className="text-[11px] font-bold tracking-[0.25em] text-[#86868b] uppercase mb-2"
              >
                Future You
              </motion.div>
              <motion.h2 
                initial={{ opacity: 0, y: 15 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="font-display font-semibold text-[32px] md:text-[40px] xl:text-[46px] leading-[1.05] tracking-[-0.04em] text-[#1d1d1f]"
              >
                This is what<br className="hidden sm:block" />
                <span className="text-[#5b3cc4] relative inline-block">
                  consistency creates.
                  <svg className="absolute -bottom-2 left-0 w-full" viewBox="0 0 200 12" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M2 10C50 4 150 2 198 10" stroke="#5b3cc4" strokeWidth="3" strokeLinecap="round" />
                  </svg>
                </span>
              </motion.h2>
            </div>

            {/* Dashboard Glass Card */}
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 1.2 }}
              className="w-full bg-white/70 backdrop-blur-2xl border border-white/60 shadow-[0_20px_40px_-15px_rgba(0,0,0,0.08)] rounded-[28px] p-5 sm:p-6 ml-0 lg:ml-6"
            >
              {/* Header */}
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center space-x-2 text-[#5b3cc4] font-semibold text-sm">
                  <Play className="w-4 h-4 fill-current" />
                  <span>Your Journey So Far</span>
                </div>
                <div className="flex items-center space-x-2 text-[#7c7590] font-semibold text-sm">
                  <CalendarDays className="w-4 h-4" />
                  <span>6 Months Later</span>
                </div>
              </div>

              {/* Stats Row */}
              <div className="grid grid-cols-3 gap-2 sm:gap-3 mb-5">
                {/* Stat 1 */}
                <motion.div 
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.5, delay: 1.5 }}
                  className="bg-white border border-[#f5f5f7] rounded-[20px] p-3 flex flex-col items-center justify-center text-center shadow-[0_4px_20px_-4px_rgba(0,0,0,0.04)]"
                >
                  <div className="w-7 h-7 rounded-full bg-[#fbfbfd] text-[#5b3cc4] flex items-center justify-center mb-1.5 shadow-[inset_0_1px_3px_rgba(0,0,0,0.05)]">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                  </div>
                  <div className="font-display font-semibold tracking-tight text-[24px] sm:text-[28px] text-[#1d1d1f] mb-0.5 leading-none">
                    <span ref={tasksRef}>0</span>
                  </div>
                  <div className="text-[10px] sm:text-[11px] font-semibold text-[#1d1d1f] tracking-tight">Tasks Completed</div>
                  <div className="text-[9px] text-[#86868b] font-medium mt-0.5">You showed up.</div>
                </motion.div>

                {/* Stat 2 */}
                <motion.div 
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.5, delay: 1.6 }}
                  className="bg-white border border-[#f5f5f7] rounded-[20px] p-3 flex flex-col items-center justify-center text-center shadow-[0_4px_20px_-4px_rgba(0,0,0,0.04)]"
                >
                  <div className="w-7 h-7 rounded-full bg-[#fff5ea] text-orange-500 flex items-center justify-center mb-1.5 shadow-[inset_0_1px_3px_rgba(0,0,0,0.03)]">
                    <Flame className="w-3.5 h-3.5 fill-current" />
                  </div>
                  <div className="font-display font-semibold tracking-tight text-[24px] sm:text-[28px] text-[#1d1d1f] mb-0.5 leading-none">
                    <span ref={streakRef}>0</span>
                  </div>
                  <div className="text-[10px] sm:text-[11px] font-semibold text-[#1d1d1f] tracking-tight">Day Streak</div>
                  <div className="text-[9px] text-[#86868b] font-medium mt-0.5">You stayed consistent.</div>
                </motion.div>

                {/* Stat 3 */}
                <motion.div 
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.5, delay: 1.7 }}
                  className="bg-white border border-[#f5f5f7] rounded-[20px] p-3 flex flex-col items-center justify-center text-center shadow-[0_4px_20px_-4px_rgba(0,0,0,0.04)]"
                >
                  <div className="w-7 h-7 rounded-full bg-[#fbfbfd] text-[#5b3cc4] flex items-center justify-center mb-1.5 shadow-[inset_0_1px_3px_rgba(0,0,0,0.05)]">
                    <Target className="w-3.5 h-3.5" />
                  </div>
                  <div className="font-display font-semibold tracking-tight text-[24px] sm:text-[28px] text-[#1d1d1f] mb-0.5 leading-none">
                    <span ref={followRef}>0%</span>
                  </div>
                  <div className="text-[10px] sm:text-[11px] font-semibold text-[#1d1d1f] tracking-tight">Follow Through</div>
                  <div className="text-[9px] text-[#86868b] font-medium mt-0.5">You finish what you start.</div>
                </motion.div>
              </div>

              {/* Heatmap Chart Section */}
              <div className="relative w-full mt-2">
                <div className="flex items-center justify-between mb-3">
                  <div className="text-[11px] font-bold tracking-wider text-[#86868b] uppercase">Consistency Heatmap</div>
                  <div className="text-[9px] text-[#86868b] font-medium flex items-center space-x-1.5">
                    <span>Less</span>
                    <div className="flex gap-0.5">
                      <div className="w-2 h-2 rounded-[1.5px] bg-[#5b3cc4] opacity-10"></div>
                      <div className="w-2 h-2 rounded-[1.5px] bg-[#5b3cc4] opacity-40"></div>
                      <div className="w-2 h-2 rounded-[1.5px] bg-[#5b3cc4] opacity-70"></div>
                      <div className="w-2 h-2 rounded-[1.5px] bg-[#5b3cc4] opacity-100"></div>
                    </div>
                    <span>More</span>
                  </div>
                </div>
                
                <div className="w-full flex flex-col gap-1 sm:gap-1.5 overflow-x-auto hide-scrollbar pb-1">
                  {Array.from({ length: 7 }).map((_, rowIndex) => (
                    <div key={rowIndex} className="grid grid-cols-[repeat(28,minmax(0,1fr))] gap-1 sm:gap-1.5 w-full min-w-[450px]">
                      {Array.from({ length: 28 }).map((_, colIndex) => {
                        const progress = colIndex / 28;
                        const seed = Math.sin(rowIndex * 100 + colIndex * 10) * 10000;
                        const rand = seed - Math.floor(seed);
                        
                        const baseChance = 0.15 + (progress * 0.85);
                        let intensity = 0.04; 
                        if (rand < baseChance) {
                          intensity = 0.3 + (rand * 0.7 * (progress + 0.3));
                          if (intensity > 1) intensity = 1;
                        }
                        
                        return (
                          <motion.div
                            key={colIndex}
                            initial={{ opacity: 0, scale: 0.5 }}
                            animate={isInView ? { opacity: intensity, scale: 1 } : {}}
                            transition={{ 
                              type: "spring", 
                              bounce: 0.4, 
                              duration: 0.6, 
                              delay: 2.5 + (colIndex * 0.06) + (rand * 0.05) 
                            }}
                            className="aspect-square w-full rounded-[2px] sm:rounded-[3px] bg-[#5b3cc4]"
                            title={`Consistency level: ${Math.round(intensity * 100)}%`}
                          />
                        );
                      })}
                    </div>
                  ))}
                </div>
                {/* Month Labels */}
                <div className="flex justify-between text-[9px] font-semibold text-[#86868b] mt-1.5 px-1 opacity-70">
                  <span>Month 1</span>
                  <span>Month 2</span>
                  <span>Month 3</span>
                  <span>Month 4</span>
                  <span>Month 5</span>
                  <span>Month 6</span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>

        {/* ── Bottom Banner ── */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 1.7 }}
          className="w-full bg-white/70 backdrop-blur-2xl border border-white/60 shadow-[0_20px_40px_-15px_rgba(0,0,0,0.08)] rounded-[20px] p-4 lg:p-5 flex flex-col md:flex-row items-center justify-between gap-4 relative z-20 shrink-0 mt-4 mb-2"
        >
          {/* Left Text */}
          <div className="flex items-center space-x-3">
            <div className="w-12 h-12 bg-white rounded-xl shadow-sm border border-violet-50 flex items-center justify-center shrink-0">
              <Heart className="w-6 h-6 text-[#5b3cc4] fill-current" />
            </div>
            <div className="flex flex-col">
              <span className="text-[#1c0b49] font-semibold text-[13px] sm:text-sm leading-relaxed">
                Small improvements. Repeated consistently.
              </span>
              <span className="text-[#5b3cc4] font-extrabold text-[13px] sm:text-sm leading-relaxed mt-0.5">
                Create extraordinary results.
              </span>
            </div>
          </div>

          {/* Right Icons Grid */}
          <div className="flex items-center justify-end gap-2 sm:gap-3 overflow-x-auto w-full md:w-auto hide-scrollbar pb-1 md:pb-0 px-1">
            {[
              { icon: UserPlus, label: "More Confidence" },
              { icon: CheckCircle2, label: "Better Habits" },
              { icon: Smile, label: "Less Stress" },
              { icon: Sun, label: "More Freedom" },
              { icon: Trophy, label: "A Better Future" }
            ].map((item, i) => (
              <div key={i} className="bg-white border border-[#f5f5f7] rounded-[16px] p-3 flex flex-col items-center justify-center text-center shadow-[0_4px_12px_-4px_rgba(0,0,0,0.04)] min-w-[84px] sm:min-w-[96px] shrink-0">
                <div className="w-8 h-8 rounded-full bg-[#fbfbfd] text-[#5b3cc4] flex items-center justify-center mb-2 shadow-[inset_0_1px_3px_rgba(0,0,0,0.05)]">
                  <item.icon className="w-4 h-4" />
                </div>
                <span className="text-[10px] sm:text-[12px] font-display font-semibold tracking-tight text-[#1d1d1f] leading-[1.15] max-w-[85px]">
                  {item.label}
                </span>
              </div>
            ))}
          </div>
        </motion.div>

        {/* ── Continue CTA ── */}
        {onNextSection && (
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 2.0 }}
            className="flex justify-center pt-2 pb-6 z-30 shrink-0"
          >
            <button
              onClick={onNextSection}
              className="bg-[#5b3cc4] hover:bg-[#4d30ab] text-white text-sm font-bold px-8 py-3 rounded-full shadow-md flex items-center space-x-2 group cursor-pointer transition-all hover:scale-105"
            >
              <span>See Ardy’s Growth</span>
              <ChevronRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
            </button>
          </motion.div>
        )}

      </div>
    </div>
  );
}
