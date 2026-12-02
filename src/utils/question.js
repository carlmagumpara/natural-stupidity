const PREFIXES = [
  /^how\s+(do|can|should|would|could|did)\s+i\s+/i,
  /^how\s+to\s+/i,
  /^what\s+(should|would|do|does|is|are|can)\s+i\s+/i,
  /^what\s+is\s+/i,
  /^why\s+(is|are|do|does|did|should|would|can)\s+/i,
  /^can\s+you\s+(tell|explain|help|show)\s+me\s+/i,
  /^tell\s+me\s+(about|how|why|what|whether)\s+/i,
  /^i\s+(want|need|would\s+like)\s+to\s+(know|learn|understand)\s+/i,
  /^please\s+(explain|tell|help|show)\s+/i,
]

const TOPIC_WORDS = {
  coffee: ['coffee', 'espresso', 'latte', 'tea', 'brew', 'caffeine'],
  food: ['eat', 'dinner', 'lunch', 'food', 'recipe', 'hungry', 'cook', 'breakfast', 'pizza', 'snack'],
  money: ['money', 'save', 'budget', 'invest', 'rich', 'debt', 'salary', 'afford'],
  sky: ['sky', 'blue', 'cloud', 'rain', 'weather', 'sun', 'star', 'moon'],
  code: ['code', 'bug', 'error', 'program', 'javascript', 'python', 'app', 'website', 'computer', 'debug', 'software'],
  love: ['love', 'date', 'relationship', 'girlfriend', 'boyfriend', 'marriage', 'crush'],
  sleep: ['sleep', 'tired', 'nap', 'insomnia', 'bed', 'dream'],
  work: ['work', 'job', 'boss', 'meeting', 'career', 'office', 'productivity', 'email'],
  fitness: ['gym', 'exercise', 'run', 'weight', 'fitness', 'workout', 'healthy'],
}

export function normalizeQuestion(value = '') {
  return String(value).replace(/\s+/g, ' ').trim()
}

export function truncate(value = '', max = 140) {
  const text = String(value)
  if (text.length <= max) return text
  return `${text.slice(0, max).trimEnd()}…`
}

export function extractSubject(question = '') {
  let text = normalizeQuestion(question)

  for (const pattern of PREFIXES) {
    if (pattern.test(text)) {
      text = text.replace(pattern, '')
      break
    }
  }

  text = text.replace(/[?.!]+$/, '').trim()

  if (!text) {
    text = normalizeQuestion(question).replace(/[?.!]+$/, '').trim()
  }

  if (!text) return 'this whole situation'

  const lowerFirst = text.charAt(0).toLowerCase() + text.slice(1)
  return truncate(lowerFirst, 120)
}

export function detectIntent(question = '') {
  const q = normalizeQuestion(question).toLowerCase()

  if (/^(why|what is the meaning|what's the meaning|philosoph|explain the meaning)/.test(q)) return 'why'
  if (/^(how|steps|instructions|tutorial|guide|can i|should i)/.test(q)) return 'how'
  if (/^(what|which|when|where|who)/.test(q)) return 'what'
  if (q.endsWith('?')) return 'question'
  return 'statement'
}

export function detectTopic(question = '') {
  const q = normalizeQuestion(question).toLowerCase()

  for (const [topic, words] of Object.entries(TOPIC_WORDS)) {
    if (words.some((word) => q.includes(word))) return topic
  }

  return 'general'
}
