import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Frequently Asked Questions",
  description: "Get answers to common questions about Ardygo, our AI companion, voice capture, and data privacy.",
};

export default function FAQPage() {
  const faqs = [
    {
      q: "What is Ardygo?",
      a: "Ardygo is an AI accountability companion. Through our companion character, Ardy, it helps you capture commitments, understand your behavioral habits, and check in on you dynamically until your tasks are completed.",
    },
    {
      q: "Is Ardygo just another to-do list app?",
      a: "No. Traditional to-do lists store tasks and wait passively for you to check them off. Ardygo is built around commitments. It follows up proactively, learns when you work best, and guides you past procrastination barriers using behavioral science.",
    },
    {
      q: "How does the AI companion, Ardy, work?",
      a: "Ardy is the character interface of our AI system. It speaks, listens, and reacts based on your commitment status. Ardy grows and becomes a more confident accountability partner as you keep your promises and build consistent routines.",
    },
    {
      q: "Does Ardygo record or listen to my voice constantly?",
      a: "No. Voice input is strictly opt-in and is activated only when you click or tap the microphone button in the task capture area. In the MVP, audio is processed locally for transcription and is never stored or uploaded.",
    },
    {
      q: "When will Ardygo be available for download?",
      a: "We are currently in a pre-development and visual design integration phase. Sign up for early access to receive progress updates, design showcases, and invite keys for our closed beta release.",
    },
  ];

  return (
    <main className="mx-auto flex min-h-screen max-w-5xl flex-col justify-between px-6 py-16 sm:py-24">
      <div>
        <header className="border-b border-neutral-100 pb-8">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-violet-700">Information</p>
          <h1 className="mt-4 text-4xl font-semibold tracking-tight sm:text-6xl text-neutral-900">
            Frequently Asked Questions
          </h1>
          <p className="mt-4 text-base text-neutral-600">
            Everything you need to know about Ardygo. Can't find the answer you're looking for? Reach out on our contact page.
          </p>
        </header>

        <section className="mt-12 max-w-3xl divide-y divide-neutral-150">
          {faqs.map((faq, idx) => (
            <details
              key={idx}
              className="group py-6 [&_summary::-webkit-details-marker]:hidden"
            >
              <summary className="flex cursor-pointer items-center justify-between gap-1.5 text-lg font-medium text-neutral-950 select-none">
                <span className="transition-colors group-hover:text-violet-700">{faq.q}</span>
                <span className="shrink-0 rounded-full bg-neutral-100 p-1.5 text-neutral-900 transition duration-300 group-open:-rotate-180">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-5 w-5"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M19 9l-7 7-7-7"
                    />
                  </svg>
                </span>
              </summary>
              <p className="mt-4 text-base leading-7 text-neutral-600 transition-all duration-300">
                {faq.a}
              </p>
            </details>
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
          <Link href="/faq" className="text-violet-700">FAQ</Link>
          <Link href="/features" className="hover:text-violet-700 transition-colors">Features</Link>
          <Link href="/contact" className="hover:text-violet-700 transition-colors">Contact</Link>
        </nav>
      </footer>
    </main>
  );
}
