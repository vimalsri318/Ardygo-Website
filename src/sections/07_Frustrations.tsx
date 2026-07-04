"use client";

import { motion } from "motion/react";
import { AlertCircle, EyeOff, Hourglass, HelpCircle } from "lucide-react";

export default function Frustrations() {
  const stats = [
    {
      percentage: "92%",
      label: "Ignore standard reminders",
      quote: "\"I eventually swipe away notifications. They are static lists that don't respect my active environment.\"",
      color: "text-red-500 bg-red-50 border-red-100",
      icon: EyeOff,
      visual: (
        <div className="w-full h-full bg-[#FFF5F5] rounded-xl flex items-center justify-center p-4 border border-red-100/50">
          <div className="flex flex-col gap-2 w-full">
            <div className="bg-white p-2.5 rounded-lg border border-red-200 shadow-xs flex items-center justify-between text-[10px] font-bold text-red-500">
              <span className="truncate">⚠️ Finish report</span>
              <span className="bg-red-500 text-white px-2 py-0.5 rounded-full text-[8px]">Ignored</span>
            </div>
            <div className="bg-white p-2.5 rounded-lg border border-red-200 shadow-xs flex items-center justify-between text-[10px] font-bold text-red-500 opacity-60">
              <span className="truncate">⚠️ Clean desk</span>
              <span className="bg-red-500 text-white px-2 py-0.5 rounded-full text-[8px]">Ignored</span>
            </div>
          </div>
        </div>
      )
    },
    {
      percentage: "78%",
      label: "Forget tasks after writing",
      quote: "\"Writing it down feels good, but then I close the notebook or tab, and it disappears completely.\"",
      color: "text-[#6D4AFF] bg-violet-50 border-violet-100",
      icon: AlertCircle,
      visual: (
        <div className="w-full h-full bg-violet-50/50 rounded-xl flex items-center justify-center p-4 border border-violet-100/50">
          <div className="flex flex-col gap-2 w-full items-center">
            <div className="bg-white p-2.5 rounded-lg border border-violet-200 w-full shadow-xs flex justify-between items-center">
              <span className="text-xs font-bold text-gray-800">Buy groceries</span>
              <span className="text-[9px] text-gray-400 font-bold">CREATED</span>
            </div>
            <div className="text-violet-400 text-sm font-bold rotate-90 sm:rotate-0 sm:hidden">↓</div>
            <div className="bg-white p-2.5 rounded-lg border border-violet-200 border-dashed w-full shadow-xs flex justify-between items-center opacity-50">
              <span className="text-xs font-bold text-gray-800 line-through">Buy groceries</span>
              <span className="text-[9px] text-gray-400 font-bold">FORGOTTEN</span>
            </div>
          </div>
        </div>
      )
    },
    {
      percentage: "84%",
      label: "Find timing intrusive",
      quote: "\"My app alerts me while I'm driving or in a meeting. It should know when I'm actually free.\"",
      color: "text-amber-500 bg-amber-50 border-amber-100",
      icon: Hourglass,
      visual: (
        <div className="w-full h-full bg-amber-50/50 rounded-xl flex items-center justify-center p-4 border border-amber-100/50">
          <div className="bg-white p-3 rounded-lg border border-amber-200 shadow-xs flex items-center gap-3 w-full">
            <span className="bg-amber-100 text-amber-600 p-2 rounded-lg shrink-0"><Hourglass className="w-4 h-4" /></span>
            <div className="flex flex-col">
              <span className="text-[10px] font-bold text-gray-800">10:15 AM Reminder</span>
              <span className="text-[9px] font-semibold text-red-500">❌ During Pitch Sync</span>
            </div>
          </div>
        </div>
      )
    },
    {
      percentage: "69%",
      label: "Desire accountability",
      quote: "\"I don't need another list. I need something that actively holds my feet to the fire until it's done.\"",
      color: "text-emerald-500 bg-emerald-50 border-emerald-100",
      icon: HelpCircle,
      visual: (
        <div className="w-full h-full bg-emerald-50/40 rounded-xl flex items-center justify-center p-4 border border-emerald-100/50">
          <div className="bg-white p-4 rounded-xl border border-emerald-200 text-center w-full shadow-xs flex flex-col gap-1.5 justify-center">
            <span className="text-[9px] text-emerald-600 font-bold uppercase tracking-wider">AI Check-in</span>
            <span className="text-xs font-bold text-gray-800">Hourly until completion</span>
          </div>
        </div>
      )
    }
  ];

  const duplicatedStats = [...stats, ...stats];

  return (
    <section className="w-full bg-bg-light py-24 md:py-32 flex justify-center overflow-hidden z-20">
      <div className="w-full max-w-[1440px] px-6 md:px-12 flex flex-col lg:flex-row items-center lg:items-start justify-between gap-12 lg:gap-24">
        
        {/* Left Side: Big Text */}
        <div className="w-full lg:w-[45%] lg:sticky lg:top-40 text-left">
          <span className="text-xs font-bold text-[#6D4AFF] tracking-wider uppercase mb-4 block">
            Survey Insights
          </span>
          <h2 className="font-display font-bold text-[48px] md:text-[64px] lg:text-[72px] leading-[1.05] tracking-[-0.03em] text-[#111111]">
            Built around <br /> real frustrations.
          </h2>
          <p className="mt-6 text-lg md:text-[20px] text-gray-500 font-medium leading-relaxed max-w-[500px]">
            We analyzed how standard reminders fail us. Ardy is designed to solve these exact pain points, so you stop ignoring what matters.
          </p>
        </div>

        {/* Right Side: Auto-scrolling Cards */}
        <div 
          className="w-full lg:w-[50%] h-[500px] md:h-[600px] lg:h-[700px] overflow-hidden relative" 
          style={{ WebkitMaskImage: "linear-gradient(to bottom, transparent, black 5%, black 95%, transparent)", maskImage: "linear-gradient(to bottom, transparent, black 5%, black 95%, transparent)" }}
        >
          <motion.div 
            className="flex flex-col gap-6"
            animate={{
              y: ["0%", "-50%"]
            }}
            transition={{
              y: {
                repeat: Infinity,
                repeatType: "loop",
                duration: 25,
                ease: "linear",
              },
            }}
          >
            {duplicatedStats.map((item, index) => {
              const IconComponent = item.icon;
              return (
                <div
                  key={index}
                  className="w-full bg-white border border-[#ECECEC] rounded-[24px] p-5 md:p-8 shadow-sm flex flex-col sm:flex-row gap-6 items-center shrink-0"
                >
                  {/* Left part: Stat value & Label */}
                  <div className="flex flex-col gap-3 w-full sm:w-[55%] border-b sm:border-b-0 sm:border-r border-gray-100 pb-4 sm:pb-0 sm:pr-6">
                    <div className="flex items-center gap-3">
                      <div className={`w-10 h-10 rounded-full flex items-center justify-center ${item.color}`}>
                        <IconComponent className="w-5 h-5" />
                      </div>
                      <span className="text-[36px] md:text-[44px] font-display font-extrabold text-[#111111] leading-none tracking-tight">
                        {item.percentage}
                      </span>
                    </div>
                    <span className="text-xs font-bold text-[#6D4AFF] uppercase tracking-wider">
                      {item.label}
                    </span>
                    <p className="text-[13px] md:text-sm italic font-medium text-gray-500">
                      {item.quote}
                    </p>
                  </div>

                  {/* Right part: Visual */}
                  <div className="w-full sm:w-[45%] h-full min-h-[140px] flex items-center justify-center relative">
                    {item.visual}
                  </div>
                </div>
              );
            })}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
