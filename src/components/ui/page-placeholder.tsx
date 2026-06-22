import Link from "next/link";

type PagePlaceholderProps = {
  eyebrow: string;
  title: string;
  description: string;
};

export function PagePlaceholder({ eyebrow, title, description }: PagePlaceholderProps) {
  return (
    <main className="mx-auto flex min-h-screen max-w-5xl flex-col justify-center px-6 py-24">
      <p className="text-sm font-semibold uppercase tracking-[0.2em] text-violet-700">{eyebrow}</p>
      <h1 className="mt-4 max-w-3xl text-5xl font-semibold tracking-tight sm:text-7xl">{title}</h1>
      <p className="mt-6 max-w-2xl text-lg leading-8 text-neutral-600">{description}</p>
      <nav aria-label="Primary" className="mt-10 flex flex-wrap gap-5 text-sm font-medium">
        <Link href="/">Home</Link>
        <Link href="/about">About</Link>
        <Link href="/early-access">Early access</Link>
        <Link href="/blog">Blog</Link>
        <Link href="/privacy">Privacy</Link>
      </nav>
    </main>
  );
}
