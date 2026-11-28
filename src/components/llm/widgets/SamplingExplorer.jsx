import { useMemo, useState } from 'react'
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid } from 'recharts'
import { WidgetCard, Slider } from '../../stats/widgets/WidgetChrome'

// A fixed, illustrative "next token" distribution for the prompt
// "The weather today is ___". Not pulled from a real model — built so the
// real temperature / top-p / top-k math has something honest to operate on.
const BASE = [
  { token: 'sunny', p: 0.35 },
  { token: 'cloudy', p: 0.22 },
  { token: 'rainy', p: 0.15 },
  { token: 'cold', p: 0.1 },
  { token: 'warm', p: 0.08 },
  { token: 'stormy', p: 0.05 },
  { token: 'perfect', p: 0.03 },
  { token: 'unpredictable', p: 0.02 },
]

function applyTemperature(probs, temp) {
  const logits = probs.map((p) => Math.log(p))
  const scaled = logits.map((l) => l / temp)
  const max = Math.max(...scaled)
  const exps = scaled.map((s) => Math.exp(s - max))
  const sum = exps.reduce((a, b) => a + b, 0)
  return exps.map((e) => e / sum)
}

function applyTopK(probs, k) {
  const order = probs.map((p, i) => [p, i]).sort((a, b) => b[0] - a[0])
  const keep = new Set(order.slice(0, k).map(([, i]) => i))
  const filtered = probs.map((p, i) => (keep.has(i) ? p : 0))
  const sum = filtered.reduce((a, b) => a + b, 0)
  return filtered.map((p) => (sum > 0 ? p / sum : 0))
}

function applyTopP(probs, p) {
  const order = probs.map((prob, i) => [prob, i]).sort((a, b) => b[0] - a[0])
  let cumulative = 0
  const keep = new Set()
  for (const [prob, i] of order) {
    if (cumulative >= p) break
    keep.add(i)
    cumulative += prob
  }
  const filtered = probs.map((prob, i) => (keep.has(i) ? prob : 0))
  const sum = filtered.reduce((a, b) => a + b, 0)
  return filtered.map((prob) => (sum > 0 ? prob / sum : 0))
}

function sampleFrom(probs) {
  const r = Math.random()
  let cumulative = 0
  for (let i = 0; i < probs.length; i++) {
    cumulative += probs[i]
    if (r <= cumulative) return i
  }
  return probs.length - 1
}

function SamplingExplorer() {
  const [temperature, setTemperature] = useState(1)
  const [topK, setTopK] = useState(BASE.length)
  const [topP, setTopP] = useState(1)
  const [history, setHistory] = useState([])

  const reshaped = useMemo(() => {
    let probs = BASE.map((b) => b.p)
    probs = applyTemperature(probs, temperature)
    probs = applyTopK(probs, topK)
    probs = applyTopP(probs, topP)
    return BASE.map((b, i) => ({ ...b, p: probs[i] }))
  }, [temperature, topK, topP])

  const sample = () => {
    const probs = reshaped.map((r) => r.p)
    const i = sampleFrom(probs)
    setHistory((prev) => [BASE[i].token, ...prev].slice(0, 12))
  }

  return (
    <WidgetCard title="Sampling: temperature, top-p, top-k">
      <p className="mb-4 text-xs text-body-text">
        The prompt is "The weather today is ___", with a fixed starting probability for each possible next word —
        not pulled from a real model, so the sliders below have something honest to reshape. Order applied:
        temperature, then top-k, then top-p.
      </p>

      <div className="grid gap-4 sm:grid-cols-3">
        <Slider label="Temperature" value={temperature} onChange={setTemperature} min={0.1} max={2} step={0.1} format={(v) => v.toFixed(1)} />
        <Slider label="Top-k" value={topK} onChange={setTopK} min={1} max={BASE.length} step={1} />
        <Slider label="Top-p" value={topP} onChange={setTopP} min={0.1} max={1} step={0.05} format={(v) => v.toFixed(2)} />
      </div>

      <div className="mt-4 h-52">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={reshaped} margin={{ top: 10, right: 10, bottom: 0, left: 0 }}>
            <CartesianGrid vertical={false} stroke="#1c1c1a" strokeOpacity={0.06} />
            <XAxis dataKey="token" tick={{ fontSize: 10 }} interval={0} angle={-20} textAnchor="end" height={50} />
            <YAxis hide domain={[0, 1]} />
            <Bar dataKey="p" fill="#8a7bb8" radius={[2, 2, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>

      <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-xs text-body-text">
        {reshaped.map((r) => (
          <span key={r.token} className="font-mono">
            {r.token}: {r.p.toFixed(2)}
          </span>
        ))}
      </div>

      <div className="mt-5 flex flex-wrap items-center gap-3">
        <button
          type="button"
          onClick={sample}
          className="rounded-lg bg-heading px-4 py-2 text-sm font-semibold text-cream transition-colors hover:bg-heading/90"
        >
          Sample a token
        </button>
        {history.length > 0 && (
          <div className="flex flex-wrap gap-1.5">
            {history.map((t, i) => (
              <span key={i} className="rounded-full bg-badge px-2.5 py-1 text-xs font-medium text-accent-dark">
                {t}
              </span>
            ))}
          </div>
        )}
      </div>
    </WidgetCard>
  )
}

export default SamplingExplorer
