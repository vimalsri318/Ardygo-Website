import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Product Features",
  description: "Explore Ardygo's voice-based commitment capture, behavioral learning insights, and interactive AI companion.",
};

export default function FeaturesPage() {
  const featureList = [
    {
      title: "Voice-Based Commitment Capture",
      desc: "Speak naturally. Ardy extracts the core task, the specific deadline, and your level of intent, asking intelligent questions to lock in the commitment.",
      icon: (
        <svg className="h-6 w-6 text-violet-700" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z" />
        </svg>
      ),
    },
    {
      title: "Behavioral Pattern Insights",
      desc: "Ardy learns your habits—like when you work best, which tasks you tend to postpone, and what helps you start—adapting future notifications to match your routine.",
      icon: (
        <svg className="h-6 w-6 text-violet-700" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
        </svg>
      ),
    },
    {
      title: "Proactive Follow-up Loops",
      desc: "When a deadline approaches, Ardy checks in. If you delay, Ardy offers gentle, guilt-free nudges and assists you in setting up quick recovery milestones.",
      icon: (
        <svg className="h-6 w-6 text-violet-700" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
    },
    {
      title: "Companion Growth Mechanics",
      desc: "Your AI companion is not a static mascot. Ardy grows and evolves alongside you, reflecting your commitment streak and trust built over time.",
      icon: (
        <svg className="h-6 w-6 text-violet-700" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
        </svg>
      ),
    },
  ];

  return (
    <main className="mx-auto flex min-h-screen max-w-5xl flex-col justify-between px-6 py-16 sm:py-24">
      <div>
        <header className="border-b border-neutral-100 pb-8 text-left">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-violet-700">Capabilities</p>
          <h1 className="mt-4 text-4xl font-semibold tracking-tight sm:text-6xl text-neutral-900">
            How Ardygo Helps You
          </h1>
          <p className="mt-4 max-w-2xl text-lg text-neutral-600">
            Discover a productivity system designed around behavior, follow-through, and companion relationships rather than transactional lists.
          </p>
        </header>

        <section className="mt-16 grid gap-8 sm:grid-cols-2">
          {featureList.map((feat) => (
            <div
              key={feat.title}
              className="group flex flex-col justify-between rounded-2xl border border-neutral-100 p-8 transition-all hover:border-violet-200 hover:shadow-md bg-white"
            >
              <div>
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-violet-50 transition-colors group-hover:bg-violet-100">
                  {feat.icon}
                </div>
                <h2 className="mt-6 text-xl font-medium text-neutral-950 transition-colors group-hover:text-violet-700">
                  {feat.title}
                </h2>
                <p className="mt-3 text-base leading-7 text-neutral-600">
                  {feat.desc}
                </p>
              </div>
            </div>
          ))}
        </section>
      </div>

      <footer className="mt-16 border-t border-neutral-100 pt-8">
        <nav aria-label="Primary" className="flex flex-wrap gap-x-6 gap-y-2 text-sm font-medium text-neutral-500 hover:text-neutral-900">
          <Link href="/" className="hover:text-violet-700 transition-colors">Home</Link>
          <Link href="/about" className="hover:text-violet-700 transition-colors">About</Link>
          <Link href="/early-access" className="hover:text-violet-700 transition-colors">Early access</Link>
          <Link href="/blog" className="hover:text-violet-700 transition-colors">Blog</Link>
          <Link href="/privacy" className="hover:text-violet-700 transition-colors">Privacy</Link>
          <span className="text-neutral-300">|</span>
          <Link href="/terms" className="hover:text-violet-700 transition-colors">Terms</Link>
          <Link href="/cookies" className="hover:text-violet-700 transition-colors">Cookies</Link>
          <Link href="/faq" className="hover:text-violet-700 transition-colors">FAQ</Link>
          <Link href="/features" className="text-violet-700">Features</Link>
          <Link href="/contact" className="hover:text-violet-700 transition-colors">Contact</Link>
        </nav>
      </footer>
    </main>
  );
}
