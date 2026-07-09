import re

with open("src/sections/05_VoiceFirst.tsx", "r") as f:
    content = f.read()

new_render = """  const renderPhoneCaptureScreen = () => {
    switch (animationStep) {
      case 0:
        // Widget Home Screen
        return (
          <div className="flex-1 bg-slate-900 p-6 flex flex-col justify-center items-center h-full text-center relative">
            <div className="absolute inset-0 bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:20px_20px] opacity-[0.05]" />
            <motion.div
              whileHover={{ scale: 1.03 }}
              className="bg-white/10 backdrop-blur-md border border-white/20 rounded-[32px] p-6 flex flex-col items-center justify-center gap-3 w-[160px] h-[160px] cursor-pointer shadow-2xl"
              onClick={() => handleStepClick(1)}
            >
              <div className="w-14 h-14 rounded-full bg-[#6D4AFF] flex items-center justify-center text-white shadow-[0_0_20px_rgba(109,74,255,0.4)]">
                <Mic className="w-7 h-7" />
              </div>
              <div className="flex flex-col">
                <span className="text-white text-[13px] font-bold tracking-wide">Ask Ardy</span>
                <span className="text-white/50 text-[10px] font-semibold mt-1 uppercase tracking-widest">Tap to record</span>
              </div>
            </motion.div>
          </div>
        );
      case 1:
        // Active Mic Screen
        return (
          <div className="flex-1 bg-white p-6 flex flex-col justify-between h-full text-left relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-32 bg-gradient-to-b from-[#6D4AFF]/5 to-transparent pointer-events-none" />
            
            <div className="flex items-center justify-between relative z-10">
              <span className="text-[10px] font-bold text-[#6D4AFF] uppercase tracking-wider flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-[#6D4AFF] animate-pulse" /> Listening
              </span>
              <span className="text-[11px] text-gray-400 font-bold font-mono">0:03</span>
            </div>
            
            <div className="flex flex-col items-center justify-center py-8 gap-6 text-center relative z-10">
              <div className="relative">
                <div className="w-20 h-20 rounded-full bg-[#6D4AFF]/10 flex items-center justify-center absolute inset-0 animate-ping" />
                <div className="w-20 h-20 rounded-full bg-gradient-to-b from-[#6D4AFF] to-[#5b3ce0] flex items-center justify-center text-white shadow-xl relative z-10">
                  <Mic className="w-8 h-8" />
                </div>
              </div>
              <span className="text-[13px] font-bold text-gray-800 animate-pulse">Say your commitment...</span>
            </div>

            <div className="bg-[#F7F7FA] p-4 rounded-[20px] border border-[#ECECEC] shadow-inner relative z-10">
              <p className="text-[13px] text-gray-600 font-medium leading-relaxed italic text-center">
                "Finish my portfolio <span className="font-bold text-[#6D4AFF] not-italic">tomorrow evening</span>"
              </p>
            </div>
          </div>
        );
      case 2:
        // Waveform Screen
        return (
          <div className="flex-1 bg-white p-6 flex flex-col justify-between h-full text-left relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-32 bg-gradient-to-b from-[#6D4AFF]/5 to-transparent pointer-events-none" />
            
            <div className="flex items-center justify-between relative z-10">
              <span className="text-[10px] font-bold text-[#6D4AFF] uppercase tracking-wider">Processing Audio</span>
              <span className="text-[11px] text-gray-400 font-bold font-mono">0:04</span>
            </div>

            {/* Realistic Pulsing Waveform */}
            <div className="flex-1 flex items-center justify-center gap-1 px-4 relative z-10">
              {[15, 30, 45, 60, 40, 70, 85, 65, 45, 25, 40, 55, 35, 20].map((val, idx) => (
                <motion.div
                  key={idx}
                  animate={{ height: [`${Math.max(10, val - 30)}px`, `${val}px`, `${Math.max(10, val - 30)}px`] }}
                  transition={{ duration: 0.8, repeat: Infinity, ease: "easeInOut", delay: idx * 0.05 }}
                  className="w-2 bg-gradient-to-b from-[#6D4AFF] to-[#8f75ff] rounded-full shadow-[0_0_8px_rgba(109,74,255,0.3)]"
                  style={{ height: `${val}px` }}
                />
              ))}
            </div>

            <div className="bg-[#6D4AFF]/5 border border-[#6D4AFF]/10 p-4 rounded-[20px] text-center relative z-10">
              <p className="text-[12px] text-[#6D4AFF] font-bold tracking-wide">
                Analyzing semantics...
              </p>
            </div>
          </div>
        );
      case 3:
        // Parsed Information
        return (
          <div className="flex-1 bg-white p-6 flex flex-col justify-between h-full text-left relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-[#6D4AFF]/5 rounded-bl-full pointer-events-none" />
            
            <div className="relative z-10 mb-6">
              <span className="text-[10px] font-bold text-[#6D4AFF] uppercase tracking-wider block mb-1">AI Parsing Engine</span>
              <h4 className="text-[15px] font-bold text-gray-800">Extracting timeline parameters...</h4>
            </div>

            <div className="flex flex-col gap-3 relative z-10">
              <motion.div 
                initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.1 }}
                className="bg-white border border-[#ECECEC] p-3.5 rounded-2xl flex items-center justify-between text-xs shadow-sm"
              >
                <span className="text-gray-400 font-bold uppercase tracking-wider text-[9px]">Task Title</span>
                <span className="font-bold text-gray-800">Finish portfolio</span>
              </motion.div>
              <motion.div 
                initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.3 }}
                className="bg-white border border-[#ECECEC] p-3.5 rounded-2xl flex items-center justify-between text-xs shadow-sm"
              >
                <span className="text-gray-400 font-bold uppercase tracking-wider text-[9px]">Due Date</span>
                <span className="font-bold text-gray-800">Tomorrow</span>
              </motion.div>
              <motion.div 
                initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.5 }}
                className="bg-white border border-[#ECECEC] p-3.5 rounded-2xl flex items-center justify-between text-xs shadow-sm"
              >
                <span className="text-gray-400 font-bold uppercase tracking-wider text-[9px]">Time Slot</span>
                <span className="font-bold text-gray-800">6:00 PM</span>
              </motion.div>
            </div>

            <div className="flex items-center justify-center text-[11px] font-bold text-gray-400 gap-2 mt-auto pb-2 relative z-10">
              <span className="w-3 h-3 rounded-full bg-[#6D4AFF]/20 flex items-center justify-center">
                <span className="w-1.5 h-1.5 rounded-full bg-[#6D4AFF] animate-ping" />
              </span>
              <span>Formatting commitment card</span>
            </div>
          </div>
        );
      case 4:
        // Created Task Card
        return (
          <div className="flex-1 bg-[#F7F7FA] p-6 flex flex-col justify-between h-full text-left relative overflow-hidden">
            {/* Confetti / Glow */}
            <div className="absolute top-0 left-0 w-full h-32 bg-gradient-to-b from-[#6D4AFF]/10 to-transparent pointer-events-none" />
            
            <div className="relative z-10 mb-4">
              <div className="flex items-center gap-1.5 text-[10px] font-bold text-[#6D4AFF] uppercase tracking-wider mb-1">
                <CheckCircle className="w-3.5 h-3.5" fill="currentColor" className="text-[#6D4AFF]" />
                <span className="text-[#6D4AFF]">Commitment Secured</span>
              </div>
              <h4 className="text-[18px] font-extrabold text-gray-800 leading-tight">Finish portfolio</h4>
              <p className="text-[11px] text-gray-500 font-bold mt-1 uppercase tracking-wide">Tomorrow at 6:00 PM</p>
            </div>

            <div className="relative z-10 flex flex-col gap-3">
              
              {/* Motivation Panel / Momentum */}
              <div className="bg-white border border-[#ECECEC] rounded-[20px] p-4 shadow-[0_8px_24px_rgba(0,0,0,0.04)] relative overflow-hidden">
                <div className="absolute top-0 right-0 w-24 h-24 bg-orange-400/10 rounded-bl-full blur-2xl" />
                <div className="flex items-center gap-3 mb-3 relative z-10">
                  <div className="relative w-10 h-10 flex items-center justify-center shrink-0">
                    <svg className="absolute inset-0 w-full h-full transform -rotate-90" viewBox="0 0 36 36">
                      <path d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" fill="none" stroke="#F3F4F6" strokeWidth="3" />
                      <motion.path 
                        initial={{ strokeDasharray: "0, 100" }}
                        animate={{ strokeDasharray: "85, 100" }}
                        transition={{ duration: 1.5, ease: "easeOut" }}
                        d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" fill="none" stroke="#F97316" strokeWidth="3" 
                      />
                    </svg>
                    <span className="text-[14px] font-bold text-orange-500">8</span>
                  </div>
                  <div>
                    <span className="text-[12px] font-bold text-gray-800 block">Day Streak</span>
                    <span className="text-[9px] text-gray-500 font-semibold leading-tight block mt-0.5">Completing this hits your 8-day streak!</span>
                  </div>
                </div>

                <div className="flex items-center gap-2.5 bg-[#F7F7FA] p-2.5 rounded-xl border border-[#ECECEC]/50 relative z-10">
                  <div className="flex -space-x-1.5 shrink-0">
                    <div className="w-5 h-5 rounded-full bg-blue-200 border-2 border-white flex items-center justify-center overflow-hidden"><img src="https://i.pravatar.cc/100?img=1" alt="user" className="w-full h-full object-cover" /></div>
                    <div className="w-5 h-5 rounded-full bg-emerald-200 border-2 border-white flex items-center justify-center overflow-hidden"><img src="https://i.pravatar.cc/100?img=2" alt="user" className="w-full h-full object-cover" /></div>
                    <div className="w-5 h-5 rounded-full bg-[#6D4AFF] border-2 border-white flex items-center justify-center"><span className="text-[6px] font-bold text-white">+2k</span></div>
                  </div>
                  <span className="text-[9px] font-bold text-gray-600 leading-tight">2,847 people completed a similar goal this week.</span>
                </div>
              </div>

              {/* AI Setup */}
              <div className="bg-[#6D4AFF]/5 border border-[#6D4AFF]/10 p-3 rounded-xl flex items-center gap-2 mt-1">
                <Volume2 className="w-4 h-4 text-[#6D4AFF]" />
                <span className="text-[10px] font-bold text-[#6D4AFF] uppercase tracking-wider">AI Escalation Active</span>
              </div>
            </div>

            <button
              className="w-full bg-[#111111] text-white text-[11px] font-bold py-3.5 mt-auto rounded-xl cursor-pointer shadow-md hover:bg-black transition-colors relative z-10"
              onClick={() => handleStepClick(0)}
            >
              Reset Simulation
            </button>
          </div>
        );
      default:
        return null;
    }
  };"""

pattern = re.compile(r"  const renderPhoneCaptureScreen = \(\) => \{.*?(?=  const steps = \[)  };", re.DOTALL)
new_content = pattern.sub(new_render + "\n\n", content)

with open("src/sections/05_VoiceFirst.tsx", "w") as f:
    f.write(new_content)
