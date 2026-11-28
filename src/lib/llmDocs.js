import { llmLessons } from '../data/llm/index.js'

const docLoaders = import.meta.glob('../content/llm/*.md', { query: '?raw', import: 'default' })

const docKey = (id) => `../content/llm/${id}.md`

export function loadLlmDoc(id) {
  const loader = docLoaders[docKey(id)]
  return loader ? loader() : Promise.resolve(null)
}

if (import.meta.env.DEV) {
  const files = Object.keys(docLoaders).map((path) => path.split('/').pop().replace(/\.md$/, ''))
  const ids = llmLessons.map((lesson) => lesson.id)

  for (const id of ids) {
    if (!files.includes(id)) console.warn(`[llmDocs] No doc for lesson "${id}". Expected src/content/llm/${id}.md`)
  }
  for (const file of files) {
    if (!ids.includes(file)) console.warn(`[llmDocs] "${file}.md" matches no lesson id.`)
  }
}
