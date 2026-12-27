import { Link } from 'react-router-dom'
import { exerciseSubjects } from '../data/exerciseSubjects'
import { dayNumber, formatCountdown, msUntilNextExercise, todaysExercise } from '../lib/exercises'
import { loadExerciseProgress } from '../lib/exerciseProgress'
import { pathColors } from '../data/pathColors'
import Reveal from '../components/Reveal'
import { ArrowRight, Check, Code, Database, GitBranch, Lock, Sparkle } from '@phosphor-icons/react'

const subjectIcons = {
  sql: Database,
  python: Code,
  de: GitBranch,
}

function ExerciseHome() {
  const now = new Date()

  return (
    <div className="redesigned-page bg-cream">
      <section className="relative overflow-hidden bg-hero-pattern hero-symbol hero-symbol-exercise">
        <div className="relative mx-auto max-w-5xl px-8 pb-16 pt-28 sm:pt-32">
          <span className="mb-7 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1.5 landing-button-xsm text-white">
            <Sparkle className="h-3.5 w-3.5" weight="fill" />
            Daily exercise
          </span>
          <h1 className="mb-6 landing-heading-1 leading-[1.05] text-white max-w-[680px]">
            One real question
            <br />
            every day.
          </h1>
          <p className="max-w-lg leading-relaxed landing-body-2 text-white/75">
            Lessons teach you a concept. Exercises test you on the job: a plain language request, real data and no
            hints. Solve today's, then come back tomorrow.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-8 py-16">
        <div className="mb-8">
          <p className="mb-3 landing-caption-3 uppercase tracking-widest text-page-accent">Today's exercises</p>
          <h2 className="landing-heading-5 text-heading">Pick a subject.</h2>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {exerciseSubjects.map((subject, i) => {
            const Icon = subjectIcons[subject.id]
            const colors = pathColors[subject.id]
            const today = subject.available ? todaysExercise(subject.id, now) : null
            const solved = today ? loadExerciseProgress(today.id).solved : false

            const inner = (
              <>
                <div className="mb-5 flex w-full items-center justify-between">
                  <span
                    className="flex h-11 w-11 items-center justify-center rounded-xl"
                    style={{ backgroundColor: `color-mix(in srgb, ${colors.hero} 14%, white)`, color: colors.accent }}
                  >
                    <Icon className="h-5 w-5" />
                  </span>
                  <span className="landing-caption-5 tracking-wide text-caption">
                    {subject.available ? (solved ? 'SOLVED' : 'NEW TODAY') : 'SOON'}
                  </span>
                </div>
                <p className="mb-2 landing-title-2 text-heading">{subject.name}</p>
                <p className="mb-5 leading-relaxed landing-body-6 text-body-text">
                  {today ? (
                    <>
                      <span className="font-semibold text-heading">Day {dayNumber(now) + 1}:</span> {today.title}
                    </>
                  ) : (
                    subject.description
                  )}
                </p>
                {subject.available ? (
                  <span className="mt-auto flex w-full items-center justify-between landing-body-6">
                    <span className="flex items-center gap-1.5 landing-caption-5 text-caption">
                      {solved ? (
                        <>
                          <Check className="h-4 w-4 text-heading" /> Next in {formatCountdown(msUntilNextExercise(now))}
                        </>
                      ) : (
                        today && <span className="capitalize">{today.difficulty}</span>
                      )}
                    </span>
                    <span className="flex items-center gap-1 font-semibold text-heading">
                      {solved ? 'Review' : 'Start'} <ArrowRight className="h-4 w-4" />
                    </span>
                  </span>
                ) : (
                  <span className="mt-auto flex items-center gap-1.5 landing-body-6 text-caption">
                    <Lock className="h-3.5 w-3.5" /> In the works
                  </span>
                )}
              </>
            )

            return subject.available ? (
              <Reveal
                key={subject.id}
                as={Link}
                index={i}
                to={subject.path}
                className="group flex h-full min-h-[220px] flex-col rounded-2xl border border-heading/10 bg-surface p-6 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:border-heading/20 hover:scale-[1.01] active:scale-[0.99] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-heading"
              >
                {inner}
              </Reveal>
            ) : (
              <Reveal
                key={subject.id}
                as="div"
                index={i}
                className="flex h-full min-h-[220px] cursor-not-allowed flex-col rounded-2xl border border-heading/10 bg-surface p-6 opacity-50"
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

export default ExerciseHome
