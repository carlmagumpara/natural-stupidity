const MODE_WEIGHT = {
  random: 8,
  overthink: 15,
  misinterpret: 11,
  complicate: 17,
  confidentlyWrong: 12,
  philosopher: 14,
  corporate: 11,
  npc: 9,
}

const LABELS = [
  { max: 20, label: 'Almost Helpful', color: 'text-emerald-600', track: '#10b981' },
  { max: 40, label: 'Mildly Concerning', color: 'text-lime-600', track: '#65a30d' },
  { max: 60, label: 'Professional Overthinker', color: 'text-amber-600', track: '#d97706' },
  { max: 80, label: 'Certified Nonsense Engineer', color: 'text-accent', track: '#ff5b1f' },
  { max: 100, label: 'Beyond Human Understanding', color: 'text-purple-600', track: '#9333ea' },
]

export function calculateScore({
  level = 50,
  mode = 'random',
  analysisCount = 0,
  tangentCount = 0,
  stepCount = 0,
} = {}) {
  const base = (Number(level) || 50) * 0.6
  const weight = MODE_WEIGHT[mode] ?? 10
  const chaos = Math.random() * 7
  const total =
    base +
    weight +
    analysisCount * 2.5 +
    tangentCount * 4 +
    stepCount * 3.5 +
    chaos

  return Math.max(0, Math.min(100, Math.round(total)))
}

export function getScoreLabel(score = 0) {
  return LABELS.find((band) => score <= band.max) ?? LABELS[LABELS.length - 1]
}
