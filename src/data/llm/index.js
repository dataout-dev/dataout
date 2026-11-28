import { llmTiers, llmTierById } from './tiers.js'
import { foundationsLessons } from './foundations.js'
import { promptingLessons } from './prompting.js'

export { llmTiers, llmTierById }

const lessonsByTier = {
  foundations: foundationsLessons,
  prompting: promptingLessons,
}

export const llmLessons = llmTiers.flatMap((tier) => {
  const tierLessons = lessonsByTier[tier.id] ?? []
  return tierLessons.map((lesson, i) => ({
    ...lesson,
    subject: 'llm',
    tier: tier.id,
    numberInTier: i + 1,
    check: lesson.check ?? [],
  }))
})

export const llmLessonById = Object.fromEntries(llmLessons.map((l) => [l.id, l]))
export const llmTierLessons = (tierId) => llmLessons.filter((l) => l.tier === tierId)
export const llmExamId = (tierId) => `exam-llm-${tierId}`
