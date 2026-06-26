"use client";

import { useEffect, useState } from "react";
import { motion } from "motion/react";
import { Moon, Smile, RotateCcw, TrendingUp, Bell, X, Check, ArrowLeft, ArrowRight } from "lucide-react";

interface ArdyLearnsProps {
  onBack?: () => void;
  onNextSection?: () => void;
}

const SPRING = { type: "spring", stiffness: 160, damping: 24, mass: 0.9 } as const;
const SPRING_SLOW = { type: "spring", stiffness: 100, damping: 20, mass: 1.2 } as const;

export default function ArdyLearns({ onBack, onNextSection }: ArdyLearnsProps) {
  const [mounted, setMounted] = useState(false);
  const [scale, setScale] = useState(1);

  useEffect(() => {
    setMounted(true);
    
    // Scale the 1440x1024 canvas to fit the window perfectly
    const updateScale = () => {
      const scaleX = window.innerWidth / 1440;
      const scaleY = window.innerHeight / 1024;
      // Use 0.98 to give a tiny bit of breathing room so it doesn't touch edges
      setScale(Math.min(scaleX, scaleY, 1) * 0.98);
    };
    
    updateScale();
    window.addEventListener("resize", updateScale);
    return () => window.removeEventListener("resize", updateScale);
  }, []);

  useEffect(() => {
    let t = 0;
    const cooldown = 900;
    const onWheel = (e: WheelEvent) => {
      const now = Date.now();
      if (now - t < cooldown) return;
      t = now;
      if (e.deltaY < -40 && onBack) onBack();
      if (e.deltaY > 40 && onNextSection) onNextSection();
    };
    window.addEventListener("wheel", onWheel, { passive: true });
    return () => window.removeEventListener("wheel", onWheel);
  }, [onBack, onNextSection]);

  if (!mounted) return null;

  return (
    <div
      className="relative w-full h-screen max-h-screen overflow-hidden flex items-center justify-center select-none font-sans"
      style={{ background: "linear-gradient(180deg, #f7f6fc 0%, #eef0fa 100%)" }}
    >
      {/* Navigation Controls */}
      <div className="absolute top-4 left-4 z-50 flex gap-2">
        {onBack && (
           <button onClick={onBack} className="p-2 rounded-full bg-white/50 hover:bg-white/80 transition shadow-sm text-violet-600">
             <ArrowLeft className="w-4 h-4" />
           </button>
        )}
      </div>
      <div className="absolute bottom-4 right-4 z-50 flex gap-2">
        {onNextSection && (
           <button onClick={onNextSection} className="px-4 py-2 rounded-full bg-violet-600 hover:bg-violet-700 text-white font-semibold text-sm transition shadow-lg flex items-center gap-2">
             Continue <ArrowRight className="w-4 h-4" />
           </button>
        )}
      </div>

      {/* ─────────────────────────────────────────────────────────
          FIXED ASPECT RATIO CANVAS (1440x1024)
          Using absolute positioning for perfect placement.
      ───────────────────────────────────────────────────────── */}
      <div 
        className="relative shrink-0 bg-transparent"
        style={{ 
          width: 1440, 
          height: 1024, 
          transform: `scale(${scale})`, 
          transformOrigin: 'center' 
        }}
      >
        {/* Ambient Background Elements inside canvas */}
        <div className="absolute inset-0 z-0 pointer-events-none">
          <div className="absolute top-[0px] left-[140px] w-[500px] h-[500px] rounded-full bg-[#f3edff] blur-[100px] opacity-70" />
          <div className="absolute bottom-[0px] right-[140px] w-[500px] h-[500px] rounded-full bg-[#e8e4ff] blur-[120px] opacity-60" />
          
          <div className="absolute top-[200px] left-[200px] w-3 h-3 rotate-45 bg-[#d8b4fe] opacity-40 blur-[1px]" />
          <div className="absolute top-[150px] right-[300px] w-2 h-2 rotate-45 bg-[#a78bfa] opacity-30 blur-[1px]" />
          <div className="absolute bottom-[300px] left-[350px] w-2 h-2 rotate-45 bg-[#c084fc] opacity-40 blur-[1px]" />
          
          {/* Bottom cloud blobs */}
          <div className="absolute bottom-[-100px] left-[0px] right-[0px] h-[300px] bg-[#ffffff] opacity-40 rounded-[50%] blur-[40px]" />
          <div className="absolute bottom-[-150px] left-[-200px] w-[800px] h-[400px] bg-[#ffffff] opacity-60 rounded-[50%] blur-[30px]" />
          <div className="absolute bottom-[-150px] right-[-200px] w-[800px] h-[400px] bg-[#ffffff] opacity-60 rounded-[50%] blur-[30px]" />
        </div>

        {/* ── HEADER ── */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ ...SPRING, delay: 0.1 }}
          className="absolute z-10 w-full text-center"
          style={{ top: 40 }}
        >
          <h1 className="font-extrabold text-[56px] tracking-tight text-[#1a1140] leading-tight mb-2">
            Ardy learns how{" "}
            <span className="relative inline-block text-[#5b3cc4]">
              YOU
              <svg className="absolute -bottom-2 left-0 w-full h-3 text-[#5b3cc4]" viewBox="0 0 100 20" preserveAspectRatio="none">
                <path d="M0,15 Q50,0 100,15" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
              </svg>
            </span>{" "}
            work.
          </h1>
          <p className="text-[#645d7a] text-[18px] font-medium tracking-wide">
            Accountability becomes more effective when it adapts to your behavior.
          </p>
        </motion.div>

        {/* ── CENTER: PHONE MOCKUP (Massive Size) ── */}
        {/* Z-index is 20, so z-50 elements will cleanly overlap it */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ ...SPRING_SLOW, delay: 0.3 }}
          className="absolute"
          style={{ 
            width: 340, 
            height: 680, 
            left: 550, // 1440/2 = 720. 720 - 170 = 550
            top: 160,
            zIndex: 20
          }}
        >
          {/* Glow */}
          <div className="absolute inset-0 bg-[#ffffff] blur-[60px] rounded-full scale-[0.9] opacity-80" />
          
          <img src="/assets/00_shared/phone-mockup.png" alt="Phone Frame" className="absolute inset-0 w-full h-full object-fill z-10 drop-shadow-[0_20px_60px_rgba(91,60,196,0.25)]" />
          
          {/* Screen Content */}
          <div className="absolute bg-[#fdfcfd]" style={{ top: '20px', bottom: '20px', left: '18px', right: '18px', borderRadius: '34px', overflow: 'hidden', zIndex: 5 }}>
            
            {/* Status Bar */}
            <div className="flex justify-between items-center px-[24px] pt-[14px] pb-[4px] text-[11px] font-semibold text-[#1a1140]">
              <span>9:41</span>
              <div className="flex items-center gap-[5px]">
                <svg width="15" height="11" viewBox="0 0 14 10" fill="currentColor"><path d="M1 9V7h2v2H1zm3 0V5h2v4H4zm3 0V3h2v6H7zm3 0V1h2v8h-2z"/></svg>
                <svg width="15" height="11" viewBox="0 0 14 10" fill="currentColor"><path d="M7 1A7 7 0 00.14 3.7l6.86 8.2 6.86-8.2A7 7 0 007 1z"/></svg>
                <svg width="19" height="11" viewBox="0 0 18 10" fill="currentColor"><rect width="15" height="10" rx="3"/><path d="M16 3v4a1 1 0 001 1h.5a.5.5 0 00.5-.5v-5a.5.5 0 00-.5-.5H17a1 1 0 00-1 1z"/></svg>
              </div>
            </div>

            {/* Timeline Header */}
            <h2 className="text-center text-[#1a1140] font-bold text-[16px] mb-[16px] mt-[6px]">Learning Timeline</h2>

            {/* Timeline Body */}
            <div className="px-[16px] relative h-full flex flex-col gap-[16px]">
              {/* Vertical Line */}
              <div className="absolute left-[32px] top-[16px] bottom-[140px] w-[2px] bg-[#dfd7ff] z-0" />

              {/* Week 1 */}
              <div className="flex gap-[12px] relative z-10">
                <div className="w-[32px] h-[32px] rounded-full bg-white border-[3px] border-[#ede8ff] shadow-sm flex items-center justify-center shrink-0">
                  <div className="w-2.5 h-2.5 bg-[#5b3cc4] rounded-full" />
                </div>
                <div className="bg-[#f9f8fc] rounded-[14px] p-[10px] flex-1 border border-[#f0edfa] relative">
                  <p className="text-[#5b3cc4] font-bold text-[18px] mb-[2px]">Week 1</p>
                  <p className="text-[#645d7a] text-[10px] leading-tight">Learns:<br/>You ignore morning reminders.</p>
                  <div className="absolute right-[10px] top-[10px] text-[14px] leading-none">☀️</div>
                </div>
              </div>

              {/* Week 2 */}
              <div className="flex gap-[12px] relative z-10">
                <div className="w-[32px] h-[32px] rounded-full bg-[#f9f8fc] border-[2px] border-[#ede8ff] flex items-center justify-center shrink-0">
                  <div className="w-2 h-2 bg-[#dfd7ff] rounded-full" />
                </div>
                <div className="bg-[#f9f8fc] rounded-[14px] p-[10px] flex-1 border border-[#f0edfa] relative">
                  <p className="text-[#5b3cc4] font-bold text-[18px] mb-[2px]">Week 2</p>
                  <p className="text-[#645d7a] text-[10px] leading-tight">Learns:<br/>You complete most tasks after <span className="text-[#5b3cc4] font-bold">7 PM.</span></p>
                  <div className="absolute right-[10px] top-[10px] text-[#5b3cc4] text-[14px] leading-none">🌙</div>
                </div>
              </div>

              {/* Week 3 */}
              <div className="flex gap-[12px] relative z-10">
                <div className="w-[32px] h-[32px] rounded-full bg-[#f9f8fc] border-[2px] border-[#ede8ff] flex items-center justify-center shrink-0">
                  <div className="w-2 h-2 bg-[#dfd7ff] rounded-full" />
                </div>
                <div className="bg-[#f9f8fc] rounded-[14px] p-[10px] flex-1 border border-[#f0edfa] relative">
                  <p className="text-[#5b3cc4] font-bold text-[18px] mb-[2px]">Week 3</p>
                  <p className="text-[#645d7a] text-[10px] leading-tight">Learns:<br/>Friendly reminders work better than strict ones.</p>
                  <div className="absolute right-[10px] top-[10px] text-[#5b3cc4] text-[14px] leading-none">😊</div>
                </div>
              </div>

              {/* Week 4 */}
              <div className="flex gap-[12px] relative z-10">
                <div className="w-[32px] h-[32px] rounded-full bg-[#ede8ff] border-[2px] border-[#dfd7ff] flex items-center justify-center shrink-0 shadow-[0_0_12px_rgba(91,60,196,0.3)]">
                  <div className="w-3 h-3 bg-[#5b3cc4] rounded-full" />
                </div>
                <div className="bg-[#ede8ff] rounded-[14px] p-[10px] flex-1 border border-[#dfd7ff] relative">
                  <p className="text-[#5b3cc4] font-bold text-[18px] mb-[2px]">Week 4</p>
                  <p className="text-[#5b3cc4] text-[10px] leading-tight">Learns:<br/>Completion rate improves.</p>
                  <div className="absolute right-[10px] top-[10px] text-[#5b3cc4] text-[14px] leading-none">📈</div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* ── LEFT: ARDYS & BUBBLES ── */}
        <div className="absolute z-10" style={{ left: 60, top: 200, width: 400 }}>
          {/* Ardy 1 */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} transition={{ ...SPRING_SLOW, delay: 0.2 }}
            className="absolute" style={{ top: 0, left: 0 }}
          >
            <motion.img src="/assets/00_shared/ardy-happy.png" alt="Ardy" className="w-[110px] drop-shadow-xl" animate={{ y: [0, -6, 0] }} transition={{ repeat: Infinity, duration: 3, ease: "easeInOut" }} />
          </motion.div>
          <motion.div 
            initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} transition={{ ...SPRING_SLOW, delay: 0.25 }}
            className="absolute bg-white rounded-[24px] rounded-tl-[8px] p-[18px] shadow-[0_12px_40px_-12px_rgba(91,60,196,0.15)] border border-white/60"
            style={{ left: 130, top: 20, width: 260 }}
          >
            <p className="text-[#5b3cc4] text-[15px] font-bold mb-[4px]">Interesting.</p>
            <p className="text-[#3b3259] text-[15px] font-semibold leading-snug">I’m already learning a little about you.</p>
            <div className="absolute bottom-2 right-3 text-[#c4b5fd]">♥</div>
          </motion.div>

          {/* Dotted curve arrow (SVG) */}
          <svg className="absolute text-[#c4b5fd]" style={{ left: 130, top: 110, width: 140, height: 100, zIndex: 0 }} viewBox="0 0 140 100" fill="none">
            <path d="M10,0 Q140,50 80,100" stroke="currentColor" strokeWidth="2.5" strokeDasharray="6,6" fill="none" />
            <path d="M73,88 L80,100 L91,92" stroke="currentColor" strokeWidth="2.5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
          </svg>

          {/* Ardy 2 */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} transition={{ ...SPRING_SLOW, delay: 0.4 }}
            className="absolute" style={{ top: 240, left: 0 }}
          >
            <motion.img src="/assets/00_shared/ardy-thinking.png" alt="Ardy" className="w-[110px] drop-shadow-xl" animate={{ y: [0, 6, 0] }} transition={{ repeat: Infinity, duration: 3.5, ease: "easeInOut" }} />
          </motion.div>
          <motion.div 
            initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} transition={{ ...SPRING_SLOW, delay: 0.45 }}
            className="absolute bg-white rounded-[24px] rounded-bl-[8px] p-[18px] shadow-[0_12px_40px_-12px_rgba(91,60,196,0.15)] border border-white/60"
            style={{ left: 130, top: 250, width: 270 }}
          >
            <p className="text-[#3b3259] text-[15px] font-semibold leading-snug">The more we work together, the better I understand you.</p>
            <div className="absolute bottom-2 right-3 text-[#c4b5fd]">♥</div>
          </motion.div>
        </div>

        {/* ── RIGHT: CARDS ── */}
        <div className="absolute z-10 flex flex-col gap-[8px]" style={{ right: 60, top: 120, width: 280 }}>
          {[
            { icon: Moon,       top: "MOST PRODUCTIVE", bottom: "after 7 PM",        iconColor: "#5b3cc4", iconBg: "#ede8ff" },
            { icon: Smile,      top: "RESPONDS TO",     bottom: "friendly nudges",   iconColor: "#f59e0b", iconBg: "#fef3c7" },
            { icon: RotateCcw,  top: "USUALLY COMPLETES", bottom: "after 2nd reminder", iconColor: "#5b3cc4", iconBg: "#ede8ff" },
            { icon: TrendingUp, top: "FOLLOW-THROUGH",  bottom: "improving",         iconColor: "#10b981", iconBg: "#d1fae5" },
          ].map((card, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ ...SPRING_SLOW, delay: 0.4 + i * 0.1 }}
              className="bg-white rounded-[20px] p-[18px] flex items-center gap-[20px] shadow-[0_8px_24px_-10px_rgba(91,60,196,0.12)] border border-white/60 w-full"
            >
              <div className="w-[54px] h-[54px] rounded-full flex items-center justify-center shrink-0" style={{ background: card.iconBg }}>
                <card.icon className="w-[28px] h-[28px]" style={{ color: card.iconColor }} />
              </div>
              <div>
                <p className="text-[12px] font-bold text-[#8a81a4] mb-[4px] tracking-wider uppercase">{card.top}</p>
                <p className="text-[18px] font-bold text-[#1a1140]">{card.bottom}</p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* ── RIGHT: ARDY 3 ── */}
        <motion.div 
          initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} transition={{ ...SPRING_SLOW, delay: 0.8 }}
          className="absolute z-30" style={{ right: 40, top: 520, width: 380 }}
        >
          <div className="absolute bg-white rounded-[24px] rounded-br-[8px] p-[14px] shadow-[0_12px_40px_-12px_rgba(91,60,196,0.15)] border border-white/60" style={{ right: 120, top: 20, width: 240 }}>
            <p className="text-[#3b3259] text-[14px] leading-snug">
              I’m not learning from everyone.<br/>
              <span className="font-bold">I’m learning from you.</span>
            </p>
            <div className="absolute bottom-2 right-3 text-[#c4b5fd]">♥</div>
          </div>
          
          {/* Ardy with Glow Ring */}
          <div className="absolute right-[0] w-[110px] h-[110px]" style={{ top: 20 }}>
            <div className="absolute inset-0 bg-[#5b3cc4] blur-[24px] rounded-full opacity-25 scale-125" />
            <motion.img src="/assets/00_shared/ardy-excited.png" alt="Ardy" className="absolute inset-0 w-full drop-shadow-xl" animate={{ y: [0, -6, 0] }} transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }} />
          </div>
        </motion.div>

        {/* ── BOTTOM: WITHOUT vs WITH CARDS (Z-50 TO OVERLAP PHONE) ── */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ ...SPRING_SLOW, delay: 0.6 }}
          className="absolute w-full"
          style={{ top: 640, height: 160, zIndex: 50 }}
        >
          {/* WITHOUT LEARNING */}
          <div className="absolute bg-white rounded-[32px] p-[28px] shadow-[0_15px_40px_-15px_rgba(91,60,196,0.1)] border border-white/80 flex flex-col items-center justify-center" style={{ left: 230, width: 420, height: 140 }}>
            <p className="absolute top-[20px] text-[13px] font-bold tracking-widest text-[#8a81a4] uppercase">WITHOUT LEARNING</p>
            
            <div className="w-full flex gap-[12px] mt-[24px]">
              <div className="bg-[#f6f5f8] rounded-[16px] py-[12px] px-[16px] flex-1 flex items-center justify-center gap-[8px]">
                <Bell className="w-[18px] h-[18px] text-[#645d7a]" />
                <span className="text-[#645d7a] font-semibold text-[14px]">Reminder at 9:00 AM</span>
              </div>
              <div className="bg-[#f6f5f8] rounded-[16px] py-[12px] px-[16px] flex-1 flex items-center justify-center gap-[8px]">
                <X className="w-[18px] h-[18px] text-[#645d7a]" />
                <span className="text-[#645d7a] font-semibold text-[14px]">Ignored</span>
              </div>
            </div>
            
            <img src="/assets/00_shared/ardy-sad.png" alt="Sad Ardy" className="absolute -bottom-[20px] w-[80px] grayscale opacity-80" />
          </div>

          {/* WITH LEARNING */}
          <div className="absolute bg-white rounded-[32px] p-[28px] shadow-[0_15px_50px_-10px_rgba(91,60,196,0.2)] border border-[#f0edfa] flex flex-col items-center justify-center" style={{ right: 230, width: 420, height: 140 }}>
            <p className="absolute top-[20px] text-[13px] font-bold tracking-widest text-[#5b3cc4] uppercase">WITH LEARNING</p>
            
            <div className="w-full flex gap-[12px] mt-[24px]">
              <div className="bg-[#ede8ff] rounded-[16px] py-[12px] px-[16px] flex-1 flex items-center justify-center gap-[8px]">
                <Bell className="w-[18px] h-[18px] text-[#5b3cc4]" />
                <span className="text-[#5b3cc4] font-semibold text-[14px]">Reminder at 7:15 PM</span>
              </div>
              <div className="bg-[#ede8ff] rounded-[16px] py-[12px] px-[16px] flex-1 flex items-center justify-center gap-[8px]">
                <Check className="w-[18px] h-[18px] text-[#5b3cc4]" strokeWidth={3} />
                <span className="text-[#5b3cc4] font-semibold text-[14px]">Completed</span>
              </div>
            </div>
            
            <motion.img src="/assets/00_shared/ardy-happy.png" alt="Happy Ardy" className="absolute -bottom-[30px] w-[90px]" animate={{ scale: [1, 1.05, 1] }} transition={{ repeat: Infinity, duration: 2.5 }} />
          </div>

          {/* VS Badge (Centered over the phone) */}
          <div className="absolute bg-[#f8f7fb] rounded-full border-[5px] border-white shadow-lg flex items-center justify-center text-[#5b3cc4] font-black text-[20px]" style={{ left: 720, top: 70, transform: 'translate(-50%, -50%)', width: 60, height: 60, zIndex: 60 }}>
            VS
          </div>
        </motion.div>

        {/* ── FOOTER: TAGLINE (Z-50 TO OVERLAP PHONE) ── */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ ...SPRING_SLOW, delay: 0.9 }}
          className="absolute w-full flex items-center justify-center"
          style={{ top: 860, zIndex: 50 }}
        >
          <div className="text-right relative">
             <p className="text-[#645d7a] text-[15px] font-medium mb-[4px]">The goal isn’t more reminders.</p>
             <p className="text-[#5b3cc4] font-black text-[22px] leading-[1.2]">
               It's the <span className="relative">right<svg className="absolute -bottom-[4px] left-0 w-full h-[4px] text-[#5b3cc4]" viewBox="0 0 100 20" preserveAspectRatio="none"><path d="M0,10 Q50,5 100,10" fill="none" stroke="currentColor" strokeWidth="6" strokeLinecap="round" /></svg></span> reminder, <br />
               at the right time, <br />
               for the <span className="relative">right<svg className="absolute -bottom-[4px] left-0 w-full h-[4px] text-[#5b3cc4]" viewBox="0 0 100 20" preserveAspectRatio="none"><path d="M0,10 Q50,5 100,10 M0,18 Q50,13 100,18" fill="none" stroke="currentColor" strokeWidth="6" strokeLinecap="round" /></svg></span> person. <span className="text-[#c4b5fd]">♥</span>
             </p>
          </div>
          
          {/* Tagline Ardy */}
          <div className="flex items-center gap-[16px] ml-[40px] relative -top-[5px]">
             <motion.img src="/assets/00_shared/ardy-happy.png" alt="Ardy" className="w-[90px] drop-shadow-lg" animate={{ y: [0, -5, 0] }} transition={{ repeat: Infinity, duration: 3.2 }} />
             <div className="bg-white rounded-[24px] rounded-bl-[8px] p-[16px] shadow-[0_12px_30px_-10px_rgba(91,60,196,0.15)] border border-white/60 relative w-[220px]">
                <p className="text-[#3b3259] text-[15px] font-semibold leading-snug">And the better I understand you...</p>
                <p className="text-[#5b3cc4] text-[15px] font-bold mt-[4px]">the stronger I become.</p>
                <div className="absolute bottom-2 right-3 text-[#c4b5fd]">♥</div>
             </div>
          </div>
        </motion.div>

      </div>
    </div>
  );
}
