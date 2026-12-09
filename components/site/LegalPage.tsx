import Link from "next/link";

export default function LegalPage({
  title,
  intro,
  children,
}: {
  title: string;
  intro: string;
  children: React.ReactNode;
}) {
  return (
    <div className="realm-page">
      <article className="page-shell section-pad max-w-3xl">
        <header className="page-heading mb-10">
          <p className="kicker">Legal</p>
          <h1 className="display-title mt-3">{title}</h1>
          <p className="mt-4 text-sm text-[var(--ink-soft)]">
            Last updated: <time dateTime="2026-12-09">9 December 2026</time>
          </p>
          <p className="lead mt-4">{intro}</p>
        </header>
        <div className="space-y-8 text-base leading-8 text-[var(--ink-soft)] [&_h2]:mb-3 [&_h2]:text-xl [&_h2]:font-bold [&_h2]:text-[var(--ink)] [&_p+p]:mt-3 [&_a]:underline [&_a]:underline-offset-4 [&_a:hover]:text-[var(--accent)]">
          {children}
        </div>
        <nav aria-label="Legal pages" className="mt-12 flex flex-wrap gap-5 border-t border-[var(--line)] pt-6 text-sm font-bold">
          <Link href="/privacy" className="underline underline-offset-4">Privacy Policy</Link>
          <Link href="/terms" className="underline underline-offset-4">Terms of Use</Link>
          <Link href="/contact" className="underline underline-offset-4">Contact</Link>
        </nav>
      </article>
    </div>
  );
}
