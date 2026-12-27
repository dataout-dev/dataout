import { useEffect, useState } from 'react'
import { Link, Navigate, useParams } from 'react-router-dom'
import { llmLessonById, llmTierById, llmTierLessons, llmTiers } from '../../data/llm/index.js'
import { heroStyle, tierTint } from '../../data/pathColors'
import { isLessonUnlocked, nextLessonAfter } from '../../lib/llmAccess'
import { useSubscription } from '../../lib/useSubscription'
import { isPremiumKeyLocked, llmTierKey } from '../../lib/premiumAccess'
import { loadLlmDoc } from '../../lib/llmDocs'
import { useAuth } from '../../context/AuthContext'
import { supabase } from '../../supabaseClient'
import { useCompletedLessons } from '../../lib/useCompletedLessons'
import Markdown from '../../components/Markdown'
import ConceptCheck from '../../components/python/ConceptCheck'
import LlmWidget from '../../components/llm/LlmWidget'
import { ArrowLeft, ArrowRight, Sparkle } from '@phosphor-icons/react'

const pad = (n) => String(n).padStart(2, '0')

function LessonHeading({ tier, lesson }) {
  return (
    <>
      <div className="flex items-center gap-3 mb-6">
        <span className="flex h-10 w-10 items-center justify-center rounded-xl text-neutral-900" style={{ backgroundColor: tierTint(tier.number - 1, llmTiers.length) }}>
          <Sparkle className="h-5 w-5" />
        </span>
        <div>
          <p className="text-xs font-semibold tracking-widest uppercase text-page-accent">
            Working with LLMs · {tier.name} / Lesson {pad(lesson.numberInTier)}
          </p>
        </div>
      </div>
      <h1 className="font-display font-semibold text-heading leading-[1.15] mb-5 text-4xl md:text-5xl">{lesson.title}</h1>
    </>
  )
}

function LessonView() {
  const { lessonId } = useParams()
  const lesson = llmLessonById[lessonId]
  const tier = lesson ? llmTierById[lesson.tier] : null

  const { session } = useAuth()
  const { completedIds, loaded, markCompleted } = useCompletedLessons()
  const subscription = useSubscription()
  const [doc, setDoc] = useState(undefined)

  useEffect(() => {
    if (!lesson) return
    let cancelled = false
    loadLlmDoc(lesson.id)
      .then((text) => {
        if (!cancelled) setDoc(text)
      })
      .catch(() => {
        if (!cancelled) setDoc(null)
      })
    return () => {
      cancelled = true
    }
  }, [lesson])

  if (!lesson) {
    return (
      <div className="max-w-2xl mx-auto px-8 py-12">
        <p className="text-body-text">Lesson not found.</p>
      </div>
    )
  }

  if (!loaded || !subscription.loaded) return null
  if (!subscription.isActive && !isLessonUnlocked(lesson.id, completedIds)) return <Navigate to="/learn/llm" replace />
  if (!completedIds.has(lesson.id) && isPremiumKeyLocked(llmTierKey(lesson.tier), subscription.isActive)) {
    return <Navigate to="/subscribe" replace />
  }

  const complete = async () => {
    markCompleted(lesson.id)
    if (session) {
      const { error } = await supabase.from('progress').upsert({ user_id: session.user.id, lesson_id: lesson.id })
      if (error) console.error('Failed to save progress:', error)
    }
  }

  const next = nextLessonAfter(lesson.id)
  const nextUrl = next ? `/learn/llm/${next.id}` : tier.noExam ? '/learn/llm' : `/learn/llm/exam/${tier.id}`
  const nextLabel = next ? 'Next lesson' : tier.noExam ? 'Back to the path' : `Take the ${tier.name} exam`
  const canProceed = completedIds.has(lesson.id) || tier.openLessons === true
  const total = llmTierLessons(tier.id).length

  return (
    <div className="bg-cream min-h-screen flex flex-col" style={heroStyle('llm')}>
      <div className="border-b border-heading/10">
        <div className="max-w-[1600px] mx-auto px-8 py-4 flex items-center justify-between text-sm">
          <Link to="/learn/llm" className="flex items-center gap-2 text-body-text hover:text-heading transition-colors">
            <ArrowLeft className="h-4 w-4" /> Working with LLMs
          </Link>
          <p className="text-body-text hidden sm:block">
            {tier.name} · Lesson {pad(lesson.numberInTier)} · {lesson.title}
          </p>
          <p className="text-body-text">
            {pad(lesson.numberInTier)} / {total}
          </p>
        </div>
      </div>

      <div className="flex-1 max-w-[1600px] mx-auto px-8 py-12 w-full">
        <div className="max-w-3xl">
          <LessonHeading tier={tier} lesson={lesson} />

          {doc === undefined ? (
            <p className="text-sm text-body-text">Loading lesson...</p>
          ) : doc === null ? (
            <p className="text-body-text leading-relaxed">There is no written lesson for this topic yet.</p>
          ) : (
            <Markdown>{doc}</Markdown>
          )}

          {lesson.widget && <LlmWidget widget={lesson.widget} />}

          {lesson.check.length > 0 && (
            <ConceptCheck
              key={lesson.id}
              questions={lesson.check}
              alreadyPassed={completedIds.has(lesson.id)}
              required
              onPass={complete}
            />
          )}
        </div>
      </div>

      <div className="border-t border-heading/10">
        <div className="max-w-[1600px] mx-auto px-8 py-5 flex items-center justify-between text-sm">
          <Link to="/learn/llm" className="flex items-center gap-2 text-body-text hover:text-heading transition-colors">
            <ArrowLeft className="h-4 w-4" /> Back to lessons
          </Link>

          <Link
            to={nextUrl}
            aria-disabled={!canProceed}
            onClick={(e) => {
              if (!canProceed) e.preventDefault()
            }}
            className={`flex items-center gap-2 font-semibold transition-colors ${
              canProceed ? 'text-heading hover:text-page-accent' : 'text-body-text opacity-50 cursor-not-allowed'
            }`}
          >
            {nextLabel} <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </div>
  )
}

function LlmLesson() {
  const { lessonId } = useParams()
  return <LessonView key={lessonId} />
}

export default LlmLesson
