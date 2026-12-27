// Per-subject brand color used for that path's hero background (hero/heroDeep)
// and for its accent text/icons on cream backgrounds (accent, picked dark enough
// to stay readable there). Hub pages don't use this -- they keep the default
// blue defined in index.css's @theme block.
export const pathColors = {
  sql: { hero: '#1d33d6', heroDeep: '#1226a3', accent: '#1d33d6', sign: '*', signSize: '88rem', signShift: '-0.5em' },
  python: { hero: '#16a34a', heroDeep: '#14532d', accent: '#15803d', sign: '{}', signSize: '50rem', signShift: '-0.71em' },
  git: { hero: '#ea580c', heroDeep: '#9a3412', accent: '#9a3412', sign: '@', signSize: '52rem', signShift: '-0.73em' },
  stats: { hero: '#7c3aed', heroDeep: '#4c1d95', accent: '#6d28d9', sign: '\u00b5', signSize: '62rem', signShift: '-0.88em' },
  eda: { hero: '#0d9488', heroDeep: '#115e59', accent: '#115e59', sign: '?', signSize: '56rem', signShift: '-0.65em' },
  ml: { hero: '#e11d48', heroDeep: '#881337', accent: '#9f1239', sign: '\u0177', signSize: '50rem', signShift: '-0.78em' },
  llm: { hero: '#a21caf', heroDeep: '#6b1d7a', accent: '#86198f', sign: '\u201c', signSize: '94rem', signShift: '-0.36em' },
  de: { hero: '#78716c', heroDeep: '#57534e', accent: '#78716c' },
}

export function heroStyle(subjectId) {
  const c = pathColors[subjectId]
  if (!c) return undefined
  return {
    '--color-hero': c.hero,
    '--color-hero-deep': c.heroDeep,
    '--color-page-accent': c.accent,
    '--color-page-accent-soft': `color-mix(in srgb, ${c.accent} 16%, white)`,
    ...(c.sign && { '--hero-sign': `'${c.sign}'`, '--hero-sign-size': c.signSize, '--hero-sign-shift': c.signShift }),
  }
}

// Tints a tier card toward the page's own hero color instead of the old
// per-tier rainbow pastels -- later tiers get a slightly richer tint, so
// tier color still conveys progress but now matches the subject's brand.
export function tierTint(tierIndex, totalTiers) {
  const pct = totalTiers > 1 ? 12 + (tierIndex / (totalTiers - 1)) * 40 : 12
  return `color-mix(in srgb, var(--color-hero) ${Math.round(pct)}%, white)`
}
