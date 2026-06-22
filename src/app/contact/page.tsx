import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";

export const metadata: Metadata = {
  title: "Contact Us",
  description: "Get in touch with the Ardygo team for feedback, questions, or partnerships.",
};

type Props = {
  searchParams: Promise<{ success?: string; error?: string }>;
};

export default async function ContactPage({ searchParams }: Props) {
  const resolvedParams = await searchParams;
  const isSuccess = resolvedParams.success === "true";
  const errorMessage = resolvedParams.error;

  async function handleContactSubmit(formData: FormData) {
    "use server";

    const name = formData.get("name")?.toString().trim();
    const email = formData.get("email")?.toString().trim();
    const message = formData.get("message")?.toString().trim();

    if (!email || !message) {
      redirect("/contact?error=Please+fill+in+all+required+fields.");
    }

    // In a real application, you would send this to your DB or CRM (e.g. Supabase, Resend)
    console.log("Contact form submission:", { name, email, message });

    // Redirect to show success state
    redirect("/contact?success=true");
  }

  return (
    <main className="mx-auto flex min-h-screen max-w-5xl flex-col justify-between px-6 py-16 sm:py-24">
      <div>
        <header className="border-b border-neutral-100 pb-8">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-violet-700">Communication</p>
          <h1 className="mt-4 text-4xl font-semibold tracking-tight sm:text-6xl text-neutral-900">
            Contact Us
          </h1>
          <p className="mt-4 text-base text-neutral-600">
            Have questions about Ardygo, suggestions, or interest in early access partnerships? Drop us a message.
          </p>
        </header>

        <section className="mt-12 max-w-xl">
          {isSuccess ? (
            <div className="rounded-2xl bg-violet-50 p-8 border border-violet-100">
              <h2 className="text-xl font-medium text-violet-900">Message sent!</h2>
              <p className="mt-3 text-neutral-600 leading-6">
                Thanks for reaching out. Ardy will remind us to read your message, and we'll get back to you soon.
              </p>
              <Link
                href="/contact"
                className="mt-6 inline-block text-sm font-medium text-violet-750 hover:underline"
              >
                Send another message
              </Link>
            </div>
          ) : (
            <form action={handleContactSubmit} className="space-y-6">
              {errorMessage && (
                <div className="rounded-xl bg-red-50 p-4 border border-red-100 text-sm text-red-700">
                  {errorMessage}
                </div>
              )}

              <div>
                <label htmlFor="name" className="block text-sm font-medium text-neutral-900">
                  Name (Optional)
                </label>
                <input
                  type="text"
                  name="name"
                  id="name"
                  placeholder="Your name"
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
                  placeholder="you@example.com"
                  maxLength={254}
                  className="mt-2 block w-full rounded-xl border border-neutral-200 px-4 py-3 text-sm focus:border-violet-500 focus:outline-hidden"
                />
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-medium text-neutral-900">
                  Message *
                </label>
                <textarea
                  name="message"
                  id="message"
                  required
                  rows={4}
                  placeholder="What's on your mind?"
                  maxLength={1000}
                  className="mt-2 block w-full rounded-xl border border-neutral-200 px-4 py-3 text-sm focus:border-violet-500 focus:outline-hidden resize-none"
                />
              </div>

              <button
                type="submit"
                className="w-full sm:w-auto rounded-xl bg-violet-700 px-6 py-3 text-sm font-semibold text-white shadow-xs hover:bg-violet-650 transition-colors cursor-pointer"
              >
                Send Message
              </button>
            </form>
          )}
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
          <Link href="/features" className="hover:text-violet-700 transition-colors">Features</Link>
          <Link href="/contact" className="text-violet-700">Contact</Link>
        </nav>
      </footer>
    </main>
  );
}
