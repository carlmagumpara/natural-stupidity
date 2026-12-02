export const RANDOM_ITEMS = [
  { category: 'Fact', text: 'Never trust a rectangle with more than four sides.' },
  { category: 'Tip', text: 'To become productive, spend three hours designing a system to avoid working.' },
  { category: 'Tip', text: 'The fastest way to lose your keys is to put them somewhere safe.' },
  { category: 'Observation', text: 'A watched pot never boils, but an unwatched pot still judges you.' },
  { category: 'Fact', text: 'Dolphins are just underwater dogs with better PR.' },
  { category: 'Solution', text: 'If your phone is dying, put it in the fridge. Science is mostly vibes.' },
  { category: 'Tip', text: 'Always label your important files as "final_FINAL_v9_really.docx".' },
  { category: 'Observation', text: 'The word "literally" is now a cry for help, not a sentence.' },
  { category: 'Fact', text: 'Bananas are technically berries. Strawberries are technically lying to you.' },
  { category: 'Solution', text: 'To fix a leaky faucet, compliment it until it feels seen and stops.' },
  { category: 'Tip', text: 'If you cannot find motivation, start a spreadsheet about not having motivation.' },
  { category: 'Observation', text: 'Every chair is a slightly broken promise.' },
  { category: 'Fact', text: 'Octopuses have three hearts and still no insurance. Priorities.' },
  { category: 'Solution', text: 'When in doubt, form a committee. When in more doubt, form two.' },
  { category: 'Tip', text: 'The secret to success is waking up early, then telling everyone about it.' },
  { category: 'Observation', text: 'Clouds are just the sky procrastinating in fluffy form.' },
  { category: 'Fact', text: 'A single cloud weighs about a million pounds. It gets by on confidence.' },
  { category: 'Solution', text: 'To stop overthinking, write down every thought, then file it under "later."' },
  { category: 'Tip', text: 'Never answer a phone call from a number you have already ignored twice. Commit.' },
  { category: 'Observation', text: 'Socks vanish in laundry because they prefer a life of mystery.' },
  { category: 'Fact', text: 'The inventor of thePringles can is buried in one. Excellent packaging.' },
  { category: 'Solution', text: 'If you are lost, ask a pigeon. They know everything and charge nothing.' },
  { category: 'Tip', text: 'For better sleep, count sheep. If you reach 400, start a farm.' },
  { category: 'Observation', text: 'Mondays are just Tuesdays that have not done the work yet.' },
  { category: 'Fact', text: 'Wombat poop is cube-shaped. Nobody asked, but here we are.' },
  { category: 'Solution', text: 'To save money, stop buying things. This tip is free and deeply unpopular.' },
  { category: 'Tip', text: 'Keep a journal. Write one word per day. You will have a novel by next Thursday.' },
  { category: 'Observation', text: 'The internet is just a library where all the books shout at once.' },
  { category: 'Fact', text: 'A group of flamingos is called a "flamboyance," which is just excellent branding.' },
  { category: 'Solution', text: 'If a problem persists, rename it. Problems hate being rebranded.' },
]

export const DAILY_ITEMS = [
  'The shortest distance between two points is a meeting that could have been an email.',
  'Today is a good day to reconsider every decision you made before breakfast.',
  'You do not need a plan. You need a colour-coded document that looks like one.',
  'The early bird gets the worm, but the second bird gets a better parking spot.',
  'If something can go wrong, give it a spreadsheet and watch it flourish.',
  'Wisdom is knowing when to stop. Stupidity is knowing when to add another step.',
  'A problem shared is a problem with significantly more stakeholders.',
  'Do not worry about the future. It has not even read the agenda yet.',
  'Every expert was once a beginner who refused to ask for directions.',
  'The best time to plant a tree was twenty years ago. The second best time is during a meeting.',
  'Simplicity is a luxury item. Complexity comes free with the subscription.',
  'Trust the process, assuming the process has been properly notarised.',
  'If you cannot explain it simply, you are doing it exactly right.',
  'Today’s affirmations: I am enough, and my font size is appropriate.',
  'Progress is a series of small, poorly documented victories.',
]

export function getRandomItem(items, excludeText) {
  if (!items?.length) return null
  const pool = items.length > 1 ? items.filter((item) => item.text !== excludeText) : items
  const source = pool.length ? pool : items
  return source[Math.floor(Math.random() * source.length)]
}

export function getDailyItem(dayOffset = 0) {
  const today = new Date()
  const start = Date.UTC(today.getFullYear(), 0, 0)
  const dayIndex = Math.floor((Date.now() - start) / 86_400_000)
  return DAILY_ITEMS[(dayIndex + dayOffset) % DAILY_ITEMS.length]
}
