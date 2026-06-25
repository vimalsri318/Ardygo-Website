"use client";

import { motion } from "motion/react";
import Image from "next/image";
import { Heart, Lock, Upload, ArrowRight, ArrowLeft, Folder, Calendar, Flag, Sparkles, Ellipsis, X, Share2 } from "lucide-react";
import { useRef, useState } from "react";
import { toPng } from "html-to-image";
import Link from "next/link";

export default function SuccessLetter({ onBack }: { onBack?: () => void }) {
  const shareCardRef = useRef<HTMLDivElement>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [isShareModalOpen, setIsShareModalOpen] = useState(false);
  const [promiseText, setPromiseText] = useState("Finish\nPortfolio");

  const generateAndDownloadImage = async () => {
    if (!shareCardRef.current) return;
    setIsGenerating(true);
    
    try {
      const dataUrl = await toPng(shareCardRef.current, {
        cacheBust: true,
        pixelRatio: 2,
      });
      
      const link = document.createElement("a");
      link.href = dataUrl;
      link.download = "my-promise.png";
      link.click();
    } catch (err) {
      console.error("Failed to generate image", err);
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="relative h-screen w-full bg-[#efebff] overflow-hidden flex flex-col items-center justify-center">

      {/* ── Toolbar Back Arrow ── */}
      {onBack && (
        <div className="absolute top-4 left-4 md:top-8 md:left-8 z-50">
          <button
            onClick={onBack}
            className="flex items-center space-x-2 text-sm font-semibold text-[#1c0b49]/80 hover:text-[#5b3cc4] transition-colors cursor-pointer bg-white/50 backdrop-blur-md px-4 py-2 rounded-full shadow-sm"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back</span>
          </button>
        </div>
      )}

      {/* Main 3-Column Layout */}
      <div className="w-full max-w-[1400px] flex flex-col lg:flex-row items-center justify-between px-8 relative z-10 gap-12 lg:gap-8 h-full py-12">
        
        {/* Left Column */}
        <div className="flex-1 max-w-[420px] flex flex-col justify-center">
          <div className="inline-flex items-center gap-2 bg-[#e4dcff] px-4 py-1.5 rounded-full mb-8 w-max">
            <Heart className="w-3.5 h-3.5 text-[#5b3cc4]" fill="currentColor" />
            <span className="text-[#5b3cc4] font-semibold text-[13px]">Before you go...</span>
          </div>

          <h1 className="text-[48px] lg:text-[64px] font-display font-bold text-[#1a1140] leading-[1.1] tracking-tight mb-8">
            You said this <br />
            <span className="text-[#5b3cc4] relative inline-block">
              mattered.
              <Heart className="absolute -right-5 bottom-3 w-4 h-4 text-[#5b3cc4]" fill="currentColor" />
            </span>
          </h1>

          <div className="text-[#1a1140] font-medium text-[16px] lg:text-[18px] space-y-1.5 mb-8">
            <p>Not because an app told you to.</p>
            <p>Not because I told you to.</p>
            <p>Because <span className="text-[#5b3cc4] font-bold">you</span> did.</p>
          </div>

          <div className="flex items-center gap-4 mb-8">
            <div className="h-[1px] w-12 bg-[#5b3cc4]/20"></div>
            <Heart className="w-3.5 h-3.5 text-[#5b3cc4]" fill="currentColor" />
            <div className="h-[1px] w-12 bg-[#5b3cc4]/20"></div>
          </div>

          <div className="text-[#1a1140] font-medium text-[16px] lg:text-[18px] space-y-1.5">
            <p>I’ll be here when life gets busy.</p>
            <p>I’ll remember what matters.</p>
            <p><span className="text-[#5b3cc4] font-bold underline decoration-wavy decoration-2 underline-offset-4">So you can focus on becoming.</span></p>
          </div>
        </div>

        {/* Center Column: Phone Mockup */}
        <div className="flex-1 flex justify-center items-center relative min-w-[360px]">
          <div className="relative w-[360px] h-[720px] -translate-y-4">
            <Image src="/assets/00_shared/phone-mockup.png" alt="Phone Mockup" fill className="object-contain drop-shadow-2xl z-20" unoptimized />
            
            {/* Phone Screen Overlay */}
            <div className="absolute top-[12%] left-[8%] right-[8%] bottom-[12%] z-30 flex flex-col overflow-hidden">
              <div className="px-6 pt-2 relative h-full">
                <div className="flex items-center justify-between mb-8">
                  <div className="flex items-center gap-2">
                    <Image src="/assets/00_shared/ardy-baby.png" alt="Ardy" width={28} height={28} className="object-contain" />
                    <span className="font-bold text-[18px] text-[#1a1140]">Ardy</span>
                  </div>
                  <Ellipsis className="w-5 h-5 text-[#5b3cc4]" />
                </div>

                <p className="text-[11px] font-bold text-[#5b3cc4] uppercase tracking-wider mb-3">Active Promise</p>
                
                <div className="bg-white rounded-[24px] shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-[#f5f5f7] p-6 mb-4">
                  <div className="flex flex-col items-center mb-8">
                    <div className="w-16 h-16 bg-[#f3eefe] rounded-[20px] flex items-center justify-center mb-4">
                      <Folder className="w-8 h-8 text-[#5b3cc4] fill-current" />
                    </div>
                    <h3 className="text-[20px] font-bold text-[#1a1140] text-center">{promiseText.replace('\n', ' ')}</h3>
                  </div>

                  <div className="space-y-5">
                    <div className="flex gap-4 items-center">
                      <div className="w-6 flex justify-center"><Calendar className="w-4 h-4 text-[#86868b]" /></div>
                      <div>
                        <p className="text-[11px] text-[#86868b] font-medium leading-tight">Created</p>
                        <p className="text-[13px] text-[#1a1140] font-semibold leading-tight mt-0.5">June 2, 2026</p>
                      </div>
                    </div>
                    <div className="flex gap-4 items-center">
                      <div className="w-6 flex justify-center"><Flag className="w-4 h-4 text-[#86868b]" /></div>
                      <div>
                        <p className="text-[11px] text-[#86868b] font-medium leading-tight mb-1">Status</p>
                        <div className="bg-[#f3eefe] text-[#5b3cc4] text-[11px] font-bold px-2 py-0.5 rounded flex items-center w-max">
                          Waiting for you
                        </div>
                      </div>
                    </div>
                    <div className="flex gap-4 items-center">
                      <div className="w-6 flex justify-center"><Sparkles className="w-4 h-4 text-[#86868b]" /></div>
                      <div>
                        <p className="text-[11px] text-[#86868b] font-medium leading-tight">Ardy</p>
                        <p className="text-[13px] text-[#1a1140] font-semibold leading-tight mt-0.5">I’ll remind you.</p>
                      </div>
                    </div>
                  </div>
                </div>

                <button className="w-full bg-white rounded-[20px] py-4 px-6 flex justify-between items-center shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-[#f5f5f7] group mt-8">
                  <span className="text-[14px] font-semibold text-[#1a1140]">View All Promises</span>
                  <ArrowRight className="w-4 h-4 text-[#5b3cc4] group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column */}
        <div className="flex-1 max-w-[420px] flex flex-col items-center lg:items-center xl:items-end justify-center">
          
          <div className="relative mb-12 mr-10">
            <div className="absolute -top-6 -left-20 bg-white rounded-[20px] rounded-br-[4px] py-3 px-4 shadow-[0_10px_20px_-10px_rgba(0,0,0,0.1)] border border-[#f5f5f7] z-20 whitespace-nowrap">
              <p className="text-[#5b3cc4] font-bold text-[14px]">I’ll remember this.</p>
              <p className="text-[#1a1140] font-medium text-[13px]">You can count on me.</p>
              <Heart className="w-3.5 h-3.5 text-[#5b3cc4] absolute bottom-3 right-3" fill="currentColor" />
            </div>
            <Image src="/assets/00_shared/ardy-baby.png" alt="Ardy" width={180} height={180} className="object-contain drop-shadow-xl relative z-10" />
          </div>

          <div className="flex flex-col items-center">
            <div className="text-center lg:text-right w-full mb-6 relative">
              <div className="inline-block relative">
                {/* Arrow pointing to card */}
                <svg width="60" height="80" viewBox="0 0 60 80" fill="none" className="absolute top-4 -left-12 opacity-60">
                  <path d="M60,0 Q30,20 10,70" stroke="#b8a6ff" strokeWidth="2" strokeDasharray="4 4" fill="none" />
                  <polygon points="5,65 10,70 15,65" fill="#b8a6ff" />
                </svg>
                <div className="text-left xl:text-right ml-4 xl:ml-0">
                    <p className="text-[#1a1140] font-medium text-[13px] flex items-center gap-1 xl:justify-end">
                      <Sparkles className="w-3 h-3 text-yellow-400" /> Share your promise
                    </p>
                    <p className="text-[#1a1140] font-medium text-[13px] text-left xl:text-right">Inspire someone today.</p>
                </div>
              </div>
            </div>

            {/* Instagram Story Preview Card */}
            <div className="relative group cursor-pointer hover:scale-105 transition-transform duration-300" onClick={() => setIsShareModalOpen(true)}>
              <div className="w-[200px] h-[360px] bg-gradient-to-br from-[#2b106b] via-[#612db5] to-[#c969f6] rounded-[32px] px-6 pt-8 pb-0 flex flex-col justify-start shadow-[0_20px_40px_-10px_rgba(91,60,196,0.3)] relative overflow-hidden">
                
                {/* Floating Stars */}
                <Sparkles className="absolute top-[15%] right-[15%] w-3 h-3 text-[#fde047] fill-current opacity-90" />
                <Sparkles className="absolute top-[45%] left-[10%] w-3 h-3 text-[#fde047] fill-current opacity-80" />
                <Sparkles className="absolute top-[50%] right-[20%] w-2 h-2 text-white fill-current opacity-90" />
                <Sparkles className="absolute bottom-[35%] right-[12%] w-2 h-2 text-[#fde047] fill-current opacity-70" />
                <Heart className="absolute top-[55%] right-[25%] w-3 h-3 text-white fill-current opacity-90" />

                <div className="relative z-10 flex flex-col items-center">
                  <div className="flex items-center gap-1.5 mb-6">
                    <Image src="/assets/00_shared/ardy-baby.png" alt="Ardar" width={16} height={16} />
                    <span className="text-white text-[12px] font-bold">Ardar</span>
                  </div>
                  <p className="text-white text-[11px] font-medium mb-3">I promised myself:</p>
                  <p className="text-white font-bold text-[26px] text-center leading-[1.1] mb-6 whitespace-pre-wrap">{promiseText}</p>
                  
                  <div className="flex items-center gap-2 mt-2">
                     <div className="w-1 h-1 rounded-full bg-white/60"></div>
                     <p className="text-white/90 text-[11px] font-medium text-center">I’ll be back to check on it.</p>
                     <div className="w-1 h-1 rounded-full bg-white/60"></div>
                  </div>
                </div>

                <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-[160px] z-10">
                  <Image src="/assets/06_growth/ardy-level-2.png" alt="Ardy" width={160} height={160} className="object-contain drop-shadow-2xl" unoptimized />
                </div>
              </div>
            </div>
            
            <p className="text-[#86868b] text-[11px] font-medium mt-4 text-center">
              Perfect for Instagram Story<br/>1080 × 1920
            </p>
          </div>
        </div>

      </div>

      {/* Bottom CTA & Footer */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 w-full flex flex-col items-center justify-center z-50">
        <div className="flex flex-col sm:flex-row items-center gap-4 mb-3">
          <button className="bg-[#5b3cc4] text-white px-10 py-4 rounded-full font-bold text-[16px] shadow-[0_10px_20px_-10px_rgba(91,60,196,0.5)] hover:-translate-y-0.5 hover:shadow-[0_15px_30px_-10px_rgba(91,60,196,0.6)] transition-all flex items-center gap-2">
            Join Ardar <ArrowRight className="w-5 h-5" />
          </button>
          <button 
            onClick={() => setIsShareModalOpen(true)}
            className="bg-white text-[#1a1140] border border-[#f5f5f7] px-8 py-4 rounded-full font-bold text-[16px] shadow-[0_10px_20px_-5px_rgba(0,0,0,0.1)] hover:shadow-md transition flex items-center gap-2"
          >
            <Upload className="w-4 h-4" />
            Share What Matters
          </button>
        </div>
        <div className="flex items-center gap-2 text-[#86868b] bg-white/50 backdrop-blur-md px-4 py-1.5 rounded-full">
          <Lock className="w-3.5 h-3.5" />
          <span className="text-[12px] font-medium">We'll never spam. Only remind.</span>
        </div>
      </div>
      
      {/* Share & Edit Modal */}
      {isShareModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-[#1a1140]/60 backdrop-blur-md p-4">
          <div className="bg-white rounded-[32px] p-6 lg:p-8 max-w-[420px] w-full flex flex-col items-center relative shadow-2xl">
            <button 
              onClick={() => setIsShareModalOpen(false)}
              className="absolute top-4 right-4 text-[#86868b] hover:text-[#1a1140] transition-colors p-2"
            >
              <X className="w-5 h-5" />
            </button>
            
            <h2 className="text-[#1a1140] font-display font-bold text-2xl mb-1 mt-2">Share Your Promise</h2>
            <p className="text-[#86868b] text-[13px] text-center mb-6 font-medium">Edit your promise below before sharing it.</p>

            {/* Editable Card inside Modal */}
            <div ref={shareCardRef} className="w-[200px] h-[360px] bg-gradient-to-br from-[#2b106b] via-[#612db5] to-[#c969f6] rounded-[32px] px-6 pt-8 pb-0 flex flex-col justify-start shadow-xl relative overflow-hidden mb-6 flex-shrink-0">
                <Sparkles className="absolute top-[15%] right-[15%] w-3 h-3 text-[#fde047] fill-current opacity-90" />
                <Sparkles className="absolute top-[45%] left-[10%] w-3 h-3 text-[#fde047] fill-current opacity-80" />
                <Sparkles className="absolute top-[50%] right-[20%] w-2 h-2 text-white fill-current opacity-90" />
                <Sparkles className="absolute bottom-[35%] right-[12%] w-2 h-2 text-[#fde047] fill-current opacity-70" />
                <Heart className="absolute top-[55%] right-[25%] w-3 h-3 text-white fill-current opacity-90" />

                <div className="relative z-10 flex flex-col items-center w-full">
                  <div className="flex items-center gap-1.5 mb-6">
                    <Image src="/assets/00_shared/ardy-baby.png" alt="Ardar" width={16} height={16} />
                    <span className="text-white text-[12px] font-bold">Ardar</span>
                  </div>
                  <p className="text-white text-[11px] font-medium mb-3">I promised myself:</p>
                  
                  {/* Invisible structural text to maintain height, with absolute textarea over it */}
                  <div className="relative w-full">
                    <textarea 
                      value={promiseText}
                      onChange={(e) => setPromiseText(e.target.value)}
                      className="w-full text-white font-bold text-[26px] text-center leading-[1.1] mb-6 bg-transparent resize-none outline-none focus:ring-2 focus:ring-white/50 rounded-lg whitespace-pre-wrap overflow-hidden"
                      rows={2}
                      spellCheck={false}
                    />
                  </div>
                  
                  <div className="flex items-center gap-2 -mt-2">
                     <div className="w-1 h-1 rounded-full bg-white/60"></div>
                     <p className="text-white/90 text-[11px] font-medium text-center">I’ll be back to check on it.</p>
                     <div className="w-1 h-1 rounded-full bg-white/60"></div>
                  </div>
                </div>

                <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-[160px] z-10 pointer-events-none">
                  <Image src="/assets/06_growth/ardy-level-2.png" alt="Ardy" width={160} height={160} className="object-contain drop-shadow-2xl" unoptimized />
                </div>
            </div>

            <div className="flex flex-col gap-3 w-full mt-2">
               <button 
                 onClick={generateAndDownloadImage} 
                 disabled={isGenerating} 
                 className="w-full bg-[#5b3cc4] hover:bg-[#4a2eb0] text-white py-3.5 rounded-full font-bold flex items-center justify-center gap-2 transition-colors shadow-sm"
               >
                 <Upload className="w-4 h-4"/> {isGenerating ? "Saving..." : "Save to Photos"}
               </button>
               <button 
                 onClick={() => {
                   if (navigator.share) {
                     navigator.share({
                       title: 'My Promise',
                       text: 'I promised myself: ' + promiseText.replace('\n', ' '),
                       url: window.location.href,
                     }).catch(console.error);
                   } else {
                     alert("Direct sharing is not supported on your browser. Please save the image and share it manually!");
                   }
                 }}
                 className="w-full bg-white text-[#1a1140] border border-[#f5f5f7] py-3.5 rounded-full font-bold flex items-center justify-center gap-2 hover:bg-[#f8f7ff] transition-colors"
               >
                 <Share2 className="w-4 h-4"/> Share Link / Other
               </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
