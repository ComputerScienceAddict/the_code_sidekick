import Link from 'next/link';

export const metadata = {
  title: 'Privacy Policy — The Code Sidekick',
  description: 'Privacy policy for The Code Sidekick (thecodesidekick.org).',
};

export default function PrivacyPage() {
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

        <h1 className="text-2xl md:text-3xl font-semibold tracking-tight text-[#1d1d1f] mb-8">
          Privacy Policy
        </h1>
        <p className="text-[14px] text-[#6e6e73] mb-10">
          Last updated: February 2026
        </p>

        <div className="prose prose-neutral max-w-none text-[15px] text-[#1d1d1f] leading-relaxed space-y-6">
          <section>
            <h2 className="text-lg font-semibold text-[#1d1d1f] mb-2">What we collect</h2>
            <p>
              When you enroll or contact us, we collect your name, email address, and any message you send. When you pay for a course, our payment provider (Stripe) processes your payment details; we do not store your full card number on our servers.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-[#1d1d1f] mb-2">How we use it</h2>
            <p>
              We use your information to schedule and deliver lessons, send you confirmations and reminders, respond to inquiries, and improve our services. We do not sell your data to third parties.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-[#1d1d1f] mb-2">Sharing</h2>
            <p>
              We may share your information with instructors who teach your sessions and with service providers (e.g. payment processing, email) that help us operate. Those providers use your data only as needed to perform their services.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-[#1d1d1f] mb-2">Security</h2>
            <p>
              We take reasonable steps to protect your data. Communications and payments are handled over secure connections. You are responsible for keeping your account and contact details accurate.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-[#1d1d1f] mb-2">Your rights</h2>
            <p>
              You can ask us what data we hold about you and request correction or deletion where applicable. Contact us at the email on our Contact page to make a request.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-[#1d1d1f] mb-2">Changes</h2>
            <p>
              We may update this policy from time to time. The “Last updated” date at the top will change when we do. Continued use of our services after changes means you accept the updated policy.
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
