"use client";

import { motion } from "motion/react";
import { Sparkles } from "lucide-react";

export default function Header() {
  const handleScrollToCTA = () => {
    const ctaSection = document.getElementById("final-cta");
    if (ctaSection) {
      ctaSection.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <motion.header
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className="sticky top-0 left-0 w-full bg-white/80 backdrop-blur-md border-b border-[#ECECEC] z-50 py-4 px-6 md:px-12 flex items-center justify-between"
    >
      <div className="flex items-center gap-2 select-none cursor-pointer" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>
        <Sparkles className="w-5 h-5 text-[#6D4AFF]" fill="currentColor" />
        <span className="text-xl font-display font-bold text-[#111111] tracking-tight">
          ArdyGo
        </span>
      </div>

      <button
        onClick={handleScrollToCTA}
        className="bg-[#6D4AFF] hover:bg-[#5b3cc4] text-white text-xs font-semibold px-4 py-2 rounded-full shadow-sm hover:scale-[1.03] active:scale-[0.98] transition-all cursor-pointer"
      >
        Join Early Access
      </button>
    </motion.header>
  );
}
