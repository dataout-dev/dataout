import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useRevealOnScroll } from '../lib/useRevealOnScroll'
import Reveal from '../components/Reveal'
import {
  Sparkle,
  ArrowUpRight,
  Play,
  Code,
  Database,
  GitBranch,
  ChartBar,
  MagnifyingGlass,
  Target,
  ChatCircleDots,
  Terminal,
  CheckCircle,
  CaretDown,
  RocketLaunch,
  Browser,
  Files,
  Compass,
} from '@phosphor-icons/react'
// Real, verified numbers (dataout.dev/learn) -- never invent these.
const PATH_COUNT = 7
const LESSON_COUNT = 472
const DATASET_COUNT = 8

const paths = [
  { id: 'sql', name: 'SQL', href: '/learn/sql', icon: Database },
  { id: 'python', name: 'Python', href: '/learn/python', icon: Code },
  { id: 'git', name: 'Git', href: '/learn/git', icon: GitBranch },
  { id: 'stats', name: 'Statistics', href: '/learn/stats', icon: ChartBar },
  { id: 'eda', name: 'EDA', href: '/learn/eda', icon: MagnifyingGlass },
  { id: 'ml', name: 'Predictive Modeling', href: '/learn/ml', icon: Target },
  { id: 'llm', name: 'LLMs', href: '/learn/llm', icon: ChatCircleDots },
]

const benefits = [
  {
    icon: Code,
    title: 'Learn by running code',
    desc: 'Every lesson has a real editor and real output — not a video to watch passively.',
  },
  {
    icon: Browser,
    title: 'Nothing to install',
    desc: 'SQL, Python, and Git all run right inside your browser. No setup, no fighting your own machine.',
  },
  {
    icon: Files,
    title: 'Real, messy data',
    desc: 'Missing values, inconsistent categories, outliers — the same problems you hit on the job.',
  },
  {
    icon: RocketLaunch,
    title: 'Built for production thinking',
    desc: 'Guidance that goes past "it runs on my machine" toward systems you can actually ship.',
  },
]

const steps = [
  {
    icon: Compass,
    title: 'Pick a path',
    desc: `${PATH_COUNT} practical tracks, from SQL to building with LLMs. Start wherever matches what you need right now.`,
  },
  {
    icon: Terminal,
    title: 'Run real code',
    desc: 'Every lesson runs live in your browser — no installs, no setup, no local environment to debug.',
  },
  {
    icon: Database,
    title: 'Build with real data',
    desc: `${DATASET_COUNT} real, deliberately messy datasets across the curriculum, not toy examples.`,
  },
]

const faqs = [
  {
    q: 'Do I need to install anything?',
    a: 'No. Every lesson runs directly in your browser using WebAssembly — Python, SQL, and Git all execute right there, with nothing downloaded or configured.',
  },
  {
    q: 'Is DataOut free?',
    a: `Yes, to start. Every one of the ${PATH_COUNT} paths has free lessons and projects. A subscription unlocks the rest of each path.`,
  },
  {
    q: 'Can I cancel my subscription anytime?',
    a: 'Yes. Cancellation takes effect immediately, with nothing locking you in afterward.',
  },
  {
    q: "I'm a complete beginner. Is this still for me?",
    a: 'SQL, Python, Git, Statistics, and Working with LLMs all start from true beginner fundamentals, open from the start with no prerequisites.',
  },
  {
    q: 'Do I need an account to browse the curriculum?',
    a: 'No. You can see every path and its full lesson list at /learn without signing up. An account is only needed to save progress and run code.',
  },
  {
    q: "What's still coming?",
    a: 'Data Engineering is the next path in progress — building reliable pipelines that move data from source to insight.',
  },
]

function TaglineReveal() {
  const [ref, visible] = useRevealOnScroll()
  const line1 = 'Most courses teach you to copy syntax.'.split(' ')
  const line2 = 'This one teaches you to understand the tools.'.split(' ')

  const renderLine = (words, offset) => (
    <>
      {words.map((word, i) => (
        <span
          key={i}
          className="inline-block transition-colors duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] mr-[0.3em]"
          style={{
            color: visible ? 'var(--color-heading)' : 'color-mix(in srgb, var(--color-heading) 30%, transparent)',
            transitionDelay: `${(offset + i) * 60}ms`,
          }}
        >
          {word}
        </span>
      ))}
    </>
  )

  return (
    <section className="max-w-6xl mx-auto px-8 py-20 md:py-28">
      <p ref={ref} className="landing-heading-3 max-w-[680px]">
        <span className="block">{renderLine(line1, 0)}</span>
        <span className="block mt-1">{renderLine(line2, line1.length)}</span>
      </p>
    </section>
  )
}

function Home() {
  const [openFaq, setOpenFaq] = useState(0)

  return (
    <div className="redesigned-page bg-cream">
      <section className="relative overflow-hidden bg-hero-pattern hero-symbol hero-symbol-home">
        <div className="relative max-w-6xl mx-auto px-8 pt-28 pb-20 sm:pt-32 sm:pb-24">
          <span className="inline-flex items-center gap-2 text-xs font-medium text-white bg-white/10 border border-white/20 px-3 py-1.5 rounded-full mb-7">
            <Sparkle className="h-3.5 w-3.5" weight="fill" />
            {LESSON_COUNT} lessons, live now
          </span>

          <h1 className="landing-heading-1 max-w-[760px] text-white leading-[1.05] mb-6">
            Learn by running real code.
            <br />
            <span className="text-white/65">Not by watching someone else's.</span>
          </h1>

          <p className="landing-body-2 text-white/75 mb-10 max-w-[680px] leading-relaxed">
            SQL, Python, Git, Statistics, EDA, Predictive Modeling, and Working with LLMs: {PATH_COUNT} practical
            paths, {LESSON_COUNT} lessons, all running in your browser. Nothing to install.
          </p>

          <div className="flex flex-wrap items-center gap-4 mb-16">
            <Link
              to="/signup"
              className="inline-flex items-center gap-2 bg-white text-hero landing-button-md px-5 py-3.5 rounded-xl transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-white/90 hover:scale-[1.02] active:scale-[0.98] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              Start learning free
              <ArrowUpRight className="h-4 w-4" />
            </Link>
            <Link
              to="/learn"
              className="inline-flex items-center gap-2.5 landing-body-2 font-medium text-white border border-white/30 px-5 py-3.5 rounded-xl transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-white/10 hover:scale-[1.02] active:scale-[0.98] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              <Play className="h-3.5 w-3.5" weight="fill" />
              Explore the curriculum
            </Link>
          </div>

          <div>
            <div className="flex items-center justify-between mb-3">
              <p className="landing-caption-4 tracking-widest uppercase text-white/55">Your learning path</p>
              <span className="landing-caption-4 text-white/55">
                {PATH_COUNT} paths &middot; {LESSON_COUNT} lessons
              </span>
            </div>
            <div className="marquee-mask overflow-hidden rounded-2xl border border-white/15 bg-white/5">
              <div className="marquee-track flex w-max">
                {[...paths, ...paths].map((p, i) => {
                  const Icon = p.icon
                  const duplicate = i >= paths.length
                  return (
                    <Link
                      key={`${p.id}-${i}`}
                      to={p.href}
                      aria-hidden={duplicate || undefined}
                      tabIndex={duplicate ? -1 : undefined}
                      className="group flex w-[160px] shrink-0 flex-col items-start gap-2.5 border-r border-white/15 px-5 py-4 transition-colors duration-300 hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-white"
                    >
                      <Icon className="h-4 w-4 text-white/60 group-hover:text-white transition-colors" />
                      <span className="landing-caption-3 text-white whitespace-nowrap">{p.name}</span>
                    </Link>
                  )
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      <TaglineReveal />

      <Reveal as="div" className="border-y border-heading/10 bg-heading/[0.02]">
        <div className="max-w-6xl mx-auto px-8 py-8">
          <p className="landing-body-3 text-heading max-w-[680px] mb-5">
            Most tutorials stop at copy and paste. DataOut is built for the next level — understanding what the code
            actually does, and why, with real datasets instead of sanitized examples.
          </p>
          <div className="flex flex-wrap items-center gap-x-8 gap-y-2 landing-body-6 text-caption">
            <span>Real projects</span>
            <span>Clear thinking</span>
            <span>Zero fluff</span>
          </div>
        </div>
      </Reveal>

      <section className="max-w-6xl mx-auto px-8 py-20">
        <Reveal as="p" className="landing-caption-3 tracking-widest uppercase text-page-accent mb-4">
          Why it's different
        </Reveal>
        <Reveal as="h2" className="landing-heading-3 text-heading leading-tight max-w-[680px] mb-12">
          Built different, on purpose.
        </Reveal>

        <div className="grid sm:grid-cols-2 gap-6">
          {benefits.map((b, i) => {
            const Icon = b.icon
            return (
              <Reveal key={b.title} className="rounded-2xl border border-heading/10 bg-surface p-6" as="div" index={i}>
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-page-accent-soft text-page-accent mb-5">
                  <Icon className="h-5 w-5" />
                </span>
                <p className="landing-title-3 text-heading mb-2">{b.title}</p>
                <p className="landing-body-6 text-body-text leading-relaxed">{b.desc}</p>
              </Reveal>
            )
          })}
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-8 py-20 border-t border-heading/10">
        <Reveal as="h2" className="landing-heading-3 text-heading leading-tight max-w-[680px] mb-12">
          From zero to shipped, in three steps.
        </Reveal>

        <div className="grid md:grid-cols-3 gap-8">
          {steps.map((s, i) => {
            const Icon = s.icon
            return (
              <Reveal key={s.title} index={i}>
                <p className="landing-caption-3 text-page-accent mb-4">0{i + 1}</p>
                <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-heading/10 text-heading mb-4">
                  <Icon className="h-5 w-5" />
                </span>
                <p className="landing-title-3 text-heading mb-2">{s.title}</p>
                <p className="landing-body-6 text-body-text leading-relaxed">{s.desc}</p>
              </Reveal>
            )
          })}
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-8 py-20 border-t border-heading/10">
        <Reveal as="h2" className="landing-heading-3 text-heading leading-tight max-w-[680px] mb-12 text-center mx-auto">
          The numbers, as they actually stand today.
        </Reveal>

        <Reveal className="grid sm:grid-cols-3 gap-6 mb-12">
          <div className="rounded-2xl border border-heading/10 bg-surface p-8 text-center">
            <p className="landing-heading-4 text-heading mb-1">{PATH_COUNT}</p>
            <p className="landing-body-6 text-caption">Live learning paths</p>
          </div>
          <div className="rounded-2xl border border-heading/10 bg-surface p-8 text-center">
            <p className="landing-heading-4 text-heading mb-1">{LESSON_COUNT}</p>
            <p className="landing-body-6 text-caption">Total lessons</p>
          </div>
          <div className="rounded-2xl border border-heading/10 bg-surface p-8 text-center">
            <p className="landing-heading-4 text-heading mb-1">{DATASET_COUNT}</p>
            <p className="landing-body-6 text-caption">Real datasets to practice on</p>
          </div>
        </Reveal>

        <Reveal className="flex items-center justify-center gap-3">
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-heading text-cream text-xs font-semibold font-display shrink-0">
            do
          </span>
          <p className="landing-body-6 text-caption">Built and maintained by one person, in the open.</p>
        </Reveal>
      </section>

      <section className="max-w-3xl mx-auto px-8 py-20 border-t border-heading/10">
        <Reveal as="h2" className="landing-heading-3 text-heading leading-tight mb-10">
          Questions people actually ask.
        </Reveal>

        <div className="flex flex-col gap-3">
          {faqs.map((f, i) => {
            const open = openFaq === i
            return (
              <Reveal key={f.q} className="rounded-2xl border border-heading/10 bg-surface overflow-hidden" index={i}>
                <button
                  type="button"
                  onClick={() => setOpenFaq(open ? -1 : i)}
                  aria-expanded={open}
                  className="w-full flex items-center justify-between gap-4 px-6 py-5 text-left transition-colors duration-300 hover:bg-heading/[0.02] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-primary-accent"
                >
                  <span className="landing-title-3 text-heading">{f.q}</span>
                  <CaretDown
                    className={`h-4 w-4 text-caption shrink-0 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${open ? 'rotate-180' : ''}`}
                  />
                </button>
                <div
                  className={`grid transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                    open ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="landing-body-6 text-body-text leading-relaxed px-6 pb-5">{f.a}</p>
                  </div>
                </div>
              </Reveal>
            )
          })}
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-8 py-20 border-t border-heading/10">
        <Reveal className="rounded-3xl bg-heading px-8 py-14 sm:px-16 text-center">
          <p className="landing-heading-4 text-cream mb-4">Start free. Upgrade only if you want the rest.</p>
          <p className="landing-body-3 text-cream/70 max-w-[680px] mx-auto mb-8">
            No credit card required to start. Most lessons are free, forever. Cancel your subscription anytime, no
            questions asked.
          </p>
          <ul className="flex flex-wrap items-center justify-center gap-x-8 gap-y-3 mb-10 landing-body-6 text-cream/80">
            <li className="flex items-center gap-2">
              <CheckCircle className="h-4 w-4 text-cream" weight="fill" />
              No credit card to start
            </li>
            <li className="flex items-center gap-2">
              <CheckCircle className="h-4 w-4 text-cream" weight="fill" />
              Most lessons free, forever
            </li>
            <li className="flex items-center gap-2">
              <CheckCircle className="h-4 w-4 text-cream" weight="fill" />
              Cancel anytime, instantly
            </li>
          </ul>
          <Link
            to="/signup"
            className="inline-flex items-center gap-2 bg-cream text-heading landing-button-md px-6 py-3.5 rounded-xl transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:scale-[1.02] active:scale-[0.98] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cream"
          >
            Start learning free
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </Reveal>
      </section>
    </div>
  )
}

export default Home
