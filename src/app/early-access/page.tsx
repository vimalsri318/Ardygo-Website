import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { waitlistSchema } from "@/lib/validation/waitlist";

export const metadata: Metadata = {
  title: "Join Early Access",
  description: "Sign up for Ardygo waitlist and help define the future of AI-driven accountability companions.",
};

type Props = {
  searchParams: Promise<{ success?: string; error?: string }>;
};

export default async function EarlyAccessPage({ searchParams }: Props) {
  const resolvedParams = await searchParams;
  const isSuccess = resolvedParams.success === "true";
  const errorMessage = resolvedParams.error;

  async function handleWaitlistSubmit(formData: FormData) {
    "use server";

    const email = formData.get("email")?.toString();
    const name = formData.get("name")?.toString() || undefined;
    const goal = formData.get("goal")?.toString() || undefined;
    const marketingConsent = formData.get("marketingConsent") === "on";

    const validation = waitlistSchema.safeParse({
      email,
      name,
      goal,
      marketingConsent,
    });

    if (!validation.success) {
      const errorMsg = validation.error.issues[0]?.message || "Invalid input data.";
      redirect(`/early-access?error=${encodeURIComponent(errorMsg)}`);
    }

    // In a real application, you would insert into Supabase database:
    // await supabase.from('waitlist_users').insert(...)
    console.log("Waitlist signup submission:", validation.data);

    redirect("/early-access?success=true");
  }

  return (
    <main className="mx-auto flex min-h-screen max-w-5xl flex-col justify-between px-6 py-16 sm:py-24">
      <div>
        <header className="border-b border-neutral-100 pb-8 text-left">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-violet-700">Get Invitation</p>
          <h1 className="mt-4 text-4xl font-semibold tracking-tight sm:text-6xl text-neutral-900">
            Join the waitlist
          </h1>
          <p className="mt-4 max-w-xl text-lg text-neutral-600">
            Help shape the future of Ardygo. Sign up below to get early-access updates, design showcases, and closed beta access keys.
          </p>
        </header>

        <section className="mt-12 max-w-xl">
          {isSuccess ? (
            <div className="rounded-2xl bg-violet-50 p-8 border border-violet-100">
              <h2 className="text-xl font-medium text-violet-900">You’re in.</h2>
              <p className="mt-3 text-neutral-600 leading-6">
                Thanks for joining! I’ll remember you. — Ardy
              </p>
              <Link
                href="/"
                className="mt-6 inline-block text-sm font-medium text-violet-700 hover:underline"
              >
                Go back to homepage
              </Link>
            </div>
          ) : (
            <form action={handleWaitlistSubmit} className="space-y-6">
              {errorMessage && (
                <div className="rounded-xl bg-red-50 p-4 border border-red-100 text-sm text-red-700">
                  {errorMessage}
                </div>
              )}

              <div>
                <label htmlFor="name" className="block text-sm font-medium text-neutral-900">
                  Your Name (Optional)
                </label>
                <input
                  type="text"
                  name="name"
                  id="name"
                  placeholder="Alex"
                  maxLength={100}
                  className="mt-2 block w-full rounded-xl border border-neutral-200 px-4 py-3 text-sm focus:border-violet-500 focus:outline-hidden"
                />
              </div>

              <div>
                <label htmlFor="email" className="block text-sm font-medium text-neutral-900">
                  Email Address *
                </label>
                <input
                  type="email"
                  name="email"
                  id="email"
                  required
                  placeholder="alex@example.com"
                  maxLength={254}
                  className="mt-2 block w-full rounded-xl border border-neutral-200 px-4 py-3 text-sm focus:border-violet-500 focus:outline-hidden"
                />
              </div>

              <div>
                <label htmlFor="goal" className="block text-sm font-medium text-neutral-900">
                  What is something you are trying to accomplish? (Optional)
                </label>
                <textarea
                  name="goal"
                  id="goal"
                  rows={3}
                  placeholder="e.g. Finish my project presentation, exercise regularly..."
                  maxLength={500}
                  className="mt-2 block w-full rounded-xl border border-neutral-200 px-4 py-3 text-sm focus:border-violet-500 focus:outline-hidden resize-none"
                />
              </div>

              <div className="flex items-start">
                <input
                  type="checkbox"
                  name="marketingConsent"
                  id="marketingConsent"
                  className="h-4 w-4 rounded-sm border-neutral-300 text-violet-650 focus:ring-violet-500 mt-1"
                />
                <label htmlFor="marketingConsent" className="ml-3 text-sm text-neutral-600 leading-5">
                  I agree to receive occasional emails about product progress, beta keys, and announcements.
                </label>
              </div>

              {/* Honeypot field to mitigate automated spam */}
              <input type="text" name="website" tabIndex={-1} className="hidden" />

              <button
                type="submit"
                className="w-full sm:w-auto rounded-xl bg-violet-700 px-6 py-3 text-sm font-semibold text-white shadow-xs hover:bg-violet-650 transition-colors cursor-pointer"
              >
                Request Invitation
              </button>
            </form>
          )}
        </section>
      </div>

      <footer className="mt-24 border-t border-neutral-100 pt-8">
        <nav aria-label="Primary" className="flex flex-wrap gap-x-6 gap-y-2 text-sm font-medium text-neutral-500 hover:text-neutral-900">
          <Link href="/" className="hover:text-violet-700 transition-colors">Home</Link>
          <Link href="/about" className="hover:text-violet-700 transition-colors">About</Link>
          <Link href="/early-access" className="text-violet-700">Early access</Link>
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
