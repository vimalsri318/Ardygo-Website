"use client";

import { motion } from "motion/react";
import { Sparkles, Heart, Clock, Play, Pin, Trophy, BarChart2, ChevronRight } from "lucide-react";

export default function TaskAppShould() {
  const beliefs = [
    {
      title: "Daily Energy.",
      subtitle: "Understand your daily energy, not just your time slots.",
      icon: Heart,
      iconColor: "text-pink-500",
      bgColor: "bg-pink-100",
      visual: (
        <div className="w-full h-full flex items-end justify-center px-8">
          <div className="w-full max-w-[280px] h-[220px] bg-white rounded-t-3xl border border-gray-200 border-b-0 shadow-xl flex items-center justify-center relative overflow-hidden">
             <div className="absolute inset-0 bg-gradient-to-b from-pink-50 to-white opacity-50" />
             <Heart className="w-24 h-24 text-pink-500 relative z-10" />
          </div>
        </div>
      )
    },
    {
      title: "Smart Timing.",
      subtitle: "Know when to hold back and wait for the right moment.",
      icon: Clock,
      iconColor: "text-blue-500",
      bgColor: "bg-blue-100",
      visual: (
        <div className="w-full h-full flex items-end justify-center px-8">
          <div className="w-full max-w-[280px] h-[220px] bg-white rounded-t-3xl border border-gray-200 border-b-0 shadow-xl flex items-center justify-center relative overflow-hidden">
             <div className="absolute inset-0 bg-gradient-to-b from-blue-50 to-white opacity-50" />
             <Clock className="w-24 h-24 text-blue-500 relative z-10" />
          </div>
        </div>
      )
    },
    {
      title: "First Steps.",
      subtitle: "Help you start the first step, instead of staring at the screen.",
      icon: Play,
      iconColor: "text-emerald-500",
      bgColor: "bg-emerald-100",
      visual: (
        <div className="w-full h-full flex items-end justify-center px-8">
          <div className="w-full max-w-[280px] h-[220px] bg-white rounded-t-3xl border border-gray-200 border-b-0 shadow-xl flex items-center justify-center relative overflow-hidden">
             <div className="absolute inset-0 bg-gradient-to-b from-emerald-50 to-white opacity-50" />
             <Play className="w-24 h-24 text-emerald-500 relative z-10 ml-4" />
          </div>
        </div>
      )
    },
    {
      title: "Tiny Promises.",
      subtitle: "Remember the tiny promises that matter to you.",
      icon: Pin,
      iconColor: "text-amber-500",
      bgColor: "bg-amber-100",
      visual: (
        <div className="w-full h-full flex items-end justify-center px-8">
          <div className="w-full max-w-[280px] h-[220px] bg-white rounded-t-3xl border border-gray-200 border-b-0 shadow-xl flex items-center justify-center relative overflow-hidden">
             <div className="absolute inset-0 bg-gradient-to-b from-amber-50 to-white opacity-50" />
             <Pin className="w-24 h-24 text-amber-500 relative z-10" />
          </div>
        </div>
      )
    },
    {
      title: "Build Momentum.",
      subtitle: "Celebrate your streaks and build long-term momentum.",
      icon: Trophy,
      iconColor: "text-orange-500",
      bgColor: "bg-orange-100",
      visual: (
        <div className="w-full h-full flex items-end justify-center px-8">
          <div className="w-full max-w-[280px] h-[220px] bg-white rounded-t-3xl border border-gray-200 border-b-0 shadow-xl flex items-center justify-center relative overflow-hidden">
             <div className="absolute inset-0 bg-gradient-to-b from-orange-50 to-white opacity-50" />
             <Trophy className="w-24 h-24 text-orange-500 relative z-10" />
          </div>
        </div>
      )
    },
    {
      title: "Productive Growth.",
      subtitle: "Grow with your habits as you become more productive.",
      icon: BarChart2,
      iconColor: "text-purple-500",
      bgColor: "bg-purple-100",
      visual: (
        <div className="w-full h-full flex items-end justify-center px-8">
          <div className="w-full max-w-[280px] h-[220px] bg-white rounded-t-3xl border border-gray-200 border-b-0 shadow-xl flex items-center justify-center relative overflow-hidden">
             <div className="absolute inset-0 bg-gradient-to-b from-purple-50 to-white opacity-50" />
             <BarChart2 className="w-24 h-24 text-purple-500 relative z-10" />
          </div>
        </div>
      )
    }
  ];

  return (
    <section className="w-full bg-[#F5F5F7] py-28 px-6 md:px-12 flex flex-col items-center justify-start overflow-hidden z-20">
      <div className="max-w-[1280px] w-full flex flex-col items-center gap-16">
        
        {/* Header Title */}
        <div className="flex flex-col items-center text-center">
          <span className="text-xs font-bold text-[#6D4AFF] tracking-wider uppercase mb-2">
            Our Beliefs
          </span>
          <h2 className="font-display font-bold text-[44px] md:text-[64px] leading-[1.02] tracking-[-0.03em] text-[#111111] max-w-[800px] mb-4">
            A task app should...
          </h2>
        </div>

        {/* 2-Column Grid of Large Apple-Style Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 w-full justify-center">
          {beliefs.map((belief, index) => {
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, ease: "easeOut", delay: index * 0.1 }}
                className="w-full h-[500px] md:h-[580px] bg-white border border-[#ECECEC] rounded-[32px] pt-12 flex flex-col justify-between items-center text-center overflow-hidden shadow-sm hover:shadow-md transition-all select-none"
              >
                {/* Top Text Content */}
                <div className="flex flex-col items-center px-8 max-w-[400px]">
                  <h3 className="text-[28px] md:text-[36px] font-display font-bold text-[#111111] leading-tight tracking-tight mb-3">
                    {belief.title}
                  </h3>
                  <p className="text-[17px] md:text-[19px] font-medium text-gray-500 leading-snug mb-5">
                    {belief.subtitle}
                  </p>
                  <button className="flex items-center gap-1 text-[#6D4AFF] text-[15px] font-semibold hover:underline">
                    Learn more <ChevronRight className="w-4 h-4" />
                  </button>
                </div>

                {/* Large Bottom Visual */}
                <div className="w-full flex-1 flex items-end justify-center mt-8">
                  {belief.visual}
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Ending block */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="mt-8 text-2xl sm:text-3xl font-display font-extrabold text-[#6D4AFF] tracking-tight"
        >
          That's why we built Ardy. 💜
        </motion.div>

      </div>
    </section>
  );
}
