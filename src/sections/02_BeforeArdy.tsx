"use client";

import { motion } from "motion/react";
import { Send, StickyNote, Calendar, Clock } from "lucide-react";

export default function BeforeArdy() {
  const cards = [
    {
      title: (
        <>
          Self-Messaging on <span className="text-[#22C55E]">WhatsApp</span>
        </>
      ),
      description: "We send reminders to ourselves. But in the noise of chats, they get lost.",
      centered: false,
      visual: (
        <div className="w-full h-full bg-transparent flex items-center justify-center p-4">
          {/* Sleek Mobile Phone Bezel */}
          <div className="w-[260px] h-[370px] border-4 border-[#111111] rounded-[28px] overflow-hidden bg-white shadow-xl flex flex-col relative">
            {/* Speaker / Camera Notch */}
            <div className="absolute top-1 left-1/2 -translate-x-1/2 w-20 h-3.5 bg-[#111111] rounded-full z-30" />
            
            {/* WhatsApp Header */}
            <div className="bg-[#075E54] text-white pt-6 pb-2.5 px-4.5 flex items-center gap-2.5 z-20">
              <div className="w-7.5 h-7.5 rounded-full bg-white/20 flex items-center justify-center text-[11px] font-bold">
                SC
              </div>
              <div className="flex flex-col">
                <span className="text-xs font-bold leading-tight">Self Chat (You)</span>
                <span className="text-[8px] text-[#A5D6A7] leading-none">Online</span>
              </div>
            </div>

            {/* Chat Messages Feed */}
            <div className="flex-1 bg-[#efeae2] p-3 flex flex-col justify-end gap-2.5 overflow-hidden">
              <div className="bg-[#DCF8C6] text-[#111111] p-2.5 rounded-lg shadow-[0_1px_2px_rgba(0,0,0,0.08)] text-[11px] max-w-[85%] self-end leading-normal relative">
                Remember to buy groceries and mail the tax papers
                <span className="block text-[8px] text-right text-gray-500/70 mt-1">10:15 AM</span>
              </div>
              <div className="bg-[#DCF8C6] text-[#111111] p-2.5 rounded-lg shadow-[0_1px_2px_rgba(0,0,0,0.08)] text-[11px] max-w-[85%] self-end leading-normal relative">
                Finish portfolio design tomorrow!
                <span className="block text-[8px] text-right text-gray-500/70 mt-1">10:17 AM</span>
              </div>
            </div>

            {/* Chat Input Bar */}
            <div className="p-3 bg-white flex items-center gap-1.5 border-t border-gray-100">
              <div className="flex-1 bg-[#F0F2F5] text-xs text-gray-400 px-3 py-1.5 rounded-full">
                Type a message...
              </div>
              <div className="bg-[#00a884] p-2 rounded-full text-white shrink-0">
                <Send className="w-3 h-3" />
              </div>
            </div>
          </div>
        </div>
      )
    },
    {
      title: (
        <>
          <span className="text-[#F59E0B]">Sticky notes</span> everywhere.
        </>
      ),
      description: "Ideas, reminders, tasks scattered across notes that you forget to check.",
      centered: true,
      visual: (
        <div className="w-full h-full bg-transparent relative overflow-hidden flex items-center justify-center p-6">
          {/* Subtle Dot Pattern */}
          <div className="absolute inset-0 bg-[radial-gradient(#e2e8f0_1.5px,transparent_1.5px)] [background-size:16px_16px] opacity-60" />
          
          <div className="relative w-full max-w-[620px] flex items-center justify-center gap-6 md:gap-8 z-10">
            {/* Yellow Sticky Note */}
            <motion.div
              whileHover={{ rotate: 0, scale: 1.05, y: -5 }}
              className="w-32 h-32 sm:w-44 sm:h-44 bg-[#FEF08A] border border-[#FDE047] p-4 sm:p-5.5 shadow-md rotate-[-4deg] flex flex-col justify-between text-xs sm:text-sm text-[#5c4000] shrink-0"
            >
              {/* Top fold line */}
              <div className="absolute top-0 left-0 right-0 h-1 bg-[#FDE047]/60" />
              <span className="font-semibold leading-relaxed">Update resume by Friday!</span>
              <StickyNote className="w-4 h-4 sm:w-5 sm:h-5 self-end text-[#b37d00]/40" />
            </motion.div>

            {/* Blue Sticky Note */}
            <motion.div
              whileHover={{ rotate: 0, scale: 1.05, y: -5 }}
              className="w-32 h-32 sm:w-44 sm:h-44 bg-[#DBEAFE] border border-[#BFDBFE] p-4 sm:p-5.5 shadow-md rotate-[6deg] flex flex-col justify-between text-xs sm:text-sm text-[#002b5c] shrink-0"
            >
              <div className="absolute top-0 left-0 right-0 h-1 bg-[#BFDBFE]/60" />
              <span className="font-semibold leading-relaxed">Call Mom at 5pm</span>
              <StickyNote className="w-4 h-4 sm:w-5 sm:h-5 self-end text-[#005cb3]/40" />
            </motion.div>

            {/* Pink Sticky Note */}
            <motion.div
              whileHover={{ rotate: 0, scale: 1.05, y: -5 }}
              className="w-32 h-32 sm:w-44 sm:h-44 bg-[#FCE7F3] border border-[#FBCFE8] p-4 sm:p-5.5 shadow-md rotate-[-2deg] flex flex-col justify-between text-xs sm:text-sm text-[#5c003a] shrink-0 hidden sm:flex"
            >
              <div className="absolute top-0 left-0 right-0 h-1 bg-[#FBCFE8]/60" />
              <span className="font-semibold leading-relaxed">Buy groceries & milk</span>
              <StickyNote className="w-4.5 h-4.5 sm:w-5.5 sm:h-5.5 self-end text-[#b30071]/40" />
            </motion.div>
          </div>
        </div>
      )
    },
    {
      title: (
        <>
          <span className="text-[#3B82F6]">Calendar</span> full of things.
        </>
      ),
      description: "Back-to-back meetings, time blocks, and surprises — no space left for your tasks.",
      centered: false,
      visual: (
        <div className="w-full h-full bg-transparent flex items-center justify-center p-4">
          {/* Calendar App Mockup */}
          <div className="w-full max-w-[400px] bg-white border border-gray-200 rounded-2xl shadow-lg p-5 flex flex-col gap-3.5 font-sans">
            <div className="flex items-center justify-between border-b border-gray-100 pb-2.5">
              <div className="flex items-center gap-1.5">
                <Calendar className="w-4 h-4 text-gray-500" />
                <span className="text-xs font-bold text-gray-800">Monday Agenda</span>
              </div>
              <span className="text-[11px] text-[#3B82F6] font-semibold">Today</span>
            </div>

            <div className="flex flex-col gap-2.5 max-h-[220px] overflow-y-auto no-scrollbar">
              {/* Event 1 */}
              <div className="bg-[#FEE2E2] border-l-4 border-[#EF4444] p-2.5 rounded-r-lg flex flex-col gap-0.5">
                <span className="font-bold text-[#991B1B] text-[11px] sm:text-xs">Sprint Sync Session</span>
                <div className="flex items-center gap-1 text-[#B91C1C] text-[9px] sm:text-[10px] font-medium">
                  <Clock className="w-3 h-3" />
                  <span>9:00 AM - 10:30 AM</span>
                </div>
              </div>

              {/* Event 2 */}
              <div className="bg-[#DBEAFE] border-l-4 border-[#3B82F6] p-2.5 rounded-r-lg flex flex-col gap-0.5">
                <span className="font-bold text-[#1E3A8A] text-[11px] sm:text-xs">Client Onboarding Call</span>
                <div className="flex items-center gap-1 text-[#1D4ED8] text-[9px] sm:text-[10px] font-medium">
                  <Clock className="w-3 h-3" />
                  <span>11:00 AM - 12:00 PM</span>
                </div>
              </div>

              {/* Event 3 */}
              <div className="bg-[#D1FAE5] border-l-4 border-[#10B981] p-2.5 rounded-r-lg flex flex-col gap-0.5">
                <span className="font-bold text-[#065F46] text-[11px] sm:text-xs">Lunch & Strategy Chat</span>
                <div className="flex items-center gap-1 text-[#047857] text-[9px] sm:text-[10px] font-medium">
                  <Clock className="w-3 h-3" />
                  <span>12:30 PM - 1:30 PM</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )
    },
    {
      title: (
        <>
          Every task app feels like a <span className="text-gray-900">digital list.</span>
        </>
      ),
      description: "Add, check, repeat. But it doesn't push you, understand you, or help you finish.",
      centered: false,
      visual: (
        <div className="w-full h-full bg-transparent flex items-center justify-center p-4">
          {/* Clean App Window Mockup */}
          <div className="w-full max-w-[400px] bg-white border border-gray-200 rounded-2xl shadow-lg overflow-hidden flex flex-col font-sans">
            {/* Window title bar */}
            <div className="bg-gray-50 border-b border-gray-100 py-3 px-4 flex items-center justify-between">
              <div className="flex items-center gap-1.5">
                <div className="w-2.5 h-2.5 rounded-full bg-red-400" />
                <div className="w-2.5 h-2.5 rounded-full bg-yellow-400" />
                <div className="w-2.5 h-2.5 rounded-full bg-green-400" />
              </div>
              <span className="text-[11px] text-gray-500 font-semibold uppercase tracking-wider">Inbox Backlog</span>
              <div className="w-4" />
            </div>

            {/* Checklist Tasks */}
            <div className="p-4.5 flex flex-col gap-2.5">
              {[
                { text: "Draft proposal wireframe", checked: true, tag: "Done", tagBg: "bg-gray-100 text-gray-400" },
                { text: "Finish portfolio site layout", checked: false, tag: "High", tagBg: "bg-red-50 text-red-500 border border-red-100" },
                { text: "Send monthly marketing report", checked: false, tag: "Oct 15", tagBg: "bg-blue-50 text-blue-500 border border-blue-100" },
                { text: "Schedule review cycle", checked: false, tag: "Research", tagBg: "bg-purple-50 text-purple-500 border border-purple-100" }
              ].map((item, index) => (
                <div key={index} className="flex items-center justify-between bg-white p-3 rounded-lg border border-gray-100 text-xs font-semibold shadow-[0_1px_2px_rgba(0,0,0,0.02)]">
                  <div className="flex items-center gap-2.5">
                    <input
                      type="checkbox"
                      checked={item.checked}
                      readOnly
                      className="w-4 h-4 rounded-full border-gray-300 text-[#6D4AFF] focus:ring-[#6D4AFF] shrink-0"
                    />
                    <span className={item.checked ? "line-through text-gray-300 font-medium" : "text-gray-800"}>
                      {item.text}
                    </span>
                  </div>
                  <span className={`px-2 py-0.5 rounded text-[9.5px] font-bold ${item.tagBg}`}>
                    {item.tag}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )
    },
    {
      title: (
        <>
          <span className="text-[#8B5CF6]">Too many apps.</span> Still not enough.
        </>
      ),
      description: "Tasks are scattered everywhere. Clarity is nowhere.",
      centered: true,
      visual: (
        <div className="w-full h-full bg-transparent relative overflow-hidden flex items-center justify-center p-6">
          {/* Radial Purple Glow */}
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(109,74,255,0.06)_0%,transparent_70%)] pointer-events-none" />
          
          <div className="relative w-full max-w-[490px] h-[220px] flex items-center justify-center z-10">
            {/* Center Circle */}
            <div className="w-20 h-20 rounded-full bg-white border-2 border-dashed border-[#6D4AFF] shadow-lg flex flex-col items-center justify-center z-20">
              <span className="text-[11px] font-bold text-[#6D4AFF] uppercase tracking-wide">Tasks</span>
            </div>

            {/* Floating App Logos (Scattered around center) */}
            <div className="absolute w-full h-full pointer-events-none">
              {/* Trello Box (Top Left) */}
              <div className="absolute top-4 left-8 bg-white border border-gray-200 rounded-xl p-2.5 flex items-center gap-2 shadow-md w-[84px]">
                <div className="w-6 h-6 rounded bg-blue-500 flex items-center justify-center text-[10px] font-bold text-white font-sans">T</div>
                <span className="text-[10px] font-bold text-gray-700">Trello</span>
              </div>

              {/* Notion Box (Top Right) */}
              <div className="absolute top-4 right-8 bg-white border border-gray-200 rounded-xl p-2.5 flex items-center gap-2 shadow-md w-[84px]">
                <div className="w-6 h-6 rounded bg-black flex items-center justify-center text-[10px] font-bold text-white font-sans">N</div>
                <span className="text-[10px] font-bold text-gray-700">Notion</span>
              </div>

              {/* Apple Notes Box (Bottom Left) */}
              <div className="absolute bottom-4 left-6 bg-white border border-gray-200 rounded-xl p-2.5 flex items-center gap-2 shadow-md w-[88px]">
                <div className="w-6 h-6 rounded bg-amber-400 flex items-center justify-center text-[10px] font-bold text-white font-sans">✍️</div>
                <span className="text-[10px] font-bold text-gray-700">Notes</span>
              </div>

              {/* Slack Box (Bottom Right) */}
              <div className="absolute bottom-4 right-6 bg-white border border-gray-200 rounded-xl p-2.5 flex items-center gap-2 shadow-md w-[84px]">
                <div className="w-6 h-6 rounded bg-purple-600 flex items-center justify-center text-[10px] font-bold text-white font-sans">S</div>
                <span className="text-[10px] font-bold text-gray-700">Slack</span>
              </div>

              {/* Calendar Box (Top Center) */}
              <div className="absolute top-[-14px] left-1/2 -translate-x-1/2 bg-white border border-gray-200 rounded-xl p-2.5 flex items-center gap-2 shadow-md w-[94px]">
                <div className="w-6 h-6 rounded bg-red-500 flex items-center justify-center text-[10px] font-bold text-white font-sans">31</div>
                <span className="text-[10px] font-bold text-gray-700">Calendar</span>
              </div>
            </div>
          </div>
        </div>
      )
    }
  ];

  return (
    <section className="w-full bg-bg-light py-24 overflow-hidden flex flex-col items-center justify-start z-20">
      {/* Title Container (Centered, with horizontal margins matching layout grid) */}
      <div className="max-w-[1280px] w-full px-6 md:px-12 mb-12 self-center">
        <div className="text-left">
          <span className="text-xs font-bold text-[#6D4AFF] tracking-wider uppercase mb-2 block">
            How you remember things today
          </span>
          <h2 className="font-display font-bold text-[48px] md:text-[64px] leading-[1.02] tracking-[-0.03em] text-[#111111]">
            What people do today.
          </h2>
        </div>
      </div>

      {/* Horizontal Scrolling Card Track (Overflows fully to screen edges, starts aligned with container grid) */}
      <div className="w-full flex gap-6 overflow-x-auto no-scrollbar py-8 snap-x snap-mandatory pl-6 md:pl-12 xl:pl-[calc((100vw-1280px)/2+3rem)] pr-6 md:pr-12 xl:pr-[calc((100vw-1280px)/2+3rem)] scroll-pl-6 md:scroll-pl-12 xl:scroll-pl-[calc((100vw-1280px)/2+3rem)] scroll-pr-6 md:scroll-pr-12 xl:scroll-pr-[calc((100vw-1280px)/2+3rem)]">
        {cards.map((card, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-5%" }}
            transition={{ duration: 0.6, ease: "easeOut", delay: index * 0.08 }}
            className={`ardy-card ${
              card.centered 
                ? "flex-col items-center text-center justify-between" 
                : "flex-col md:flex-row justify-between items-center gap-6"
            }`}
          >
            {card.centered ? (
              // Centered Cards (Sticky Notes, Too Many Apps)
              <>
                <div className="w-full max-w-[620px] flex flex-col items-center gap-3">
                  <h3 className="ardy-card-title">
                    {card.title}
                  </h3>
                  <p className="ardy-card-description">
                    {card.description}
                  </p>
                </div>
                <div className="w-full flex-1 flex items-center justify-center">
                  {card.visual}
                </div>
              </>
            ) : (
              // Side-by-Side Cards (WhatsApp, Calendar, Digital List)
              <>
                <div className="w-full md:w-[42%] flex flex-col justify-center text-left gap-4">
                  <h3 className="ardy-card-title">
                    {card.title}
                  </h3>
                  <p className="ardy-card-description">
                    {card.description}
                  </p>
                </div>
                <div className="w-full md:w-[54%] h-[240px] md:h-full flex items-center justify-center">
                  {card.visual}
                </div>
              </>
            )}
          </motion.div>
        ))}
        {/* Empty spacer for trailing boundary on scroll */}
        <div className="w-[100px] shrink-0 pointer-events-none" />
      </div>
    </section>
  );
}
