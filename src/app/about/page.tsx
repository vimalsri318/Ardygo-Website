import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "About Our Mission",
  description: "Learn about the principles behind Ardygo and our mission to build supportive, character-driven AI accountability companions.",
};

export default function AboutPage() {
  const principles = [
    {
      title: "Accountability without Guilt",
      desc: "Productivity tools should help you, not stress you out. When a goal is delayed, Ardy focuses on recovery steps rather than mounting notifications.",
    },
    {
      title: "Relationship over Transaction",
      desc: "Ardy is designed to feel like a supportive companion who shares in your progress, grows as you succeed, and learns your cognitive habits.",
    },
    {
      title: "Actionable Insights Only",
      desc: "We avoid generic statistics. Every data insight Ardy learns about your routine is designed to adapt future reminder times and assistance strategies.",
    },
  ];

  return (
    <main className="mx-auto flex min-h-screen max-w-5xl flex-col justify-between px-6 py-16 sm:py-24">
      <div>
        <header className="border-b border-neutral-100 pb-8">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-violet-700">Our Story</p>
          <h1 className="mt-4 text-4xl font-semibold tracking-tight sm:text-6xl text-neutral-900">
            Accountability that grows with you.
          </h1>
          <p className="mt-4 max-w-2xl text-lg text-neutral-600 leading-8">
            Most people do not fail to get things done because they lack a list. They fail because they lack timely assistance, motivation, and support. We are building Ardygo to change how people complete their commitments.
          </p>
        </header>

        <section className="mt-16 space-y-12">
          <div className="space-y-4">
            <h2 className="text-2xl font-semibold tracking-tight text-neutral-950">Core Design Principles</h2>
            <p className="text-base text-neutral-600 leading-7 max-w-3xl">
              We design every feature around behavioral psychology principles. Here is what guides our product decisions:
            </p>
          </div>

          <div className="grid gap-8 sm:grid-cols-3">
            {principles.map((pr) => (
              <div key={pr.title} className="rounded-xl border border-neutral-100 p-6 space-y-3">
                <h3 className="text-lg font-medium text-neutral-900">{pr.title}</h3>
                <p className="text-sm text-neutral-600 leading-6">{pr.desc}</p>
              </div>
            ))}
          </div>
        </section>
      </div>

      <footer className="mt-20 border-t border-neutral-100 pt-8">
        <nav aria-label="Primary" className="flex flex-wrap gap-x-6 gap-y-2 text-sm font-medium text-neutral-500 hover:text-neutral-900">
          <Link href="/" className="hover:text-violet-700 transition-colors">Home</Link>
          <Link href="/about" className="text-violet-700">About</Link>
          <Link href="/early-access" className="hover:text-violet-700 transition-colors">Early access</Link>
          <Link href="/blog" className="hover:text-violet-700 transition-colors">Blog</Link>
          <Link href="/privacy" className="hover:text-violet-700 transition-colors">Privacy</Link>
          <span className="text-neutral-300">|</span>
          <Link href="/terms" className="hover:text-violet-700 transition-colors">Terms</Link>
          <Link href="/cookies" className="hover:text-violet-700 transition-colors">Cookies</Link>
          <Link href="/faq" className="hover:text-violet-700 transition-colors">FAQ</Link>
          <Link href="/features" className="hover:text-violet-700 transition-colors">Features</Link>
          <Link href="/contact" className="hover:text-violet-700 transition-colors">Contact</Link>
        </nav>
      </footer>
    </main>
  );
}
