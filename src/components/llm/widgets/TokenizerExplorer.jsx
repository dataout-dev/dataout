import { useMemo, useState } from 'react'
import { WidgetCard, Stat } from '../../stats/widgets/WidgetChrome'

// A simplified, educational stand-in for a real subword tokenizer (like the
// byte-pair encoding real LLMs use). It is not a faithful reproduction of any
// specific model's vocabulary — it is built to make the core, true ideas
// visible without shipping a multi-megabyte real vocab file: common words
// stay whole, uncommon/long words get split into smaller pieces, and
// punctuation is its own token. The widget's own copy says this plainly.
const COMMON_WORDS = new Set(
  (
    'the of and a to in is was he for it with as his on be at by i this had not are but from or have an they which ' +
    'one you were her all she there would their we him been has when who will more no if out so said what up its ' +
    'about into than them can only other new some could time these two may then do first any my now such like our ' +
    'over man me even most made after also did many before must through back years where much your way well down ' +
    'should because each just those people how too little good make world still see own work long get here between ' +
    'both life being under never day same another know while last might us great old year off come since against go ' +
    'came right used take three states himself few house use during without again place around however home small ' +
    'found thought went say part once general high every does got number course until always away something fact ' +
    'though water less public put think almost hand enough far took head yet system better set told nothing night ' +
    'end why called left point next looking hello world dog cat run jump quick brown fox lazy'
  ).split(' ')
)

const PIECE_SIZE = 4

function splitWord(word) {
  const lower = word.toLowerCase()
  if (COMMON_WORDS.has(lower) || word.length <= PIECE_SIZE) return [word]
  const pieces = []
  for (let i = 0; i < word.length; i += PIECE_SIZE) pieces.push(word.slice(i, i + PIECE_SIZE))
  return pieces
}

function tokenize(text) {
  const tokens = []
  const wordRe = /[A-Za-z0-9']+|[^\sA-Za-z0-9']/g
  let match
  while ((match = wordRe.exec(text))) {
    const chunk = match[0]
    if (/^[A-Za-z0-9']+$/.test(chunk)) tokens.push(...splitWord(chunk))
    else tokens.push(chunk)
  }
  return tokens
}

const EXAMPLES = ['Hello, world!', 'The quick brown fox jumps over the lazy dog.', 'ChatGPT is surprisingly good at tokenization.', 'antidisestablishmentarianism']

function TokenizerExplorer() {
  const [text, setText] = useState(EXAMPLES[1])
  const tokens = useMemo(() => tokenize(text), [text])
  const words = text.trim() ? text.trim().split(/\s+/).length : 0

  return (
    <WidgetCard title="Tokenizer">
      <p className="mb-4 text-xs text-body-text">
        Type anything below. This uses a simplified stand-in tokenizer — real systems like GPT's use a learned
        algorithm called byte-pair encoding over a large trained vocabulary — but the core ideas hold in both:
        common words stay whole, longer or rarer words get split into pieces, and punctuation is its own token.
      </p>

      <textarea
        value={text}
        onChange={(e) => setText(e.target.value)}
        rows={3}
        className="w-full rounded-xl border border-heading/10 bg-cream px-4 py-3 text-sm text-body-text outline-none focus:border-heading/30"
        placeholder="Type something..."
      />

      <div className="mt-3 flex flex-wrap gap-2">
        {EXAMPLES.map((ex) => (
          <button
            key={ex}
            type="button"
            onClick={() => setText(ex)}
            className="rounded-lg border border-heading/10 px-3 py-1.5 text-xs font-medium text-body-text transition-colors hover:bg-heading/5 hover:text-heading"
          >
            {ex}
          </button>
        ))}
      </div>

      <div className="mt-5 min-h-[4rem] rounded-xl border border-heading/10 bg-cream p-4 text-sm leading-loose">
        {tokens.length === 0 ? (
          <span className="text-caption">Tokens will appear here.</span>
        ) : (
          tokens.map((t, i) => (
            <span key={i}>
              <span
                className="mr-1 inline-block rounded px-1.5 py-0.5 font-mono text-xs"
                style={{ backgroundColor: i % 2 === 0 ? '#dadcf2' : '#c3c7e8' }}
              >
                {t}
              </span>{' '}
            </span>
          ))
        )}
      </div>

      <div className="mt-4 grid grid-cols-3 gap-3">
        <Stat label="Characters" value={text.length} />
        <Stat label="Words" value={words} />
        <Stat label="Tokens" value={tokens.length} />
      </div>
    </WidgetCard>
  )
}

export default TokenizerExplorer
