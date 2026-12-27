import { Link } from 'react-router-dom'
import { llmExamId, llmLessons, llmTierLessons, llmTiers } from '../../data/llm/index.js'
import { llmExams } from '../../data/llm/exams/index.js'
import { isExamUnlocked, isLessonUnlocked } from '../../lib/llmAccess'
import { useCompletedLessons } from '../../lib/useCompletedLessons'
import { useSubscription } from '../../lib/useSubscription'
import { isPremiumKeyLocked, isPremiumKey, llmTierKey } from '../../lib/premiumAccess'
import { heroStyle, tierTint } from '../../data/pathColors'
import PremiumBadge from '../../components/PremiumBadge'
import Reveal from '../../components/Reveal'
import { ArrowLeft, ArrowRight, Sparkle, Check, CaretDown, Lock } from '@phosphor-icons/react'

const pad = (n) => String(n).padStart(2, '0')

function StatusTag({ completed, unlocked }) {
  if (completed) return <span className="landing-caption-3 tracking-widest text-correct uppercase">Completed</span>
  if (unlocked) return <span className="landing-caption-3 tracking-widest text-page-accent uppercase">Available</span>
  return <span className="landing-caption-3 tracking-widest text-body-text bg-cream rounded-full px-2 py-0.5 uppercase">Locked</span>
}

function LessonRow({ lesson, completed, unlocked, premiumLocked, tierIsPremium }) {
  const body = (
    <>
      <div className="flex items-start gap-4 min-w-0">
        {completed ? (
          <span className="flex h-6 w-6 items-center justify-center rounded-full bg-correct/10 text-correct mt-0.5 shrink-0">
            <Check className="h-3.5 w-3.5" />
          </span>
        ) : (
          <span className="flex h-6 w-6 items-center justify-center rounded-full border border-heading/15 text-body-text landing-caption-3 font-medium mt-0.5 shrink-0">
            {pad(lesson.numberInTier)}
          </span>
        )}
        <div className="min-w-0">
          <div className="flex items-center gap-2 flex-wrap mb-0.5">
            <p className="landing-title-3 text-heading">{lesson.title}</p>
            {lesson.widget && <span className="rounded-full bg-page-accent-soft px-2 py-0.5 landing-caption-3 uppercase tracking-widest text-page-accent">Interactive</span>}
            {tierIsPremium && <PremiumBadge />}
            <StatusTag completed={completed} unlocked={unlocked} />
          </div>
          <p className="landing-body-6 text-body-text">
            {unlocked ? lesson.blurb : premiumLocked ? 'Subscribers only.' : 'Complete the earlier lessons to unlock this one.'}
          </p>
        </div>
      </div>
      {unlocked ? (
        <span className="flex h-9 w-9 items-center justify-center rounded-full bg-page-accent text-cream shrink-0 group-hover:opacity-90 transition-opacity">
          <ArrowRight className="h-4 w-4" />
        </span>
      ) : (
        <Lock className="h-4 w-4 text-placeholder shrink-0" />
      )}
    </>
  )

  return unlocked ? (
    <Link
      to={`/learn/llm/${lesson.id}`}
      className="group flex items-center justify-between gap-4 bg-surface rounded-xl border border-heading/10 px-5 py-4 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:border-heading/20 hover:scale-[1.01] active:scale-[0.99] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-heading"
    >
      {body}
    </Link>
  ) : premiumLocked ? (
    <Link
      to="/subscribe"
      className="group flex items-center justify-between gap-4 bg-surface rounded-xl border border-heading/10 px-5 py-4 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:border-heading/20 hover:scale-[1.01] active:scale-[0.99] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-heading"
    >
      {body}
    </Link>
  ) : (
    <div aria-disabled="true" className="flex items-center justify-between gap-4 bg-surface rounded-xl border border-heading/10 px-5 py-4 cursor-not-allowed">
      {body}
    </div>
  )
}

function ExamRow({ tier, tierIndex, totalTiers, completedIds, premiumLocked, tierIsPremium, subscriptionActive }) {
  const questions = llmExams[tier.id] ?? []
  const points = questions.reduce((sum, q) => sum + q.points, 0)
  const structurallyUnlocked = (isExamUnlocked(tier.id, completedIds) || subscriptionActive) && questions.length > 0
  const passed = completedIds.has(llmExamId(tier.id))
  const locked = structurallyUnlocked && !passed && premiumLocked
  const unlocked = structurallyUnlocked && !locked
  const lessonCount = llmTierLessons(tier.id).length

  const body = (
    <>
      <div className="flex items-start gap-4">
        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl landing-body-6 font-semibold text-neutral-900" style={{ backgroundColor: tierTint(tierIndex, totalTiers) }}>
          {passed ? <Check className="h-4 w-4" /> : '★'}
        </span>
        <div>
          <div className="flex items-center gap-2 flex-wrap mb-1">
            <p className="landing-title-3 text-heading">{tier.name} exam</p>
            {tierIsPremium && <PremiumBadge />}
            <StatusTag completed={passed} unlocked={unlocked} />
          </div>
          <p className="landing-body-6 text-body-text">
            {unlocked
              ? `${questions.length} questions · ${points} points · pass at ${tier.examPassPercent}%`
              : locked
                ? 'Subscribers only.'
                : `Finish all ${lessonCount} lessons in this tier to unlock the exam.`}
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
    <Link to={`/learn/llm/exam/${tier.id}`} className="group flex items-center justify-between gap-4 rounded-2xl border-2 border-dashed border-heading/15 bg-surface p-6 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:border-heading/30 hover:scale-[1.01] active:scale-[0.99] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-heading">
      {body}
    </Link>
  ) : locked ? (
    <Link to="/subscribe" className="group flex items-center justify-between gap-4 rounded-2xl border-2 border-dashed border-heading/15 bg-surface p-6 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:border-heading/30 hover:scale-[1.01] active:scale-[0.99] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-heading">
      {body}
    </Link>
  ) : (
    <div aria-disabled="true" className="flex items-center justify-between gap-4 rounded-2xl border-2 border-dashed border-heading/10 bg-surface p-6 cursor-not-allowed">
      {body}
    </div>
  )
}

function LlmPath() {
  const { completedIds } = useCompletedLessons()
  const subscription = useSubscription()
  const doneCount = llmLessons.filter((l) => completedIds.has(l.id)).length

  return (
    <div className="redesigned-page bg-cream" style={heroStyle('llm')}>
      <section className="relative overflow-hidden bg-hero-pattern">
        <div className="relative max-w-4xl mx-auto px-8 pt-24 pb-16 sm:pt-28">
          <Link to="/learn" className="flex w-fit items-center gap-2 landing-body-6 text-white/70 hover:text-white transition-colors mb-8">
            <ArrowLeft className="h-4 w-4" /> All learning paths
          </Link>

          <span className="inline-flex items-center gap-2 landing-button-xsm text-white bg-white/10 border border-white/20 px-3 py-1.5 rounded-full mb-8">
            <Sparkle className="h-3.5 w-3.5" />
            Working with LLMs
          </span>

          <h1 className="landing-heading-1 leading-[1.05] mb-6 max-w-[680px]">
            <span className="text-white">Learn how LLMs work,</span>
            <br />
            <span className="text-white">then how to build with them.</span>
          </h1>

          <p className="landing-body-2 text-white/75 max-w-lg leading-relaxed mb-6">
            Drag sliders to watch tokenization, embeddings, and sampling happen in real time, then learn to prompt
            reliably, call a real API, and understand retrieval and agents — all explained step by step, no API key
            required.
          </p>

          <p className="landing-body-6 text-white/75">
            <span className="font-semibold text-white">{doneCount}</span> of {llmLessons.length} available lessons complete
          </p>
        </div>
      </section>

      <section className="max-w-4xl mx-auto px-8 pt-16 pb-24">
        <p className="landing-caption-3 text-page-accent tracking-widest uppercase mb-3">Your curriculum</p>
        <h2 className="landing-heading-5 text-heading mb-2">Four tiers: mechanics, then prompting, APIs, and agents.</h2>
        <p className="landing-body-2 text-body-text mb-10">
          How LLMs Actually Work is open from the start, with no exam — finish every lesson to unlock Prompting, then
          pass each tier's exam to unlock the next, all the way through to Retrieval and Agents.
        </p>

        <div className="flex flex-col gap-14">
          {llmTiers.map((tier, tierIndex) => {
            const tierItems = llmTierLessons(tier.id)
            const done = tierItems.filter((l) => completedIds.has(l.id)).length
            const percent = tierItems.length ? Math.round((done / tierItems.length) * 100) : 0
            const tierStartOpen = !(tierItems.length > 0 && done === tierItems.length)
            const tierPremiumLocked = isPremiumKeyLocked(llmTierKey(tier.id), subscription.isActive)
            const tierIsPremium = isPremiumKey(llmTierKey(tier.id))

            return (
              <details key={tier.id} id={tier.id} open={tierStartOpen} className="group">
                <Reveal as="summary" index={tierIndex} className="mb-5 flex cursor-pointer list-none rounded-2xl p-6 [&::-webkit-details-marker]:hidden" style={{ backgroundColor: tierTint(tierIndex, llmTiers.length) }}>
                  <div className="flex w-full flex-wrap items-start justify-between gap-4">
                    <div className="min-w-0">
                      <p className="mb-1 landing-caption-3 uppercase tracking-widest text-neutral-700">
                        Tier {tier.number}
                        {tier.entry ? ' · Open from the start' : ''}
                      </p>
                      <div className="flex items-center gap-2 flex-wrap">
                        <h3 className="landing-heading-6 text-neutral-900">{tier.name}</h3>
                        {tierIsPremium && <PremiumBadge />}
                      </div>
                      <p className="mt-1 landing-body-6 text-neutral-600">{tier.tagline}</p>
                      <p className="mt-3 landing-caption-5 text-neutral-700">{tier.audience}</p>
                    </div>
                    <div className="flex w-full items-center gap-3 sm:w-auto">
                      <div className="flex-1 sm:w-48">
                        <p className="mb-1.5 landing-caption-3 text-neutral-900">
                          {done} / {tierItems.length} lessons
                        </p>
                        <div className="h-2 overflow-hidden rounded-full bg-white/60">
                          <div className="h-full rounded-full bg-neutral-900" style={{ width: `${percent}%` }} />
                        </div>
                      </div>
                      <CaretDown className="h-5 w-5 shrink-0 text-neutral-700 transition-transform duration-200 group-open:rotate-180" />
                    </div>
                  </div>
                </Reveal>

                <div className="flex flex-col gap-3">
                  {tierItems.map((lesson) => {
                    const completed = completedIds.has(lesson.id)
                    const structurallyUnlocked = isLessonUnlocked(lesson.id, completedIds)
                    const premiumLocked = structurallyUnlocked && !completed && tierPremiumLocked
                    return (
                      <LessonRow
                        key={lesson.id}
                        lesson={lesson}
                        completed={completed}
                        unlocked={subscription.isActive || (structurallyUnlocked && !premiumLocked)}
                        premiumLocked={premiumLocked}
                        tierIsPremium={tierIsPremium}
                      />
                    )
                  })}

                  {!tier.noExam && (
                    <ExamRow tier={tier} tierIndex={tierIndex} totalTiers={llmTiers.length} completedIds={completedIds} premiumLocked={tierPremiumLocked} tierIsPremium={tierIsPremium} subscriptionActive={subscription.isActive} />
                  )}
                </div>
              </details>
            )
          })}
        </div>
      </section>
    </div>
  )
}

export default LlmPath
