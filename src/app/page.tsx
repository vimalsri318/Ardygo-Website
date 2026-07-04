import type { Metadata } from "next";
import Hero from "@/sections/01_Hero";
import BeforeArdy from "@/sections/02_BeforeArdy";
import MeetArdy from "@/sections/03_MeetArdy";
import AdaptiveFollowUp from "@/sections/04_AdaptiveFollowUp";
import VoiceFirst from "@/sections/05_VoiceFirst";
import SmallPromises from "@/sections/06_SmallPromises";
import Frustrations from "@/sections/07_Frustrations";
import TaskAppShould from "@/sections/08_TaskAppShould";
import FeatureProblems from "@/sections/09_FeatureProblems";
import FinalCTA from "@/sections/10_FinalCTA";
import Footer from "@/sections/Footer";

export const metadata: Metadata = {
  title: "ArdyGo — AI Accountability Companion",
  description: "ArdyGo remembers your commitments, learns your behavioral patterns, and checks in until 'I should' becomes 'I did'.",
};

export default function HomePage() {
  return (
    <main className="min-h-screen w-full bg-white text-[#111111] flex flex-col justify-start">
      <Hero />
      <BeforeArdy />
      <MeetArdy />
      <AdaptiveFollowUp />
      <VoiceFirst />
      <SmallPromises />
      <Frustrations />
      <TaskAppShould />
      <FinalCTA />
      <Footer />
    </main>
  );
}
