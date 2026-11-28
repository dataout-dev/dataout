export const llmTiers = [
  {
    id: 'foundations',
    number: 1,
    name: 'How LLMs Actually Work',
    tagline: 'Tokens, embeddings, context windows, and sampling — the mechanics behind every model response.',
    audience: 'No ML background needed. Every idea is something you watch move, not a formula to memorize.',
    color: '#dadcf2',
    entry: true,
    openLessons: true,
    noExam: true,
  },
  {
    id: 'prompting',
    number: 2,
    name: 'Prompting',
    tagline: 'Write prompts that reliably get the output you asked for, and understand why the bad ones fail.',
    audience: 'Finish How LLMs Actually Work to unlock this tier.',
    color: '#f0dce8',
    examPassPercent: 70,
  },
]

export const llmTierById = Object.fromEntries(llmTiers.map((t) => [t.id, t]))
