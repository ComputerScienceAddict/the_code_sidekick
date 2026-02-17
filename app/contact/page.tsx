import Link from 'next/link';

export const metadata = {
  title: 'Contact — The Code Sidekick',
  description: 'Contact The Code Sidekick (thecodesidekick.org) for coding classes and career opportunities.',
};

const CAREER_EMAIL = 'jjuar090@ucr.edu';

export default function ContactPage() {
  return (
    <>
      <header className="sticky top-0 z-20 bg-white/90 backdrop-blur-xl border-b border-black/[0.06]">
        <nav className="max-w-6xl mx-auto px-6 h-14 flex items-center justify-between">
          <Link href="/" className="brand-logo antialiased hover:opacity-90 transition-opacity">
            The Code Sidekick
          </Link>
          <div className="flex items-center gap-1">
            <Link href="/privacy" className="px-4 py-2.5 text-[15px] font-medium text-[#1d1d1f] rounded-lg hover:bg-black/[0.04]">
              Privacy
            </Link>
            <Link href="/terms" className="px-4 py-2.5 text-[15px] font-medium text-[#1d1d1f] rounded-lg hover:bg-black/[0.04]">
              Terms
            </Link>
          </div>
        </nav>
      </header>

      <main className="max-w-2xl mx-auto px-6 py-12 pb-20">
        <Link href="/" className="inline-flex items-center gap-1.5 text-[15px] text-[#6e6e73] hover:text-[#1d1d1f] mb-8">
          ← Back
        </Link>

        <h1 className="text-2xl md:text-3xl font-semibold tracking-tight text-[#1d1d1f] mb-2">
          Contact
        </h1>
        <p className="text-[15px] text-[#6e6e73] mb-10">
          Get in touch for support, enrollment questions, or career opportunities.
        </p>

        <div className="space-y-8">
          <section className="rounded-xl border border-[#e5e5e7] bg-[#fafafa] p-6">
            <h2 className="text-base font-semibold text-[#1d1d1f] mb-1">
              Career opportunities
            </h2>
            <p className="text-[15px] text-[#6e6e73] mb-4">
              Interested in teaching with The Code Sidekick? We’re always looking for strong instructors for our live coding classes.
            </p>
            <a
              href={`mailto:${CAREER_EMAIL}`}
              className="text-[15px] font-medium text-[#171717] hover:underline"
            >
              {CAREER_EMAIL}
            </a>
          </section>

          <section>
            <h2 className="text-base font-semibold text-[#1d1d1f] mb-2">
              Other inquiries
            </h2>
            <p className="text-[15px] text-[#6e6e73]">
              For general questions, enrollment help, or support with an existing course, use the same address above or reach out through the contact information provided when you enrolled.
            </p>
          </section>
        </div>
      </main>
    </>
  );
}
