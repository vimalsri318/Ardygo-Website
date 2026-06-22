import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Terms of Service",
  description: "Read the Terms of Service for using Ardygo's AI accountability companion.",
};

export default function TermsPage() {
  const termsSections = [
    {
      title: "1. Acceptance of Terms",
      content: "By accessing or using Ardygo, you agree to be bound by these Terms of Service. If you do not agree, please do not use our services.",
    },
    {
      title: "2. The Accountability Companion",
      content: "Ardygo is an AI-driven accountability companion. We help you stay committed to your goals, learn behavioral patterns, and provide reminders. You retain full responsibility for your actions, productivity outcomes, and personal schedule.",
    },
    {
      title: "3. User Data & Privacy",
      content: "We value your privacy. Your data, commitment history, and input transcripts are processed in accordance with our Privacy Policy. For the MVP, we do not store voice transcripts or private files on external analytics platforms.",
    },
    {
      title: "4. Permitted Use",
      content: "You may use Ardygo only for lawful productivity and scheduling purposes. You must not attempt to abuse the companion, bypass safety protocols, or feed harmful content to the AI system.",
    },
  ];

  return (
    <main className="mx-auto flex min-h-screen max-w-5xl flex-col justify-between px-6 py-16 sm:py-24">
      <div>
        <header className="border-b border-neutral-100 pb-8">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-violet-700">Legal Agreement</p>
          <h1 className="mt-4 text-4xl font-semibold tracking-tight sm:text-6xl text-neutral-900">
            Terms of Service
          </h1>
          <p className="mt-4 text-base text-neutral-500">Last updated: June 20, 2026</p>
        </header>

        <section className="mt-12 max-w-3xl space-y-10">
          {termsSections.map((sec) => (
            <div key={sec.title} className="group rounded-xl border border-neutral-100 p-6 transition-all hover:border-violet-200 hover:shadow-xs">
              <h2 className="text-xl font-medium text-neutral-950 transition-colors group-hover:text-violet-700">
                {sec.title}
              </h2>
              <p className="mt-3 text-base leading-7 text-neutral-600">
                {sec.content}
              </p>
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
          <Link href="/terms" className="text-violet-700">Terms</Link>
          <Link href="/cookies" className="hover:text-violet-700 transition-colors">Cookies</Link>
          <Link href="/faq" className="hover:text-violet-700 transition-colors">FAQ</Link>
          <Link href="/features" className="hover:text-violet-700 transition-colors">Features</Link>
          <Link href="/contact" className="hover:text-violet-700 transition-colors">Contact</Link>
        </nav>
      </footer>
    </main>
  );
}
