import { Link } from 'react-router-dom'
import { lessons, tierLessons, tiers, examId, tierProjects } from '../data/lessons'
import { exams } from '../data/curriculum/exams'
import { useCompletedLessons } from '../lib/useCompletedLessons'
import { isStepUnlocked } from '../lib/lessonAccess'
import { useSubscription } from '../lib/useSubscription'
import { isPremiumKey, isPremiumKeyLocked, sqlTierKey, sqlProjectKey } from '../lib/premiumAccess'
import { sqlPlayground } from '../data/playgrounds'
import { heroStyle, tierTint } from '../data/pathColors'
import PremiumBadge from '../components/PremiumBadge'
import Reveal from '../components/Reveal'
import { ArrowLeft, ArrowRight, Database, Check, Folder, Lock, Terminal } from '@phosphor-icons/react'

const pad = (n) => String(n).padStart(2, '0')

function StatusTag({ completed, unlocked }) {
  if (completed) return <span className="landing-caption-3 tracking-widest text-correct uppercase">Completed</span>
  if (unlocked) return <span className="landing-caption-3 tracking-widest text-page-accent uppercase">Available</span>
  return <span className="landing-caption-3 tracking-widest text-body-text bg-cream rounded-full px-2 py-0.5 uppercase">Locked</span>
}

function SqlMainPage() {
  const { completedIds } = useCompletedLessons()
  const subscription = useSubscription()
  const doneCount = lessons.filter((l) => completedIds.has(l.id)).length

  return (
    <div className="redesigned-page bg-cream" style={heroStyle('sql')}>
      <section className="relative overflow-hidden bg-hero-pattern">
        <div className="relative max-w-4xl mx-auto px-8 pt-24 pb-16 sm:pt-28 grid gap-10 lg:grid-cols-[1fr_300px] lg:items-center">
          <div>
            <Link to="/learn" className="flex w-fit items-center gap-2 landing-body-6 text-white/70 hover:text-white transition-colors mb-8">
              <ArrowLeft className="h-4 w-4" /> All learning paths
            </Link>

            <span className="inline-flex items-center gap-2 landing-button-xsm text-white bg-white/10 border border-white/20 px-3 py-1.5 rounded-full mb-8">
              <Database className="h-3.5 w-3.5" />
              SQL foundations
            </span>

            <h1 className="landing-heading-1 leading-[1.05] mb-6 max-w-[680px]">
              <span className="text-white">Learn SQL</span>
              <br />
              <span className="text-white">by querying.</span>
            </h1>

            <p className="landing-body-2 text-white/75 max-w-lg leading-relaxed mb-6">
              A practical path from your first SELECT to answering the questions teams ask. Every lesson ends on real
              data.
            </p>

            <p className="landing-body-6 text-white/75">
              <span className="font-semibold text-white">{doneCount}</span> of {lessons.length} lessons complete
            </p>
          </div>

          <Link
            to={sqlPlayground.path}
            className="group rounded-2xl bg-white p-6 shadow-sm transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:scale-[1.01] active:scale-[0.99] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            <span className="mb-5 flex h-10 w-10 items-center justify-center rounded-xl bg-hero/10 text-hero">
              <Terminal className="h-5 w-5" />
            </span>
            <p className="mb-1 landing-caption-3 uppercase tracking-widest text-hero">SQL playground</p>
            <p className="mb-2 landing-title-1 text-neutral-900">Try it on real data.</p>
            <p className="mb-5 landing-body-6 leading-relaxed text-neutral-700">
              Open a notebook, query real datasets, or upload your own CSV file.
            </p>
            <span className="flex items-center gap-1 landing-body-6 font-semibold text-neutral-900">
              Open playground
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </span>
          </Link>
        </div>
      </section>

      <section className="max-w-4xl mx-auto px-8 pt-16 pb-24">
        <p className="landing-caption-3 text-page-accent tracking-widest uppercase mb-3">Your curriculum</p>
        <h2 className="landing-heading-5 text-heading mb-2">Four tiers, one step at a time.</h2>
        <p className="landing-body-2 text-body-text mb-10">
          Finish a tier's lessons to unlock its exam. Pass the exam to open the next tier.
        </p>

        <div className="flex flex-col gap-14">
          {tiers.map((tier, tierIndex) => {
            const tierItems = tierLessons(tier.id)
            const done = tierItems.filter((l) => completedIds.has(l.id)).length
            const percent = Math.round((done / tierItems.length) * 100)
            const questions = exams[tier.id] ?? []
            const points = questions.reduce((sum, q) => sum + q.points, 0)
            const examStepId = examId(tier.id)
            const examStructurallyUnlocked = isStepUnlocked(examStepId, completedIds)
            const examPassed = completedIds.has(examStepId)
            const previousTier = tiers[tierIndex - 1]
            const tierIsPremium = isPremiumKey(sqlTierKey(tier.id))
            const tierPremiumLocked = isPremiumKeyLocked(sqlTierKey(tier.id), subscription.isActive)
            const examPremiumLocked = examStructurallyUnlocked && !examPassed && tierPremiumLocked
            const examUnlocked = subscription.isActive || (examStructurallyUnlocked && !examPremiumLocked)

            return (
              <div key={tier.id} id={tier.id}>
                <Reveal as="div" index={tierIndex} className="mb-5 rounded-2xl p-6" style={{ backgroundColor: tierTint(tierIndex, tiers.length) }}>
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div className="min-w-0">
                      <p className="mb-1 landing-caption-3 uppercase tracking-widest text-neutral-700">
                        Tier {tier.number}
                      </p>
                      <div className="flex items-center gap-2 flex-wrap">
                        <h3 className="landing-heading-6 text-neutral-900">{tier.name}</h3>
                        {isPremiumKey(sqlTierKey(tier.id)) && <PremiumBadge />}
                      </div>
                      <p className="mt-1 landing-body-6 text-neutral-600">{tier.tagline}</p>
                      <p className="mt-3 landing-caption-5 text-neutral-700">
                        {tier.audience} Data: {tier.datasetNote}
                      </p>
                    </div>
                    <div className="w-full sm:w-48">
                      <p className="mb-1.5 landing-caption-3 text-neutral-900">
                        {done} / {tierItems.length} lessons
                      </p>
                      <div className="h-2 overflow-hidden rounded-full bg-white/60">
                        <div className="h-full rounded-full bg-neutral-900" style={{ width: `${percent}%` }} />
                      </div>
                    </div>
                  </div>
                </Reveal>

                <div className="flex flex-col gap-4">
                  {tierItems.map((lesson) => {
                    const completed = completedIds.has(lesson.id)
                    const structurallyUnlocked = isStepUnlocked(lesson.id, completedIds)
                    const premiumLocked = structurallyUnlocked && !completed && tierPremiumLocked
                    const unlocked = subscription.isActive || (structurallyUnlocked && !premiumLocked)
                    const isFirstOfTier = lesson.numberInTier === 1

                    const body = (
                      <>
                        <div className="flex items-start gap-4">
                          {completed ? (
                            <span className="flex h-6 w-6 items-center justify-center rounded-full bg-correct/10 text-correct mt-1 shrink-0">
                              <Check className="h-3.5 w-3.5" />
                            </span>
                          ) : (
                            <span className="flex h-6 w-6 items-center justify-center rounded-full border border-heading/15 text-body-text landing-caption-3 font-medium mt-1 shrink-0">
                              {pad(lesson.number)}
                            </span>
                          )}
                          <div>
                            <div className="flex items-center gap-2 flex-wrap mb-1">
                              <p className="landing-title-3 text-heading">
                                {lesson.title} {lesson.titleAccent}
                              </p>
                              {tierIsPremium && <PremiumBadge />}
                              <StatusTag completed={completed} unlocked={unlocked} />
                            </div>
                            <p className="landing-body-6 text-body-text">
                              {unlocked
                                ? lesson.blurb
                                : premiumLocked
                                  ? 'Subscribers only.'
                                  : isFirstOfTier && previousTier
                                    ? `Pass the ${previousTier.name} exam to unlock this tier.`
                                    : 'Complete the previous lesson to unlock this one.'}
                            </p>
                          </div>
                        </div>
                        {unlocked ? (
                          <span className="flex h-10 w-10 items-center justify-center rounded-full bg-page-accent text-cream shrink-0 group-hover:opacity-90 transition-opacity">
                            <ArrowRight className="h-4 w-4" />
                          </span>
                        ) : (
                          <Lock className="h-4 w-4 text-placeholder shrink-0" />
                        )}
                      </>
                    )

                    return unlocked ? (
                      <Link
                        key={lesson.id}
                        to={`/learn/sql/${lesson.id}`}
                        className="group flex items-center justify-between gap-4 bg-surface rounded-2xl border border-heading/10 p-6 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:border-heading/20 hover:scale-[1.01] active:scale-[0.99] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-heading"
                      >
                        {body}
                      </Link>
                    ) : premiumLocked ? (
                      <Link
                        key={lesson.id}
                        to="/subscribe"
                        className="group flex items-center justify-between gap-4 bg-surface rounded-2xl border border-heading/10 p-6 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:border-heading/20 hover:scale-[1.01] active:scale-[0.99] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-heading"
                      >
                        {body}
                      </Link>
                    ) : (
                      <div
                        key={lesson.id}
                        aria-disabled="true"
                        className="flex items-center justify-between gap-4 bg-surface rounded-2xl border border-heading/10 p-6 cursor-not-allowed"
                      >
                        {body}
                      </div>
                    )
                  })}

                  {(() => {
                    const body = (
                      <>
                        <div className="flex items-start gap-4">
                          <span
                            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl landing-body-6 font-semibold text-neutral-900"
                            style={{ backgroundColor: tierTint(tierIndex, tiers.length) }}
                          >
                            {examPassed ? <Check className="h-4 w-4" /> : '★'}
                          </span>
                          <div>
                            <div className="flex items-center gap-2 flex-wrap mb-1">
                              <p className="landing-title-3 text-heading">{tier.name} tier exam</p>
                              {tierIsPremium && <PremiumBadge />}
                              <StatusTag completed={examPassed} unlocked={examUnlocked} />
                            </div>
                            <p className="landing-body-6 text-body-text">
                              {examUnlocked
                                ? `${questions.length} questions on real data · ${points} points · pass at ${tier.examPassPercent}%`
                                : examPremiumLocked
                                  ? 'Subscribers only.'
                                  : `Finish all ${tierItems.length} lessons in this tier to unlock the exam.`}
                            </p>
                          </div>
                        </div>
                        {examUnlocked ? (
                          <span className="flex h-10 w-10 items-center justify-center rounded-full bg-page-accent text-cream shrink-0 group-hover:opacity-90 transition-opacity">
                            <ArrowRight className="h-4 w-4" />
                          </span>
                        ) : (
                          <Lock className="h-4 w-4 text-placeholder shrink-0" />
                        )}
                      </>
                    )

                    return examUnlocked ? (
                      <Link
                        to={`/learn/sql/exam/${tier.id}`}
                        className="group flex items-center justify-between gap-4 rounded-2xl border-2 border-dashed border-heading/15 bg-surface p-6 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:border-heading/30 hover:scale-[1.01] active:scale-[0.99] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-heading"
                      >
                        {body}
                      </Link>
                    ) : examPremiumLocked ? (
                      <Link
                        to="/subscribe"
                        className="group flex items-center justify-between gap-4 rounded-2xl border-2 border-dashed border-heading/15 bg-surface p-6 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:border-heading/30 hover:scale-[1.01] active:scale-[0.99] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-heading"
                      >
                        {body}
                      </Link>
                    ) : (
                      <div
                        aria-disabled="true"
                        className="flex items-center justify-between gap-4 rounded-2xl border-2 border-dashed border-heading/10 bg-surface p-6 cursor-not-allowed"
                      >
                        {body}
                      </div>
                    )
                  })()}

                  {tierProjects(tier.id).map((project) => {
                    const completed = completedIds.has(project.id)
                    const structurallyUnlocked = isStepUnlocked(project.id, completedIds)
                    const premiumLocked =
                      structurallyUnlocked && !completed && isPremiumKeyLocked(sqlProjectKey(project.id), subscription.isActive)
                    const unlocked = subscription.isActive || (structurallyUnlocked && !premiumLocked)

                    const body = (
                      <>
                        <div className="flex items-start gap-4">
                          <span
                            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl landing-body-6 font-semibold text-neutral-900"
                            style={{ backgroundColor: tierTint(tierIndex, tiers.length) }}
                          >
                            {completed ? <Check className="h-4 w-4" /> : <Folder className="h-4 w-4" />}
                          </span>
                          <div>
                            <div className="flex items-center gap-2 flex-wrap mb-1">
                              <p className="landing-title-3 text-heading">{project.title}</p>
                              <span className="landing-caption-3 tracking-widest text-page-accent uppercase">
                                {project.kind === 'guided' ? 'Guided project' : 'Unguided project'}
                              </span>
                              {isPremiumKey(sqlProjectKey(project.id)) && <PremiumBadge />}
                              <StatusTag completed={completed} unlocked={unlocked} />
                            </div>
                            <p className="landing-body-6 text-body-text">
                              {unlocked
                                ? project.blurb
                                : premiumLocked
                                  ? 'Subscribers only.'
                                  : 'Finish the step above to unlock this project.'}
                            </p>
                          </div>
                        </div>
                        {unlocked ? (
                          <span className="flex h-10 w-10 items-center justify-center rounded-full bg-page-accent text-cream shrink-0 group-hover:opacity-90 transition-opacity">
                            <ArrowRight className="h-4 w-4" />
                          </span>
                        ) : (
                          <Lock className="h-4 w-4 text-placeholder shrink-0" />
                        )}
                      </>
                    )

                    return unlocked ? (
                      <Link
                        key={project.id}
                        to={`/learn/sql/project/${project.id}`}
                        className="group flex items-center justify-between gap-4 rounded-2xl border-2 border-dotted border-heading/15 bg-surface p-6 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:border-heading/30 hover:scale-[1.01] active:scale-[0.99] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-heading"
                      >
                        {body}
                      </Link>
                    ) : premiumLocked ? (
                      <Link
                        key={project.id}
                        to="/subscribe"
                        className="group flex items-center justify-between gap-4 rounded-2xl border-2 border-dotted border-heading/15 bg-surface p-6 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:border-heading/30 hover:scale-[1.01] active:scale-[0.99] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-heading"
                      >
                        {body}
                      </Link>
                    ) : (
                      <div
                        key={project.id}
                        aria-disabled="true"
                        className="flex items-center justify-between gap-4 rounded-2xl border-2 border-dotted border-heading/10 bg-surface p-6 cursor-not-allowed"
                      >
                        {body}
                      </div>
                    )
                  })}
                </div>
              </div>
            )
          })}
        </div>
      </section>
    </div>
  )
}

export default SqlMainPage
