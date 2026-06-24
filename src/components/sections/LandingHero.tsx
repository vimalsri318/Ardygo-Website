"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Sparkles, Mic, Heart, ChevronRight, ArrowRight, Lock } from "lucide-react";
import VoiceStoryline from "./VoiceStoryline";
import WhatHappensNext from "./WhatHappensNext";
import LearningProfileBuilder from "./LearningProfileBuilder";
import FutureYou from "./FutureYou";
import ArdysGrowth from "./ArdysGrowth";
import ArdyLearns from "./ArdyLearns";
import PersonalizeName from "./PersonalizeName";
import FinalCommitment from "./FinalCommitment";
import SuccessLetter from "./SuccessLetter";


interface TextSegment {
  text: string;
  className?: string;
}

// Custom Typewriter component that supports formatted/styled spans
function Typewriter({
  segments,
  onComplete,
  delay = 25,
  showCursor = true
}: {
  segments: TextSegment[];
  onComplete?: () => void;
  delay?: number;
  showCursor?: boolean;
}) {
  const [visibleSegments, setVisibleSegments] = useState<{ text: string; className?: string }[]>([]);
  const [segmentIndex, setSegmentIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [isDone, setIsDone] = useState(false);

  // Store latest segments in a ref so useEffect doesn't trigger on reference changes
  const segmentsRef = useRef(segments);
  useEffect(() => {
    segmentsRef.current = segments;
  }, [segments]);

  // Keep a stable key for comparison to reset state when text actually changes
  const segmentsKey = segments.map((s) => s.text).join("|");
  useEffect(() => {
    setVisibleSegments([]);
    setSegmentIndex(0);
    setCharIndex(0);
    setIsDone(false);
  }, [segmentsKey]);

  // Stable reference to onComplete callback
  const onCompleteRef = useRef(onComplete);
  useEffect(() => {
    onCompleteRef.current = onComplete;
  }, [onComplete]);

  useEffect(() => {
    const currentSegments = segmentsRef.current;
    if (currentSegments.length === 0) return;

    if (segmentIndex >= currentSegments.length) {
      setIsDone(true);
      if (onCompleteRef.current) {
        onCompleteRef.current();
      }
      return;
    }

    const currentSegment = currentSegments[segmentIndex];
    const timer = setTimeout(() => {
      setVisibleSegments((prev) => {
        const next = [...prev];
        if (!next[segmentIndex]) {
          next[segmentIndex] = { text: "", className: currentSegment.className };
        }
        const char = currentSegment.text[charIndex] || "";
        next[segmentIndex] = {
          ...next[segmentIndex],
          text: (next[segmentIndex].text || "") + char,
        };
        return next;
      });

      if (charIndex + 1 < currentSegment.text.length) {
        setCharIndex((prev) => prev + 1);
      } else {
        setSegmentIndex((prev) => prev + 1);
        setCharIndex(0);
      }
    }, delay);

    return () => clearTimeout(timer);
  }, [segmentIndex, charIndex, delay, segmentsKey]);

  return (
    <span className="whitespace-pre-line relative">
      {visibleSegments.map((seg, idx) => (
        <span key={idx} className={seg.className}>
          {seg.text}
        </span>
      ))}
      {showCursor && !isDone && (
        <span className="inline-block w-[2.5px] h-[1.1em] bg-violet-500 ml-0.5 animate-pulse align-middle" />
      )}
    </span>
  );
}

let initialTypingCompleted = false;

export default function LandingHero() {
  const router = useRouter();
  const isClient = typeof window !== "undefined";
  const initiallyCompleted = isClient ? initialTypingCompleted : false;

  const [inputValue, setInputValue] = useState("");
  const [showSplash, setShowSplash] = useState(isClient ? !initialTypingCompleted : true);
  const [leftBadgeVisible, setLeftBadgeVisible] = useState(initiallyCompleted);
  const [leftTitleVisible, setLeftTitleVisible] = useState(initiallyCompleted);
  const [leftDescVisible, setLeftDescVisible] = useState(initiallyCompleted);
  const [headFootVisible, setHeadFootVisible] = useState(initiallyCompleted);

  // States to trigger typing animations sequentially
  const [bubble1Active, setBubble1Active] = useState(initiallyCompleted);
  const [bubble2Active, setBubble2Active] = useState(initiallyCompleted);
  const [bubble3Active, setBubble3Active] = useState(initiallyCompleted);

  // States to show icons after typing completes
  const [bubble2HeartVisible, setBubble2HeartVisible] = useState(initiallyCompleted);
  const [buttonVisible, setButtonVisible] = useState(initiallyCompleted);

  // Section state and exit transition orchestrator
  const [activeSection, setActiveSection] = useState<'hero' | 'story' | 'comparison' | 'profile' | 'future' | 'growth' | 'learning' | 'personalize' | 'commitment' | 'success'>('hero');
  const [isExiting, setIsExiting] = useState(false);
  const [slideDirection, setSlideDirection] = useState<'forward' | 'backward'>('forward');
  const [storyPhase, setStoryPhase] = useState<0 | 1 | 2 | 3 | 4>(0);
  const [typingCompleted, setTypingCompleted] = useState(initiallyCompleted);
  const isExitingRef = useRef(false);

  // Hydration-safe typing completed initialization
  useEffect(() => {
    if (initialTypingCompleted) {
      setTypingCompleted(true);
      setLeftBadgeVisible(true);
      setLeftTitleVisible(true);
      setLeftDescVisible(true);
      setHeadFootVisible(true);
      setBubble1Active(true);
      setBubble2Active(true);
      setBubble3Active(true);
      setBubble2HeartVisible(true);
      setButtonVisible(true);
    }
  }, []);

  // Update global cache when typing finishes
  useEffect(() => {
    if (buttonVisible) {
      initialTypingCompleted = true;
      setTypingCompleted(true);
    }
  }, [buttonVisible]);

  const handleShallWeGo = () => {
    if (isExitingRef.current) return;
    isExitingRef.current = true;
    setSlideDirection('forward');
    setIsExiting(true);
    setTimeout(() => {
      setActiveSection('story');
      setIsExiting(false);
      isExitingRef.current = false;
    }, 850);
  };

  const handleBackToHero = () => {
    isExitingRef.current = false;
    setSlideDirection('backward');
    setActiveSection('hero');
  };

  // Initial staggered triggers
  useEffect(() => {
    // 1.0s: Splash screen unmounts
    const splashTimer = setTimeout(() => setShowSplash(false), 1000);

    // 1.5s: Left Column Category Badge
    const badgeTimer = setTimeout(() => setLeftBadgeVisible(true), 1500);

    // 2.3s: Left Column Main Heading starts typing
    const titleTimer = setTimeout(() => setLeftTitleVisible(true), 2300);

    return () => {
      clearTimeout(splashTimer);
      clearTimeout(badgeTimer);
      clearTimeout(titleTimer);
    };
  }, []);

  // Listen for scroll down or touch swipe-up on Hero to trigger transition
  useEffect(() => {
    if (activeSection !== 'hero') return;

    let touchStartY = 0;

    const handleHeroWheel = (e: WheelEvent) => {
      if (e.deltaY > 25) {
        handleShallWeGo();
      }
    };

    const handleTouchStart = (e: TouchEvent) => {
      touchStartY = e.touches[0].clientY;
    };

    const handleTouchEnd = (e: TouchEvent) => {
      const touchEndY = e.changedTouches[0].clientY;
      const diffY = touchStartY - touchEndY;
      if (diffY > 50) {
        handleShallWeGo();
      }
    };

    window.addEventListener("wheel", handleHeroWheel, { passive: true });
    window.addEventListener("touchstart", handleTouchStart, { passive: true });
    window.addEventListener("touchend", handleTouchEnd, { passive: true });
    return () => {
      window.removeEventListener("wheel", handleHeroWheel);
      window.removeEventListener("touchstart", handleTouchStart);
      window.removeEventListener("touchend", handleTouchEnd);
    };
  }, [activeSection]);

  return (
    <div
      className="relative h-screen max-h-screen w-full flex flex-col justify-start overflow-hidden font-sans select-none"
      style={{
        backgroundImage: "url('/ardy/acreen1-background.png')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
      }}
    >
      {/* 1. Violet Splash Overlay Screen */}
      <AnimatePresence>
        {showSplash && (
          <motion.div
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.6, ease: "easeInOut" }}
            className="absolute inset-0 bg-[#50369b] z-50 flex items-center justify-center pointer-events-none"
          >
            <motion.div
              animate={{ scale: [0.95, 1.05, 0.95] }}
              transition={{ repeat: Infinity, duration: 1.6, ease: "easeInOut" }}
              className="flex flex-col items-center space-y-4"
            >
              <span className="text-white font-display text-3xl md:text-4xl font-bold tracking-tight">
                Ardygo
              </span>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 2. Premium Ambient Background (Very soft blurs) */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none z-10">
        <div
          className="
          absolute
          top-[20%]
          left-1/2
          -translate-x-1/2
          w-[1000px]
          h-[1000px]
          rounded-full
          bg-violet-400/10
          blur-[180px]
        "
        />
        <div
          className="
          absolute
          right-[-100px]
          top-[120px]
          w-[500px]
          h-[500px]
          rounded-full
          bg-pink-300/8
          blur-[140px]
        "
        />
        <div
          className="
          absolute
          left-[-100px]
          bottom-[100px]
          w-[450px]
          h-[450px]
          rounded-full
          bg-indigo-300/8
          blur-[140px]
        "
        />
      </div>

      {/* 12. Floating Sparkles */}
      <motion.div
        className="absolute top-[18%] left-[8%] text-violet-450/40 text-lg hidden md:block z-15"
        animate={{
          y: [0, -10, 0],
          opacity: [0.3, 0.7, 0.3]
        }}
        transition={{
          duration: 4.5,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      >
        ✦
      </motion.div>
      <motion.div
        className="absolute top-[25%] right-[12%] text-purple-405/30 text-xl hidden md:block z-15"
        animate={{
          y: [0, -12, 0],
          opacity: [0.2, 0.6, 0.2]
        }}
        transition={{
          duration: 5.5,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 1
        }}
      >
        ✦
      </motion.div>
      <motion.div
        className="absolute bottom-[20%] left-[28%] text-indigo-405/40 text-sm hidden md:block z-15"
        animate={{
          y: [0, -6, 0],
          opacity: [0.3, 0.8, 0.3]
        }}
        transition={{
          duration: 4,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 0.5
        }}
      >
        ✦
      </motion.div>
      <motion.div
        className="absolute bottom-[35%] right-[28%] text-pink-405/40 text-base hidden md:block z-15"
        animate={{
          y: [0, -8, 0],
          opacity: [0.3, 0.7, 0.3]
        }}
        transition={{
          duration: 5,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 1.5
        }}
      >
        ✦
      </motion.div>

      <AnimatePresence mode="wait">
        {activeSection === "hero" ? (
          <motion.div
            key="hero"
            className="flex-1 flex flex-col justify-start"
            initial={slideDirection === 'backward' ? { x: 1000, opacity: 0 } : { x: 0, opacity: 1 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ type: "spring", stiffness: 100, damping: 20 }}
          >
            {/* Header / Navigation (Centered at the top, no logo, larger font size) */}
            <motion.header
              initial={{ opacity: 0, y: -15 }}
              animate={isExiting ? { y: -100, opacity: 0, filter: "blur(3px)" } : (headFootVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: -15 })}
              transition={{ duration: 0.75, ease: [0.4, 0, 0.2, 1], delay: 0.05 }}
              className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-[1440px] px-10 py-8 flex items-center justify-center z-30 pointer-events-none"
            >
              <div className="flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-[#5b3cc4]" fill="currentColor" />
                <span className="text-[28px] md:text-[32px] font-display font-bold text-[#1d1d1f] tracking-tight">
                  Ardygo
                </span>
              </div>
            </motion.header>

            {/* Main Grid Content (Symmetric 3-column layout) */}
            <main className="w-full max-w-[1440px] mx-auto px-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center flex-1 min-h-0 overflow-hidden py-2 z-20">
              
              {/* Left Column: Heading & Paragraph (lg:col-span-4 for proper center layout) */}
              <div className="lg:col-span-4 flex flex-col justify-center text-left py-2">
                {/* Muted Subtitle Category (1.2s) */}
                <motion.div
                  initial={{ opacity: 0, y: 10, filter: "blur(5px)" }}
                  animate={isExiting ? { x: -250, opacity: 0, filter: "blur(3px)" } : (leftBadgeVisible ? { opacity: 1, y: 0, filter: "blur(0px)" } : { opacity: 0, y: 10, filter: "blur(5px)" })}
                  transition={isExiting ? { duration: 0.5, ease: "easeIn" } : { duration: 0.6, ease: "easeOut" }}
                  className="mb-4"
                >
                  <div className="inline-flex items-center gap-1.5 bg-white/40 backdrop-blur-md px-3 py-1 rounded-full text-[10px] md:text-[11px] font-bold text-[#5b3cc4] tracking-wider uppercase border border-white/20">
                    <Sparkles className="w-3.5 h-3.5" fill="currentColor" />
                    <span>For the things that matter</span>
                  </div>
                </motion.div>

                {/* Heading with typing animation (2.3s start) */}
                <motion.h1
                  animate={isExiting ? { x: -350, opacity: 0, filter: "blur(8px)" } : { x: 0, opacity: 1 }}
                  transition={isExiting ? { type: "spring", stiffness: 100, damping: 15, delay: 0.04 } : { duration: 0.5 }}
                  className="
                  font-display
                  font-bold
                  text-[45px]
                  md:text-[60px]
                  lg:text-[64px]
                  xl:text-[68px]
                  leading-[1.1]
                  tracking-[-0.03em]
                  text-[#1d1d1f]
                  mb-6
                  min-h-[4.4em]
                  "
                >
                  {typingCompleted ? (
                    <>
                      You know<br />what to do.<br />
                      <span className="text-[#5b3cc4]">You just<br />don't follow<br />through.</span>
                    </>
                  ) : leftTitleVisible ? (
                    <Typewriter
                      segments={[
                        { text: "You know\nwhat to do.\n" },
                        { text: "You just\ndon't follow\nthrough.", className: "text-[#5b3cc4]" }
                      ]}
                      delay={65}
                      onComplete={() => {
                        // Wait 1.8s then fade in description and header/footer
                        setTimeout(() => {
                          setLeftDescVisible(true);
                          setHeadFootVisible(true);
                          // Start right-side chat bubble 1 sequence after 3.2s delay
                          setTimeout(() => setBubble1Active(true), 3200);
                        }, 1800);
                      }}
                    />
                  ) : (
                    // Preserve layout height to prevent CLS shift
                    <span className="opacity-0 whitespace-pre-line">
                      You know{"\n"}what to do.{"\n"}You just{"\n"}don't follow{"\n"}through.
                    </span>
                  )}
                </motion.h1>

                {/* Description Paragraph (3.2s) */}
                <motion.div
                  initial={{ opacity: 0, y: 10, filter: "blur(5px)" }}
                  animate={isExiting ? { x: -300, opacity: 0, filter: "blur(4px)" } : (leftDescVisible ? { opacity: 1, y: 0, filter: "blur(0px)" } : { opacity: 0, y: 10, filter: "blur(5px)" })}
                  transition={isExiting ? { duration: 0.55, ease: "easeIn", delay: 0.08 } : { duration: 0.6, ease: "easeOut" }}
                  className="text-[14px] md:text-[15px] font-medium text-[#4a4a52] mb-8 leading-relaxed max-w-[340px] space-y-4"
                >
                  <p>Most people don't fail because they don't know what to do.</p>
                  <p>They fail because eventually, everything stops reminding them.</p>
                  <p><span className="text-[#5b3cc4] font-bold">Ardy remembers what matters,</span><br />so you can focus on becoming it.</p>
                </motion.div>
              </div>

              {/* Center Column: Mascot */}
              <div className="lg:col-span-4 flex flex-col items-center justify-center min-h-0 h-full max-h-[110vh] lg:max-h-full space-y-6 pointer-events-none">
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={isExiting ? { y: 400, opacity: 0, scale: 0.9, filter: "blur(6px)" } : { y: 0, opacity: 1, scale: 1 }}
                  transition={isExiting ? { type: "spring", stiffness: 130, damping: 16, delay: 0.04 } : { duration: 0.8, ease: "easeOut" }}
                  className="fixed bottom-[110px] md:bottom-[130px] lg:bottom-[12vh] xl:bottom-[13vh] left-[52%] md:left-[51.5%] -translate-x-1/2 z-10 flex items-center justify-center select-none pointer-events-auto"
                >
                  {/* Premium Glow Behind Ardy (Removed because the background has its own glow, but keeping just in case) */}
                  <div
                    className="
                    absolute
                    inset-0
                    scale-[1.3]
                    rounded-full
                    bg-gradient-to-r
                    from-violet-400/10
                    via-purple-300/10
                    to-pink-300/10
                    blur-[120px]
                    -z-10
                    "
                  />
                  
                  {/* Floating Heart Chat Bubble */}
                  <motion.div 
                    animate={isExiting ? { y: -200, opacity: 0, scale: 0.5 } : { y: 0, opacity: 1, scale: 1 }}
                    transition={isExiting ? { type: "spring", stiffness: 150, damping: 15, delay: 0.1 } : { duration: 0.3 }}
                    className="absolute top-[10%] right-[0%] md:right-[3%] lg:right-[6%] bg-white p-2.5 rounded-full shadow-[0_10px_35px_rgba(80,54,155,0.08)] flex items-center justify-center z-20 animate-bounce"
                    style={{ animationDuration: "3.5s" }}
                  >
                    <Heart className="w-4 h-4 md:w-5 md:h-5 text-[#5b3cc4] fill-[#5b3cc4]" />
                    {/* Bubble Tail */}
                    <div className="absolute bottom-[-5px] left-[25%] w-2.5 h-2.5 bg-white shadow-[2px_2px_2px_rgba(0,0,0,0.01)] rotate-45 transform" />
                  </motion.div>

                  <motion.img
                    whileHover={{ scale: 1.06 }}
                    transition={{ duration: 0.5, ease: [0.25, 1, 0.5, 1], delay: 0.08 }}
                    src="/ardy/section1-ardy.png"
                    alt="Ardy the mascot"
                    className="w-[120px] md:w-[220px] lg:w-[380px] xl:w-[480px] h-auto object-contain drop-shadow-[0_20px_40px_rgba(80,54,155,0.15)] cursor-pointer relative z-10"
                  />
                </motion.div>

                {/* Tell Ardy Button (Appears after animations complete) */}
                <AnimatePresence>
                  {buttonVisible && (
                    <motion.div
                      initial={{ opacity: 0, y: 15, scale: 0.95 }}
                      animate={isExiting ? { scale: 0.3, opacity: 0, y: 80 } : { opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 15, scale: 0.95 }}
                      transition={isExiting ? { duration: 0.5, ease: "easeIn", delay: 0.12 } : { duration: 0.5, ease: "easeOut" }}
                      className="fixed bottom-6 md:bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center z-40 w-full"
                    >
                      <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.96 }}
                        onClick={handleShallWeGo}
                        animate={{
                          scale: [1, 1.04, 1, 1.04, 1],
                          y: [0, -3, 0, -3, 0],
                        }}
                        transition={{
                          scale: { repeat: Infinity, repeatDelay: 2.2, duration: 1.2, ease: "easeInOut" },
                          y: { repeat: Infinity, repeatDelay: 2.2, duration: 1.2, ease: "easeInOut" }
                        }}
                        className="
                        bg-[#5b3cc4]
                        hover:bg-[#4d30ab]
                        text-white
                        font-display
                        font-semibold
                        text-[18px]
                        px-14
                        py-4
                        rounded-full
                        shadow-[0_12px_28px_rgba(91,60,196,0.3)]
                        flex
                        items-center
                        justify-center
                        space-x-3
                        group
                        cursor-pointer
                        w-[280px]
                        "
                      >
                        <span>Tell Ardy</span>
                        <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
                      </motion.button>
                      <div className="flex items-center gap-1.5 mt-4 text-[#86868b] text-[12px] font-medium bg-white/40 backdrop-blur-sm px-3 py-1.5 rounded-full border border-white/20">
                        <Lock className="w-3.5 h-3.5" />
                        <span>Your words are private and secure.</span>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Right Column: Chat Bubbles (Pop up sequentially and type out dynamically) */}
              <div className="lg:col-span-4 flex flex-col space-y-4 justify-center py-2 h-full overflow-visible max-h-[45vh] lg:max-h-full lg:pl-8">
                
                {/* Bubble 1 */}
                {bubble1Active && (
                  <motion.div
                    initial={{
                      opacity: 0,
                      x: 40,
                      scale: 0.94,
                      filter: "blur(10px)"
                    }}
                    animate={isExiting ? { x: 300, opacity: 0, scale: 0.85, filter: "blur(4px)" } : { x: 0, opacity: 1, scale: 1, filter: "blur(0px)" }}
                    transition={isExiting ? { type: "spring", stiffness: 130, damping: 14, delay: 0.02 } : { duration: 0.6, ease: "easeOut" }}
                    className="flex flex-col text-left max-w-[90%] sm:max-w-[700px] self-end lg:self-end"
                  >
                    <div className="flex items-end gap-3 w-full">
                      <div className="w-full sm:w-[360px] h-[160px] rounded-[18px] shadow-[0_12px_40px_rgba(0,0,0,0.15)] overflow-hidden flex flex-col">
                        {/* iOS Notification Header */}
                        <div className="bg-[#f5f5f7] flex items-center justify-between px-4 py-2.5 shrink-0">
                          <div className="flex items-center gap-2">
                            <div className="w-[22px] h-[22px] rounded-full overflow-hidden bg-[#f4f2fa] shadow-sm flex items-center justify-center border border-gray-200">
                              <img src="/ardy/section1-ardy.png" alt="Ardygo" className="w-[18px] h-[18px] object-contain" />
                            </div>
                            <span className="text-[13px] text-black font-medium tracking-wide">ARDYGO</span>
                          </div>
                          <span className="text-[13px] text-black/60">now</span>
                        </div>
                        {/* iOS Notification Body */}
                        <div className="bg-[#f4f2fa] flex flex-col flex-1 overflow-hidden px-4 pt-2.5 pb-4">
                          <div className="font-semibold text-[19px] text-black mb-0.5 shrink-0">Ardy</div>
                          <span className="text-[18px] text-black/90 leading-snug">
                            {typingCompleted ? (
                              <>Hey there. I'm <span className="text-[#5b3cc4] font-bold">Ardy</span>.</>
                            ) : (
                              <Typewriter
                                segments={[{ text: "Hey there. I'm " }, { text: "Ardy", className: "text-[#5b3cc4] font-bold" }, { text: "." }]}
                                delay={60}
                                onComplete={() => {
                                  setTimeout(() => setBubble2Active(true), 2000);
                                }}
                              />
                            )}
                          </span>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}

                {/* Bubble 2 */}
                {bubble2Active && (
                  <motion.div
                    initial={{
                      opacity: 0,
                      x: 40,
                      scale: 0.94,
                      filter: "blur(10px)"
                    }}
                    animate={isExiting ? { x: 350, opacity: 0, scale: 0.85, filter: "blur(4px)" } : { x: 0, opacity: 1, scale: 1, filter: "blur(0px)" }}
                    transition={isExiting ? { type: "spring", stiffness: 130, damping: 14, delay: 0.08 } : { duration: 0.6, ease: "easeOut" }}
                    className="flex flex-col text-left max-w-[90%] sm:max-w-[400px] self-end lg:self-end"
                  >
                    <div className="flex items-end gap-3 w-full">
                      <div className="w-full sm:w-[360px] h-[160px] rounded-[18px] shadow-[0_12px_40px_rgba(0,0,0,0.15)] overflow-hidden flex flex-col">
                        {/* iOS Notification Header */}
                        <div className="bg-[#f5f5f7] flex items-center justify-between px-4 py-2.5 shrink-0">
                          <div className="flex items-center gap-2">
                            <div className="w-[22px] h-[22px] rounded-full overflow-hidden bg-[#f4f2fa] shadow-sm flex items-center justify-center border border-gray-200">
                              <img src="/ardy/section1-ardy.png" alt="Ardygo" className="w-[18px] h-[18px] object-contain" />
                            </div>
                            <span className="text-[13px] text-black font-medium tracking-wide">ARDYGO</span>
                          </div>
                          <span className="text-[13px] text-black/60">now</span>
                        </div>
                        {/* iOS Notification Body */}
                        <div className="bg-[#f4f2fa] flex flex-col flex-1 overflow-hidden px-4 pt-2.5 pb-4">
                          <div className="font-semibold text-[19px] text-black mb-0.5 shrink-0">Ardy</div>
                          <span className="text-[18px] text-black/90 leading-snug">
                            {typingCompleted ? (
                              <>You don't need another <span className="text-[#5b3cc4] font-bold">task app</span>.</>
                            ) : (
                              <Typewriter
                                segments={[{ text: "You don't need another " }, { text: "task app", className: "text-[#5b3cc4] font-bold" }, { text: "." }]}
                                delay={60}
                                onComplete={() => {
                                  setBubble2HeartVisible(true);
                                  setTimeout(() => setBubble3Active(true), 2000);
                                }}
                              />
                            )}
                          </span>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}

                {/* Bubble 3 */}
                {bubble3Active && (
                  <motion.div
                    initial={{
                      opacity: 0,
                      x: 40,
                      scale: 0.94,
                      filter: "blur(10px)"
                    }}
                    animate={isExiting ? { x: 400, opacity: 0, scale: 0.85, filter: "blur(4px)" } : { x: 0, opacity: 1, scale: 1, filter: "blur(0px)" }}
                    transition={isExiting ? { type: "spring", stiffness: 130, damping: 14, delay: 0.14 } : { duration: 0.6, ease: "easeOut" }}
                    className="flex flex-col text-left max-w-[90%] sm:max-w-[400px] self-end lg:self-end relative"
                  >
                    <div className="flex items-end gap-3 w-full">
                      <div className="w-full sm:w-[360px] h-[160px] rounded-[18px] shadow-[0_12px_40px_rgba(0,0,0,0.15)] overflow-hidden flex flex-col">
                        {/* iOS Notification Header */}
                        <div className="bg-[#f5f5f7] flex items-center justify-between px-4 py-2.5 shrink-0">
                          <div className="flex items-center gap-2">
                            <div className="w-[22px] h-[22px] rounded-full overflow-hidden bg-[#f4f2fa] shadow-sm flex items-center justify-center border border-gray-200">
                              <img src="/ardy/section1-ardy.png" alt="Ardygo" className="w-[18px] h-[18px] object-contain" />
                            </div>
                            <span className="text-[13px] text-black font-medium tracking-wide">ARDYGO</span>
                          </div>
                          <span className="text-[13px] text-black/60">now</span>
                        </div>
                        {/* iOS Notification Body */}
                        <div className="bg-[#f4f2fa] flex flex-col flex-1 overflow-hidden px-4 pt-2.5 pb-4">
                          <div className="font-semibold text-[19px] text-black mb-0.5 shrink-0">Ardy</div>
                          <span className="text-[18px] text-black/90 leading-snug">
                            {typingCompleted ? (
                              <>You tell me what matters.<br />I'll make sure it doesn't <span className="text-[#5b3cc4] font-bold">disappear</span>.</>
                            ) : (
                              <Typewriter
                                segments={[
                                  { text: "You tell me what matters.\nI'll make sure it doesn't " },
                                  { text: "disappear", className: "text-[#5b3cc4] font-bold" },
                                  { text: "." }
                                ]}
                                delay={60}
                                onComplete={() => {
                                  setTimeout(() => setButtonVisible(true), 600);
                                }}
                              />
                            )}
                          </span>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}

              </div>
            </main>
          </motion.div>
        ) : activeSection === 'story' ? (
          <motion.div
            key="story"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.45 }}
            className="flex-1 flex flex-col justify-start"
          >
            <VoiceStoryline 
              onBack={handleBackToHero} 
              phase={storyPhase} 
              setPhase={setStoryPhase} 
              onNextSection={() => setActiveSection('comparison')}
            />
          </motion.div>
        ) : activeSection === 'comparison' ? (
          <motion.div
            key="comparison"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.45 }}
            className="flex-1 flex flex-col justify-start"
          >
            <WhatHappensNext 
              onBack={() => {
                setActiveSection('story');
                setStoryPhase(4);
              }}
              onNextSection={() => setActiveSection('profile')}
            />
          </motion.div>
        ) : activeSection === 'profile' ? (
          <motion.div
            key="profile"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.45 }}
            className="flex-1 flex flex-col justify-start"
          >
            <LearningProfileBuilder 
              onBack={() => setActiveSection('comparison')}
              onNextSection={() => setActiveSection('future')}
            />
          </motion.div>
        ) : activeSection === 'future' ? (
          <motion.div
            key="future"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.45 }}
            className="flex-1 flex flex-col justify-start"
          >
            <FutureYou 
              onBack={() => setActiveSection('profile')}
              onNextSection={() => setActiveSection('growth')}
            />
          </motion.div>
        ) : activeSection === 'growth' ? (
          <motion.div
            key="growth"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.45 }}
            className="flex-1 flex flex-col justify-start bg-[#f8f7fb]"
          >
            <ArdysGrowth 
              onBack={() => setActiveSection('future')}
              onNextSection={() => setActiveSection('learning')}
            />
          </motion.div>
        ) : activeSection === 'learning' ? (
          <motion.div
            key="learning"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.45 }}
            className="flex-1 flex flex-col justify-start"
          >
            <ArdyLearns
              onBack={() => setActiveSection('growth')}
              onNextSection={() => setActiveSection('personalize')}
            />
          </motion.div>
        ) : activeSection === 'personalize' ? (
          <motion.div
            key="personalize"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.45 }}
            className="flex-1 flex flex-col justify-start"
          >
            <PersonalizeName 
              onBack={() => setActiveSection('learning')}
              onNextSection={() => setActiveSection('commitment')} 
            />
          </motion.div>
        ) : activeSection === 'commitment' ? (
          <motion.div
            key="commitment"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.45 }}
            className="flex-1 flex flex-col justify-start"
          >
            <FinalCommitment 
              onBack={() => setActiveSection('personalize')}
              onNextSection={() => setActiveSection('success')} 
            />
          </motion.div>
        ) : (
          <motion.div
            key="success"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.45 }}
            className="flex-1 flex flex-col justify-start"
          >
            <SuccessLetter 
              onBack={() => setActiveSection('commitment')}
            />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Spacer to push main layout up slightly and keep bottom margins balanced */}
      <div className="w-full h-8 md:h-12 z-20" />

    </div>
  );
}
