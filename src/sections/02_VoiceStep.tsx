"use client";

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence, useMotionValue, useSpring, useTransform } from "motion/react";
import { Mic, CheckCircle2, ChevronRight, RefreshCw, ArrowLeft, Loader2, Sparkles, Heart, ListTodo, Target, Calendar, Pin } from "lucide-react";

interface VoiceStorylineProps {
  onBack: () => void;
  phase: 0 | 1 | 2 | 3 | 4;
  setPhase: (phase: 0 | 1 | 2 | 3 | 4) => void;
  onNextSection?: () => void;
}

// ─── Shared transition preset (used on every animated element) ───────────────
const SPRING = { type: "spring", stiffness: 280, damping: 30, mass: 0.8 } as const;
const SPRING_SLOW = { type: "spring", stiffness: 160, damping: 28, mass: 1 } as const;

// Direction-aware slide distances
const SLIDE = { enter: 48, exit: -48 };

// Premium 3D Pushpin Component
const PurplePushpin = () => (
  <div className="absolute top-[-16px] left-[-16px] z-30 select-none pointer-events-none drop-shadow-[2px_4px_6px_rgba(0,0,0,0.15)]">
    <svg width="42" height="42" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Pin needle */}
      <path d="M55 55 L80 80" stroke="#94a3b8" strokeWidth="6" strokeLinecap="round" />
      {/* Pin shadow on card */}
      <path d="M58 58 L72 72" stroke="rgba(0,0,0,0.2)" strokeWidth="8" strokeLinecap="round" />
      {/* Lower body (cylinder/neck) */}
      <path d="M42 42 L56 56" stroke="#4f46e5" strokeWidth="18" strokeLinecap="round" />
      <path d="M48 48 L52 52" stroke="#6366f1" strokeWidth="22" strokeLinecap="round" />
      {/* Pin head */}
      <circle cx="34" cy="34" r="18" fill="#818cf8" />
      <circle cx="34" cy="34" r="18" fill="url(#pinGrad)" />
      {/* Highlight */}
      <circle cx="28" cy="28" r="6" fill="white" opacity="0.6" />
      <defs>
        <radialGradient id="pinGrad" cx="30%" cy="30%" r="70%">
          <stop offset="0%" stopColor="#c7d2fe" />
          <stop offset="40%" stopColor="#6366f1" />
          <stop offset="100%" stopColor="#4338ca" />
        </radialGradient>
      </defs>
    </svg>
  </div>
);

// Staggered column transition variants for entering section 2
const colLeftVariants = {
  initial: { opacity: 0, x: -60, filter: "blur(4px)" },
  animate: { opacity: 1, x: 0, filter: "blur(0px)", transition: { type: "spring", stiffness: 180, damping: 22, delay: 0.15 } }
} as const;

const colCenterVariants = {
  initial: { opacity: 0, y: 50, scale: 0.95 },
  animate: { opacity: 1, y: 0, scale: 1, transition: { type: "spring", stiffness: 150, damping: 18, delay: 0.3 } }
} as const;

const colRightVariants = {
  initial: { opacity: 0, x: 60, filter: "blur(4px)" },
  animate: { opacity: 1, x: 0, filter: "blur(0px)", transition: { type: "spring", stiffness: 180, damping: 22, delay: 0.45 } }
} as const;

// Per-child stagger helper
const staggerChild = (i: number, dir: 1 | -1 = 1) => ({
  initial: { opacity: 0, y: dir * 20, filter: "blur(4px)" },
  animate: { opacity: 1, y: 0, filter: "blur(0px)" },
  exit: { opacity: 0, y: dir * -14, filter: "blur(3px)" },
  transition: { ...SPRING, delay: i * 0.07 },
});

export default function VoiceStoryline({ onBack, phase, setPhase, onNextSection }: VoiceStorylineProps) {

  const prevPhase = useRef(phase);
  const direction = useRef<1 | -1>(1); // +1 = forward, -1 = backward
  useEffect(() => {
    direction.current = phase > prevPhase.current ? 1 : -1;
    prevPhase.current = phase;
  }, [phase]);

  // Phase 1 states
  const [isSimulatingSpeech, setIsSimulatingSpeech] = useState(false);
  const [speechSimCompleted, setSpeechSimCompleted] = useState(false);
  const [simText, setSimText] = useState("");

  // Phase 2 states
  const [isSimulatingProcessing, setIsSimulatingProcessing] = useState(false);
  const [processingSimCompleted, setProcessingSimCompleted] = useState(false);

  // Phase 4 states
  const [isRecording, setIsRecording] = useState(false);
  const [userTranscript, setUserTranscript] = useState("");
  const [audioVolume, setAudioVolume] = useState<number[]>([10, 10, 10, 10, 10, 10, 10, 10]);
  const [createdTask, setCreatedTask] = useState<{ title: string; due: string; priority: string } | null>(null);

  // Refs
  const recognitionRef = useRef<any>(null);
  const audioContextRef = useRef<AudioContext | null>(null);
  const analyserRef = useRef<AnalyserNode | null>(null);
  const animationFrameRef = useRef<number | null>(null);
  const simTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const simIntervalRef = useRef<NodeJS.Timeout | null>(null);

  // ── Waveform ──────────────────────────────────────────────────────────────
  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isSimulatingSpeech || isRecording) {
      interval = setInterval(() => {
        setAudioVolume(Array.from({ length: 8 }, () => Math.floor(Math.random() * 45) + 12));
      }, 100);
    } else {
      setAudioVolume([10, 10, 10, 10, 10, 10, 10, 10]);
    }
    return () => clearInterval(interval);
  }, [isSimulatingSpeech, isRecording]);

  // ── Cleanup on unmount ────────────────────────────────────────────────────
  useEffect(() => {
    return () => {
      stopRecordingSession();
      if (simTimeoutRef.current) clearTimeout(simTimeoutRef.current);
      if (simIntervalRef.current) clearInterval(simIntervalRef.current);
    };
  }, []);

  // ── Scroll / swipe navigation ─────────────────────────────────────────────
  useEffect(() => {
    let lastScrollTime = 0;
    const scrollCooldown = 900;
    let touchStartY = 0;

    const handleWheel = (e: WheelEvent) => {
      const now = Date.now();
      if (now - lastScrollTime < scrollCooldown) return;
      if (e.deltaY > 20) {
        if (phase < 4) {
          setPhase((phase + 1) as any);
          lastScrollTime = now;
        } else if (phase === 4 && onNextSection) {
          onNextSection();
          lastScrollTime = now;
        }
      } else if (e.deltaY < -20) {
        if (phase > 0) { setPhase((phase - 1) as any); lastScrollTime = now; }
        else { onBack(); lastScrollTime = now; }
      }
    };
    const handleTouchStart = (e: TouchEvent) => { touchStartY = e.touches[0].clientY; };
    const handleTouchEnd = (e: TouchEvent) => {
      const now = Date.now();
      if (now - lastScrollTime < scrollCooldown) return;
      const diff = touchStartY - e.changedTouches[0].clientY;
      if (diff > 50) {
        if (phase < 4) {
          setPhase((phase + 1) as any);
          lastScrollTime = now;
        } else if (phase === 4 && onNextSection) {
          onNextSection();
          lastScrollTime = now;
        }
      } else if (diff < -50) {
        if (phase > 0) { setPhase((phase - 1) as any); lastScrollTime = now; }
        else { onBack(); lastScrollTime = now; }
      }
    };
    window.addEventListener("wheel", handleWheel, { passive: true });
    window.addEventListener("touchstart", handleTouchStart, { passive: true });
    window.addEventListener("touchend", handleTouchEnd, { passive: true });
    return () => {
      window.removeEventListener("wheel", handleWheel);
      window.removeEventListener("touchstart", handleTouchStart);
      window.removeEventListener("touchend", handleTouchEnd);
    };
  }, [phase, setPhase, onBack]);

  // ── Phase 1: speech sim ───────────────────────────────────────────────────
  const startSpeechSimulation = () => {
    if (isSimulatingSpeech || speechSimCompleted) return;
    setIsSimulatingSpeech(true);
    setSimText("");
    const fullText = "Finish my portfolio tomorrow evening.";
    let index = 0;
    if (simIntervalRef.current) clearInterval(simIntervalRef.current);
    simIntervalRef.current = setInterval(() => {
      if (index < fullText.length) {
        setSimText((prev) => prev + fullText[index]);
        index++;
      } else {
        if (simIntervalRef.current) { clearInterval(simIntervalRef.current); simIntervalRef.current = null; }
        setIsSimulatingSpeech(false);
        setSpeechSimCompleted(true);
      }
    }, 65);
  };

  // ── Phase 2: AI sim ───────────────────────────────────────────────────────
  const startProcessingSimulation = () => {
    if (isSimulatingProcessing || processingSimCompleted) return;
    setIsSimulatingProcessing(true);
    setTimeout(() => { setIsSimulatingProcessing(false); setProcessingSimCompleted(true); }, 2500);
  };

  // ── Phase 4: recording ────────────────────────────────────────────────────
  const startRecordingSession = async () => {
    setUserTranscript(""); setCreatedTask(null); setIsRecording(true);
    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (!SpeechRecognition) { runSimulatedPlayground(); return; }
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      setupLiveAudioAnalyser(stream);
      const recognition = new SpeechRecognition();
      recognition.continuous = false; recognition.interimResults = true; recognition.lang = "en-US";
      /* eslint-disable @typescript-eslint/no-explicit-any */
      recognition.onresult = (event: any) => {
        const transcript = Array.from(event.results).map((r: any) => r[0]).map((r: any) => r.transcript).join("");
        setUserTranscript(transcript);
      };
      /* eslint-enable @typescript-eslint/no-explicit-any */
      recognition.onerror = () => { stopRecordingSession(); runSimulatedPlayground(); };
      recognition.onend = () => { setIsRecording(false); stopAudioAnalyser(); generateUserTask(userTranscript || "Complete waitlist signup today"); };
      recognitionRef.current = recognition;
      recognition.start();
    } catch { runSimulatedPlayground(); }
  };

  const stopRecordingSession = () => {
    if (recognitionRef.current) recognitionRef.current.stop();
    setIsRecording(false); stopAudioAnalyser();
  };

  const runSimulatedPlayground = () => {
    setIsRecording(true);
    const fallbackText = "Book a flight to Paris next Monday at 9 AM";
    let index = 0; setUserTranscript("");
    const typeTimer = setInterval(() => {
      if (index < fallbackText.length) { setUserTranscript((prev) => prev + fallbackText[index]); index++; }
      else { clearInterval(typeTimer); setIsRecording(false); generateUserTask(fallbackText); }
    }, 60);
    simTimeoutRef.current = setTimeout(() => { clearInterval(typeTimer); setIsRecording(false); }, 6000);
  };

  const setupLiveAudioAnalyser = (stream: MediaStream) => {
    const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
    const context = new AudioContextClass();
    const source = context.createMediaStreamSource(stream);
    const analyser = context.createAnalyser(); analyser.fftSize = 32;
    source.connect(analyser);
    audioContextRef.current = context; analyserRef.current = analyser;
    const dataArray = new Uint8Array(analyser.frequencyBinCount);
    const update = () => {
      if (!analyserRef.current) return;
      analyserRef.current.getByteFrequencyData(dataArray);
      setAudioVolume(Array.from(dataArray.slice(0, 8)).map((v) => Math.max(10, Math.floor((v / 255) * 60))));
      animationFrameRef.current = requestAnimationFrame(update);
    };
    update();
  };

  const stopAudioAnalyser = () => {
    if (animationFrameRef.current) cancelAnimationFrame(animationFrameRef.current);
    if (audioContextRef.current) audioContextRef.current.close();
    audioContextRef.current = null; analyserRef.current = null;
    setAudioVolume([10, 10, 10, 10, 10, 10, 10, 10]);
  };

  const generateUserTask = (text: string) => {
    let title = text.replace(/tomorrow evening|next monday|today/i, "").trim();
    title = title.charAt(0).toUpperCase() + title.slice(1);
    let due = "Tomorrow, 6:00 PM";
    if (/next monday/i.test(text)) due = "Next Monday, 9:00 AM";
    else if (/today/i.test(text)) due = "Today, 5:00 PM";
    setCreatedTask({ title: title || "New Voice Commitment", due, priority: "High" });
  };

  const handlePhoneMockupClick = () => {
    if (phase === 1) {
      if (!isSimulatingSpeech && !speechSimCompleted) startSpeechSimulation();
      else if (speechSimCompleted) setPhase(2);
    } else if (phase === 2) {
      if (!isSimulatingProcessing && !processingSimCompleted) startProcessingSimulation();
      else if (processingSimCompleted) setPhase(3);
    } else if (phase === 3) setPhase(4);
  };

  const resetTutorial = () => {
    setPhase(0); setIsSimulatingSpeech(false); setSpeechSimCompleted(false); setSimText("");
    setIsSimulatingProcessing(false); setProcessingSimCompleted(false);
    setUserTranscript(""); setCreatedTask(null);
  };

  const getPhaseContent = () => {
    switch (phase) {
      case 0: return {
        badge: "HOW ARDY WORKS",
        title: <>From your thoughts<br />to <span className="text-[#5b3cc4] font-bold">real commitments.</span></>,
        desc: "Ardy listens, understands, and turns it into tasks—automatically.",
        mascotImg: "/assets/00_shared/ardy-sad.png",
        bubbleText: "Hey! Let me show you\nsomething cool.",
      };
      case 1: return {
        badge: "HOW ARDY WORKS",
        title: <>It starts with<br /><span className="text-[#5b3cc4] font-bold">your voice.</span></>,
        desc: "You speak naturally, just like talking to a friend.",
        mascotImg: "/assets/02_voice/ardy-curious.png",
        bubbleText: "Most task apps make you fill forms.",
      };
      case 2: return {
        badge: "HOW ARDY WORKS",
        title: <>I listen and<br /><span className="text-[#5b3cc4] font-bold">understand.</span></>,
        desc: "Ardy catches the important details and makes sense of what you said.",
        mascotImg: "/assets/00_shared/ardy-thinking.png",
        bubbleText: "Let me break that down.",
      };
      case 3: case 4: return {
        badge: phase === 3 ? "HOW ARDY WORKS" : "PLAYGROUND MODE",
        title: phase === 3
          ? <>And I turn it<br />into <span className="text-[#5b3cc4] font-bold">a task.</span></>
          : <>Just tell me<br /><span className="text-[#5b3cc4] font-bold">what’s on your mind.</span></>,
        desc: phase === 3
          ? "Your commitment is beautifully organized, scheduled, and ready for follow-ups."
          : "No forms. No categories. No setup. Ardy turns thoughts into commitments.",
        mascotImg: "/assets/00_shared/ardy-excited.png",
        bubbleText: phase === 3 ? "All set! I’ll remember this." : <Heart className="w-5 h-5 text-violet-500 fill-violet-500 inline" />,
      };
      default: return {
        badge: "HOW ARDY WORKS",
        title: <>From your thoughts<br />to <span className="text-[#5b3cc4] font-bold">real commitments.</span></>,
        desc: "Ardy listens, understands, and turns it into tasks—automatically.",
        mascotImg: "/assets/00_shared/ardy-sad.png",
        bubbleText: "Hey! Let me show you something cool.",
      };
    }
  };

  const content = getPhaseContent();
  const dir = direction.current;

  // ── CINEMATIC VARIANTS ────────────────────────────────────────────────────
  // Text column: slides in from the side based on nav direction
  const textVariants = {
    initial: { opacity: 0, x: dir * SLIDE.enter, filter: "blur(6px)" },
    animate: { opacity: 1, x: 0, filter: "blur(0px)", transition: { ...SPRING, delay: 0.04 } },
    exit:    { opacity: 0, x: dir * SLIDE.exit,  filter: "blur(4px)", transition: { ...SPRING, duration: 0.22 } },
  } as const;

  // Phone screen content: vertical slide within the phone
  const screenVariants = {
    initial: { opacity: 0, y: dir * 32, scale: 0.97 },
    animate: { opacity: 1, y: 0, scale: 1, transition: { ...SPRING, delay: 0.1 } },
    exit:    { opacity: 0, y: dir * -22, scale: 0.98, transition: { duration: 0.2, ease: "easeIn" as const } },
  } as const;

  // Right panel: slides in from right
  const rightVariants = {
    initial: { opacity: 0, x: 40, filter: "blur(5px)" },
    animate: { opacity: 1, x: 0, filter: "blur(0px)", transition: { ...SPRING, delay: 0.12 } },
    exit:    { opacity: 0, x: 20, filter: "blur(3px)", transition: { duration: 0.18 } },
  } as const;

  // Speech bubble: scale-pop
  const bubbleVariants = {
    initial: { opacity: 0, scale: 0.88, filter: "blur(3px)" },
    animate: { opacity: 1, scale: 1, filter: "blur(0px)", transition: { ...SPRING, delay: 0.18 } },
    exit:    { opacity: 0, scale: 0.94, filter: "blur(2px)", transition: { duration: 0.16 } },
  } as const;

  // Badge + CTA buttons: stagger
  const ctaVariants = (i: number) => ({
    initial: { opacity: 0, y: 14 },
    animate: { opacity: 1, y: 0, transition: { ...SPRING, delay: 0.12 + i * 0.08 } },
    exit:    { opacity: 0, y: -8, transition: { duration: 0.15 } },
  });

  // Waveform bar component with spring animation
  const WaveBar = ({ vol, idx }: { vol: number; idx: number }) => (
    <motion.div
      animate={{ height: `${vol}%` }}
      transition={{ type: "spring", stiffness: 220, damping: 14, delay: idx * 0.012 }}
      className="w-1.5 bg-[#5b3cc4] rounded-full min-h-[4px]"
    />
  );

  return (
    <div className="w-full flex-1 flex flex-col justify-start relative overflow-hidden px-6 lg:px-10 z-20 py-2">

      {/* ── Header ───────────────────────────────────────────────────────────── */}
      <div className="w-full max-w-[1440px] mx-auto flex items-center justify-between py-4 z-30">
        <button
          onClick={onBack}
          className="flex items-center space-x-2 text-sm font-semibold text-[#1c0b49]/80 hover:text-[#5b3cc4] transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Hero</span>
        </button>

        {/* Progress tracker */}
        <div className="flex items-center space-x-4 md:space-x-8 bg-white/70 backdrop-blur-md px-6 py-2.5 rounded-full shadow-[0_5px_20px_rgba(0,0,0,0.03)] border border-violet-100/50">
          {[
            { step: 0, label: "See how it works" },
            { step: 1, label: "Speak" },
            { step: 2, label: "Understand" },
            { step: 3, label: "Task Created" },
          ].map((item) => (
            <button
              key={item.step}
              onClick={() => setPhase(item.step as any)}
              className={`flex items-center space-x-1.5 text-xs md:text-sm font-medium transition-all cursor-pointer border-none bg-transparent outline-none ${
                phase === item.step || (item.step === 3 && phase === 4)
                  ? "text-[#5b3cc4]"
                  : phase > item.step ? "text-[#1c0b49]/60" : "text-gray-400"
              }`}
            >
              <motion.span
                animate={{
                  backgroundColor: phase === item.step || (item.step === 3 && phase === 4)
                    ? "#5b3cc4"
                    : phase > item.step ? "#ede9fe" : "#f3f4f6",
                  color: phase === item.step || (item.step === 3 && phase === 4)
                    ? "#ffffff"
                    : phase > item.step ? "#1c0b49" : "#9ca3af",
                  scale: phase === item.step || (item.step === 3 && phase === 4) ? 1.15 : 1,
                }}
                transition={SPRING}
                className="w-5 h-5 rounded-full flex items-center justify-center text-[10px] md:text-xs font-semibold"
              >
                {item.step + 1}
              </motion.span>
              <span className="hidden sm:inline">{item.label}</span>
            </button>
          ))}
        </div>

        {phase > 0 ? (
          <motion.button
            initial={{ opacity: 0, scale: 0.85 }} animate={{ opacity: 1, scale: 1 }} transition={SPRING}
            onClick={resetTutorial}
            className="flex items-center space-x-1.5 bg-[#5b3cc4] hover:bg-[#4d30ab] text-white text-[12px] font-semibold px-4.5 py-2 rounded-full shadow-xs cursor-pointer transition-all hover:scale-102"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            <span>Restart Tour</span>
          </motion.button>
        ) : (
          <div className="w-20" />
        )}
      </div>

      {/* ── Main grid ────────────────────────────────────────────────────────── */}
      <main className="w-full max-w-[1440px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch flex-1 min-h-0 py-2">

        {/* ════ LEFT COLUMN ════════════════════════════════════════════════════ */}
        <motion.div 
          variants={colLeftVariants}
          initial="initial"
          animate="animate"
          className="lg:col-span-4 flex flex-col justify-start space-y-6 py-2 text-left"
        >

          {/* Text block with direction-aware slide */}
          <div className="min-h-[200px] sm:min-h-[220px] md:min-h-[260px] lg:min-h-[280px] flex flex-col justify-start relative">
            <AnimatePresence mode="popLayout" custom={dir}>
              <motion.div
                key={`text-${phase}`}
                variants={textVariants}
                initial="initial"
                animate="animate"
                exit="exit"
                className="flex flex-col w-full"
              >
                {/* Badge */}
                <motion.div
                  variants={ctaVariants(0)}
                  initial="initial" animate="animate" exit="exit"
                  className="inline-block bg-[#efe8ff] text-[#5b3cc4] border border-violet-200/50 rounded-full px-3 py-1 text-[10px] md:text-xs font-bold tracking-wider mb-4 w-fit"
                >
                  {content.badge}
                </motion.div>

                {/* Headline */}
                <motion.h2
                  variants={ctaVariants(1)}
                  initial="initial" animate="animate" exit="exit"
                  className="font-display font-bold text-[38px] md:text-[46px] lg:text-[50px] xl:text-[56px] leading-[1.1] tracking-[-0.03em] text-[#1c0b49] mb-4 whitespace-pre-line"
                >
                  {content.title}
                </motion.h2>

                {/* Desc */}
                <motion.p
                  variants={ctaVariants(2)}
                  initial="initial" animate="animate" exit="exit"
                  className="text-base md:text-lg lg:text-[17px] font-normal text-[#1c0b49]/70 mb-2 leading-relaxed max-w-[340px]"
                >
                  {content.desc}
                </motion.p>

                {/* CTAs */}
                {phase === 0 && (
                  <motion.div variants={ctaVariants(3)} initial="initial" animate="animate" exit="exit" className="flex flex-col space-y-4 mt-4">
                    <button
                      onClick={() => setPhase(1)}
                      className="bg-[#5b3cc4] hover:bg-[#4d30ab] text-white text-sm font-semibold px-8 py-3.5 rounded-full shadow-md flex items-center space-x-2 w-fit group cursor-pointer transition-all hover:scale-103 mt-4"
                    >
                      <span>See How It Works</span>
                      <ChevronRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                    </button>
                    <motion.svg
                      width="130" height="70" viewBox="0 0 130 70" fill="none"
                      className="text-[#5b3cc4]/60 ml-20 select-none pointer-events-none hidden lg:block"
                      initial={{ opacity: 0, scale: 0.8, pathLength: 0 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: 0.9, duration: 0.6 }}
                    >
                      <path d="M10,10 C35,25 55,5 65,25 C73,45 50,55 57,35 C63,15 90,15 110,25" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
                      <path d="M100,20 L110,25 L103,32" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                    </motion.svg>
                  </motion.div>
                )}

                {phase === 1 && speechSimCompleted && (
                  <motion.button
                    variants={ctaVariants(3)} initial="initial" animate="animate" exit="exit"
                    onClick={() => setPhase(2)}
                    className="bg-[#5b3cc4] hover:bg-[#4d30ab] text-white text-sm font-semibold px-8 py-3.5 rounded-full shadow-md flex items-center space-x-2 w-fit group cursor-pointer transition-all hover:scale-103 mt-4"
                  >
                    <span>Next: AI Understanding</span>
                    <ChevronRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                  </motion.button>
                )}

                {phase === 2 && processingSimCompleted && (
                  <motion.button
                    variants={ctaVariants(3)} initial="initial" animate="animate" exit="exit"
                    onClick={() => setPhase(3)}
                    className="bg-[#5b3cc4] hover:bg-[#4d30ab] text-white text-sm font-semibold px-8 py-3.5 rounded-full shadow-md flex items-center space-x-2 w-fit group cursor-pointer transition-all hover:scale-103 mt-4"
                  >
                    <span>Next: Create Task</span>
                    <ChevronRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                  </motion.button>
                )}

                {phase === 3 && (
                  <motion.button
                    variants={ctaVariants(3)} initial="initial" animate="animate" exit="exit"
                    onClick={() => setPhase(4)}
                    className="bg-[#5b3cc4] hover:bg-[#4d30ab] text-white text-sm font-semibold px-8 py-3.5 rounded-full shadow-md flex items-center space-x-2 w-fit group cursor-pointer transition-all hover:scale-103 mt-4"
                  >
                    <span>Try It Yourself</span>
                    <ChevronRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                  </motion.button>
                )}
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Mascot + speech bubble (appears from phase 1) */}
          <AnimatePresence>
            {phase >= 1 && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 10 }}
                transition={SPRING_SLOW}
                className="relative flex items-center justify-start w-full mt-4 min-h-[220px] lg:min-h-[260px]"
              >
                <div className="absolute inset-0 scale-[1.2] rounded-full bg-gradient-to-r from-violet-300/15 via-purple-300/15 to-pink-300/15 blur-[100px] -z-10" />

                <div className="relative select-none flex items-center space-x-4">
                  {/* Mascot: layoutId ensures it morphs from center to left */}
                  <motion.img
                    layoutId="ardy-mascot"
                    transition={SPRING_SLOW}
                    whileHover={{ scale: 1.06, rotate: -1 }}
                    src={content.mascotImg}
                    alt="Ardygo mascot"
                    className="w-auto h-auto max-h-[28vh] lg:max-h-[34vh] object-contain cursor-pointer mix-blend-multiply"
                  />

                  {/* Speech bubble */}
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={`bubble-${phase}`}
                      layoutId="ardy-speech-bubble"
                      variants={bubbleVariants}
                      initial="initial" animate="animate" exit="exit"
                      className="relative bg-[#efe8ff]/95 backdrop-blur-2xl px-6 py-4.5 rounded-[22px] rounded-bl-xs shadow-[0_15px_45px_rgba(80,54,155,0.06)] flex items-center justify-center max-w-[280px] lg:max-w-[320px]"
                    >
                      <span className="text-base md:text-lg lg:text-[19px] font-semibold text-[#1c0b49] leading-snug text-center flex items-center justify-center whitespace-pre-line">
                        {content.bubbleText}
                      </span>
                      <div className="absolute left-[-5px] bottom-[25%] w-2.5 h-2.5 bg-[#efe8ff] shadow-[-2px_2px_2px_rgba(0,0,0,0.01)] rotate-45 transform" />
                    </motion.div>
                  </AnimatePresence>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>

        {/* ════ CENTER COLUMN: Phone mockup ════════════════════════════════════ */}
        <motion.div 
          variants={colCenterVariants}
          initial="initial"
          animate="animate"
          className="lg:col-span-4 flex flex-col items-center justify-center py-2 h-full z-20"
        >

          {phase === 0 ? (
            /* Phase 0: mascot in center */
            <div className="relative select-none flex items-center justify-center w-full min-h-[40vh] lg:min-h-[50vh]">
              <div className="absolute inset-0 scale-[1.3] rounded-full bg-gradient-to-r from-violet-300/20 via-purple-300/15 to-pink-300/15 blur-[120px] -z-10" />
              <div className="relative flex items-center justify-center">
                <motion.img
                  layoutId="ardy-mascot"
                  src={content.mascotImg}
                  alt="Ardygo mascot"
                  className="w-auto h-auto max-h-[45vh] lg:max-h-[50vh] xl:max-h-[55vh] object-contain cursor-pointer mix-blend-multiply"
                  whileHover={{ scale: 1.05, rotate: 1 }}
                  transition={SPRING_SLOW}
                />

                {/* Phase-0 speech bubble */}
                <motion.div
                  layoutId="ardy-speech-bubble"
                  transition={SPRING_SLOW}
                  className="absolute top-[10%] left-[62%] md:left-[66%] lg:left-[70%] bg-white px-5 py-4 rounded-[22px] border border-violet-100/50 shadow-[0_15px_40px_rgba(80,54,155,0.05)] flex flex-col justify-center w-[180px] sm:w-[210px] z-20"
                >
                  <div className="text-left leading-tight">
                    <span className="block text-[#5b3cc4] font-bold text-base md:text-[17px] mb-0.5">Hey!</span>
                    <span className="text-xs md:text-sm font-semibold text-[#1c0b49]">Let me show you<br />something cool.</span>
                  </div>
                  <div className="absolute left-[-4px] bottom-[15%] w-2.5 h-2.5 bg-white border-l border-b border-violet-100/50 rotate-45 transform" />
                </motion.div>
              </div>
            </div>
          ) : (
            /* Phase 1–4: phone mockup */
            <motion.div
              layoutId="iphone-mockup"
              transition={SPRING_SLOW}
              onClick={handlePhoneMockupClick}
              className="relative w-[310px] md:w-[340px] shrink-0 cursor-pointer"
              whileHover={{ scale: 1.015 }}
            >
              {/* Spacer */}
              <img src="/assets/00_shared/phone-mockup.png" alt="" className="w-full h-auto block select-none pointer-events-none opacity-0" />

              {/* Screen window */}
              <div className="absolute top-[2.2%] bottom-[2.2%] left-[4.5%] right-[4.5%] rounded-[30px] md:rounded-[34px] bg-[#fcfbff] overflow-hidden flex flex-col justify-start p-5 pt-8 text-[#1c0b49] z-10">
                <AnimatePresence mode="wait" custom={dir}>

                  {/* ── Step 1: Speak ──────────────────────────────────────── */}
                  {phase === 1 && (
                    <motion.div
                      key="step1"
                      variants={screenVariants}
                      initial="initial" animate="animate" exit="exit"
                      className="flex-1 flex flex-col items-center justify-between py-6 px-3 text-center relative"
                    >
                      <motion.div {...staggerChild(0)} className="space-y-1">
                        <span className="text-[11px] font-bold text-[#1c0b49]/40 uppercase tracking-[0.15em] block">You don’t have to.</span>
                        <h3 className="text-[26px] font-extrabold text-[#5b3cc4] tracking-tight mt-1">Just talk.</h3>
                      </motion.div>

                      {/* Waveform / Idle Dots */}
                      <motion.div {...staggerChild(1)} className="flex items-center justify-center h-16 w-full px-4 my-2">
                        {isSimulatingSpeech ? (
                          <div className="flex items-end justify-center space-x-1.5 h-full">
                            {audioVolume.map((vol, idx) => <WaveBar key={idx} vol={vol} idx={idx} />)}
                          </div>
                        ) : (
                          <div className="flex items-center justify-center space-x-2">
                            {Array.from({ length: 8 }).map((_, i) => (
                              <motion.div
                                key={i}
                                initial={{ scale: 0.8, opacity: 0.5 }}
                                animate={{ scale: [0.8, 1.2, 0.8], opacity: [0.5, 1, 0.5] }}
                                transition={{
                                  repeat: Infinity,
                                  duration: 2.2,
                                  ease: "easeInOut",
                                  delay: i * 0.15
                                }}
                                className="w-1.5 h-1.5 rounded-full bg-[#5b3cc4]"
                              />
                            ))}
                          </div>
                        )}
                      </motion.div>

                      <motion.div {...staggerChild(2)} className="flex flex-col items-center justify-center space-y-4 w-full relative">
                        <AnimatePresence mode="wait">
                          {isSimulatingSpeech ? (
                            <motion.div
                              key="typing"
                              initial={{ opacity: 0, scale: 0.95, y: 8 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.95, y: -8 }}
                              transition={SPRING}
                              className="bg-[#efe8ff]/90 p-4 rounded-[20px] shadow-xs text-sm font-semibold leading-relaxed text-center w-full min-h-[72px] flex items-center justify-center border border-violet-100 max-w-[240px]"
                            >
                              <span>"{simText}"</span>
                            </motion.div>
                          ) : speechSimCompleted ? (
                            <motion.button
                              key="next"
                              initial={{ opacity: 0, y: 12, scale: 0.95 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: -8 }}
                              transition={SPRING}
                              onClick={() => setPhase(2)}
                              className="w-full bg-[#1c0b49] hover:bg-[#2b1860] text-white font-bold text-[11px] py-3.5 px-6 rounded-full shadow-md uppercase tracking-wider transition-colors cursor-pointer"
                            >
                              Next: AI Understanding
                            </motion.button>
                          ) : (
                            <motion.div
                              key="mic-container"
                              initial={{ opacity: 0, scale: 0.85 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.85 }}
                              className="relative flex items-center justify-center w-36 h-36 shrink-0"
                            >
                              {/* Wave Ripple Rings */}
                              {[0, 1, 2].map((i) => (
                                <motion.div
                                  key={i}
                                  initial={{ scale: 0.45, opacity: 0.8 }}
                                  animate={{ scale: 1, opacity: 0 }}
                                  transition={{
                                    duration: 2.5,
                                    repeat: Infinity,
                                    ease: "easeOut",
                                    delay: i * 0.8,
                                  }}
                                  className="absolute w-full h-full rounded-full border border-white/40 pointer-events-none"
                                />
                              ))}
                              
                              {/* Central Mic Button */}
                              <motion.button
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                                onClick={startSpeechSimulation}
                                className="relative w-16 h-16 rounded-full bg-gradient-to-b from-[#8b5cf6] to-[#4c2bc6] text-white flex items-center justify-center shadow-lg shadow-violet-500/20 cursor-pointer shrink-0 z-10"
                              >
                                <Mic className="w-6 h-6 fill-white text-white" />
                              </motion.button>
                            </motion.div>
                          )}
                        </AnimatePresence>
                        
                        {!isSimulatingSpeech && !speechSimCompleted && (
                          <div className="flex items-center justify-center space-x-1.5 text-[11px] text-[#1c0b49]/40 font-bold tracking-tight">
                            <span className="w-1.5 h-1.5 rounded-full bg-violet-400" />
                            <span>Click the mic to start</span>
                          </div>
                        )}
                      </motion.div>

                      {/* Decorative Corner Sparkles */}
                      {!isSimulatingSpeech && !speechSimCompleted && (
                        <>
                          {/* Left sparkles */}
                          <div className="absolute bottom-2 left-[-4px] w-14 h-12 pointer-events-none select-none">
                            <div className="absolute top-[10%] left-[10%] w-1.5 h-1.5 rounded-full bg-[#e879f9] opacity-80" />
                            <div className="absolute top-[45%] left-[45%] w-2 h-2 bg-[#6366f1] rotate-45 transform opacity-90" />
                            <div className="absolute top-[75%] left-[80%] w-2 h-2 bg-[#fbbf24] rotate-45 transform opacity-95" />
                          </div>
                          {/* Right sparkles */}
                          <div className="absolute bottom-2 right-[-4px] w-14 h-12 pointer-events-none select-none">
                            <div className="absolute top-[10%] right-[10%] w-2 h-2 bg-[#fb923c] rotate-45 transform opacity-80" />
                            <div className="absolute top-[45%] right-[45%] w-1.5 h-1.5 rounded-full bg-[#a78bfa] opacity-90" />
                            <div className="absolute top-[75%] right-[80%] w-2 h-2 bg-[#f59e0b] rotate-45 transform opacity-95" />
                          </div>
                        </>
                      )}
                    </motion.div>
                  )}

                  {/* ── Step 2: Understand ─────────────────────────────────── */}
                  {phase === 2 && (
                    <motion.div
                      key="step2"
                      variants={screenVariants}
                      initial="initial" animate="animate" exit="exit"
                      className="flex-1 flex flex-col items-center justify-between px-5 pt-13 pb-8 relative"
                    >
                      <motion.div {...staggerChild(0)} className="flex flex-col items-center space-y-3 text-center w-full pt-0">
                        <div className="flex items-center space-x-1.5 text-[#5b3cc4]">
                          <Sparkles className="w-4 h-4 animate-pulse" />
                          <span className="text-[12px] font-black uppercase tracking-[0.18em]">Listening...</span>
                        </div>
                        {/* Apple-style big headline */}
                        <h3 className="text-[38px] md:text-[42px] font-black tracking-tight text-[#1c0b49] leading-[1.08] mt-1.5">
                          I heard you.
                        </h3>
                        <div className="flex items-center justify-center space-x-1 h-8 w-full max-w-[180px] my-1">
                          {[22, 38, 28, 45, 32, 50, 18, 38].map((h, i) => (
                            <motion.div
                              key={i}
                              initial={{ height: 0 }}
                              animate={{ height: `${h}%` }}
                              transition={{ ...SPRING, delay: i * 0.04 }}
                              className="w-1.5 bg-[#5b3cc4] rounded-full"
                            />
                          ))}
                        </div>
                        <p className="text-[15px] leading-relaxed mt-3 max-w-[245px] text-[#1c0b49]/75 font-semibold">
                          You said: <span className="font-bold text-[#1c0b49]">"Finish my <span className="text-[#5b3cc4]">portfolio</span> <span className="text-[#5b3cc4]">tomorrow evening.</span>"</span>
                        </p>
                      </motion.div>

                      <motion.div {...staggerChild(1)} className="w-full flex flex-col flex-1 justify-end pb-3.5 my-2.5">
                        <AnimatePresence mode="wait">
                          {!isSimulatingProcessing && !processingSimCompleted ? (
                            <motion.button
                              key="extract-btn"
                              initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }}
                              transition={SPRING}
                              onClick={startProcessingSimulation}
                              className="w-full bg-[#5b3cc4] hover:bg-[#4d30ab] text-white font-bold text-[13px] py-4 rounded-full shadow-lg hover:shadow-xl cursor-pointer uppercase tracking-wider transition-all duration-200"
                            >
                              Extract Details
                            </motion.button>
                          ) : isSimulatingProcessing ? (
                            <motion.div
                              key="processing"
                              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                              className="w-full rounded-[24px] p-5 text-left space-y-4 bg-white border border-violet-100/80 shadow-[0_15px_40px_rgba(91,60,196,0.1)]"
                            >
                              <span className="text-[11px] font-bold text-[#5b3cc4] uppercase tracking-widest flex items-center gap-2">
                                <Loader2 className="w-3.5 h-3.5 animate-spin" /> Ardy is parsing...
                              </span>
                              <div className="space-y-3 border-t border-violet-50 pt-3.5 text-[13px] w-full">
                                {[
                                  ["✅ Task", "..."],
                                  ["📅 When", "..."],
                                  ["🚩 Priority", "..."],
                                ].map(([label, val], i) => (
                                  <motion.div
                                    key={i}
                                    initial={{ opacity: 0, x: -8 }} animate={{ opacity: 1, x: 0 }}
                                    transition={{ ...SPRING, delay: i * 0.12 }}
                                    className="flex items-center justify-between w-full border-t border-violet-50/50 pt-2.5 first:border-t-0 first:pt-0"
                                  >
                                    <div className="text-gray-500 font-semibold flex items-center gap-1.5">{label}</div>
                                    <div className="font-extrabold text-[#1c0b49] text-right">
                                      <motion.span animate={{ opacity: [0.3, 1, 0.3] }} transition={{ repeat: Infinity, duration: 1 }}>{val}</motion.span>
                                    </div>
                                  </motion.div>
                                ))}
                              </div>
                            </motion.div>
                          ) : (
                            <motion.div
                              key="result"
                              initial={{ opacity: 0, scale: 0.95, y: 8 }} animate={{ opacity: 1, scale: 1, y: 0 }}
                              transition={SPRING}
                              className="w-full rounded-[24px] p-5 text-left space-y-4 bg-white border border-violet-100/80 shadow-[0_15px_40px_rgba(91,60,196,0.1)]"
                            >
                              <span className="text-[11px] font-bold text-[#5b3cc4] uppercase tracking-widest block">
                                I found the key details:
                              </span>
                              <div className="space-y-3 border-t border-violet-50 pt-3.5 text-[13px] w-full">
                                {[
                                  { icon: "✅", label: "Task", val: "Finish Portfolio", cls: "" },
                                  { icon: "📅", label: "When", val: "Tomorrow Evening", cls: "" },
                                  { icon: "🚩", label: "Priority", val: "Medium", cls: "text-[#5b3cc4]" },
                                ].map(({ icon, label, val, cls }, i) => (
                                  <motion.div
                                    key={i}
                                    initial={{ opacity: 0, x: -12 }} animate={{ opacity: 1, x: 0 }}
                                    transition={{ ...SPRING, delay: i * 0.1 }}
                                    className="flex items-center justify-between w-full border-t border-violet-50/50 pt-2.5 first:border-t-0 first:pt-0"
                                  >
                                    <div className="text-gray-500 font-semibold flex items-center gap-1.5">{icon} {label}</div>
                                    <div className={`font-extrabold text-right ${cls || "text-[#1c0b49]"}`}>{val}</div>
                                  </motion.div>
                                ))}
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </motion.div>

                      <AnimatePresence>
                        {processingSimCompleted && (
                          <motion.button
                            initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }}
                            transition={SPRING}
                            onClick={() => setPhase(3)}
                            className="w-full bg-[#1c0b49] hover:bg-[#2b1860] text-white font-bold text-[11px] py-3.5 px-6 rounded-full shadow-md uppercase tracking-wider transition-colors cursor-pointer"
                          >
                            Next: Create Task
                          </motion.button>
                        )}
                      </AnimatePresence>
                    </motion.div>
                  )}

                  {/* ── Step 3: Task Created ──────────────────────────────── */}
                  {phase === 3 && (
                    <motion.div
                      key="step3"
                      variants={screenVariants}
                      initial="initial" animate="animate" exit="exit"
                      className="flex-1 flex flex-col justify-between py-6 px-2 text-center"
                    >
                      <motion.div {...staggerChild(0)} className="flex flex-col items-center space-y-1 w-full">
                        <motion.div
                          initial={{ scale: 0.7, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}
                          transition={{ type: "spring", stiffness: 400, damping: 20, delay: 0.15 }}
                          className="flex items-center space-x-1.5 text-emerald-500 bg-emerald-50 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider"
                        >
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          <span>Task Created</span>
                        </motion.div>
                        <span className="text-[11px] text-gray-400 font-medium pt-1">Commitment Saved</span>
                      </motion.div>

                      <motion.div {...staggerChild(1)} className="bg-white/90 border border-violet-100 p-4 rounded-[24px] shadow-sm w-full space-y-3.5 text-left my-4">
                        <div className="flex flex-col">
                          <span className="text-[9px] font-semibold text-[#5b3cc4] uppercase tracking-widest">Commitment</span>
                          <h4 className="text-base font-bold text-[#1c0b49] leading-tight">Finish Portfolio</h4>
                        </div>
                        <div className="space-y-2 text-xs border-t border-violet-50/50 pt-3">
                          {[
                            { label: "Schedule", val: "Tomorrow • 6:00 PM", cls: "text-gray-700" },
                            { label: "Urgency",  val: "Medium", cls: "text-[#5b3cc4]" },
                          ].map(({ label, val, cls }, i) => (
                            <motion.div
                              key={i}
                              initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }}
                              transition={{ ...SPRING, delay: 0.2 + i * 0.1 }}
                              className="flex justify-between"
                            >
                              <span className="text-gray-400">{label}</span>
                              <span className={`font-semibold text-right ${cls}`}>{val}</span>
                            </motion.div>
                          ))}
                        </div>
                      </motion.div>

                      <motion.button
                        {...staggerChild(2)}
                        onClick={() => setPhase(4)}
                        className="bg-[#5b3cc4] hover:bg-[#4d30ab] text-white font-bold text-xs py-3.5 rounded-full shadow-md cursor-pointer transition-colors w-full uppercase tracking-wider"
                      >
                        Try Interactive Playground
                      </motion.button>
                    </motion.div>
                  )}

                  {/* ── Step 4: Playground ─────────────────────────────────── */}
                  {phase === 4 && (
                    <motion.div
                      key="step4"
                      variants={screenVariants}
                      initial="initial" animate="animate" exit="exit"
                      className="flex-1 flex flex-col justify-between py-2 text-center"
                    >
                      <motion.div {...staggerChild(0)} className="flex flex-col items-center space-y-1">
                        <span className="text-xs font-bold text-[#5b3cc4] uppercase tracking-widest">Talk to Ardy</span>
                        <h4 className="text-xs font-medium text-gray-400">Tell Ardygo a task</h4>
                      </motion.div>

                      <AnimatePresence mode="wait">
                        {isRecording ? (
                          <motion.div
                            key="recording"
                            initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.95 }}
                            transition={SPRING}
                            className="flex flex-col items-center space-y-3 my-2"
                          >
                            <div className="flex items-end justify-center space-x-1 h-12 w-full">
                              {audioVolume.map((vol, idx) => <WaveBar key={idx} vol={vol} idx={idx} />)}
                            </div>
                            <span className="text-[10px] text-red-500 font-bold animate-pulse uppercase tracking-wider">Listening...</span>
                          </motion.div>
                        ) : createdTask ? (
                          <motion.div
                            key="task"
                            initial={{ opacity: 0, y: 16, scale: 0.97 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, scale: 0.97 }}
                            transition={SPRING}
                            className="bg-[#efe8ff]/95 border border-violet-100 p-4 rounded-[22px] shadow-sm w-full space-y-3 text-left my-2"
                          >
                            <div className="flex items-center space-x-1 text-emerald-500 mb-1">
                              <CheckCircle2 className="w-3.5 h-3.5" />
                              <span className="text-[9px] font-bold uppercase tracking-wider">AI Extracted Task</span>
                            </div>
                            <h4 className="text-sm font-bold tracking-tight text-[#1c0b49] leading-tight">{createdTask.title}</h4>
                            <div className="flex flex-col text-[11px] space-y-1.5 pt-2 border-t border-violet-200/40 text-gray-700">
                              {[
                                { label: "Schedule", val: createdTask.due, cls: "" },
                                { label: "Priority",  val: createdTask.priority, cls: "text-[#5b3cc4]" },
                              ].map(({ label, val, cls }, i) => (
                                <motion.div
                                  key={i}
                                  initial={{ opacity: 0, x: -8 }} animate={{ opacity: 1, x: 0 }}
                                  transition={{ ...SPRING, delay: i * 0.08 }}
                                  className="flex justify-between"
                                >
                                  <span className="text-gray-400">{label}</span>
                                  <span className={`font-semibold ${cls}`}>{val}</span>
                                </motion.div>
                              ))}
                            </div>
                          </motion.div>
                        ) : (
                          <motion.div
                            key="empty"
                            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                            className="bg-violet-50/50 border border-dashed border-violet-200 p-4 rounded-[20px] text-center w-full min-h-[100px] flex items-center justify-center my-2"
                          >
                            <span className="text-xs text-gray-400 font-semibold leading-relaxed">
                              "Call my mom tomorrow at 10 AM"<br />or click below to speak anything!
                            </span>
                          </motion.div>
                        )}
                      </AnimatePresence>

                      <AnimatePresence>
                        {userTranscript && (
                          <motion.div
                            initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 4 }}
                            transition={SPRING}
                            className="bg-white/80 p-3 rounded-[16px] shadow-xs text-xs font-semibold leading-relaxed text-center w-full min-h-[50px] flex items-center justify-center border border-violet-50/50 max-h-[80px] overflow-y-auto"
                          >
                            <span>"{userTranscript}"</span>
                          </motion.div>
                        )}
                      </AnimatePresence>

                      <motion.div {...staggerChild(3)} className="flex flex-col space-y-2">
                        <motion.button
                          whileHover={{ scale: 1.03 }}
                          whileTap={{ scale: 0.97 }}
                          onClick={isRecording ? stopRecordingSession : startRecordingSession}
                          animate={{ backgroundColor: isRecording ? "#ef4444" : "#5b3cc4" }}
                          transition={{ duration: 0.25 }}
                          className={`w-full flex items-center justify-center space-x-2 py-3.5 rounded-full font-bold text-xs uppercase tracking-wider shadow-md cursor-pointer text-white`}
                        >
                          <Mic className="w-4 h-4" />
                          <span>{isRecording ? "Stop Recording" : "Click to Speak"}</span>
                        </motion.button>

                        <AnimatePresence>
                          {createdTask && (
                            <motion.button
                              initial={{ opacity: 0, scale: 0.85 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.85 }}
                              onClick={() => { setCreatedTask(null); setUserTranscript(""); }}
                              className="text-[11px] font-bold text-[#5b3cc4] hover:text-[#4d30ab] transition-colors cursor-pointer py-0.5"
                            >
                              Clear Task
                            </motion.button>
                          )}
                        </AnimatePresence>

                        {onNextSection && (
                          <button
                            onClick={onNextSection}
                            className="text-[11px] font-bold text-[#5b3cc4]/70 hover:text-[#5b3cc4] transition-colors cursor-pointer py-1 flex items-center justify-center space-x-1 mt-1 mx-auto"
                          >
                            <span>See What Happens Next</span>
                            <span>→</span>
                          </button>
                        )}
                      </motion.div>
                    </motion.div>
                  )}

                </AnimatePresence>
              </div>

              {/* Phone frame overlay */}
              <img src="/assets/00_shared/phone-mockup.png" alt="" className="absolute inset-0 w-full h-full object-contain pointer-events-none z-20" />
            </motion.div>
          )}
        </motion.div>

        {/* ════ RIGHT COLUMN ═══════════════════════════════════════════════════ */}
        <motion.div 
          variants={colRightVariants}
          initial="initial"
          animate="animate"
          className="lg:col-span-4 flex flex-col justify-between py-2 text-right relative"
        >
          {phase === 0 ? (
            /* Phase 0: phone on right */
            <div className="flex-1 flex flex-col items-end justify-center w-full">
              <motion.div
                layoutId="iphone-mockup"
                onClick={() => setPhase(1)}
                className="relative w-[310px] md:w-[340px] shrink-0 text-center cursor-pointer group"
                whileHover={{ scale: 1.03, y: -4 }}
                transition={SPRING_SLOW}
              >
                <img src="/assets/00_shared/phone-mockup.png" alt="" className="w-full h-auto block select-none pointer-events-none opacity-0" />
                <div className="absolute top-[2.2%] bottom-[2.2%] left-[4.5%] right-[4.5%] rounded-[30px] md:rounded-[34px] bg-[#fcfbff] overflow-hidden flex flex-col items-center justify-center p-5 pt-8 text-center space-y-4 z-10">
                  <motion.div
                    animate={{ scale: [1, 1.08, 1] }}
                    transition={{ repeat: Infinity, duration: 2.5, ease: "easeInOut" }}
                    className="w-16 h-16 rounded-full bg-violet-100/50 flex items-center justify-center shadow-xs"
                  >
                    <Sparkles className="w-6 h-6 text-[#5b3cc4]" />
                  </motion.div>
                  <span className="text-xs font-semibold tracking-tight text-[#1c0b49]/40">Watch the magic happen...</span>
                </div>
                <img src="/assets/00_shared/phone-mockup.png" alt="" className="absolute inset-0 w-full h-full object-contain pointer-events-none z-20" />
              </motion.div>
            </div>
          ) : (
            <>
              {/* Sticky commitment card */}
              <div className="min-h-[120px] flex justify-end items-start w-full">
                <AnimatePresence>
                  {phase >= 1 && (
                    <motion.div
                      key="sticky-card"
                      variants={rightVariants}
                      initial="initial" animate="animate" exit="exit"
                      className="bg-white border border-violet-100/80 p-5 rounded-[24px] shadow-[0_15px_40px_rgba(91,60,196,0.1)] w-[340px] text-left relative"
                    >
                      {/* Premium 3D Pushpin */}
                      <PurplePushpin />

                      <div className="flex items-center space-x-1.5 text-xs font-bold text-[#5b3cc4] mb-2">
                        <span className="text-sm">📌</span>
                        <span>Sticky Commitment</span>
                      </div>
                      <AnimatePresence mode="wait">
                        <motion.div
                          key={createdTask?.title}
                          initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -4 }}
                          transition={SPRING}
                          className="space-y-2"
                        >
                          <h4 className="text-xl font-extrabold text-[#1c0b49] leading-tight tracking-tight">
                            {createdTask ? createdTask.title : "Finish Portfolio"}
                          </h4>
                          <div className="flex items-center space-x-1.5 text-sm font-semibold text-[#5b3cc4]">
                            <Calendar className="w-4 h-4" />
                            <span>{createdTask ? createdTask.due : "Tomorrow • 6:00 PM"}</span>
                          </div>
                        </motion.div>
                      </AnimatePresence>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Middle: "Ardy is ready" / playground bubbles */}
              <div className="flex-1 flex flex-col justify-center items-end w-full py-4">
                <AnimatePresence mode="wait">
                  {phase === 1 && !isSimulatingSpeech && !speechSimCompleted && (
                    <motion.div
                      key="ready"
                      initial={{ opacity: 0, x: 20, scale: 0.9 }} animate={{ opacity: 1, x: 0, scale: 1 }} exit={{ opacity: 0, x: 10 }}
                      transition={SPRING}
                      className="flex items-center space-x-2 bg-white/95 backdrop-blur-md border border-violet-100/80 px-4 py-2.5 rounded-full shadow-md text-xs font-semibold text-[#1c0b49] w-fit"
                    >
                      <motion.span
                        animate={{ scale: [1, 1.5, 1], opacity: [1, 0.6, 1] }}
                        transition={{ repeat: Infinity, duration: 1.2 }}
                        className="w-2 h-2 rounded-full bg-violet-400 inline-block"
                      />
                      <span>Ardy is ready when you are.</span>
                    </motion.div>
                  )}

                  {phase === 4 && (
                    <motion.div key="bubbles" className="flex flex-col space-y-3 w-[240px] items-end">
                      {[
                        { text: "Finish portfolio tomorrow evening", delay: 0 },
                        { text: "Call Sarah today", delay: 0.1 },
                        { text: "Book flights next Monday", delay: 0.2 },
                      ].map((bubble, idx) => (
                        <motion.button
                          key={idx}
                          whileHover={{ scale: 1.05, x: -4 }}
                          whileTap={{ scale: 0.95 }}
                          onClick={() => { setUserTranscript(bubble.text); generateUserTask(bubble.text); }}
                          initial={{ opacity: 0, x: 24 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ ...SPRING, delay: bubble.delay }}
                          className="bg-[#efe8ff]/95 hover:bg-[#efe8ff] backdrop-blur-md px-4 py-2.5 rounded-[18px] rounded-br-xs shadow-md text-xs font-semibold text-[#1c0b49] border border-violet-100/50 w-fit text-right cursor-pointer"
                        >
                          {bubble.text}
                        </motion.button>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Bottom: Connected steps timeline */}
              <div className="min-h-[280px] flex justify-end items-end w-full">
                <AnimatePresence>
                  {phase >= 1 && (
                    <motion.div
                      variants={rightVariants}
                      initial="initial" animate="animate" exit="exit"
                      className="flex flex-col space-y-4 w-[340px] relative text-left"
                    >
                      {/* Dashed connector line passing through center of the w-12 icons (offset is 16px padding + 24px half icon = 40px) */}
                      <div className="absolute left-[40px] top-[30px] bottom-[30px] w-0.5 border-l-2 border-dashed border-violet-200 -z-10" />

                      {[
                        { label: "Voice Note",      desc: "Raw input captured",                  active: true,       highlight: phase === 1, icon: Mic },
                        { label: "AI Understanding",desc: "Extracting what matters",             active: phase >= 2,  highlight: phase === 2, icon: Sparkles },
                        { label: "Task Created",    desc: "Structured commitment is created",   active: phase >= 3,  highlight: phase === 3, icon: ListTodo },
                        { label: "Follow Through",  desc: "Ardy keeps you accountable",         active: phase >= 4,  highlight: phase === 4, icon: Target },
                      ].map((item, idx) => {
                        const IconComponent = item.icon;
                        return (
                          <motion.div
                            key={idx}
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ ...SPRING, delay: 0.08 + idx * 0.07 }}
                            onClick={() => setPhase((idx + 1) as any)}
                            className={`bg-white p-4 rounded-[22px] flex items-center space-x-4 border transition-all duration-300 relative cursor-pointer hover:translate-x-1 active:scale-[0.99] ${
                              item.highlight
                                ? "border-2 border-[#5b3cc4] scale-[1.02] shadow-[0_12px_35px_rgba(91,60,196,0.12)]"
                                : "border-violet-100/50 shadow-[0_8px_25px_rgba(91,60,196,0.03)]"
                            }`}
                          >
                            {/* Connector dots in the gaps */}
                            {idx > 0 && (
                              <>
                                {/* Active line segment in the gap */}
                                {idx === phase && (
                                  <div className="absolute left-[40px] top-[-16px] w-[2px] h-4 bg-[#5b3cc4] -translate-x-1/2 z-10" />
                                )}
                                {/* Dot container */}
                                <div className="absolute left-[40px] top-[-14px] -translate-x-1/2 z-20 flex items-center justify-center">
                                  {idx === phase ? (
                                    <div className="relative w-6 h-6 flex items-center justify-center">
                                      {/* Outer glowing pulsing aura */}
                                      <div className="absolute w-6 h-6 bg-[#5b3cc4]/20 rounded-full animate-ping" />
                                      <div className="absolute w-5 h-5 bg-[#5b3cc4]/25 rounded-full animate-pulse" />
                                      {/* Double ring */}
                                      <div className="w-3.5 h-3.5 rounded-full border-2 border-white bg-[#5b3cc4] flex items-center justify-center z-10 shadow-sm relative">
                                        <div className="w-1.5 h-1.5 bg-white rounded-full" />
                                      </div>
                                    </div>
                                  ) : (
                                    <div 
                                      className={`w-3.5 h-3.5 rounded-full border-2 border-white transition-all shadow-xs ${
                                        idx < phase 
                                          ? "bg-[#5b3cc4]" 
                                          : "bg-violet-200"
                                      }`}
                                    />
                                  )}
                                </div>
                              </>
                            )}

                            {/* Icon container with customized backgrounds */}
                            <div className="w-12 h-12 rounded-[14px] flex items-center justify-center shrink-0 bg-[#efe8ff]/80 text-[#5b3cc4] transition-all">
                              <IconComponent className="w-5.5 h-5.5" />
                            </div>
                            
                            <div className="flex flex-col text-left">
                              <span className="font-extrabold text-sm leading-tight text-[#1c0b49]">
                                {item.label}
                              </span>
                              <span className="text-xs leading-tight mt-1 text-gray-500">
                                {item.desc}
                              </span>
                            </div>
                          </motion.div>
                        );
                      })}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </>
          )}
        </motion.div>

      </main>

      {/* Scroll hint */}
      <AnimatePresence>
        {phase <= 1 && (
          <motion.div
            initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 4 }}
            className="w-full flex justify-center py-2 z-20"
          >
            <motion.span
              animate={{ y: [0, 4, 0] }}
              transition={{ repeat: Infinity, duration: 1.6, ease: "easeInOut" }}
              className="text-xs text-[#1c0b49]/40 font-semibold tracking-wide flex items-center space-x-1"
            >
              <span>Scroll to watch Ardy in action</span>
              <span>↓</span>
            </motion.span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
