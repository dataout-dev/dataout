import { Link } from 'react-router-dom'
import { lessons } from '../data/lessons'
import { pyLessons } from '../data/python/index.js'
import { gitLessons } from '../data/git/index.js'
import { statsLessons } from '../data/stats/index.js'
import { edaLessons, edaProjects } from '../data/eda/index.js'
import { mlLessons, mlProjects } from '../data/ml/index.js'
import { llmLessons } from '../data/llm/index.js'
import { pathColors } from '../data/pathColors'
import Reveal from '../components/Reveal'
import {
  Sparkle,
  Database,
  Code,
  GitBranch,
  ChartBar,
  MagnifyingGlass,
  Target,
  ChatCircleDots,
  Table,
} from '@phosphor-icons/react'

const trackIcons = {
  sql: Database,
  python: Code,
  git: GitBranch,
  stats: ChartBar,
  eda: MagnifyingGlass,
  ml: Target,
  llm: ChatCircleDots,
  de: Table,
}

function Learn() {
  const subjects = [
    {
      id: 'sql',
      name: 'SQL',
      available: true,
      desc: 'Learn to ask better questions of data, one query at a time.',
      lessonCount: lessons.filter((l) => l.subject === 'sql').length,
    },
    {
      id: 'python',
      name: 'Python',
      available: true,
      desc: 'Learn Python from the first line to real data work, with lessons you can run.',
      lessonCount: pyLessons.length,
    },
    {
      id: 'git',
      name: 'Git',
      available: true,
      desc: 'Real git commands, run against real repositories, right in your browser.',
      lessonCount: gitLessons.length,
    },
    {
      id: 'stats',
      name: 'Statistics',
      available: true,
      desc: 'Build intuition for the mean, distributions, and p-values by watching them move, not just computing them.',
      lessonCount: statsLessons.length,
    },
    {
      id: 'eda',
      name: 'Exploratory Data Analysis',
      available: true,
      desc: 'A short workflow, then 8 real messy datasets: 4 with guided steps, 4 fully open, to practice on.',
      lessonCount: edaLessons.length + edaProjects.length,
    },
    {
      id: 'ml',
      name: 'Predictive Modeling',
      available: true,
      desc: 'The same 8 real datasets, now with a prediction target each: split, fit, evaluate honestly.',
      lessonCount: mlLessons.length + mlProjects.length,
    },
    {
      id: 'llm',
      name: 'Working with LLMs',
      available: true,
      desc: 'How tokens, embeddings, and sampling actually work, then prompting, APIs, and agents, explained step by step.',
      lessonCount: llmLessons.length,
    },
    {
      id: 'de',
      name: 'Data engineering',
      available: false,
      desc: 'Build reliable pipelines that move data from source to insight.',
    },
  ]

  return (
    <div className="redesigned-page bg-cream">
      <section className="relative overflow-hidden bg-hero-pattern hero-symbol hero-symbol-learn">
        <div className="relative max-w-5xl mx-auto px-8 pt-28 pb-16 sm:pt-32">
          <span className="inline-flex items-center gap-2 landing-button-xsm text-white bg-white/10 border border-white/20 px-3 py-1.5 rounded-full mb-7">
            <Sparkle className="h-3.5 w-3.5" weight="fill" />
            Choose your path
          </span>
          <h1 className="landing-heading-1 text-white leading-[1.05] mb-6 max-w-[680px]">
            Learn data
            <br />
            by doing.
          </h1>
          <p className="landing-body-2 text-white/75 max-w-lg leading-relaxed">
            Start with the skill you need today. Follow a mapped, practical path built for people who want to
            understand the tools they use, not just copy the syntax.
          </p>
        </div>
      </section>

      <section className="max-w-5xl mx-auto px-8 py-16">
        <div className="flex items-end justify-between gap-6 mb-8">
          <div>
            <p className="landing-caption-3 tracking-widest uppercase text-page-accent mb-3">Learning tracks</p>
            <h2 className="landing-heading-5 text-heading">Pick a place to start.</h2>
          </div>
          <p className="hidden sm:block landing-caption-2 text-caption whitespace-nowrap mb-1">One skill at a time.</p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {subjects.map((subject, i) => {
            const Icon = trackIcons[subject.id]
            const colors = pathColors[subject.id]
            const inner = (
              <>
                <div className="flex items-center justify-between mb-5">
                  <span
                    className="flex h-11 w-11 items-center justify-center rounded-xl"
                    style={{ backgroundColor: `color-mix(in srgb, ${colors.hero} 14%, white)`, color: colors.accent }}
                  >
                    <Icon className="h-5 w-5" />
                  </span>
                  <span className="landing-caption-5 tracking-wide text-caption">
                    {subject.available ? 'AVAILABLE' : 'SOON'}
                  </span>
                </div>
                <p className="landing-title-2 text-heading mb-2">{subject.name}</p>
                <p className="landing-body-6 text-body-text leading-relaxed mb-5">{subject.desc}</p>
                <p className="mt-auto landing-caption-5 text-caption">
                  {subject.available ? `${subject.lessonCount} lesson${subject.lessonCount === 1 ? '' : 's'}` : 'In the works'}
                </p>
              </>
            )

            return subject.available ? (
              <Reveal
                key={subject.id}
                as={Link}
                index={i}
                to={`/learn/${subject.id}`}
                className="group flex flex-col h-full rounded-2xl border border-heading/10 bg-surface p-6 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:border-heading/20 hover:scale-[1.01] active:scale-[0.99] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-heading"
              >
                {inner}
              </Reveal>
            ) : (
              <Reveal
                key={subject.id}
                as="div"
                index={i}
                className="flex flex-col h-full rounded-2xl border border-heading/10 bg-surface p-6 opacity-50 cursor-not-allowed"
              >
                {inner}
              </Reveal>
            )
          })}
        </div>
      </section>
    </div>
  )
}

export default Learn
