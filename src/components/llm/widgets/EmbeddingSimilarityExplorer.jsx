import { useMemo, useState } from 'react'
import { WidgetCard } from '../../stats/widgets/WidgetChrome'

// A hand-placed 2D map standing in for a real embedding space (which actually
// has hundreds of dimensions). Coordinates are chosen so that semantically
// related words sit near each other in clusters — this is illustrative, not
// a real model's output, and the widget's own copy says so.
const WORDS = [
  { id: 'king', x: 3, y: 4 },
  { id: 'queen', x: 3, y: 7 },
  { id: 'man', x: 1, y: 4 },
  { id: 'woman', x: 1, y: 7 },
  { id: 'prince', x: 5, y: 3 },
  { id: 'princess', x: 5, y: 8 },
  { id: 'dog', x: 16, y: 3 },
  { id: 'cat', x: 17, y: 4 },
  { id: 'puppy', x: 15.5, y: 2 },
  { id: 'kitten', x: 17.5, y: 5 },
  { id: 'animal', x: 16.5, y: 6.5 },
  { id: 'apple', x: 2, y: 15 },
  { id: 'banana', x: 3, y: 16 },
  { id: 'orange', x: 1, y: 16.5 },
  { id: 'fruit', x: 2.5, y: 17.5 },
  { id: 'paris', x: 15, y: 14 },
  { id: 'france', x: 16, y: 13 },
  { id: 'london', x: 17, y: 15 },
  { id: 'england', x: 18, y: 14 },
  { id: 'city', x: 16, y: 16 },
  { id: 'happy', x: 6, y: 11 },
  { id: 'joyful', x: 6.5, y: 10.3 },
  { id: 'sad', x: 6, y: 13 },
  { id: 'angry', x: 5, y: 13.5 },
  { id: 'computer', x: 11, y: 9 },
  { id: 'laptop', x: 11.5, y: 9.5 },
  { id: 'software', x: 10.5, y: 8 },
  { id: 'keyboard', x: 12, y: 8.5 },
]

const MAX_DIST = Math.max(
  ...WORDS.flatMap((a) => WORDS.map((b) => Math.hypot(a.x - b.x, a.y - b.y)))
)

const VB = 400
const PAD = 30
const scale = (v) => PAD + (v / 20) * (VB - 2 * PAD)

function similarity(a, b) {
  const dist = Math.hypot(a.x - b.x, a.y - b.y)
  return Math.max(0, 1 - dist / MAX_DIST)
}

function EmbeddingSimilarityExplorer() {
  const [selected, setSelected] = useState([])

  const click = (id) => {
    setSelected((prev) => {
      if (prev.includes(id)) return prev.filter((p) => p !== id)
      if (prev.length < 2) return [...prev, id]
      return [prev[1], id]
    })
  }

  const pair = useMemo(() => {
    if (selected.length !== 2) return null
    const a = WORDS.find((w) => w.id === selected[0])
    const b = WORDS.find((w) => w.id === selected[1])
    return { a, b, sim: similarity(a, b) }
  }, [selected])

  return (
    <WidgetCard title="Embedding similarity">
      <p className="mb-4 text-xs text-body-text">
        Pick two words below to compare their "embedding similarity." This is a simplified 2D map standing in for a
        real embedding space, which actually has hundreds of dimensions — but the core idea is the same: words used
        in similar contexts land close together.
      </p>

      <div className="overflow-x-auto">
        <svg viewBox={`0 0 ${VB} ${VB * 0.95}`} className="w-full max-w-xl mx-auto" role="img" aria-label="Word embedding map">
          {pair && (
            <line
              x1={scale(pair.a.x)}
              y1={scale(pair.a.y)}
              x2={scale(pair.b.x)}
              y2={scale(pair.b.y)}
              stroke="#8a7bb8"
              strokeWidth="2"
              strokeDasharray="4 3"
            />
          )}
          {WORDS.map((w) => {
            const isSelected = selected.includes(w.id)
            return (
              <g key={w.id} onClick={() => click(w.id)} style={{ cursor: 'pointer' }}>
                <circle
                  cx={scale(w.x)}
                  cy={scale(w.y)}
                  r={isSelected ? 7 : 5}
                  fill={isSelected ? '#1c1c1a' : '#8a7bb8'}
                  fillOpacity={isSelected ? 1 : 0.7}
                />
                <text x={scale(w.x) + 9} y={scale(w.y) + 4} fontSize="11" fill="#1c1c1a">
                  {w.id}
                </text>
              </g>
            )
          })}
        </svg>
      </div>

      <div className="mt-4 rounded-xl border border-heading/10 bg-cream p-4">
        {!pair ? (
          <p className="text-sm text-caption">
            {selected.length === 0 ? 'Click any two words above to compare them.' : 'Pick one more word.'}
          </p>
        ) : (
          <>
            <div className="mb-2 flex items-center justify-between text-sm">
              <span className="font-semibold text-heading">
                {pair.a.id} ↔ {pair.b.id}
              </span>
              <span className="font-mono text-heading">{pair.sim.toFixed(2)}</span>
            </div>
            <div className="h-2 overflow-hidden rounded-full bg-heading/10">
              <div className="h-full rounded-full bg-[#8a7bb8]" style={{ width: `${pair.sim * 100}%` }} />
            </div>
          </>
        )}
      </div>
    </WidgetCard>
  )
}

export default EmbeddingSimilarityExplorer
