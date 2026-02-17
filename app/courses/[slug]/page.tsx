import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getCourseBySlug, getAllCourseSlugs } from '@/lib/courses';

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return getAllCourseSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const course = getCourseBySlug(slug);
  if (!course) return { title: 'Course not found' };
  return {
    title: `${course.title} — The Code Sidekick`,
    description: course.description,
  };
}

export default async function CoursePage({ params }: Props) {
  const { slug } = await params;
  const course = getCourseBySlug(slug);
  if (!course) notFound();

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

      <main className="max-w-3xl mx-auto px-6 py-12 pb-20">
        <Link
          href="/#classes-offerings"
          className="inline-flex items-center gap-1.5 text-[15px] text-[#6e6e73] hover:text-[#1d1d1f] mb-8"
        >
          ← Back to courses
        </Link>

        <article>
          {course.image && (
            <div className="aspect-[4/3] w-full max-w-xl rounded-xl overflow-hidden border border-[#e5e5e7] mb-8">
              <Image
                src={course.image}
                alt={course.title}
                width={536}
                height={402}
                className="w-full h-full object-cover"
              />
            </div>
          )}
          <h1 className="text-2xl md:text-3xl font-semibold tracking-tight text-[#1d1d1f] mb-2">
            {course.title}
          </h1>
          <p className="text-[13px] text-[#6e6e73] mb-8">
            {course.level} · {course.format} · {course.ages}
          </p>

          <section className="mb-10">
            <p className="text-[#1d1d1f] text-[17px] leading-relaxed">
              {course.longDescription}
            </p>
          </section>

          {course.whoIsItFor.length > 0 && (
            <section className="mb-10">
              <h2 className="text-lg font-semibold tracking-tight text-[#1d1d1f] mb-4">
                Who it&apos;s for
              </h2>
              <ul className="space-y-2 list-none p-0 m-0">
                {course.whoIsItFor.map((item, i) => (
                  <li
                    key={i}
                    className="flex items-start gap-3 text-[15px] text-[#1d1d1f]"
                  >
                    <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-[#6e6e73] shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </section>
          )}

          <section>
            <h2 className="text-lg font-semibold tracking-tight text-[#1d1d1f] mb-4">
              What you&apos;ll learn
            </h2>
            <ul className="space-y-3 list-none p-0 m-0">
              {course.learning.map((item, i) => (
                <li
                  key={i}
                  className="flex items-start gap-3 text-[15px] text-[#1d1d1f] leading-relaxed"
                >
                  <span className="mt-2 w-2 h-2 rounded-full bg-[#1d1d1f] shrink-0 flex-shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </section>

          <section className="mt-12 pt-8 border-t border-[#e5e5e7]">
            <h2 className="text-lg font-semibold tracking-tight text-[#1d1d1f] mb-1">
              Pricing by lesson pack
            </h2>
            <p className="text-[14px] text-[#6e6e73] mb-2">
              Each lesson is a <strong>45–60 minute live session</strong> (video call): one topic, you type the code, your instructor guides. Choose how many lessons you want; more lessons = better per-lesson rate.
            </p>
            <p className="text-[14px] text-[#6e6e73] mb-6">
              No pre-recorded videos—real-time, at your pace.
            </p>
            <div className="space-y-4 mb-8">
              {course.priceTiers.map((tier) => (
                <div
                  key={tier.lessons}
                  className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#e5e5e7] bg-[#fafafa] px-4 py-4 sm:px-5"
                >
                  <div className="flex items-center gap-3">
                    <span className="font-semibold text-[#1d1d1f]">
                      {tier.lessons} lessons
                    </span>
                    {tier.label && (
                      <span className="text-[11px] font-medium uppercase tracking-wide text-[#6e6e73] bg-white border border-[#e5e5e7] px-2 py-0.5 rounded">
                        {tier.label}
                      </span>
                    )}
                  </div>
                  <div className="flex items-baseline gap-2">
                    {tier.originalPrice != null && (
                      <span className="text-[15px] text-[#86868b] line-through">
                        ${tier.originalPrice}
                      </span>
                    )}
                    <span className="text-xl font-bold text-[#1d1d1f]">${tier.price}</span>
                    {tier.originalPrice != null && (
                      <span className="text-[13px] font-medium text-emerald-600">
                        Save ${tier.originalPrice - tier.price}
                      </span>
                    )}
                  </div>
                </div>
              ))}
            </div>
            <p className="text-[13px] text-[#6e6e73] mb-6">
              Really competitive pricing—one-time payment per pack, no subscriptions.
            </p>
            <Link
              href={`/courses/${course.slug}/enroll`}
              className="inline-flex items-center justify-center rounded-lg bg-[#171717] text-white px-5 py-2.5 text-[15px] font-medium hover:bg-[#2d2d2d] transition-colors"
            >
              Enroll now
            </Link>
          </section>
        </article>
      </main>
    </>
  );
}
