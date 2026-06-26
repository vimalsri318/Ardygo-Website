"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ArrowRight, ArrowLeft, Dices, Heart, Loader2, Sparkles, User, Smile } from "lucide-react";
import Image from "next/image";

// Nickname Generator Algorithm
function generateNicknames(name: string): string[] {
  const cleanName = name.trim();
  if (!cleanName || cleanName.length < 2) return [];
  
  const lowerName = cleanName.toLowerCase();
  const variations: Set<string> = new Set();
  
  const vowels = ['a', 'e', 'i', 'o', 'u', 'y'];
  let firstVowelIdx = -1;
  let secondVowelIdx = -1;
  
  for (let i = 0; i < lowerName.length; i++) {
    if (vowels.includes(lowerName[i])) {
      if (firstVowelIdx === -1) firstVowelIdx = i;
      else if (secondVowelIdx === -1) {
        secondVowelIdx = i;
        break;
      }
    }
  }
  
  let baseCut = 3;
  if (firstVowelIdx > 0 && firstVowelIdx < cleanName.length - 1) {
    baseCut = firstVowelIdx + 1; // e.g. "Sri"
  } else if (cleanName.length > 4) {
    baseCut = 4;
  }
  
  const shortBase = cleanName.substring(0, baseCut);
  const titleCaseBase = shortBase.charAt(0).toUpperCase() + shortBase.slice(1).toLowerCase();
  
  // Custom Hardcoded Rules
  if (lowerName === "srinath") return ["Sri", "Siri", "Nath"];
  if (lowerName === "vimal") return ["Vim", "Vivi", "Vince", "Vimaly"];
  if (lowerName === "priya") return ["Pri", "Priyu", "Riya"];
  if (lowerName === "john") return ["Johnny", "JJ", "J-Dawg"];
  if (lowerName === "christopher") return ["Chris", "Topher", "Kit"];
  if (lowerName === "elizabeth") return ["Eliza", "Liz", "Beth"];
  if (lowerName === "alexander") return ["Alex", "Xander", "Lex"];
  if (lowerName === "michael") return ["Mike", "Mikey", "Mic"];

  // General heuristics
  variations.add(titleCaseBase); 
  variations.add(titleCaseBase + "y");
  variations.add(titleCaseBase + "ie"); 
  if (titleCaseBase.length >= 2) {
    variations.add(titleCaseBase.substring(0, 2) + titleCaseBase.substring(0, 2).toLowerCase()); 
  }
  
  if (!vowels.includes(lowerName[lowerName.length - 1])) {
     variations.add(titleCaseBase + "u");
  }

  // Ensure unique and filter out original name
  return Array.from(variations).filter(v => v.toLowerCase() !== lowerName).slice(0, 4);
}

export default function PersonalizeName({ onBack, onNextSection }: { onBack?: () => void, onNextSection?: () => void }) {
  const [name, setName] = useState("");
  const [phase, setPhase] = useState<"input" | "thinking" | "options" | "done">("input");
  const [nicknames, setNicknames] = useState<string[]>([]);
  const [currentNickIdx, setCurrentNickIdx] = useState(0);
  const [chosenName, setChosenName] = useState("");

  const handleNameSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;
    
    setPhase("thinking");
    
    // Simulate API/LLM processing
    setTimeout(() => {
      const generated = generateNicknames(name);
      if (generated.length === 0) {
        setChosenName(name);
        setPhase("done");
      } else {
        setNicknames(generated);
        setCurrentNickIdx(0);
        setPhase("options");
      }
    }, 2000);
  };

  const handleTryAnother = () => {
    if (nicknames.length > 1) {
      setCurrentNickIdx((prev) => (prev + 1) % nicknames.length);
    } else {
      // Just fallback to the original name if no more options
      setChosenName(name);
      setPhase("done");
    }
  };

  const currentNickname = nicknames[currentNickIdx];

  return (
    <section className="relative min-h-[calc(100vh-80px)] w-full flex flex-col md:flex-row items-start justify-center p-4 overflow-hidden pt-10 sm:pt-20">
      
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

      <div className="max-w-6xl w-full mx-auto grid grid-cols-1 md:grid-cols-[1fr_1.5fr] gap-8 md:gap-16 items-start relative z-10">
        
        {/* Left Column: Ardy Character */}
        <div className="flex flex-col items-center justify-start space-y-6 md:sticky md:top-20">
          <motion.div 
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="relative"
          >
            {/* Speech Bubble */}
            <AnimatePresence mode="wait">
              <motion.div 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5, duration: 0.5 }}
                className="absolute -top-12 sm:-top-16 -right-4 sm:-right-12 bg-white rounded-[24px] rounded-bl-[4px] p-4 sm:p-5 shadow-[0_10px_30px_-10px_rgba(0,0,0,0.1)] z-20 border border-[#f5f5f7] min-w-[160px]"
              >
                <p className="text-[12px] sm:text-[13px] font-medium text-[#1d1d1f] mb-1">Before you go...</p>
                <p className="text-[16px] sm:text-[18px] font-display font-bold leading-tight tracking-tight text-[#1d1d1f]">
                  What should <br />
                  <span className="text-[#5b3cc4]">I call you?</span>
                </p>
                {/* Speech Bubble Arrow */}
                <div className="absolute -bottom-2 left-6 w-4 h-4 bg-white border-b border-l border-[#f5f5f7] transform -rotate-45 translate-y-1/2"></div>
                <Heart className="w-3.5 h-3.5 text-[#5b3cc4] absolute bottom-3 right-3" fill="currentColor" />
              </motion.div>
            </AnimatePresence>

            <motion.div 
              animate={{ y: [0, -15, 0] }}
              transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
              className="relative w-[280px] h-[280px] sm:w-[340px] sm:h-[340px] mt-8"
            >
              <Image 
                src="/assets/00_shared/ardy-future.png" 
                alt="Ardy Companion" 
                fill 
                className="object-contain drop-shadow-2xl" 
                priority
              />
            </motion.div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1 }}
            className="text-center"
          >
            <p className="text-[15px] sm:text-[16px] text-[#86868b] font-medium">
              The best accountability <br />
              <span className="text-[#5b3cc4] font-bold relative inline-block mt-1">
                is personal.
                <motion.span 
                  initial={{ width: 0 }}
                  animate={{ width: "100%" }}
                  transition={{ delay: 1.5, duration: 0.8 }}
                  className="absolute -bottom-1 left-0 h-0.5 bg-[#5b3cc4] rounded-full block"
                />
              </span>
            </p>
          </motion.div>
        </div>

        {/* Right Column: Interaction Zone */}
        <div className="flex flex-col items-center justify-start min-h-[500px] w-full pt-4 md:pt-0 pb-20">
          
          {/* Main Glass Container */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="w-full max-w-lg bg-white/70 backdrop-blur-2xl border border-white/60 shadow-[0_20px_40px_-15px_rgba(0,0,0,0.08)] rounded-[32px] p-6 sm:p-10 relative overflow-hidden flex flex-col items-center"
          >
            {/* Title & Divider */}
            <h3 className="text-[16px] sm:text-[18px] font-medium text-[#1d1d1f] text-center">
              What should I call <span className="text-[#5b3cc4] font-bold">you</span>?
            </h3>
            <div className="flex items-center justify-center w-full mt-3 mb-8 gap-3">
              <div className="h-[1px] w-12 bg-gradient-to-r from-transparent to-[#5b3cc4]/40"></div>
              <Heart className="w-3.5 h-3.5 text-[#5b3cc4]" fill="currentColor" />
              <div className="h-[1px] w-12 bg-gradient-to-l from-transparent to-[#5b3cc4]/40"></div>
            </div>

            {/* Input Field */}
            <form onSubmit={handleNameSubmit} className="w-full relative max-w-[400px]">
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Srinath"
                disabled={phase !== "input"}
                className="w-full bg-transparent border-[1.5px] border-[#5b3cc4]/30 focus:border-[#5b3cc4] rounded-[16px] px-4 py-3 sm:py-4 text-[18px] sm:text-[20px] font-display font-medium text-[#1d1d1f] focus:outline-none focus-visible:outline-none focus:ring-0 placeholder:text-[#86868b]/50 transition-colors disabled:opacity-80 disabled:cursor-not-allowed"
                autoFocus
              />
              <button type="submit" className="hidden">Submit</button>
            </form>

            {/* Thinking State */}
            <AnimatePresence>
              {(phase === "thinking" || phase === "options" || phase === "done") && (
                <motion.div
                  initial={{ opacity: 0, height: 0, y: -10 }}
                  animate={{ opacity: 1, height: "auto", y: 0 }}
                  transition={{ duration: 0.4 }}
                  className="flex flex-col items-center w-full mt-6"
                >
                  <div className="flex items-center gap-2 bg-white/80 backdrop-blur-sm px-4 py-1.5 rounded-full shadow-[0_2px_10px_-2px_rgba(0,0,0,0.05)] border border-[#f5f5f7] text-[13px] font-medium text-[#5b3cc4]">
                    <div className="w-5 h-5 rounded-full overflow-hidden bg-[#efeaff] relative shrink-0">
                      <Image src="/assets/00_shared/ardy-baby.png" alt="Ardy" fill className="object-cover" />
                    </div>
                    ✨ Thinking...
                  </div>
                  
                  {/* Arrow down */}
                  <div className="w-px h-6 bg-gradient-to-b from-[#5b3cc4]/20 to-[#5b3cc4]/5 my-2 relative">
                    <div className="absolute -bottom-1 left-1/2 transform -translate-x-1/2 w-2 h-2 border-r border-b border-[#5b3cc4]/30 rotate-45"></div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Suggestion Bubble */}
            <AnimatePresence>
              {(phase === "options" || phase === "done") && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9, y: 10 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  className="w-full mt-2 flex justify-center"
                >
                  <div className="bg-white border border-[#f5f5f7] shadow-[0_10px_20px_-5px_rgba(0,0,0,0.05)] rounded-full px-6 py-3 flex items-center gap-2">
                    <span className="text-[16px] font-medium text-[#1d1d1f]">Can I call you</span>
                    <span className="text-[18px] font-display font-bold text-[#5b3cc4]">{currentNickname}?</span>
                    <Heart className="w-4 h-4 text-[#5b3cc4] ml-1" fill="currentColor" />
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>

          {/* Action Buttons Row */}
          <AnimatePresence>
            {(phase === "options" || phase === "done") && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="flex flex-row items-center justify-center gap-3 sm:gap-4 w-full max-w-lg mt-6 flex-wrap"
              >
                <button
                  onClick={() => { setChosenName(currentNickname); setPhase("done"); }}
                  className="bg-[#5b3cc4] text-white px-5 sm:px-6 py-3.5 rounded-full flex items-center gap-2 shadow-[0_8px_20px_-4px_rgba(91,60,196,0.3)] hover:-translate-y-1 hover:shadow-[0_12px_24px_-6px_rgba(91,60,196,0.4)] transition-all focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#5b3cc4]/30 group"
                >
                  <Heart className="w-4 h-4 group-hover:scale-110 transition-transform" fill="currentColor" />
                  <span className="font-semibold text-[14px]">I Like It</span>
                </button>
                <button
                  onClick={() => { setChosenName(name); setPhase("done"); }}
                  className="bg-white text-[#1d1d1f] px-5 sm:px-6 py-3.5 rounded-full flex items-center gap-2 shadow-[0_8px_20px_-4px_rgba(0,0,0,0.06)] hover:-translate-y-1 hover:shadow-[0_12px_24px_-6px_rgba(0,0,0,0.1)] transition-all focus-visible:outline-none border border-[#f5f5f7] focus-visible:ring-4 focus-visible:ring-[#5b3cc4]/30 group"
                >
                  <Smile className="w-4 h-4 text-[#5b3cc4] group-hover:scale-110 transition-transform" />
                  <span className="font-semibold text-[14px]">Use My Name</span>
                </button>
                <button
                  onClick={handleTryAnother}
                  className="bg-white text-[#1d1d1f] px-5 sm:px-6 py-3.5 rounded-full flex items-center gap-2 shadow-[0_8px_20px_-4px_rgba(0,0,0,0.06)] hover:-translate-y-1 hover:shadow-[0_12px_24px_-6px_rgba(0,0,0,0.1)] transition-all focus-visible:outline-none border border-[#f5f5f7] focus-visible:ring-4 focus-visible:ring-[#5b3cc4]/30 group"
                >
                  <Dices className="w-4 h-4 text-[#5b3cc4] group-hover:scale-110 transition-transform" />
                  <span className="font-semibold text-[14px]">Try Another</span>
                </button>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Final Step */}
          <AnimatePresence>
            {phase === "done" && (
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="w-full flex flex-col items-center mt-12"
              >
                <div className="flex items-center gap-4 sm:gap-6 w-full max-w-sm justify-center">
                  <div className="relative w-20 h-20 sm:w-24 sm:h-24 shrink-0 drop-shadow-xl z-10">
                    <Image src="/assets/00_shared/ardy-baby.png" alt="Ardy" fill className="object-contain" />
                  </div>
                  <div className="bg-white rounded-[20px] rounded-bl-[4px] px-5 sm:px-6 py-4 shadow-[0_10px_30px_-10px_rgba(0,0,0,0.08)] border border-[#f5f5f7] relative">
                    <p className="text-[15px] sm:text-[16px] text-[#1d1d1f] font-medium">Nice to meet you, <span className="font-bold text-[#5b3cc4]">{chosenName}</span>.</p>
                    <p className="text-[13px] sm:text-[14px] text-[#86868b] mt-0.5">One last thing...</p>
                    <div className="absolute -left-2 bottom-4 w-4 h-4 bg-white border-b border-l border-[#f5f5f7] transform rotate-45"></div>
                    <Heart className="w-3.5 h-3.5 text-[#5b3cc4] absolute bottom-3 right-3" fill="currentColor" />
                  </div>
                </div>

                <div className="mt-16 text-center">
                  <p className="text-[#86868b] text-[12px] font-medium uppercase tracking-widest mb-2">Just one more step</p>
                  <h4 className="text-[#1d1d1f] font-display font-bold text-[28px] tracking-tight">Let's make this <span className="text-[#5b3cc4] underline decoration-[#5b3cc4]/30 underline-offset-4 decoration-2">official.</span></h4>
                  <div className="flex items-center justify-center w-full mt-4 gap-3">
                    <div className="h-[1px] w-10 bg-gradient-to-r from-transparent to-[#5b3cc4]/30"></div>
                    <Heart className="w-3.5 h-3.5 text-[#5b3cc4]" fill="currentColor" />
                    <div className="h-[1px] w-10 bg-gradient-to-l from-transparent to-[#5b3cc4]/30"></div>
                  </div>
                  <div className="mt-10 flex justify-center">
                    <button 
                      onClick={() => onNextSection?.()}
                      className="bg-[#5b3cc4] text-white px-8 py-3.5 rounded-full font-bold text-[16px] shadow-[0_10px_20px_-10px_rgba(91,60,196,0.6)] hover:shadow-[0_15px_30px_-10px_rgba(91,60,196,0.6)] transition-all flex items-center gap-2 hover:-translate-y-0.5"
                    >
                      Make my commitment <ArrowRight className="w-5 h-5" />
                    </button>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

        </div>
      </div>
    </section>
  );
}
