export const LEVEL_BANDS = [
  {
    max: 20,
    label: 'Slightly unhelpful',
    description: 'Technically an answer. Surprisingly close to useful.',
    color: 'text-emerald-600',
    track: '#10b981',
  },
  {
    max: 40,
    label: 'Mildly confused',
    description: 'A few tangents and one questionable assumption.',
    color: 'text-lime-600',
    track: '#65a30d',
  },
  {
    max: 60,
    label: 'Unnecessarily complicated',
    description: 'Spreadsheets, tangents, and several new problems.',
    color: 'text-amber-600',
    track: '#d97706',
  },
  {
    max: 80,
    label: 'Completely ridiculous',
    description: 'The reasoning has left the building and locked the door.',
    color: 'text-accent',
    track: '#ff5b1f',
  },
  {
    max: 100,
    label: 'Maximum stupidity',
    description: 'A masterpiece of confident, elaborate nonsense.',
    color: 'text-purple-600',
    track: '#9333ea',
  },
]

export function getLevelBand(level = 1) {
  const safe = Math.max(1, Math.min(100, Number(level) || 1))
  return LEVEL_BANDS.find((band) => safe <= band.max) ?? LEVEL_BANDS[LEVEL_BANDS.length - 1]
}
