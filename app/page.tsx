import Link from "next/link";
import ASCIIText from "@/components/ASCIIText";
import PracticeEditor from "@/components/PracticeEditor";
import TopicCards from "@/components/TopicCards";
import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export default function Home() {
  return (
    <>
      <header className="sticky top-0 z-20 bg-white/90 backdrop-blur-xl border-b border-black/[0.06]">
        <nav className="max-w-6xl mx-auto px-6 h-14 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Link href="/" className="brand-logo antialiased hover:opacity-90 transition-opacity">
              The Code Sidekick
            </Link>
            <span className="brand-tagline hidden sm:inline">thecodesidekick.org</span>
          </div>
          <div className="flex items-center gap-1">
          <Link
            href="#classes"
            className="px-4 py-2.5 text-[15px] font-medium text-[#1d1d1f] tracking-[-0.01em] rounded-lg hover:bg-black/[0.04] hover:text-[#1d1d1f] transition-colors"
          >
            How it works
          </Link>
          <Link
            href="#classes-offerings"
            className="px-4 py-2.5 text-[15px] font-medium text-[#1d1d1f] tracking-[-0.01em] rounded-lg hover:bg-black/[0.04] hover:text-[#1d1d1f] transition-colors"
          >
            Class offerings
          </Link>
          <Link
            href="#practice"
            className="px-4 py-2.5 text-[15px] font-medium text-[#1d1d1f] tracking-[-0.01em] rounded-lg hover:bg-black/[0.04] hover:text-[#1d1d1f] transition-colors"
          >
            Practice
          </Link>
          <Link
            href="/schedule"
            className="px-4 py-2.5 text-[15px] font-medium text-[#1d1d1f] tracking-[-0.01em] rounded-lg hover:bg-black/[0.04] hover:text-[#1d1d1f] transition-colors"
          >
            Schedule
          </Link>
            <Link
              href="#start"
              className="ml-2 px-5 py-2.5 text-[15px] font-medium text-white bg-[#171717] rounded-lg hover:bg-[#2d2d2d] transition-colors"
            >
              Get started
            </Link>
          </div>
        </nav>
      </header>

      <main>
        <section className="relative min-h-[85vh] flex flex-col items-center justify-center px-4 sm:px-6 pt-12 pb-24 w-full overflow-visible">
          <div className="relative w-full max-w-6xl min-h-[320px] h-[360px] flex items-center justify-center overflow-visible">
            <ASCIIText
              text="Learn to code."
              asciiFontSize={8}
              textFontSize={140}
              textColor="#1d1d1f"
              planeBaseHeight={8}
              enableWaves={true}
            />
          </div>
          <p className="text-lg md:text-xl text-[#6e6e73] font-normal text-center max-w-md -mt-6 animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
            One-on-one coding tutoring and small live classes. You write the code; our instructors guide.
          </p>
          <div className="flex gap-3 mt-8 animate-fade-in-up" style={{ animationDelay: '0.5s' }}>
            <Link
              href="#classes-offerings"
              className="inline-flex items-center justify-center rounded-lg bg-[#171717] text-white px-5 py-2.5 text-[15px] font-medium hover:bg-[#2d2d2d] transition-colors"
            >
              Browse classes
            </Link>
            <Link
              href="#practice"
              className="inline-flex items-center justify-center rounded-lg border border-[#d2d2d7] text-[#1d1d1f] px-5 py-2.5 text-[15px] font-medium hover:bg-[#f5f5f7] transition-colors"
            >
              Try the playground
            </Link>
          </div>
        </section>

        <section id="classes" className="py-20 px-6">
          <div className="max-w-6xl mx-auto">
            <div className="max-w-2xl">
              <h2 className="text-2xl md:text-3xl font-semibold tracking-tight text-[#1d1d1f] mb-3">
                How it works
              </h2>
              <p className="text-[#6e6e73] text-[15px] leading-relaxed">
                Short lessons, code you type yourself, then a small project. No video marathons.
              </p>
            </div>
            <ul className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6 list-none p-0 m-0">
              {[
                { title: "Step by step", desc: "One concept at a time." },
                { title: "Type the code", desc: "You write it, not copy-paste." },
                { title: "Then a project", desc: "So it actually sticks." },
              ].map((item) => (
                <li key={item.title}>
                  <Card className="text-left border-[#e5e5e7] h-full">
                    <CardHeader>
                      <CardTitle className="text-base font-semibold">{item.title}</CardTitle>
                      <CardDescription className="text-sm">{item.desc}</CardDescription>
                    </CardHeader>
                  </Card>
                </li>
              ))}
            </ul>

            <div className="mt-16 max-w-2xl border-l-4 border-[#1d1d1f] pl-6 py-1">
              <h3 className="text-base font-semibold tracking-tight text-[#1d1d1f] mb-6">
                What one lesson is
              </h3>
              <ul className="space-y-6 list-none p-0 m-0">
                <li>
                  <p className="text-[13px] font-semibold uppercase tracking-wider text-[#6e6e73] mb-1">
                    Live session
                  </p>
                  <p className="text-[15px] text-[#1d1d1f] leading-[1.6]">
                    One video call, 45–60 minutes. Real time, no recordings.
                  </p>
                </li>
                <li>
                  <p className="text-[13px] font-semibold uppercase tracking-wider text-[#6e6e73] mb-1">
                    One topic
                  </p>
                  <p className="text-[15px] text-[#1d1d1f] leading-[1.6]">
                    e.g. variables and types, your first loop, or building a form. We keep it focused.
                  </p>
                </li>
                <li>
                  <p className="text-[13px] font-semibold uppercase tracking-wider text-[#6e6e73] mb-1">
                    You type, we guide
                  </p>
                  <p className="text-[15px] text-[#1d1d1f] leading-[1.6]">
                    You share your screen and write the code; your instructor explains and answers questions as you go.
                  </p>
                </li>
                <li>
                  <p className="text-[13px] font-semibold uppercase tracking-wider text-[#6e6e73] mb-1">
                    You leave with real code
                  </p>
                  <p className="text-[15px] text-[#1d1d1f] leading-[1.6]">
                    By the end you’ve built something and get the concept. Not just watched a video.
                  </p>
                </li>
              </ul>
              <p className="mt-6 pt-4 border-t border-[#e5e5e7] text-[14px] text-[#6e6e73] leading-relaxed">
                4 lessons = four of those sessions (about 4–5 hours total). One-time payment, no subscriptions.
              </p>
            </div>
          </div>
        </section>

        <section id="classes-offerings" className="py-20 px-6 bg-[#f5f5f7]">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-2xl md:text-3xl font-semibold tracking-tight text-[#1d1d1f] mb-2">
              Class offerings
            </h2>
            <p className="text-[#6e6e73] text-[15px] mb-2 max-w-xl">
              Live classes and workshops. From your first variable to full-stack—pick a class below.
            </p>
            <p className="text-[15px] font-medium text-[#1d1d1f] mb-10">
              Competitive pricing—from $99 for 4 lessons. Choose your pack; more lessons = bigger discount. One-time, no subscriptions.
            </p>
            <TopicCards />
          </div>
        </section>

        <section id="practice" className="py-20 px-6">
          <div className="max-w-6xl mx-auto flex flex-col md:flex-row md:items-start md:gap-16">
            <div className="md:max-w-sm">
              <h2 className="text-2xl md:text-3xl font-semibold tracking-tight text-[#1d1d1f] mb-2">
                Practice here
              </h2>
              <p className="text-[#6e6e73] text-[15px] leading-relaxed mb-2">
                Write Python in the editor and click Run. No installs. First run loads the runtime (about 30 seconds).
              </p>
              <p className="text-[13px] text-[#86868b]">
                Uses print() only; input() and files are not supported in the browser.
              </p>
            </div>
            <PracticeEditor />
          </div>
        </section>

        <section id="start" className="py-20 px-6 bg-[#1d1d1f] text-white">
          <div className="max-w-2xl">
            <h2 className="text-2xl md:text-3xl font-semibold tracking-tight mb-2">
              Start with the first lesson
            </h2>
            <p className="text-[#a1a1a6] text-[15px] mb-6">
              Free. No signup for lesson one.
            </p>
            <Link
              href="#"
              className="inline-flex items-center justify-center rounded-lg bg-white text-[#171717] px-5 py-2.5 text-[15px] font-medium hover:bg-[#f5f5f7] transition-colors"
            >
              Begin
            </Link>
          </div>
        </section>
      </main>

      <footer className="py-10 px-6 border-t border-black/[0.06]">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-[13px] text-[#86868b]">
          <span>© The Code Sidekick · thecodesidekick.org</span>
          <div className="flex gap-8">
            <Link href="/contact" className="hover:text-[#1d1d1f] transition-colors">Contact</Link>
            <Link href="/privacy" className="hover:text-[#1d1d1f] transition-colors">Privacy</Link>
            <Link href="/terms" className="hover:text-[#1d1d1f] transition-colors">Terms</Link>
          </div>
        </div>
      </footer>
    </>
  );
}
