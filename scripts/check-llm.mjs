import { existsSync, readFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const only = process.argv[2] ?? null

const { llmLessons, llmTiers } = await import(pathToFileURL(join(root, 'src/data/llm/index.js')).href)
const { llmExams } = await import(pathToFileURL(join(root, 'src/data/llm/exams/index.js')).href)

let failures = 0
let checked = 0

function fail(where, message) {
  failures += 1
  console.log(`FAIL ${where}: ${message}`)
}

function report(where, problems) {
  checked += 1
  for (const problem of problems) fail(where, problem)
}

function checkChoice(where, q) {
  const problems = []
  if (!q.q || !Array.isArray(q.options) || q.options.length < 3 || q.options.length > 5) problems.push('a question needs text and 3 to 5 options')
  else {
    if (!Number.isInteger(q.answer) || q.answer < 0 || q.answer >= q.options.length) problems.push('answer index is out of range')
    if (new Set(q.options).size !== q.options.length) problems.push('two options are identical')
    if (!q.why) problems.push('a question needs an explanation (why)')
  }
  report(where, problems)
}

const ids = new Set()
const inScope = (lesson) => !only || lesson.id === only || lesson.tier === only

for (const lesson of llmLessons.filter(inScope)) {
  if (ids.has(lesson.id)) fail(lesson.id, 'duplicate lesson id')
  ids.add(lesson.id)
  const where = lesson.id

  if (!lesson.title || !lesson.blurb) fail(where, 'missing title or blurb')
  if (lesson.kind !== 'learn') fail(where, `unexpected lesson kind "${lesson.kind}" — this track is lessons-only for v1`)
  if (lesson.check.length !== 5) fail(where, `a lesson needs 5 concept-check questions (has ${lesson.check.length})`)
  lesson.check.forEach((q, i) => checkChoice(`${where} check ${i + 1}`, q))

  const docPath = join(root, 'src/content/llm', `${lesson.id}.md`)
  if (!existsSync(docPath)) fail(where, 'no lesson document')
  else {
    const text = readFileSync(docPath, 'utf8').replace(/\r\n/g, '\n')
    if (text.trim().length < 400) fail(where, 'the lesson document is very short')
  }
}

for (const tier of llmTiers.filter((t) => !only || only === t.id)) {
  const questions = llmExams[tier.id] ?? []
  if (questions.length === 0) {
    if (tier.noExam) continue
    if (only) console.log(`note: ${tier.id} has no exam questions yet`)
    continue
  }
  if (questions.length !== 10) fail(`exam ${tier.id}`, `expected 10 questions, found ${questions.length}`)
  const total = questions.reduce((sum, q) => sum + q.points, 0)
  if (total !== 100) fail(`exam ${tier.id}`, `points add up to ${total}, expected 100`)
  const seen = new Set()
  for (const q of questions) {
    if (seen.has(q.id)) fail(`exam ${tier.id}`, `duplicate question id ${q.id}`)
    seen.add(q.id)
    if (q.kind !== 'mcq') fail(`exam ${tier.id} ${q.id}`, `unexpected question kind "${q.kind}" — this track is lessons-only for v1`)
    else checkChoice(`exam ${tier.id} ${q.id}`, q)
  }
}

console.log(`\nChecked ${checked} items in ${llmLessons.filter(inScope).length} lessons.`)
if (failures > 0) {
  console.log(`${failures} problem${failures === 1 ? '' : 's'} found.`)
  process.exit(1)
}
console.log('All OK')
