import re

with open("src/sections/08_TaskAppShould.tsx", "r") as f:
    content = f.read()

new_beliefs = """const beliefs = [
    {
      title: "Daily Energy.",
      subtitle: "Understand your daily energy, not just your time slots.",
      icon: Heart,
      iconColor: "text-pink-500",
      bgColor: "bg-pink-100",
      visual: (
        <div className="w-full h-full flex items-end justify-center px-4 md:px-8">
          <div className="w-[260px] h-[280px] bg-white rounded-t-[32px] border-[6px] border-b-0 border-slate-800 flex flex-col relative overflow-hidden shadow-[0_20px_40px_rgba(0,0,0,0.1)]">
            {/* Dynamic Island */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[70px] h-[18px] bg-slate-800 rounded-b-[10px] z-50"></div>
            
            {/* App Header */}
            <div className="pt-8 px-4 pb-2 flex items-center justify-between">
              <span className="text-[10px] font-bold text-slate-800">New Task</span>
              <span className="text-[10px] font-bold text-slate-400">Cancel</span>
            </div>
            
            {/* Input */}
            <div className="px-4 py-3">
              <div className="text-[18px] font-bold text-slate-800 border-b border-slate-200 pb-2">Finish Portfolio</div>
            </div>
            
            {/* Momentum Panel */}
            <div className="px-3 mt-2">
              <div className="bg-slate-50 border border-slate-100 rounded-xl p-3 flex flex-col gap-2">
                <div className="flex items-center gap-2">
                  <div className="w-5 h-5 rounded-full bg-pink-100 flex items-center justify-center shrink-0">
                    <span className="text-[10px]">⚡</span>
                  </div>
                  <span className="text-[10px] font-bold text-slate-600 leading-tight">2,847 people completed a similar goal this week</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-5 h-5 rounded-full bg-emerald-100 flex items-center justify-center shrink-0">
                    <svg viewBox="0 0 24 24" fill="none" stroke="#10b981" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className="w-3 h-3"><polyline points="20 6 9 17 4 12"></polyline></svg>
                  </div>
                  <span className="text-[10px] font-bold text-slate-600 leading-tight">Completing this hits your 8-day streak</span>
                </div>
              </div>
            </div>
            
            {/* Save Button */}
            <div className="absolute bottom-4 left-4 right-4">
              <div className="bg-slate-800 text-white text-[11px] font-bold py-2.5 rounded-full text-center shadow-md">
                Set for Tomorrow Evening
              </div>
            </div>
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
        <div className="w-full h-full flex items-end justify-center px-4 md:px-8">
          <div className="w-[260px] h-[280px] bg-slate-900 rounded-t-[32px] border-[6px] border-b-0 border-slate-800 flex flex-col relative overflow-hidden shadow-[0_20px_40px_rgba(0,0,0,0.1)]">
            {/* Dynamic Island */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[70px] h-[18px] bg-black rounded-b-[10px] z-50"></div>
            
            {/* Lock Screen Time */}
            <div className="pt-10 flex flex-col items-center">
              <span className="text-[40px] font-bold text-white/90 leading-none tracking-tight">7:04</span>
              <span className="text-[11px] font-medium text-white/70">Wednesday, October 24</span>
            </div>
            
            {/* Notification */}
            <div className="absolute top-[110px] left-3 right-3 z-20">
              <motion.div 
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-3 flex flex-col gap-2 shadow-lg"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1.5">
                    <div className="w-4 h-4 bg-blue-500 rounded flex items-center justify-center">
                      <span className="text-[8px] text-white font-bold">A</span>
                    </div>
                    <span className="text-[10px] font-bold text-white/80 uppercase tracking-widest">Ardy</span>
                  </div>
                  <span className="text-[9px] text-white/50">now</span>
                </div>
                
                <div className="flex flex-col">
                  <span className="text-[11px] font-bold text-white leading-tight mb-0.5">Your meetings are done.</span>
                  <span className="text-[11px] font-medium text-white/80 leading-tight">Finish Portfolio is waiting. You're 20 min away from your 8-day streak 🔥</span>
                </div>
              </motion.div>
            </div>
            
            {/* Background Blur */}
            <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-blue-500/20 to-transparent blur-xl" />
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
        <div className="w-full h-full flex items-end justify-center px-4 md:px-8">
          <div className="w-[260px] h-[280px] bg-white rounded-t-[32px] border-[6px] border-b-0 border-slate-800 flex flex-col relative overflow-hidden shadow-[0_20px_40px_rgba(0,0,0,0.1)]">
            {/* Dynamic Island */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[70px] h-[18px] bg-slate-800 rounded-b-[10px] z-50"></div>
            
            <div className="pt-8 px-4 pb-2 border-b border-slate-100">
              <span className="text-[14px] font-bold text-slate-800">Finish Portfolio</span>
            </div>
            
            {/* Breakdown Steps */}
            <div className="px-3 py-3 flex flex-col gap-2">
              <div className="flex items-center gap-3">
                <div className="w-5 h-5 rounded-full border border-slate-300 flex items-center justify-center shrink-0"></div>
                <div className="flex flex-col">
                  <span className="text-[12px] font-bold text-slate-800">Open Figma</span>
                  <span className="text-[9px] font-semibold text-emerald-500">2 min</span>
                </div>
              </div>
              
              <div className="flex items-center gap-3 opacity-60 mt-1">
                <div className="w-5 h-5 rounded-full border border-slate-300 flex items-center justify-center shrink-0"></div>
                <div className="flex flex-col">
                  <span className="text-[12px] font-bold text-slate-800">Pick 3 best projects</span>
                  <span className="text-[9px] font-semibold text-slate-400">10 min</span>
                </div>
              </div>
              
              <div className="flex items-center gap-3 opacity-40 mt-1">
                <div className="w-5 h-5 rounded-full border border-slate-300 flex items-center justify-center shrink-0"></div>
                <div className="flex flex-col">
                  <span className="text-[12px] font-bold text-slate-800">Write 2 sentences each</span>
                  <span className="text-[9px] font-semibold text-slate-400">15 min</span>
                </div>
              </div>
            </div>
            
            {/* Magic Message */}
            <div className="absolute bottom-4 left-3 right-3">
              <motion.div 
                initial={{ opacity: 0, y: 5 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.4 }}
                className="bg-emerald-50 border border-emerald-100 rounded-lg p-2.5 flex items-start gap-2 shadow-sm"
              >
                <Sparkles className="w-3.5 h-3.5 text-emerald-500 shrink-0 mt-0.5" />
                <span className="text-[10px] font-bold text-emerald-700 leading-tight">Step 1 takes 2 minutes. Just that. Go.</span>
              </motion.div>
            </div>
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
        <div className="w-full h-full flex items-end justify-center px-4 md:px-8">
          <div className="w-[260px] h-[280px] bg-slate-50 rounded-t-[32px] border-[6px] border-b-0 border-slate-800 flex flex-col relative overflow-hidden shadow-[0_20px_40px_rgba(0,0,0,0.1)]">
            {/* Dynamic Island */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[70px] h-[18px] bg-slate-800 rounded-b-[10px] z-50"></div>
            
            <div className="pt-10 px-4 pb-3">
              <h4 className="text-[16px] font-bold text-slate-800">Your Promises</h4>
            </div>
            
            {/* List */}
            <div className="flex flex-col px-3 gap-2 relative">
              {/* Item 1 */}
              <div className="bg-white rounded-xl p-3 shadow-sm border border-slate-100 flex items-center justify-between opacity-70">
                <div className="flex flex-col">
                  <span className="text-[12px] font-bold text-slate-500 line-through">Call Mom</span>
                  <span className="text-[9px] font-semibold text-slate-400">2 days ago</span>
                </div>
                <div className="w-5 h-5 rounded-full bg-emerald-100 flex items-center justify-center shrink-0">
                  <svg viewBox="0 0 24 24" fill="none" stroke="#10b981" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className="w-3 h-3"><polyline points="20 6 9 17 4 12"></polyline></svg>
                </div>
              </div>
              
              {/* Item 2 */}
              <div className="bg-white rounded-xl p-3 shadow-sm border border-amber-200 flex items-center justify-between relative overflow-hidden">
                <div className="absolute left-0 top-0 bottom-0 w-1 bg-amber-400" />
                <div className="flex flex-col pl-1">
                  <span className="text-[12px] font-bold text-slate-800">Drink Water (daily)</span>
                  <span className="text-[9px] font-bold text-amber-500">streak: 4 days</span>
                </div>
                <div className="w-5 h-5 rounded-full border-2 border-slate-200 flex items-center justify-center shrink-0"></div>
              </div>
              
              {/* Item 3 */}
              <div className="bg-white rounded-xl p-3 shadow-sm border border-slate-100 flex items-center justify-between">
                <div className="flex flex-col">
                  <span className="text-[12px] font-bold text-slate-700">Reply to Rithik</span>
                  <span className="text-[9px] font-semibold text-blue-500">Tonight, 8 PM</span>
                </div>
                <div className="w-5 h-5 rounded-full border-2 border-slate-200 flex items-center justify-center shrink-0"></div>
              </div>
              
              <div className="absolute bottom-0 left-0 right-0 h-10 bg-gradient-to-t from-slate-50 to-transparent pointer-events-none" />
            </div>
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
        <div className="w-full h-full flex items-end justify-center px-4 md:px-8">
          <div className="w-[260px] h-[280px] bg-gradient-to-b from-orange-500 to-amber-500 rounded-t-[32px] border-[6px] border-b-0 border-slate-800 flex flex-col relative overflow-hidden shadow-[0_20px_40px_rgba(0,0,0,0.1)]">
            {/* Dynamic Island */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[70px] h-[18px] bg-slate-800 rounded-b-[10px] z-50"></div>
            
            {/* Confetti / Glow */}
            <div className="absolute top-10 left-1/2 -translate-x-1/2 w-32 h-32 bg-white/20 blur-2xl rounded-full" />
            
            {/* Victory Content */}
            <div className="flex flex-col items-center justify-center flex-1 z-10 px-4 mt-6">
              <motion.div 
                initial={{ scale: 0.8, opacity: 0 }}
                whileInView={{ scale: 1, opacity: 1 }}
                transition={{ type: "spring", bounce: 0.5, duration: 0.8 }}
                className="text-[48px] leading-none mb-2"
              >
                🔥
              </motion.div>
              <h4 className="text-[24px] font-display font-extrabold text-white text-center leading-tight mb-2">
                8-Day Streak!
              </h4>
              <p className="text-[11px] font-bold text-white/90 text-center bg-white/20 px-3 py-1.5 rounded-full backdrop-blur-md">
                Top 12% of Ardy users this week
              </p>
            </div>
            
            {/* Next Task Callout */}
            <div className="bg-white p-3 mx-2 mb-2 rounded-xl shadow-lg transform translate-y-2">
              <span className="text-[9px] font-bold text-slate-400 uppercase tracking-wide block mb-1">Up Next</span>
              <div className="flex justify-between items-center">
                <span className="text-[11px] font-bold text-slate-800">Drink Water</span>
                <div className="bg-slate-100 text-slate-600 px-2 py-0.5 rounded text-[9px] font-bold">In 1h</div>
              </div>
            </div>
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
        <div className="w-full h-full flex items-end justify-center px-4 md:px-8">
          <div className="w-[260px] h-[280px] bg-slate-50 rounded-t-[32px] border-[6px] border-b-0 border-slate-800 flex flex-col relative overflow-hidden shadow-[0_20px_40px_rgba(0,0,0,0.1)]">
            {/* Dynamic Island */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[70px] h-[18px] bg-slate-800 rounded-b-[10px] z-50"></div>
            
            <div className="pt-10 px-4">
              <h4 className="text-[18px] font-bold text-slate-800 tracking-tight leading-tight mb-3">
                You're 34% more consistent than last month, Vimal.
              </h4>
            </div>
            
            <div className="px-3 flex flex-col gap-3">
              {/* Stats Row */}
              <div className="flex gap-2">
                <div className="flex-1 bg-white border border-slate-100 rounded-xl p-2.5 shadow-sm">
                  <span className="text-[9px] font-bold text-slate-400 uppercase">Longest</span>
                  <div className="text-[14px] font-bold text-slate-800 flex items-center gap-1 mt-0.5">21 <span className="text-[10px] font-medium text-slate-500">days</span></div>
                </div>
                <div className="flex-1 bg-white border border-slate-100 rounded-xl p-2.5 shadow-sm">
                  <span className="text-[9px] font-bold text-slate-400 uppercase">Completed</span>
                  <div className="text-[14px] font-bold text-slate-800 flex items-center gap-1 mt-0.5">84 <span className="text-[10px] font-medium text-slate-500">tasks</span></div>
                </div>
              </div>
              
              {/* Mini Chart */}
              <div className="bg-white border border-slate-100 rounded-xl p-3 shadow-sm h-[70px] flex items-end justify-between px-4">
                {[40, 60, 30, 80, 50, 90, 70].map((h, i) => (
                  <motion.div 
                    key={i}
                    initial={{ height: 0 }}
                    whileInView={{ height: `${h}%` }}
                    transition={{ duration: 0.6, delay: i * 0.1 }}
                    className={`w-3 rounded-t-sm ${i === 6 ? 'bg-purple-500' : 'bg-purple-200'}`}
                  />
                ))}
              </div>
            </div>
            
          </div>
        </div>
      )
    }
  ];"""

pattern = re.compile(r"const beliefs = \[\s*\{.*?\}\s*\];", re.DOTALL)
new_content = pattern.sub(new_beliefs, content)

with open("src/sections/08_TaskAppShould.tsx", "w") as f:
    f.write(new_content)
