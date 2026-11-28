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
  {
    id: 'api',
    number: 3,
    name: 'Building with LLM APIs',
    tagline: 'Read-along walkthroughs of real API code — calling a model, parsing its response, and building a minimal chat loop.',
    audience: 'Finish Prompting and pass its exam to unlock this tier.',
    color: '#d6e8db',
    examPassPercent: 70,
  },
  {
    id: 'agents',
    number: 4,
    name: 'Retrieval and Agents',
    tagline: 'How retrieval and agent loops actually work, walked through step by step — conceptual, not executed.',
    audience: 'Finish Building with LLM APIs and pass its exam to unlock this tier.',
    color: '#f4e3cf',
    examPassPercent: 70,
  },
]

export const llmTierById = Object.fromEntries(llmTiers.map((t) => [t.id, t]))
