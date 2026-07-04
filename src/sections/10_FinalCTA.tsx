"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ArrowRight, Sparkles, CheckCircle2 } from "lucide-react";

export default function FinalCTA() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      setSubmitted(true);
    }
  };

  return (
    <section id="final-cta" className="relative w-full bg-bg-light py-32 px-6 md:px-12 flex flex-col items-center justify-start overflow-hidden z-20 text-center">
      
      {/* ── Background Accent Blurs ── */}
      <div className="absolute bottom-[-10%] left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-[#6D4AFF]/5 rounded-full blur-[100px] pointer-events-none -z-10" />

      <div className="max-w-[1280px] w-full flex flex-col items-center gap-10">
        
        {/* Mascot Visual */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ type: "spring", stiffness: 100, damping: 16 }}
          className="w-[160px] md:w-[200px] h-auto cursor-pointer"
          whileHover={{ scale: 1.05 }}
        >
          <img
            src="/assets/00_shared/ardy-happy.png"
            alt="Ardy the mascot"
            className="w-full h-auto object-contain drop-shadow-[0_16px_36px_rgba(109,74,255,0.12)]"
          />
        </motion.div>

        {/* Headline */}
        <div className="flex flex-col items-center">
          <span className="text-xs font-bold text-[#6D4AFF] tracking-wider uppercase mb-2">
            Early Access
          </span>
          <h2 className="font-display font-bold text-[44px] md:text-[72px] leading-[1.02] tracking-[-0.03em] text-[#111111] max-w-[800px]">
            Ready to finish what you start?
          </h2>
        </div>

        {/* Action Button / Email Form */}
        <div className="w-full max-w-[480px]">
          <AnimatePresence mode="wait">
            {!submitted ? (
              <motion.form
                key="form"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                onSubmit={handleSubmit}
                className="flex flex-col sm:flex-row gap-3 w-full bg-white border border-[#ECECEC] p-2 rounded-[28px] shadow-sm focus-within:border-[#6D4AFF]/40 transition-colors"
              >
                <input
                  type="email"
                  required
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="flex-1 bg-transparent px-4 py-3 text-sm font-semibold text-[#111111] placeholder:text-gray-400 outline-none border-none"
                />
                <button
                  type="submit"
                  className="bg-[#6D4AFF] hover:bg-[#5b3cc4] text-white text-sm font-semibold px-6 py-3.5 rounded-[22px] shadow-sm flex items-center justify-center gap-1.5 hover:scale-[1.02] active:scale-[0.98] transition-all cursor-pointer h-14"
                >
                  <span>Join Waitlist</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </motion.form>
            ) : (
              <motion.div
                key="success"
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                className="bg-emerald-50 border border-emerald-100 rounded-[28px] p-6 flex flex-col items-center gap-2 shadow-xs text-center"
              >
                <div className="w-10 h-10 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center">
                  <CheckCircle2 className="w-5 h-5" />
                </div>
                <span className="text-sm font-bold text-gray-800">You're on the list! 🎉</span>
                <p className="text-xs text-gray-500">We will email you as soon as Ardy is ready for check-ins.</p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Footer Note */}
        <div className="text-xs sm:text-sm font-medium text-gray-400 max-w-[480px] italic">
          "I hope you do the thing you said mattered."
        </div>

      </div>
    </section>
  );
}
