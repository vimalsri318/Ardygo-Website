import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

type BlogPost = {
  slug: string;
  title: string;
  date: string;
  readTime: string;
  category: string;
  content: string[];
};

const BLOG_POSTS: Record<string, BlogPost> = {
  "accountability-without-guilt": {
    slug: "accountability-without-guilt",
    title: "Accountability without guilt: Why traditional alerts fail us",
    date: "June 18, 2026",
    readTime: "4 min read",
    category: "Behavioral Science",
    content: [
      "Traditional task managers treat your productivity as a series of transactions. You add a task, a reminder flashes on your screen, and you either complete it or snooze it. But when you snooze it repeatedly, a subtle psychological shift happens: you start feeling guilty.",
      "Guilt does not motivate; it paralyzes. When task notifications become a source of anxiety, you stop opening the app entirely. This is known as the ostrich effect, where users avoid information they fear will make them feel bad.",
      "Ardygo takes a different approach. Instead of rigid alerts, Ardy behaves as a companion. If you miss a commitment, Ardy doesn't guilt you or pile on alerts. Instead, it asks a supportive question: 'It looks like this presentation is taking longer than expected. Can we break it down into a 5-minute first step together?'",
      "By changing the conversation from transaction to relationship, Ardygo removes the guilt cycle and keeps the momentum alive.",
    ],
  },
  "why-reminders-fail": {
    slug: "why-reminders-fail",
    title: "Why your reminders stop working after three days",
    date: "June 12, 2026",
    readTime: "3 min read",
    category: "Productivity",
    content: [
      "If you've ever set a daily alarm or a calendar notification to remind you to write, exercise, or study, you've likely noticed a patterns: it works beautifully on Monday, okay on Tuesday, and by Thursday, you swipe it away without even reading it.",
      "This is habituation. The human brain is highly optimized to ignore repetitive, predictable stimuli. If a reminder is delivered at the exact same time every day, regardless of what you are doing or your mental energy levels, it becomes background noise.",
      "Ardygo solves this by making notifications dynamic. Instead of fixed intervals, Ardy analyzes when you are most active and successful at completing specific categories of tasks. It delivers nudge notifications when you have the cognitive space to act on them, not on a static timer.",
    ],
  },
  "ai-companion-memory": {
    slug: "ai-companion-memory",
    title: "Building memory: How Ardy understands your habits",
    date: "June 05, 2026",
    readTime: "5 min read",
    category: "AI & Technology",
    content: [
      "To be a true companion, an AI must remember. But conventional LLM systems suffer from memory decay—either they forget your context in a new session, or they require massive, expensive prompts that reload all your history every time.",
      "At Ardygo, we build structured companion memory. We do not store raw transcripts of everything you say. Instead, we extract behavioral metadata: your high-energy hours, your personal procrastination cues, and the types of milestones you check off most easily.",
      "This metadata forms Ardy's memory. Over weeks of interaction, Ardy changes the tone, timing, and complexity of its support to match your growth, creating a product experience that truly evolves with you.",
    ],
  },
};

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const resolvedParams = await params;
  const post = BLOG_POSTS[resolvedParams.slug];

  if (!post) {
    return {
      title: "Article Not Found",
    };
  }

  return {
    title: `${post.title} | Ardygo Blog`,
    description: post.content[0],
  };
}

export default async function BlogPostPage({ params }: Props) {
  const resolvedParams = await params;
  const post = BLOG_POSTS[resolvedParams.slug];

  if (!post) {
    notFound();
  }

  return (
    <main className="mx-auto flex min-h-screen max-w-3xl flex-col justify-between px-6 py-16 sm:py-24">
      <div>
        <nav aria-label="Breadcrumb" className="text-sm font-medium text-violet-750">
          <Link href="/blog" className="hover:underline">
            &larr; Back to Blog
          </Link>
        </nav>

        <article className="mt-8">
          <header className="space-y-4">
            <div className="flex items-center gap-3 text-xs font-semibold text-violet-700 uppercase tracking-wider">
              <span>{post.category}</span>
              <span>&bull;</span>
              <span>{post.readTime}</span>
            </div>
            <h1 className="text-3xl font-semibold tracking-tight sm:text-5xl text-neutral-950 leading-tight">
              {post.title}
            </h1>
            <p className="text-sm text-neutral-500">{post.date}</p>
          </header>

          <section className="mt-10 space-y-6 text-neutral-700 leading-8 text-base">
            {post.content.map((p, index) => (
              <p key={index}>{p}</p>
            ))}
          </section>
        </article>
      </div>

      <footer className="mt-20 border-t border-neutral-100 pt-8">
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
          <Link href="/contact" className="hover:text-violet-700 transition-colors">Contact</Link>
        </nav>
      </footer>
    </main>
  );
}
