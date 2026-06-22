import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "Read about how Ardygo collects, handles, and protects your personal data and voice transcripts.",
};

export default function PrivacyPage() {
  const privacyRules = [
    {
      title: "Data Collection",
      content: "We collect only your email address, name (optional), and goal description (optional) when you sign up for the early-access waitlist. This data is stored securely in our database and used to send invitation keys and updates.",
    },
    {
      title: "Voice Transcripts & Audio",
      content: "For our voice-to-text interactive demonstration, we process your audio locally in the browser via the Web Speech API. Audio data is not stored, uploaded, or transmitted to any external servers or third-party platforms.",
    },
    {
      title: "Analytics & Telemetry",
      content: "We use anonymous analytics tracking to understand visitor behavior and conversion funnels. We configure our tracking so that no personally identifiable information (such as email addresses, goals, or message contents) is sent to analytics servers.",
    },
    {
      title: "Consent & Deletion",
      content: "You can unsubscribe from early-access communications at any time. To request complete removal of your email and waitlist information, please contact us.",
    },
  ];

  return (
    <main className="mx-auto flex min-h-screen max-w-5xl flex-col justify-between px-6 py-16 sm:py-24">
      <div>
        <header className="border-b border-neutral-100 pb-8 text-left">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-violet-700">Privacy First</p>
          <h1 className="mt-4 text-4xl font-semibold tracking-tight sm:text-6xl text-neutral-900">
            Privacy Policy
          </h1>
          <p className="mt-4 text-base text-neutral-500">Last updated: June 20, 2026</p>
        </header>

        <section className="mt-12 max-w-3xl space-y-10">
          <p className="text-base leading-7 text-neutral-600">
            At Ardygo, we build accountability companion interfaces that respect your boundaries. Here is an honest explanation of what information we handle and how we protect it.
          </p>

          {privacyRules.map((rule) => (
            <div key={rule.title} className="group rounded-xl border border-neutral-100 p-6 transition-all hover:border-violet-200 hover:shadow-xs bg-white">
              <h2 className="text-xl font-medium text-neutral-950 transition-colors group-hover:text-violet-700">
                {rule.title}
              </h2>
              <p className="mt-3 text-base leading-7 text-neutral-600">
                {rule.content}
              </p>
            </div>
          ))}
        </section>
      </div>

      <footer className="mt-20 border-t border-neutral-100 pt-8">
        <nav aria-label="Primary" className="flex flex-wrap gap-x-6 gap-y-2 text-sm font-medium text-neutral-500 hover:text-neutral-900">
          <Link href="/" className="hover:text-violet-700 transition-colors">Home</Link>
          <Link href="/about" className="hover:text-violet-700 transition-colors">About</Link>
          <Link href="/early-access" className="hover:text-violet-700 transition-colors">Early access</Link>
          <Link href="/blog" className="hover:text-violet-700 transition-colors">Blog</Link>
          <Link href="/privacy" className="text-violet-700">Privacy</Link>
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
