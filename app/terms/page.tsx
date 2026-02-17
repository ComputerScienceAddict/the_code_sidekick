import Link from 'next/link';

export const metadata = {
  title: 'Terms of Service — The Code Sidekick',
  description: 'Terms of service for The Code Sidekick (thecodesidekick.org).',
};

export default function TermsPage() {
  return (
    <>
      <header className="sticky top-0 z-20 bg-white/90 backdrop-blur-xl border-b border-black/[0.06]">
        <nav className="max-w-6xl mx-auto px-6 h-14 flex items-center justify-between">
          <Link href="/" className="brand-logo antialiased hover:opacity-90 transition-opacity">
            The Code Sidekick
          </Link>
          <div className="flex items-center gap-1">
            <Link href="/contact" className="px-4 py-2.5 text-[15px] font-medium text-[#1d1d1f] rounded-lg hover:bg-black/[0.04]">
              Contact
            </Link>
            <Link href="/privacy" className="px-4 py-2.5 text-[15px] font-medium text-[#1d1d1f] rounded-lg hover:bg-black/[0.04]">
              Privacy
            </Link>
          </div>
        </nav>
      </header>

      <main className="max-w-2xl mx-auto px-6 py-12 pb-20">
        <Link href="/" className="inline-flex items-center gap-1.5 text-[15px] text-[#6e6e73] hover:text-[#1d1d1f] mb-8">
          ← Back
        </Link>

        <h1 className="text-2xl md:text-3xl font-semibold tracking-tight text-[#1d1d1f] mb-8">
          Terms of Service
        </h1>
        <p className="text-[14px] text-[#6e6e73] mb-10">
          Last updated: February 2026
        </p>

        <div className="prose prose-neutral max-w-none text-[15px] text-[#1d1d1f] leading-relaxed space-y-6">
          <section>
            <h2 className="text-lg font-semibold text-[#1d1d1f] mb-2">Agreement</h2>
            <p>
              By using The Code Sidekick’s website and services (including enrolling in courses and attending lessons), you agree to these terms. If you do not agree, do not use our services.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-[#1d1d1f] mb-2">Services</h2>
            <p>
              The Code Sidekick provides live coding tutoring and small-group classes. Lesson length, format, and content are as described on the course pages. We reserve the right to change instructors or reschedule when necessary, and will notify you when we do.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-[#1d1d1f] mb-2">Payment and refunds</h2>
            <p>
              You pay for the lesson pack you select at the time of enrollment. Payment is processed by Stripe. Refund and cancellation policies will be communicated at enrollment or in follow-up correspondence. Chargebacks and disputed payments may result in suspension of access to lessons.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-[#1d1d1f] mb-2">Your conduct</h2>
            <p>
              You agree to participate in lessons in a respectful way and to use the services only for learning. You may not record lessons, share access, or use the content for commercial redistribution without our permission.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-[#1d1d1f] mb-2">Disclaimer</h2>
            <p>
              Our services are for educational purposes. We do not guarantee specific outcomes (e.g. job placement or exam results). We are not liable for indirect or consequential damages arising from your use of our services, except where prohibited by law.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-[#1d1d1f] mb-2">Changes</h2>
            <p>
              We may update these terms. The “Last updated” date will change when we do. Continued use after changes means you accept the updated terms. We will notify you of material changes where appropriate.
            </p>
          </section>

          <section>
            <p className="text-[14px] text-[#6e6e73]">
              Questions? See our <Link href="/contact" className="text-[#171717] underline hover:no-underline">Contact</Link> page.
            </p>
          </section>
        </div>
      </main>
    </>
  );
}
