import Link from 'next/link';

export default function EnrollSuccessPage() {
  return (
    <>
      <header className="sticky top-0 z-20 bg-white/90 backdrop-blur-xl border-b border-black/[0.06]">
        <nav className="max-w-6xl mx-auto px-6 h-14 flex items-center justify-between">
          <Link href="/" className="brand-logo antialiased hover:opacity-90 transition-opacity">
            The Code Sidekick
          </Link>
          <Link
            href="/#classes-offerings"
            className="px-4 py-2.5 text-[15px] font-medium text-[#1d1d1f] rounded-lg hover:bg-black/[0.04] transition-colors"
          >
            All courses
          </Link>
        </nav>
      </header>

      <main className="max-w-xl mx-auto px-6 py-16 text-center">
        <div className="rounded-2xl border border-[#e5e5e7] bg-[#f5f5f7] p-8 md:p-10">
          <h1 className="text-2xl font-semibold text-[#1d1d1f] mb-2">You&apos;re in!</h1>
          <p className="text-[15px] text-[#6e6e73] mb-6">
            Thanks for your payment. We&apos;ll email you within 1–2 business days to schedule your first lesson.
          </p>
          <p className="text-[14px] text-[#6e6e73] mb-8">
            If you have any questions before then, reply to the confirmation email from Stripe or contact us.
          </p>
          <Link
            href="/#classes-offerings"
            className="inline-flex items-center justify-center rounded-lg bg-[#171717] text-white px-5 py-2.5 text-[15px] font-medium hover:bg-[#2d2d2d] transition-colors"
          >
            Back to courses
          </Link>
        </div>
      </main>
    </>
  );
}
