import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Cookie Policy",
  description: "Read how Ardygo uses cookies and tracking technologies to improve your experience.",
};

export default function CookiePolicyPage() {
  const cookiesList = [
    {
      name: "Essential Cookies",
      purpose: "Required for basic website functionality, security authentication, and waitlist consent tracking.",
      duration: "Session / Persistent (up to 1 year)",
    },
    {
      name: "Product Analytics (PostHog)",
      purpose: "Helps us understand how visitors interact with our animations and onboarding steps. All data is anonymous; no email or goals are shared.",
      duration: "Persistent (up to 1 year)",
    },
    {
      name: "Performance & Monitoring (Sentry / Vercel)",
      purpose: "Collects real-time diagnostic data to detect browser layout issues, console errors, or server slowdowns.",
      duration: "Session",
    },
  ];

  return (
    <main className="mx-auto flex min-h-screen max-w-5xl flex-col justify-between px-6 py-16 sm:py-24">
      <div>
        <header className="border-b border-neutral-100 pb-8">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-violet-700">Privacy & Choice</p>
          <h1 className="mt-4 text-4xl font-semibold tracking-tight sm:text-6xl text-neutral-900">
            Cookie Policy
          </h1>
          <p className="mt-4 text-base text-neutral-500">Last updated: June 20, 2026</p>
        </header>

        <div className="mt-12 max-w-3xl space-y-8">
          <p className="text-base leading-7 text-neutral-600">
            We use cookies to help improve your experience and learn how users interact with Ardy. Below is a breakdown of the tracking technologies we utilize.
          </p>

          <section className="space-y-6">
            <h2 className="text-2xl font-semibold tracking-tight text-neutral-950">Cookies we use</h2>
            <div className="overflow-hidden rounded-xl border border-neutral-100">
              <table className="min-w-full divide-y divide-neutral-100 text-left text-sm">
                <thead className="bg-neutral-50 font-medium text-neutral-900">
                  <tr>
                    <th className="px-6 py-4">Cookie Type</th>
                    <th className="px-6 py-4">Purpose</th>
                    <th className="px-6 py-4">Duration</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-neutral-100 text-neutral-600">
                  {cookiesList.map((cookie) => (
                    <tr key={cookie.name} className="transition-colors hover:bg-neutral-50/50">
                      <td className="px-6 py-4 font-medium text-neutral-950">{cookie.name}</td>
                      <td className="px-6 py-4 max-w-xs sm:max-w-md">{cookie.purpose}</td>
                      <td className="px-6 py-4 whitespace-nowrap">{cookie.duration}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          <section className="space-y-4">
            <h2 className="text-2xl font-semibold tracking-tight text-neutral-950">Managing Your Preferences</h2>
            <p className="text-base leading-7 text-neutral-600">
              You can instruct your browser to refuse all cookies or to indicate when a cookie is being sent. However, if you do not accept cookies, some portions of our companion experience may not function correctly.
            </p>
          </section>
        </div>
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
          <Link href="/cookies" className="text-violet-700">Cookies</Link>
          <Link href="/faq" className="hover:text-violet-700 transition-colors">FAQ</Link>
          <Link href="/features" className="hover:text-violet-700 transition-colors">Features</Link>
          <Link href="/contact" className="hover:text-violet-700 transition-colors">Contact</Link>
        </nav>
      </footer>
    </main>
  );
}
