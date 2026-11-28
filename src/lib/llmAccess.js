import { llmExamId, llmLessonById, llmLessons, llmTierById, llmTierLessons, llmTiers } from '../data/llm/index.js'
import { llmExams } from '../data/llm/exams/index.js'

export function isTierUnlocked(tierId, completedIds) {
  const index = llmTiers.findIndex((t) => t.id === tierId)
  if (index === -1) return false
  const tier = llmTiers[index]
  if (tier.entry) return true

  const prev = llmTiers[index - 1]
  // A tier with no exam questions (like Foundations, deliberately) unlocks the
  // next tier once all of its lessons are done, instead of gating on a pass.
  if ((llmExams[prev.id] ?? []).length === 0) {
    return llmTierLessons(prev.id).every((l) => completedIds.has(l.id))
  }
  return completedIds.has(llmExamId(prev.id))
}

export function isLessonUnlocked(lessonId, completedIds) {
  const lesson = llmLessonById[lessonId]
  if (!lesson) return false
  if (completedIds.has(lessonId)) return true
  if (!isTierUnlocked(lesson.tier, completedIds)) return false
  if (llmTierById[lesson.tier].openLessons) return true

  const before = llmTierLessons(lesson.tier).slice(0, lesson.numberInTier - 1)
  return before.every((l) => completedIds.has(l.id))
}

export function isExamUnlocked(tierId, completedIds) {
  if (!llmTierById[tierId] || !isTierUnlocked(tierId, completedIds)) return false
  return llmTierLessons(tierId).every((l) => completedIds.has(l.id))
}

export function nextLessonAfter(lessonId) {
  const index = llmLessons.findIndex((l) => l.id === lessonId)
  const next = llmLessons[index + 1]
  return next && next.tier === llmLessons[index].tier ? next : null
}
