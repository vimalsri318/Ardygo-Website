"use client";

import { useRef } from "react";
import { motion } from "motion/react";
import { Heart, Droplet, Send, BookOpen, Coffee, MessageCircle, ArrowLeft, ArrowRight } from "lucide-react";

export default function SmallPromises() {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: "left" | "right") => {
    if (scrollRef.current) {
      const { scrollLeft } = scrollRef.current;
      const cardWidth = 400 + 24; // Card width + gap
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
      time: "6:00 PM",
      icon: Heart,
      bgColor: "bg-pink-100",
      iconColor: "text-pink-600",
      bgGradient: "bg-gradient-to-b from-white to-pink-50"
    },
    {
      title: "Drink Water (1L)",
      tag: "Health",
      time: "Every 2 hrs",
      icon: Droplet,
      bgColor: "bg-blue-100",
      iconColor: "text-blue-600",
      bgGradient: "bg-gradient-to-b from-white to-blue-50"
    },
    {
      title: "Reply to Vimal",
      tag: "Messages",
      time: "1:00 PM",
      icon: MessageCircle,
      bgColor: "bg-emerald-100",
      iconColor: "text-emerald-600",
      bgGradient: "bg-gradient-to-b from-white to-emerald-50"
    },
    {
      title: "Submit Assignment",
      tag: "Study",
      time: "9:00 PM",
      icon: BookOpen,
      bgColor: "bg-amber-100",
      iconColor: "text-amber-600",
      bgGradient: "bg-gradient-to-b from-white to-amber-50"
    },
    {
      title: "Quick Coffee Break",
      tag: "Routine",
      time: "3:30 PM",
      icon: Coffee,
      bgColor: "bg-orange-100",
      iconColor: "text-orange-600",
      bgGradient: "bg-gradient-to-b from-white to-orange-50"
    },
    {
      title: "Send Pitch Deck",
      tag: "Work",
      time: "5:00 PM",
      icon: Send,
      bgColor: "bg-violet-100",
      iconColor: "text-violet-600",
      bgGradient: "bg-gradient-to-b from-white to-violet-50"
    }
  ];

  return (
    <section className="w-full bg-white py-24 flex flex-col items-center justify-start overflow-hidden z-20">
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

      {/* Scrollable Feature Cards Grid (Moved out of max-w to bleed to edges) */}
      <div 
        ref={scrollRef}
        className="flex gap-6 overflow-x-auto scrollbar-none snap-x snap-mandatory scroll-smooth pb-8 w-full pl-6 md:pl-12 xl:pl-[calc((100vw-1440px)/2+3rem)] pr-6 md:pr-12 xl:pr-[calc((100vw-1440px)/2+3rem)] scroll-pl-6 md:scroll-pl-12 xl:scroll-pl-[calc((100vw-1440px)/2+3rem)] scroll-pr-6 md:scroll-pr-12 xl:scroll-pr-[calc((100vw-1440px)/2+3rem)]"
      >
        {promises.map((promise, index) => {
          const IconComponent = promise.icon;
          return (
            <div 
              key={index}
              className={`rounded-[28px] p-8 flex flex-col justify-between relative overflow-hidden snap-center min-w-[320px] md:min-w-[400px] h-[520px] border border-gray-100 shadow-sm hover:shadow-md transition-all duration-300 shrink-0 ${promise.bgGradient}`}
            >
              <div>
                <span className="text-[12px] font-bold text-gray-500 tracking-wider uppercase mb-3 block">
                  {promise.tag}
                </span>
                <h3 className="text-[28px] md:text-[36px] font-bold text-[#111111] leading-tight tracking-[-0.02em] font-display">
                  {promise.title}
                </h3>
              </div>

              {/* Large Visual at the bottom */}
              <div className="w-full mt-auto mb-8 relative z-10 flex items-center justify-center">
                <motion.div 
                  whileHover={{ scale: 1.05 }}
                  transition={{ type: "spring", stiffness: 300 }}
                  className={`w-40 h-40 md:w-56 md:h-56 rounded-[40px] flex items-center justify-center ${promise.bgColor} shadow-sm border border-white`}
                >
                  <IconComponent className={`w-16 h-16 md:w-24 md:h-24 ${promise.iconColor}`} />
                </motion.div>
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
