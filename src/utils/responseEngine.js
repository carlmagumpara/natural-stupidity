import {
  ABSURD_OPENERS,
  ANALYSIS_STEPS,
  COMPLICATION_STEPS,
  CONCLUSIONS,
  MODE_TEMPLATES,
  TANGENTS,
  pick,
  topicNote,
} from '../data/responses.js'
import { detectIntent, detectTopic, extractSubject, normalizeQuestion, truncate } from './question.js'
import { calculateScore } from './score.js'

const BANDS = [
  { max: 20, analysis: 1, tangents: 0, steps: 0, openerChance: 0 },
  { max: 40, analysis: 2, tangents: 1, steps: 1, openerChance: 0.1 },
  { max: 60, analysis: 3, tangents: 1, steps: 2, openerChance: 0.3 },
  { max: 80, analysis: 4, tangents: 2, steps: 3, openerChance: 0.65 },
  { max: 100, analysis: 5, tangents: 3, steps: 4, openerChance: 1 },
]

const clamp = (value, min, max) => Math.max(min, Math.min(max, value))

function createId() {
  return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 9)}`
}

function fill(template, subject) {
  return template.replaceAll('${subject}', subject)
}

function pickUnique(items, count) {
  const shuffled = [...items].sort(() => Math.random() - 0.5)
  return shuffled.slice(0, clamp(count, 0, shuffled.length))
}

const EMPTY_RESPONSE = {
  question: '',
  subject: 'silence',
  answer:
    'You typed nothing. Bold. I respect the commitment to silence. Unfortunately, silence has no opinion on your question, so I will invent one: the answer is probably a moderate "maybe."',
  analysis: [
    'Confirm that the absence of words is, in fact, intentional.',
    'Attempt to measure the weight of the empty space. Inconclusive.',
    'Declare the blank field a valid question format.',
  ],
  tangents: ['A blank page is just a very honest document.'],
  steps: [],
  conclusion: 'In conclusion: nothing. Excellent work.',
}

export function generateResponse(question = '', options = {}) {
  const {
    mode = 'random',
    level = 50,
    lengthDelta = 0,
    previousAnswer = '',
  } = options

  const cleanQuestion = normalizeQuestion(question)
  const safeLevel = clamp(Math.round(Number(level) || 50), 1, 100)
  const subject = extractSubject(cleanQuestion)
  const topic = detectTopic(cleanQuestion)
  const intent = detectIntent(cleanQuestion)
  const band = BANDS.find((entry) => safeLevel <= entry.max) ?? BANDS[BANDS.length - 1]
  const bandIndex = BANDS.indexOf(band)
  const ctx = { subject, question: cleanQuestion, topic, intent, level: safeLevel }

  if (!cleanQuestion) {
    return {
      ...EMPTY_RESPONSE,
      id: createId(),
      mode,
      level: safeLevel,
      score: calculateScore({ level: safeLevel, mode, analysisCount: 3, tangentCount: 1 }),
      createdAt: Date.now(),
    }
  }

  const templates = MODE_TEMPLATES[mode] ?? MODE_TEMPLATES.random
  let template = pick(templates)
  let attempts = 0
  while (
    templates.length > 1 &&
    template(ctx) === previousAnswer &&
    attempts < 6
  ) {
    template = pick(templates)
    attempts += 1
  }

  let answer = template(ctx)

  if (Math.random() < band.openerChance) {
    const opener = pick(ABSURD_OPENERS)
    answer = `${opener}${answer.charAt(0).toLowerCase()}${answer.slice(1)}`
  }

  if (safeLevel >= 81) {
    answer += ' Also, the letter "q" remains suspicious.'
  }

  const note = topicNote(topic)
  const analysisCount = clamp(band.analysis + Math.floor(lengthDelta / 2), 1, 7)
  const analysis = pickUnique(ANALYSIS_STEPS, analysisCount).map((step) => fill(step, subject))
  if (note && safeLevel >= 41) analysis.push(note)

  const tangentCount = clamp(band.tangents + lengthDelta, 0, 6)
  const tangents = pickUnique(TANGENTS, tangentCount)

  const stepCount =
    mode === 'complicate'
      ? clamp(2 + bandIndex + Math.floor(lengthDelta / 2), 2, 7)
      : 0
  const steps = stepCount ? pickUnique(COMPLICATION_STEPS, stepCount) : []

  const conclusion = fill(pick(CONCLUSIONS), subject)

  const score = calculateScore({
    level: safeLevel,
    mode,
    analysisCount: analysis.length,
    tangentCount: tangents.length,
    stepCount: steps.length,
  })

  return {
    id: createId(),
    question: cleanQuestion,
    subject,
    mode,
    level: safeLevel,
    answer,
    analysis,
    tangents,
    steps,
    conclusion,
    score,
    createdAt: Date.now(),
  }
}

/** Flatten a response into readable plain text for copy/share actions. */
export function getResponseText(response) {
  if (!response) return ''

  const parts = [response.answer]

  if (response.analysis?.length) {
    parts.push('', 'Parody reasoning (not real AI thinking):')
    response.analysis.forEach((step, index) => parts.push(`${index + 1}. ${step}`))
  }

  if (response.steps?.length) {
    parts.push('', 'Unnecessary steps:')
    response.steps.forEach((step, index) => parts.push(`${index + 1}. ${step}`))
  }

  if (response.tangents?.length) {
    parts.push('', 'Tangents:')
    response.tangents.forEach((item) => parts.push(`- ${item}`))
  }

  if (response.conclusion) {
    parts.push('', `Final conclusion: ${response.conclusion}`)
  }

  parts.push('', `Stupidity score: ${response.score}/100 — generated locally by Natural Stupidity.`)

  return parts.join('\n')
}

export function truncateQuestionForDisplay(question, length = 110) {
  return truncate(question, length)
}
