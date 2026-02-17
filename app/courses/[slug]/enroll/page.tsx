import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getCourseBySlug, getAllCourseSlugs } from '@/lib/courses';
import EnrollForm from '@/components/EnrollForm';

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return getAllCourseSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const course = getCourseBySlug(slug);
  if (!course) return { title: 'Course not found' };
  return {
title: `Enroll — ${course.title} — The Code Sidekick`,
  description: `Enroll in ${course.title}. Live coding lessons at thecodesidekick.org.`,
  };
}

export default async function EnrollPage({ params }: Props) {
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
            href={`/courses/${slug}`}
            className="px-4 py-2.5 text-[15px] font-medium text-[#1d1d1f] rounded-lg hover:bg-black/[0.04] transition-colors"
          >
            ← Back to course
          </Link>
        </nav>
      </header>

      <main className="max-w-xl mx-auto px-6 py-12 pb-20">
        <Link
          href={`/courses/${slug}`}
          className="inline-flex items-center gap-1.5 text-[15px] text-[#6e6e73] hover:text-[#1d1d1f] mb-8"
        >
          ← Back to {course.title}
        </Link>

        <h1 className="text-2xl md:text-3xl font-semibold tracking-tight text-[#1d1d1f] mb-1">
          Enroll in <span className="enroll-course-title">{course.title}</span>
        </h1>
        <p className="text-[15px] text-[#6e6e73] mb-8">
          Fill in your details and choose your lesson pack. We&apos;ll email you to schedule.
        </p>

        <EnrollForm course={course} />
      </main>
    </>
  );
}
