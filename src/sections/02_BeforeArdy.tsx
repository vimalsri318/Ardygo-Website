"use client";

import { motion } from "motion/react";
import { Send, StickyNote, Calendar, Clock, ArrowLeft, MoreVertical, Smile, Paperclip, Camera, Mic, CheckCheck, Heart } from "lucide-react";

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
          <motion.div 
            initial={{ scale: 0.9, y: 0 }}
            whileInView={{ 
              scale: [0.9, 1.35, 1.35, 0.9], 
              y: [0, -240, 180, 0] 
            }}
            viewport={{ once: true, margin: "-15%" }}
            transition={{ 
              duration: 4.5, 
              times: [0, 0.15, 0.85, 1], 
              ease: ["easeOut", "easeInOut", "easeOut"],
              delay: 0.2
            }}
            className="relative w-[280px] sm:w-[320px] h-[580px] sm:h-[650px] origin-center flex items-center justify-center shrink-0"
          >
            {/* The iPhone Frame Image (Overlay) */}
            <img 
              src="/assets/iphone-frame.png" 
              alt="iPhone Frame" 
              className="absolute inset-0 w-full h-full object-contain pointer-events-none z-50 drop-shadow-2xl" 
            />
            
            {/* The Screen Content */}
            <div className="absolute top-[4.8%] bottom-[4.8%] left-[7.2%] right-[7.2%] rounded-[54px] overflow-hidden bg-[#0b141a] flex flex-col z-10">
              {/* The User's Image Content */}
              <img 
                src="/assets/image.png" 
                alt="WhatsApp Chat Screenshot" 
                className="w-full h-full object-contain py-2"
              />
            </div>
          </motion.div>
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
        <div className="w-full h-full bg-transparent relative flex items-center justify-center p-6">
          <div className="relative w-full h-full flex items-center justify-center z-10">
            
            {/* Note 5 (Purple) */}
            <motion.div
              initial={{ scale: 0, opacity: 0, x: 0, y: 0, rotate: 0 }}
              whileInView={{ scale: 1, opacity: 1, x: -160, y: 60, rotate: -22 }}
              transition={{ duration: 0.6, delay: 3.1, ease: "easeOut" }}
              className="absolute w-28 h-28 sm:w-36 sm:h-36 flex flex-col justify-between text-[#3b0764] text-lg sm:text-xl"
              style={{ fontFamily: 'var(--font-caveat)', filter: 'drop-shadow(0 4px 6px rgba(0,0,0,0.1))' }}
            >
              <div className="absolute inset-0 bg-[#E9D5FF]" style={{ clipPath: 'polygon(0 0, 100% 0, 100% calc(100% - 1.25rem), calc(100% - 1.25rem) 100%, 0 100%)' }} />
              <div className="absolute bottom-0 right-0 w-5 h-5 bg-[#D8B4FE] shadow-[-2px_-2px_4px_rgba(0,0,0,0.1)]" style={{ clipPath: 'polygon(0 0, 100% 0, 0 100%)' }} />
              <div className="relative z-20 p-3 leading-tight">Send invoice</div>
            </motion.div>

            {/* Note 6 (Orange) */}
            <motion.div
              initial={{ scale: 0, opacity: 0, x: 0, y: 0, rotate: 0 }}
              whileInView={{ scale: 1, opacity: 1, x: 160, y: 80, rotate: 25 }}
              transition={{ duration: 0.6, delay: 3.2, ease: "easeOut" }}
              className="absolute w-28 h-28 sm:w-36 sm:h-36 flex flex-col justify-between text-[#7c2d12] text-lg sm:text-xl hidden sm:flex"
              style={{ fontFamily: 'var(--font-caveat)', filter: 'drop-shadow(0 4px 6px rgba(0,0,0,0.1))' }}
            >
              <div className="absolute inset-0 bg-[#FFEDD5]" style={{ clipPath: 'polygon(0 0, 100% 0, 100% calc(100% - 1.25rem), calc(100% - 1.25rem) 100%, 0 100%)' }} />
              <div className="absolute bottom-0 right-0 w-5 h-5 bg-[#FDBA74] shadow-[-2px_-2px_4px_rgba(0,0,0,0.1)]" style={{ clipPath: 'polygon(0 0, 100% 0, 0 100%)' }} />
              <div className="relative z-20 p-3 leading-tight">Gym at 7AM</div>
            </motion.div>

            {/* Note 2 (Blue) */}
            <motion.div
              initial={{ scale: 0, opacity: 0, x: 0, y: 0, rotate: 0 }}
              whileInView={{ scale: 1, opacity: 1, x: -110, y: -50, rotate: -12 }}
              transition={{ duration: 0.6, delay: 2.8, ease: "easeOut" }}
              className="absolute w-32 h-32 sm:w-40 sm:h-40 flex flex-col justify-between text-[#002b5c] text-xl sm:text-2xl"
              style={{ fontFamily: 'var(--font-caveat)', filter: 'drop-shadow(0 4px 6px rgba(0,0,0,0.1))' }}
            >
              <div className="absolute inset-0 bg-[#DBEAFE]" style={{ clipPath: 'polygon(0 0, 100% 0, 100% calc(100% - 1.5rem), calc(100% - 1.5rem) 100%, 0 100%)' }} />
              <div className="absolute bottom-0 right-0 w-6 h-6 bg-[#BFDBFE] shadow-[-2px_-2px_4px_rgba(0,0,0,0.1)]" style={{ clipPath: 'polygon(0 0, 100% 0, 0 100%)' }} />
              <div className="relative z-20 p-4 leading-tight">Call Mom at 5pm</div>
            </motion.div>

            {/* Note 3 (Pink) */}
            <motion.div
              initial={{ scale: 0, opacity: 0, x: 0, y: 0, rotate: 0 }}
              whileInView={{ scale: 1, opacity: 1, x: 120, y: -10, rotate: 8 }}
              transition={{ duration: 0.6, delay: 2.9, ease: "easeOut" }}
              className="absolute w-32 h-32 sm:w-40 sm:h-40 flex flex-col justify-between text-[#5c003a] text-xl sm:text-2xl hidden sm:flex"
              style={{ fontFamily: 'var(--font-caveat)', filter: 'drop-shadow(0 4px 6px rgba(0,0,0,0.1))' }}
            >
              <div className="absolute inset-0 bg-[#FCE7F3]" style={{ clipPath: 'polygon(0 0, 100% 0, 100% calc(100% - 1.5rem), calc(100% - 1.5rem) 100%, 0 100%)' }} />
              <div className="absolute bottom-0 right-0 w-6 h-6 bg-[#FBCFE8] shadow-[-2px_-2px_4px_rgba(0,0,0,0.1)]" style={{ clipPath: 'polygon(0 0, 100% 0, 0 100%)' }} />
              <div className="relative z-20 p-4 leading-tight">Buy groceries & milk</div>
            </motion.div>

            {/* Note 4 (Green) */}
            <motion.div
              initial={{ scale: 0, opacity: 0, x: 0, y: 0, rotate: 0 }}
              whileInView={{ scale: 1, opacity: 1, x: -40, y: 100, rotate: 15 }}
              transition={{ duration: 0.6, delay: 3.0, ease: "easeOut" }}
              className="absolute w-32 h-32 sm:w-40 sm:h-40 flex flex-col justify-between text-[#064e3b] text-xl sm:text-2xl"
              style={{ fontFamily: 'var(--font-caveat)', filter: 'drop-shadow(0 4px 6px rgba(0,0,0,0.1))' }}
            >
              <div className="absolute inset-0 bg-[#D1FAE5]" style={{ clipPath: 'polygon(0 0, 100% 0, 100% calc(100% - 1.5rem), calc(100% - 1.5rem) 100%, 0 100%)' }} />
              <div className="absolute bottom-0 right-0 w-6 h-6 bg-[#A7F3D0] shadow-[-2px_-2px_4px_rgba(0,0,0,0.1)]" style={{ clipPath: 'polygon(0 0, 100% 0, 0 100%)' }} />
              <div className="relative z-20 p-4 leading-tight">Pay electricity bill</div>
            </motion.div>

            {/* Main Yellow Sticky Note */}
            <motion.div
              initial={{ scale: 1.5, rotate: -2, zIndex: 20 }}
              whileInView={{ scale: 1, rotate: -6, zIndex: 20 }}
              viewport={{ once: true, margin: "-10%" }}
              transition={{ duration: 0.6, delay: 3.4, ease: "easeInOut" }}
              className="absolute w-48 h-48 sm:w-56 sm:h-56 flex flex-col justify-between text-[#5c4000] text-xl sm:text-2xl font-bold"
              style={{ fontFamily: 'var(--font-caveat)', filter: 'drop-shadow(0 10px 15px rgba(0,0,0,0.15))' }}
            >
              <div className="absolute inset-0 bg-[#FDE047]" style={{ clipPath: 'polygon(0 0, 100% 0, 100% calc(100% - 2rem), calc(100% - 2rem) 100%, 0 100%)' }} />
              <div className="absolute bottom-0 right-0 w-8 h-8 bg-[#E3C53B] shadow-[-2px_-2px_4px_rgba(0,0,0,0.15)]" style={{ clipPath: 'polygon(0 0, 100% 0, 0 100%)' }} />
              
              {/* Typing Animation for Handwriting */}
              <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={{
                  visible: { transition: { staggerChildren: 0.04, delayChildren: 0.6 } }
                }}
                className="relative z-20 p-5 sm:p-6 whitespace-pre-wrap leading-tight"
              >
                <span className="line-through text-black/40 decoration-black/60 decoration-2">
                  {"Call David\n".split("").map((char, i) => (
                    <motion.span key={`strike1-${i}`} variants={{ hidden: { opacity: 0 }, visible: { opacity: 1 } }}>
                      {char}
                    </motion.span>
                  ))}
                </span>
                
                {"Update Resume!\n\n".split("").map((char, i) => (
                  <motion.span key={`line1-${i}`} variants={{ hidden: { opacity: 0 }, visible: { opacity: 1 } }}>
                    {char}
                  </motion.span>
                ))}
                
                <span className="line-through text-black/40 decoration-black/60 decoration-2 text-lg sm:text-xl">
                  {"Pay taxes".split("").map((char, i) => (
                    <motion.span key={`strike2-${i}`} variants={{ hidden: { opacity: 0 }, visible: { opacity: 1 } }}>
                      {char}
                    </motion.span>
                  ))}
                </span>
                
                <span className="font-normal text-lg sm:text-xl block mt-1">
                  {"Buy groceries & milk".split("").map((char, i) => (
                    <motion.span key={`line2-${i}`} variants={{ hidden: { opacity: 0 }, visible: { opacity: 1 } }}>
                      {char}
                    </motion.span>
                  ))}
                </span>
              </motion.div>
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
        <div className="w-full h-full bg-transparent flex items-center justify-center p-2 sm:p-4 overflow-hidden relative">
          
          {/* Stage 4: The Chaos (Overwhelming List) */}
          <motion.div
            initial={{ opacity: 0, scale: 0 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 4.1, ease: "backOut" }}
            viewport={{ once: true, margin: "-10%" }}
            className="absolute inset-0 z-30 flex items-center justify-center pointer-events-none"
          >
            {/* Chaos Element 1: Torn Notebook Paper */}
            <motion.div 
              initial={{ y: 50, rotate: 0 }}
              whileInView={{ y: -60, x: -40, rotate: -10 }}
              transition={{ duration: 0.6, delay: 4.1, ease: "easeOut" }}
              className="absolute w-52 p-4 pt-6 bg-white shadow-2xl font-caveat text-2xl text-blue-900 border border-gray-200 border-l-4 border-l-red-400"
              style={{ backgroundImage: 'linear-gradient(transparent 90%, #bfdbfe 90%)', backgroundSize: '100% 24px' }}
            >
              <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-full h-4 bg-white/50 border-t border-dashed border-gray-300" style={{ clipPath: 'polygon(0% 100%, 5% 0%, 15% 100%, 25% 0%, 35% 100%, 45% 0%, 55% 100%, 65% 0%, 75% 100%, 85% 0%, 95% 100%, 100% 0%)' }} />
              URGENT: Submit Report!!
            </motion.div>

            {/* Chaos Element 2: Digital Notification */}
            <motion.div 
              initial={{ y: 50, rotate: 0 }}
              whileInView={{ y: 80, x: 50, rotate: 5 }}
              transition={{ duration: 0.6, delay: 4.2, ease: "easeOut" }}
              className="absolute w-56 p-3 bg-black/80 backdrop-blur-md rounded-2xl shadow-2xl font-sans text-sm text-white flex gap-3 items-start border border-gray-700"
            >
              <div className="w-8 h-8 rounded-lg bg-red-500 flex items-center justify-center shrink-0 mt-0.5">
                <Calendar className="w-5 h-5 text-white" />
              </div>
              <div className="flex flex-col">
                <span className="font-bold text-white">Call Doctor</span>
                <span className="text-gray-300 text-xs">Overdue since Monday</span>
              </div>
            </motion.div>

            {/* Chaos Element 3: Red Rubber Stamp */}
            <motion.div 
              initial={{ scale: 0, opacity: 0 }}
              whileInView={{ scale: 1, rotate: -15, opacity: 0.9 }}
              transition={{ duration: 0.3, delay: 4.4, type: "spring", stiffness: 200 }}
              className="absolute pointer-events-none z-40 border-4 border-red-600 text-red-600 rounded-lg px-4 py-1 uppercase font-bold text-4xl tracking-widest shadow-sm mix-blend-multiply"
              style={{ textShadow: '1px 1px 0px rgba(220, 38, 38, 0.5)' }}
            >
              OVERDUE!
            </motion.div>
          </motion.div>

          {/* Stages 1-3: The Physical Calendar Grid */}
          <motion.div 
            initial={{ scale: 1, opacity: 1, y: 0 }}
            whileInView={{ 
              scale: [1, 1, 5.5], 
              opacity: [1, 1, 0],
              y: [0, 0, 0]
            }} 
            transition={{ 
              duration: 4.5, 
              times: [0, 0.6, 1], // Wait 2.7s (60%), then zoom for 1.8s
              ease: "easeInOut",
              delay: 0.4 // Give user time to see it when scrolling
            }}
            viewport={{ once: true, margin: "-10%" }}
            className="w-full max-w-[420px] bg-white border border-gray-300 shadow-xl flex flex-col font-sans z-10"
            style={{ transformOrigin: '71% 60%' }} // Target Day 17 (Column 5, Row 3)
          >
            {/* Calendar Header (Wire binding effect) */}
            <div className="h-4 w-full bg-gray-100 flex justify-evenly items-center border-b border-gray-300">
               {Array.from({length: 12}).map((_, i) => (
                 <div key={i} className="w-1.5 h-4 bg-gray-800 rounded-full shadow-inner translate-y-[-2px]" />
               ))}
            </div>

            <div className="flex justify-between items-end px-4 py-3 border-b-2 border-red-500">
              <span className="text-2xl font-bold text-gray-800 tracking-tight lowercase">novembre 2025</span>
            </div>

            {/* Days header */}
            <div className="grid grid-cols-7 border-b border-gray-200">
              {['Dl','Dt','Dc','Dj','Dv','Ds','Dg'].map(d => (
                <div key={d} className="text-[10px] font-semibold text-gray-500 text-center py-1 border-r border-gray-200 last:border-0">{d}</div>
              ))}
            </div>

            {/* Calendar Grid */}
            <div className="grid grid-cols-7 grid-rows-5 bg-gray-200 gap-[1px]">
              {Array.from({length: 35}).map((_, i) => {
                const day = i - 1; // starts from Wed (Day 1 is Wed)
                const isCurrentMonth = day > 0 && day <= 30;
                
                return (
                  <div key={i} className="bg-white min-h-[50px] p-1 relative flex flex-col overflow-hidden">
                    <span className={`text-[11px] font-medium ${isCurrentMonth ? 'text-gray-800' : 'text-gray-300'}`}>
                      {isCurrentMonth ? day : (day <= 0 ? 31 + day : day - 30)}
                    </span>
                    
                    {/* Stage 1: Fast filling (Days 1-12 get crossed out) */}
                    {isCurrentMonth && day <= 12 && (
                       <motion.svg className="absolute inset-0 w-full h-full text-gray-400 stroke-1" viewBox="0 0 100 100" preserveAspectRatio="none">
                         <motion.path d="M 15 20 L 85 85" initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }} transition={{ delay: 0.4 + (day * 0.1), duration: 0.2 }} stroke="currentColor" fill="none" />
                         <motion.path d="M 85 20 L 15 85" initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }} transition={{ delay: 0.4 + (day * 0.1) + 0.1, duration: 0.2 }} stroke="currentColor" fill="none" />
                       </motion.svg>
                    )}
                    
                    {/* Scribbles filling upcoming days */}
                    {day === 13 && (
                      <motion.svg className="absolute inset-0 w-full h-full text-red-500 stroke-[1.5]" viewBox="0 0 100 100" preserveAspectRatio="none">
                        <motion.circle cx="50" cy="50" r="40" initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }} transition={{ delay: 1.5, duration: 0.6 }} stroke="currentColor" fill="none" />
                      </motion.svg>
                    )}

                    {day === 14 && (
                      <motion.span initial={{opacity:0, scale: 2}} whileInView={{opacity:1, scale: 1}} transition={{delay: 1.8}} className="absolute inset-0 flex items-center justify-center font-caveat text-blue-600 font-bold text-[14px] leading-none rotate-[-15deg] mt-3">TRAMIT!</motion.span>
                    )}

                    {day === 15 && (
                      <motion.span initial={{opacity:0, scale: 2}} whileInView={{opacity:1, scale: 1}} transition={{delay: 2.1}} className="absolute inset-0 flex items-center justify-center font-caveat text-red-600 font-bold text-[16px] leading-none rotate-[10deg] mt-3">STUDY</motion.span>
                    )}
                    
                    {day === 16 && (
                      <motion.span initial={{opacity:0, scale: 2}} whileInView={{opacity:1, scale: 1}} transition={{delay: 2.3}} className="absolute inset-0 flex items-center justify-center font-caveat text-red-600 font-bold text-[16px] leading-none rotate-[-5deg] mt-3">STUDY</motion.span>
                    )}

                    {/* The Target Zoom Day */}
                    {day === 17 && (
                      <motion.div initial={{opacity:0}} whileInView={{opacity:1}} transition={{delay: 2.5}} className="absolute inset-0 flex flex-col items-center justify-center font-caveat text-red-700 font-bold text-[14px] leading-tight rotate-[-5deg] bg-red-50/50 mt-2">
                        <span>LATE!!</span>
                        <div className="w-full border-t-2 border-red-600 my-0.5" />
                        <span className="text-blue-700 text-[10px]">Apuntes</span>
                      </motion.div>
                    )}
                  </div>
                )
              })}
            </div>
          </motion.div>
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
          <div className="w-full max-w-[400px] h-[350px] bg-white border border-gray-200 rounded-2xl shadow-lg overflow-hidden flex flex-col font-sans relative">
            {/* Window title bar (sticky) */}
            <div className="bg-gray-50 border-b border-gray-100 py-3 px-4 flex items-center justify-between z-20 sticky top-0 shadow-sm">
              <div className="flex items-center gap-1.5">
                <div className="w-2.5 h-2.5 rounded-full bg-red-400" />
                <div className="w-2.5 h-2.5 rounded-full bg-yellow-400" />
                <div className="w-2.5 h-2.5 rounded-full bg-green-400" />
              </div>
              <span className="text-[11px] text-gray-500 font-semibold uppercase tracking-wider">Inbox Backlog</span>
              <div className="w-4" />
            </div>

            {/* Inner scroll container - Fades out slightly at the end */}
            <motion.div
              initial={{ y: "0%", opacity: 1 }}
              whileInView={{ y: "-86%", opacity: [1, 1, 0.4] }} 
              transition={{
                y: { duration: 5.0, times: [0, 0.4, 0.8, 1], ease: "circIn", delay: 0.5 },
                opacity: { duration: 1.0, delay: 4.5 }
              }}
              viewport={{ once: true, margin: "-10%" }}
              className="flex flex-col gap-2.5 p-4.5 pb-20"
            >
              {/* Meaningful Initial Tasks */}
              {[
                { text: "Draft proposal wireframe", checked: true, tag: "Done", tagBg: "bg-gray-100 text-gray-400" },
                { text: "Finish portfolio site layout", checked: false, tag: "High", tagBg: "bg-red-50 text-red-500 border border-red-100" },
                { text: "Send monthly marketing report", checked: false, tag: "Oct 15", tagBg: "bg-blue-50 text-blue-500 border border-blue-100" },
                { text: "Schedule review cycle", checked: false, tag: "Research", tagBg: "bg-purple-50 text-purple-500 border border-purple-100" },
                { text: "Pay electricity bill", checked: false, tag: "Personal", tagBg: "bg-green-50 text-green-600 border border-green-100" },
                { text: "Fix navigation bug on mobile", checked: false, tag: "Dev", tagBg: "bg-orange-50 text-orange-500 border border-orange-100" },
                { text: "Book flights for conference", checked: false, tag: "Travel", tagBg: "bg-teal-50 text-teal-600 border border-teal-100" },
                { text: "Prepare slides for Q3 update", checked: false, tag: "Work", tagBg: "bg-indigo-50 text-indigo-500 border border-indigo-100" },
                { text: "Call mom", checked: false, tag: "Family", tagBg: "bg-pink-50 text-pink-500 border border-pink-100" },
                { text: "Buy groceries for dinner", checked: false, tag: "Errand", tagBg: "bg-yellow-50 text-yellow-600 border border-yellow-100" }
              ].map((item, index) => (
                <motion.div 
                  key={index} 
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.2 + (index * 0.2) }}
                  viewport={{ once: true }}
                  className="flex items-center justify-between bg-white p-3 rounded-lg border border-gray-100 text-xs font-semibold shadow-[0_1px_2px_rgba(0,0,0,0.02)] shrink-0"
                >
                  <div className="flex items-center gap-2.5">
                    <input type="checkbox" checked={item.checked} readOnly className="w-4 h-4 rounded-full border-gray-300 text-[#6D4AFF] focus:ring-[#6D4AFF] shrink-0" />
                    <span className={item.checked ? "line-through text-gray-300 font-medium" : "text-gray-800"}>{item.text}</span>
                  </div>
                  <span className={`px-2 py-0.5 rounded text-[9.5px] font-bold ${item.tagBg}`}>{item.tag}</span>
                </motion.div>
              ))}

              {/* The Endless Grind (Generated tasks) */}
              {Array.from({length: 40}).map((_, index) => (
                <div key={`auto-${index}`} className="flex items-center justify-between bg-white p-3 rounded-lg border border-gray-100 text-xs font-semibold shadow-[0_1px_2px_rgba(0,0,0,0.02)] shrink-0 opacity-60">
                  <div className="flex items-center gap-2.5">
                    <div className="w-4 h-4 rounded-full border border-gray-300 shrink-0" />
                    <div className="h-2 w-32 bg-gray-200 rounded" />
                  </div>
                  <div className="h-4 w-10 bg-gray-100 rounded" />
                </div>
              ))}
            </motion.div>

            {/* Realistic Breaking Point (Fades in over the dimmed list) */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 5.0 }}
              viewport={{ once: true }}
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[85%] bg-white p-5 rounded-xl shadow-[0_8px_30px_rgba(0,0,0,0.12)] border border-red-100 flex flex-col items-center gap-3 z-30"
            >
              <div className="w-10 h-10 rounded-full bg-red-50 flex items-center justify-center">
                <Calendar className="w-5 h-5 text-red-500" />
              </div>
              <div className="text-center">
                <h4 className="font-bold text-gray-900 text-sm">47 Overdue Tasks</h4>
                <p className="text-xs text-gray-500 mt-1">These tasks are from past weeks.</p>
              </div>
              <div className="w-full flex gap-2 mt-2">
                <button className="flex-1 py-2 text-xs font-semibold text-gray-600 bg-gray-50 rounded-lg hover:bg-gray-100">Ignore</button>
                <button className="flex-1 py-2 text-xs font-semibold text-white bg-red-500 rounded-lg shadow-sm hover:bg-red-600">Reschedule All</button>
              </div>
            </motion.div>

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
