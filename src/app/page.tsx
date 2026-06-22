import type { Metadata } from "next";
import LandingHero from "@/components/sections/LandingHero";

export const metadata: Metadata = {
  title: "Ardygo — AI Accountability Companion",
  description: "Ardygo remembers your commitments, learns your behavioral patterns, and checks in until 'I should' becomes 'I did'.",
};

export default function HomePage() {
  return (
    <main className="min-h-screen w-full bg-[#c5b6fb]">
      <LandingHero />
    </main>
  );
}

