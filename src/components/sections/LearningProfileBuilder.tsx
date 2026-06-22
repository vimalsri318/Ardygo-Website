"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ArrowLeft, Clock, Flag, Check, Sparkles, ChevronRight, Heart } from "lucide-react";

interface LearningProfileBuilderProps {
  onBack: () => void;
  onNextSection?: () => void;
}

const SPRING = { type: "spring", stiffness: 180, damping: 25, mass: 0.9 } as const;
const SPRING_SLOW = { type: "spring", stiffness: 120, damping: 20, mass: 1 } as const;

// Types for questionnaire state
type Frequency = "rarely" | "sometimes" | "often" | "everyday";
type TimeOfDay = "morning" | "afternoon" | "night";
type Reaction = "forget" | "delay" | "avoid" | "guilty";
type ReminderStyle = "friendly" | "direct" | "funny" | "strict";

export default function LearningProfileBuilder({ onBack, onNextSection }: LearningProfileBuilderProps) {
  // Questionnaire states
  const [frequency, setFrequency] = useState<Frequency>("often");
  const [timeOfDay, setTimeOfDay] = useState<TimeOfDay>("night");
  const [reaction, setReaction] = useState<Reaction>("delay");
  const [reminderStyle, setReminderStyle] = useState<ReminderStyle>("friendly");

  // Dynamic radar coordinates based on states
  // Center is (100, 100). Max radius is 60.
  const getRadarPoints = () => {
    // Top point (Frequency) - mapped to Y (higher value = closer to center (100), lower Y = outer edge (40))
    const freqMap = { rarely: 85, sometimes: 70, often: 55, everyday: 40 };
    const pTop = [100, freqMap[frequency]];

    // Right point (TimeOfDay) - mapped to X (higher value = outer edge (160))
    const timeMap = { morning: 115, afternoon: 135, night: 160 };
    const pRight = [timeMap[timeOfDay], 100];

    // Bottom point (Reaction) - mapped to Y (higher value = outer edge (160))
    const reactMap = { forget: 115, delay: 130, avoid: 145, guilty: 160 };
    const pBottom = [100, reactMap[reaction]];

    // Left point (ReminderStyle) - mapped to X (lower value = outer edge (40))
    const styleMap = { friendly: 40, direct: 55, funny: 70, strict: 85 };
    const pLeft = [styleMap[reminderStyle], 100];

    return `${pTop[0]},${pTop[1]} ${pRight[0]},${pRight[1]} ${pBottom[0]},${pBottom[1]} ${pLeft[0]},${pLeft[1]}`;
  };

  // Text details derived from selections
  const getProfileChecklists = () => {
    const freqLabels = {
      rarely: "Rarely ignores reminders",
      sometimes: "Occasionally ignores reminders",
      often: "Frequently ignores reminders",
      everyday: "Constantly ignores reminders",
    };
    const timeLabels = {
      morning: "Most productive in the morning",
      afternoon: "Most productive in the afternoon",
      night: "Most productive at night",
    };
    const reactLabels = {
      forget: "Tends to forget tasks",
      delay: "Tends to delay tasks",
      avoid: "Tends to avoid tasks",
      guilty: "Feels guilty after ignoring",
    };
    const styleLabels = {
      friendly: "Responds to friendly nudges",
      direct: "Responds to direct alerts",
      funny: "Responds to humorous notes",
      strict: "Responds to strict follow-ups",
    };

    return [
      freqLabels[frequency],
      timeLabels[timeOfDay],
      reactLabels[reaction],
      styleLabels[reminderStyle],
    ];
  };

  return (
    <div className="w-full flex-1 flex flex-col justify-start relative overflow-y-auto px-4 md:px-8 lg:px-12 py-4 z-20 min-h-screen bg-[#f7f4ff]">
      
      {/* ── Navbar Header ──────────────────────────────────────────────────── */}
      <header className="w-full max-w-[1240px] mx-auto flex items-center justify-between py-4 border-b border-violet-100/50 mb-8 z-30">
        <div className="flex items-center space-x-2 cursor-pointer">
          <img src="/ardy/logo_icon.png" alt="Ardar Logo" className="w-6.5 h-6.5 object-contain" onError={(e) => {
            (e.target as HTMLImageElement).src = "/ardy/Ardy_section2_step1.png";
          }} />
          <span className="font-display font-extrabold text-[21px] text-[#1c0b49] tracking-tight">Ardar</span>
        </div>

        <nav className="hidden md:flex items-center space-x-8 text-sm font-semibold text-[#1c0b49]/70">
          <span className="hover:text-[#5b3cc4] cursor-pointer transition-colors">How It Works</span>
          <span className="hover:text-[#5b3cc4] cursor-pointer transition-colors">Features</span>
          <span className="hover:text-[#5b3cc4] cursor-pointer transition-colors">Ardy's Growth</span>
          <span className="hover:text-[#5b3cc4] cursor-pointer transition-colors">Vision</span>
          <span className="hover:text-[#5b3cc4] cursor-pointer transition-colors">Roadmap</span>
        </nav>

        <button className="bg-[#5b3cc4] hover:bg-[#4d30ab] text-white text-xs font-bold px-5 py-2.5 rounded-full flex items-center space-x-1.5 shadow-sm transition-all hover:scale-103 group cursor-pointer">
          <span>Join Early Access</span>
          <ChevronRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
        </button>
      </header>

      {/* ── Toolbar Back Arrow ────────────────────────────────────────────── */}
      <div className="w-full max-w-[1240px] mx-auto flex items-center py-1 mb-2 z-30">
        <button
          onClick={onBack}
          className="flex items-center space-x-2 text-sm font-semibold text-[#1c0b49]/80 hover:text-[#5b3cc4] transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Comparison</span>
        </button>
      </div>

      {/* ── Main Layout Body ──────────────────────────────────────────────── */}
      <div className="w-full max-w-[1240px] mx-auto flex-1 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 mt-4 relative pb-16">
        
        {/* Left Column: Heading, Subheading & Mascot */}
        <div className="lg:col-span-4 flex flex-col justify-start space-y-8">
          <div className="space-y-4">
            <motion.h1
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={SPRING}
              className="font-display font-black text-[38px] sm:text-[46px] leading-[1.1] tracking-[-0.03em] text-[#1c0b49] whitespace-pre-line"
            >
              Everyone procrastinates.{"\n"}
              <span className="text-[#5b3cc4] font-extrabold relative">What does yours{"\n"}look like?</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ ...SPRING, delay: 0.1 }}
              className="text-sm sm:text-base font-semibold text-[#1c0b49]/65 leading-relaxed"
            >
              The better I understand you,{"\n"}
              the better I can <span className="text-[#5b3cc4] font-bold">keep you accountable.</span>
            </motion.p>
          </div>

          {/* Left Mascot + Speach bubble & card */}
          <div className="flex flex-col space-y-4 relative">
            <div className="flex items-end space-x-3">
              {/* Mascot */}
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={SPRING}
                className="relative select-none"
              >
                <img
                  src="/ardy/Ardy_section2_step1.png"
                  alt="Ardar Mascot"
                  className="w-32 h-auto object-contain mix-blend-multiply"
                />
              </motion.div>

              {/* Heart speech bubble */}
              <motion.div
                initial={{ opacity: 0, scale: 0.8, x: -10 }}
                animate={{ opacity: 1, scale: 1, x: 0 }}
                transition={{ ...SPRING, delay: 0.2 }}
                className="bg-white border border-violet-100 rounded-[20px] rounded-bl-xs p-3 shadow-xs flex items-center justify-center mb-6"
              >
                <Heart className="w-5 h-5 text-[#5b3cc4] fill-[#5b3cc4]" />
              </motion.div>
            </div>

            {/* Warning Note card */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ ...SPRING, delay: 0.15 }}
              className="bg-white/80 border border-violet-100/80 rounded-[22px] p-5 shadow-xs relative overflow-hidden"
            >
              <h4 className="text-xs font-bold text-[#5b3cc4] uppercase tracking-wider mb-1">You're not alone.</h4>
              <p className="text-xs sm:text-[13px] font-semibold text-gray-500 leading-relaxed max-w-[280px]">
                Most people don't fail because they forgot. They fail because nothing follows the reminder.
              </p>
              
              {/* Tiny mascot head background watermark */}
              <div className="absolute right-3 bottom-3 opacity-30 select-none pointer-events-none">
                <img src="/ardy/logo_icon.png" alt="" className="w-5 h-5 object-contain" onError={(e) => {
                  (e.target as HTMLImageElement).src = "/ardy/Ardy_section2_step1.png";
                }} />
              </div>
            </motion.div>
          </div>
        </div>

        {/* Right Column: Questionnaire Cards & Bottom Created Profile */}
        <div className="lg:col-span-8 flex flex-col space-y-6 relative">
          
          {/* Active Commitment Card Widget (Aligned to Top-Right) */}
          <div className="flex justify-end w-full absolute top-[-60px] lg:top-[-75px] right-0 select-none pointer-events-none z-30">
            <motion.div
              initial={{ opacity: 0, y: -10, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={SPRING}
              className="bg-white/90 backdrop-blur-md rounded-[20px] border border-violet-100/60 p-4 shadow-sm flex items-center justify-between space-x-6 relative max-w-[230px]"
            >
              {/* Pushpin indicator */}
              <div className="absolute top-[-8px] left-[-8px] text-violet-400">📌</div>
              
              <div className="flex flex-col text-left">
                <span className="text-[9px] font-bold text-[#5b3cc4] uppercase tracking-widest flex items-center space-x-1">
                  <span className="inline-block w-1.5 h-1.5 rounded-full bg-[#5b3cc4]" />
                  <span>Active Commitment</span>
                </span>
                <span className="text-xs font-bold text-[#1c0b49] tracking-tight mt-1">Finish Portfolio</span>
                <div className="flex items-center space-x-3 text-[10px] text-gray-400 font-semibold mt-1">
                  <span className="flex items-center space-x-1">
                    <Clock className="w-3 h-3 text-gray-300" />
                    <span>--:--</span>
                  </span>
                  <span className="flex items-center space-x-1">
                    <Flag className="w-3 h-3 text-gray-300" />
                    <span>P1</span>
                  </span>
                </div>
              </div>
              <div className="w-2.5 h-2.5 rounded-full bg-violet-400/35 border border-violet-400 animate-pulse" />
            </motion.div>
          </div>

          {/* Cards Connected horizontal line (Desktop Only) */}
          <div className="absolute left-[8%] right-[8%] top-[18px] h-0.5 border-t-2 border-dashed border-violet-200/60 z-0 hidden lg:block" />

          {/* Cards Connected Checkmarks (Desktop Only) */}
          <div className="w-full flex justify-between px-[10%] relative z-10 hidden lg:flex select-none">
            {[1, 2, 3, 4].map((step) => (
              <motion.div
                key={step}
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ ...SPRING, delay: step * 0.1 }}
                className="w-6 h-6 rounded-full bg-[#5b3cc4] border-2 border-white flex items-center justify-center shadow-xs text-white"
              >
                <Check className="w-3.5 h-3.5 stroke-[3]" />
              </motion.div>
            ))}
          </div>

          {/* 4 Questionnaire Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 w-full relative z-10">
            
            {/* Card 1 */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ ...SPRING_SLOW, delay: 0.1 }}
              className="bg-white rounded-[24px] border border-violet-100/70 p-5 shadow-[0_10px_30px_rgba(91,60,196,0.03)] flex flex-col justify-between min-h-[220px]"
            >
              <div className="space-y-3">
                <span className="inline-flex w-7 h-7 rounded-full bg-violet-50 text-[#5b3cc4] font-bold text-xs items-center justify-center select-none">1</span>
                <h3 className="text-[13px] font-bold text-[#1c0b49] leading-snug">How often do you ignore reminders?</h3>
              </div>
              <div className="flex flex-col space-y-1.5 mt-4">
                {(["rarely", "sometimes", "often", "everyday"] as const).map((opt) => (
                  <button
                    key={opt}
                    onClick={() => setFrequency(opt)}
                    className={`flex items-center space-x-2 px-3 py-1.5 rounded-xl border text-xs font-semibold tracking-wide text-left cursor-pointer transition-all ${
                      frequency === opt
                        ? "bg-[#efe8ff] border-[#b599ff] text-[#5b3cc4]"
                        : "bg-transparent border-transparent hover:bg-violet-50/50 text-[#1c0b49]/70"
                    }`}
                  >
                    <span className={`w-3.5 h-3.5 rounded-full border flex items-center justify-center shrink-0 ${
                      frequency === opt ? "border-[#5b3cc4] bg-[#5b3cc4]" : "border-gray-300 bg-white"
                    }`}>
                      {frequency === opt && <span className="w-1.5 h-1.5 rounded-full bg-white" />}
                    </span>
                    <span className="capitalize">{opt === "everyday" ? "Every Day" : opt}</span>
                  </button>
                ))}
              </div>
            </motion.div>

            {/* Card 2 */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ ...SPRING_SLOW, delay: 0.18 }}
              className="bg-white rounded-[24px] border border-violet-100/70 p-5 shadow-[0_10px_30px_rgba(91,60,196,0.03)] flex flex-col justify-between min-h-[220px]"
            >
              <div className="space-y-3">
                <span className="inline-flex w-7 h-7 rounded-full bg-violet-50 text-[#5b3cc4] font-bold text-xs items-center justify-center select-none">2</span>
                <h3 className="text-[13px] font-bold text-[#1c0b49] leading-snug">When do you procrastinate most?</h3>
              </div>
              <div className="flex flex-col space-y-1.5 mt-4">
                {(["morning", "afternoon", "night"] as const).map((opt) => (
                  <button
                    key={opt}
                    onClick={() => setTimeOfDay(opt)}
                    className={`flex items-center space-x-2 px-3 py-1.5 rounded-xl border text-xs font-semibold tracking-wide text-left cursor-pointer transition-all ${
                      timeOfDay === opt
                        ? "bg-[#efe8ff] border-[#b599ff] text-[#5b3cc4]"
                        : "bg-transparent border-transparent hover:bg-violet-50/50 text-[#1c0b49]/70"
                    }`}
                  >
                    <span className={`w-3.5 h-3.5 rounded-full border flex items-center justify-center shrink-0 ${
                      timeOfDay === opt ? "border-[#5b3cc4] bg-[#5b3cc4]" : "border-gray-300 bg-white"
                    }`}>
                      {timeOfDay === opt && <span className="w-1.5 h-1.5 rounded-full bg-white" />}
                    </span>
                    <span className="capitalize">{opt}</span>
                  </button>
                ))}
              </div>
            </motion.div>

            {/* Card 3 */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ ...SPRING_SLOW, delay: 0.26 }}
              className="bg-white rounded-[24px] border border-violet-100/70 p-5 shadow-[0_10px_30px_rgba(91,60,196,0.03)] flex flex-col justify-between min-h-[220px]"
            >
              <div className="space-y-3">
                <span className="inline-flex w-7 h-7 rounded-full bg-violet-50 text-[#5b3cc4] font-bold text-xs items-center justify-center select-none">3</span>
                <h3 className="text-[13px] font-bold text-[#1c0b49] leading-snug">What usually happens after you ignore?</h3>
              </div>
              <div className="flex flex-col space-y-1.5 mt-4">
                {(["forget", "delay", "avoid", "guilty"] as const).map((opt) => (
                  <button
                    key={opt}
                    onClick={() => setReaction(opt)}
                    className={`flex items-center space-x-2 px-3 py-1.5 rounded-xl border text-xs font-semibold tracking-wide text-left cursor-pointer transition-all ${
                      reaction === opt
                        ? "bg-[#efe8ff] border-[#b599ff] text-[#5b3cc4]"
                        : "bg-transparent border-transparent hover:bg-violet-50/50 text-[#1c0b49]/70"
                    }`}
                  >
                    <span className={`w-3.5 h-3.5 rounded-full border flex items-center justify-center shrink-0 ${
                      reaction === opt ? "border-[#5b3cc4] bg-[#5b3cc4]" : "border-gray-300 bg-white"
                    }`}>
                      {reaction === opt && <span className="w-1.5 h-1.5 rounded-full bg-white" />}
                    </span>
                    <span>
                      {opt === "forget" && "I forget it"}
                      {opt === "delay" && "I delay it"}
                      {opt === "avoid" && "I avoid it"}
                      {opt === "guilty" && "I feel guilty"}
                    </span>
                  </button>
                ))}
              </div>
            </motion.div>

            {/* Card 4 */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ ...SPRING_SLOW, delay: 0.34 }}
              className="bg-white rounded-[24px] border border-violet-100/70 p-5 shadow-[0_10px_30px_rgba(91,60,196,0.03)] flex flex-col justify-between min-h-[220px]"
            >
              <div className="space-y-3">
                <span className="inline-flex w-7 h-7 rounded-full bg-violet-50 text-[#5b3cc4] font-bold text-xs items-center justify-center select-none">4</span>
                <h3 className="text-[13px] font-bold text-[#1c0b49] leading-snug">Which reminder style works best?</h3>
              </div>
              <div className="flex flex-col space-y-1.5 mt-4">
                {(["friendly", "direct", "funny", "strict"] as const).map((opt) => (
                  <button
                    key={opt}
                    onClick={() => setReminderStyle(opt)}
                    className={`flex items-center space-x-2 px-3 py-1.5 rounded-xl border text-xs font-semibold tracking-wide text-left cursor-pointer transition-all ${
                      reminderStyle === opt
                        ? "bg-[#efe8ff] border-[#b599ff] text-[#5b3cc4]"
                        : "bg-transparent border-transparent hover:bg-violet-50/50 text-[#1c0b49]/70"
                    }`}
                  >
                    <span className={`w-3.5 h-3.5 rounded-full border flex items-center justify-center shrink-0 ${
                      reminderStyle === opt ? "border-[#5b3cc4] bg-[#5b3cc4]" : "border-gray-300 bg-white"
                    }`}>
                      {reminderStyle === opt && <span className="w-1.5 h-1.5 rounded-full bg-white" />}
                    </span>
                    <span className="capitalize">{opt}</span>
                  </button>
                ))}
              </div>
            </motion.div>

          </div>

          {/* ════ BOTTOM CONTAINER: Learning Profile Created ════════════════ */}
          <motion.div
            initial={{ opacity: 0, y: 35 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ ...SPRING_SLOW, delay: 0.45 }}
            className="w-full bg-[#fdfcff]/90 backdrop-blur-md rounded-[28px] border border-violet-100 p-6 md:p-8 shadow-[0_16px_40px_rgba(91,60,196,0.04)] flex flex-col lg:flex-row items-center justify-between gap-8"
          >
            {/* Left: Habits Radar Chart */}
            <div className="w-[180px] h-[180px] shrink-0 relative flex items-center justify-center bg-violet-50/30 rounded-2xl border border-violet-50">
              
              <svg className="w-full h-full overflow-visible" viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg">
                {/* Background grids */}
                {/* Outer Diamond */}
                <path d="M 100 20 L 180 100 L 100 180 L 20 100 Z" stroke="#e9e4f5" strokeWidth="1" />
                {/* Middle Diamond */}
                <path d="M 100 45 L 155 100 L 100 155 L 45 100 Z" stroke="#e9e4f5" strokeWidth="1" />
                {/* Inner Diamond */}
                <path d="M 100 70 L 130 100 L 100 130 L 70 100 Z" stroke="#e9e4f5" strokeWidth="1" />
                
                {/* Intersecting grid lines */}
                <line x1="100" y1="20" x2="100" y2="180" stroke="#e9e4f5" strokeWidth="1" />
                <line x1="20" y1="100" x2="180" y2="100" stroke="#e9e4f5" strokeWidth="1" />
                
                {/* Radar Grid Center indicator */}
                <circle cx="100" cy="100" r="3" fill="#cbc2e7" />

                {/* Habit Labels (Top, Right, Bottom, Left) */}
                <circle cx="100" cy="20" r="2.5" fill="#c4bcdc" />
                <circle cx="180" cy="100" r="2.5" fill="#c4bcdc" />
                <circle cx="100" cy="180" r="2.5" fill="#c4bcdc" />
                <circle cx="20" cy="100" r="2.5" fill="#c4bcdc" />

                {/* Selected shape polygon (Warping shape) */}
                <motion.polygon
                  animate={{ points: getRadarPoints() }}
                  transition={{ type: "spring", stiffness: 150, damping: 18 }}
                  fill="rgba(91, 60, 196, 0.15)"
                  stroke="#5b3cc4"
                  strokeWidth="2.5"
                  strokeLinejoin="round"
                />

                {/* Radar nodes */}
                {/* We dynamically place dots on the nodes to make it look highly graphical */}
                {(() => {
                  const pts = getRadarPoints().split(" ");
                  return pts.map((pt, idx) => {
                    const [x, y] = pt.split(",").map(Number);
                    return (
                      <motion.circle
                        key={idx}
                        animate={{ cx: x, cy: y }}
                        transition={{ type: "spring", stiffness: 150, damping: 18 }}
                        r="4"
                        fill="#5b3cc4"
                        stroke="white"
                        strokeWidth="1.5"
                        className="shadow-sm"
                      />
                    );
                  });
                })()}
              </svg>
            </div>

            {/* Center: Profile Bullet Details */}
            <div className="flex-1 flex flex-col space-y-4 self-start text-left lg:pl-4">
              <span className="text-[15px] font-extrabold text-[#5b3cc4] tracking-tight uppercase">Learning Profile Created</span>
              
              <div className="flex flex-col space-y-2.5">
                {getProfileChecklists().map((checklistText, idx) => (
                  <motion.div
                    key={checklistText}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ ...SPRING, delay: idx * 0.05 }}
                    className="flex items-center space-x-2 text-xs md:text-[13px] font-bold text-[#1c0b49]"
                  >
                    <div className="bg-[#efe8ff] text-[#5b3cc4] rounded-full p-0.5 w-4.5 h-4.5 flex items-center justify-center shrink-0 border border-violet-100">
                      <Check className="w-3 h-3 stroke-[3]" />
                    </div>
                    <span>{checklistText}</span>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Right: Mascot waving & Speech bubble */}
            <div className="flex flex-col items-center justify-center shrink-0 relative lg:pl-6 border-t lg:border-t-0 lg:border-l border-violet-100/50 pt-6 lg:pt-0">
              
              {/* Mascot mini speech bubble */}
              <motion.div
                key={reminderStyle} // Rescale bubble when selected changes
                initial={{ opacity: 0, scale: 0.9, y: 8 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                className="bg-white border border-violet-100/90 rounded-[20px] px-5 py-3 shadow-[0_6px_20px_rgba(80,54,155,0.03)] text-left relative z-10 max-w-[200px] mb-3 self-start lg:self-center"
              >
                <span className="text-xs font-bold text-gray-500 leading-snug">
                  <span className="text-[#5b3cc4] font-extrabold">Interesting.</span>
                  {"\n"}I'm already learning a little about you.
                </span>
                {/* Arrow */}
                <div className="absolute bottom-[-6px] left-8 lg:left-1/2 lg:-translate-x-1/2 w-3 h-3 bg-white border-r border-b border-violet-100/90 rotate-45" />
              </motion.div>

              {/* Waving Mascot Image */}
              <div className="flex items-center space-x-2 relative select-none">
                <motion.img
                  animate={{ y: [0, -3, 0] }}
                  transition={{ repeat: Infinity, duration: 2.2, ease: "easeInOut" }}
                  src="/ardy/Ardy_copy.png"
                  alt="Ardy Mascot"
                  className="w-24 h-auto object-contain mix-blend-multiply drop-shadow-sm"
                  onError={(e) => {
                    (e.target as HTMLImageElement).src = "/ardy/Ardy_section2_step1.png";
                  }}
                />
                
                {/* Custom subtitle block right next to it */}
                <div className="flex flex-col text-left max-w-[170px]">
                  <p className="text-[11px] font-semibold text-[#80769d] leading-relaxed">
                    This is why every <span className="text-[#5b3cc4] font-bold">Ardar</span> experience becomes <span className="text-[#5b3cc4] font-extrabold relative">personal. <span className="inline-block text-violet-500">💜</span></span>
                  </p>
                </div>
              </div>

            </div>

          </motion.div>

          {/* ── See How Ardy Adapts CTA ── */}
          {onNextSection && (
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ ...SPRING, delay: 0.6 }}
              className="flex justify-center pt-2 pb-6"
            >
              <button
                onClick={onNextSection}
                className="bg-[#5b3cc4] hover:bg-[#4d30ab] text-white text-sm font-bold px-8 py-3 rounded-full shadow-md flex items-center space-x-2 group cursor-pointer transition-all hover:scale-105"
              >
                <Sparkles className="w-4 h-4" />
                <span>See How Ardy Adapts to You</span>
                <ChevronRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
              </button>
            </motion.div>
          )}

        </div>

      </div>

    </div>
  );
}
