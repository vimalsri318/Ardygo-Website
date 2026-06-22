import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Ardygo Blog — Product Thinking & Science",
  description: "Read our thoughts on AI accountability companions, behavioral psychology, and helping users follow through on commitments.",
};

export default function BlogPage() {
  const posts = [
    {
      slug: "accountability-without-guilt",
      title: "Accountability without guilt: Why traditional alerts fail us",
      date: "June 18, 2026",
      readTime: "4 min read",
      category: "Behavioral Science",
      desc: "Traditional task managers treat your productivity as a series of transactions. Learn why a character companion shifts the dynamic from stress to recovery.",
    },
    {
      slug: "why-reminders-fail",
      title: "Why your reminders stop working after three days",
      date: "June 12, 2026",
      readTime: "3 min read",
      category: "Productivity",
      desc: "The human brain is optimized to ignore repetitive daily alerts. Discover how dynamic check-ins adapt to your cognitive routines.",
    },
    {
      slug: "ai-companion-memory",
      title: "Building memory: How Ardy understands your habits",
      date: "June 05, 2026",
      readTime: "5 min read",
      category: "AI & Technology",
      desc: "True AI companions require long-term context without bloating prompts. Here is how we build privacy-first structured memory for Ardy.",
    },
  ];

  return (
    <main className="mx-auto flex min-h-screen max-w-5xl flex-col justify-between px-6 py-16 sm:py-24">
      <div>
        <header className="border-b border-neutral-100 pb-8 text-left">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-violet-700">Writing</p>
          <h1 className="mt-4 text-4xl font-semibold tracking-tight sm:text-6xl text-neutral-900">
            Product Thinking
          </h1>
          <p className="mt-4 max-w-xl text-lg text-neutral-600">
            Explorations into companion interface designs, behavioral psychology experiments, and user stories.
          </p>
        </header>

        <section className="mt-12 max-w-3xl space-y-12">
          {posts.map((post) => (
            <article key={post.slug} className="group border-b border-neutral-100 pb-10 last:border-0 last:pb-0">
              <div className="flex items-center gap-3 text-xs font-semibold text-violet-700 uppercase tracking-wider">
                <span>{post.category}</span>
                <span>&bull;</span>
                <span>{post.readTime}</span>
              </div>
              <h2 className="mt-4 text-2xl font-semibold tracking-tight text-neutral-950 group-hover:text-violet-700 transition-colors">
                <Link href={`/blog/${post.slug}`}>{post.title}</Link>
              </h2>
              <p className="mt-3 text-base leading-7 text-neutral-650">
                {post.desc}
              </p>
              <div className="mt-4">
                <Link
                  href={`/blog/${post.slug}`}
                  className="text-sm font-semibold text-violet-750 hover:underline"
                >
                  Read full article &rarr;
                </Link>
              </div>
            </article>
          ))}
        </section>
      </div>

      <footer className="mt-20 border-t border-neutral-100 pt-8">
        <nav aria-label="Primary" className="flex flex-wrap gap-x-6 gap-y-2 text-sm font-medium text-neutral-500 hover:text-neutral-900">
          <Link href="/" className="hover:text-violet-700 transition-colors">Home</Link>
          <Link href="/about" className="hover:text-violet-700 transition-colors">About</Link>
          <Link href="/early-access" className="hover:text-violet-700 transition-colors">Early access</Link>
          <Link href="/blog" className="text-violet-700">Blog</Link>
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
