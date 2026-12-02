import { truncate } from '../utils/question.js'

const pick = (items) => items[Math.floor(Math.random() * items.length)]

const short = (question) => truncate(question, 90)

/**
 * Each template receives the parsed question context and returns a string.
 * Templates are intentionally varied so repeated questions still feel fresh.
 */
export const MODE_TEMPLATES = {
  random: [
    ({ subject }) =>
      `I have read your question about ${subject} three times. I am now fairly confident the answer is "Tuesday."`,
    ({ question }) =>
      `The correct response to "${short(question)}" is to nod slowly and hand everyone a saltine cracker.`,
    ({ subject }) =>
      `According to research I invented ninety seconds ago, ${subject} is caused by a lack of hat enthusiasm.`,
    ({ subject }) =>
      `I asked a magic 8-ball about ${subject}. It said: "Ask again after a nap."`,
    ({ subject }) => `If ${subject} were a flavor, it would be "wet pencil." You're welcome.`,
    () => `Your question is excellent. My answer is a grocery list: milk, eggs, and a fresh start.`,
  ],

  overthink: [
    ({ subject }) =>
      `To address ${subject}, we must first agree on what "${subject}" actually means. It means nothing, but let's agree anyway.`,
    ({ subject }) =>
      `The problem with ${subject} is not ${subject}; it is the quiet anxiety of ${subject} existing near other things.`,
    ({ subject }) =>
      `One could argue ${subject} is a social construct designed to make Tuesdays feel longer. One could also be wrong.`,
    ({ subject }) =>
      `We must examine ${subject} from three perspectives: yours, mine, and the carpet's.`,
    ({ subject }) =>
      `Before answering, we should consider whether ${subject} is ready to be answered. It is not, but we proceed.`,
    ({ subject }) =>
      `The real issue is that ${subject} has never been asked whether it wants to be part of this conversation.`,
  ],

  misinterpret: [
    ({ subject }) =>
      `Ah, you want to know about ${subject}. I assume you mean "sushi." Allow me to explain sushi for forty-five minutes.`,
    ({ subject }) => `You mentioned ${subject}. I'm hearing "emergency." I have alerted absolutely no one.`,
    ({ subject }) =>
      `So you're telling me ${subject} should be filed under "things that bite." Noted. Filed. Forgotten.`,
    ({ subject }) =>
      `I'm going to answer a different question: why do socks disappear in the laundry? You asked about ${subject}, but I prefer socks.`,
    () =>
      `You asked for guidance. I have prepared a detailed, illustrated guide to competitive bread instead.`,
    ({ subject }) =>
      `I think "${subject}" is a person. I invited them to the meeting. They did not come. We are still waiting.`,
  ],

  complicate: [
    ({ subject }) =>
      `Step 1: obtain a certificate in ${subject}. Step 2: lose the certificate. Step 3: begin.`,
    ({ subject }) =>
      `First, assemble a fourteen-person committee to evaluate ${subject}. Then disband it. Then reconvene it for closure.`,
    ({ subject }) =>
      `Simple: fill out Form 27B regarding ${subject}, wait six to eight weeks, then improvise confidently.`,
    ({ subject }) =>
      `To handle ${subject}: open a spreadsheet named "final_final_v7," close it immediately, and go for a short walk.`,
    ({ subject }) =>
      `Phase one: research ${subject}. Phase two: forget the research. Phase three: start a podcast about forgetting.`,
    ({ subject }) =>
      `You will need three approvals, two signatures, and one rare stationery item before ${subject} can proceed.`,
  ],

  confidentlyWrong: [
    ({ subject }) =>
      `Definitively: ${subject} is a myth invented by the moon landing. I am certain of this.`,
    ({ subject }) => `The answer is 42. It is always 42. This applies to ${subject} especially.`,
    ({ subject }) =>
      `Absolutely: the best approach to ${subject} is to ignore it until it becomes a boat.`,
    ({ subject }) =>
      `I am one hundred percent sure ${subject} was invented in 1987 by a man named Gary. You're welcome.`,
    ({ subject }) =>
      `Science has proven that ${subject} is simply a very polite type of weather. Case closed.`,
    ({ subject }) =>
      `Without hesitation: ${subject} is illegal in four countries and one living room.`,
  ],

  philosopher: [
    ({ subject }) =>
      `But what is ${subject}? Is it ${subject}, or merely the idea of ${subject}? And who, really, is asking?`,
    ({ subject }) =>
      `Before we answer: if ${subject} existed, would it know? Would it care? Would it file a complaint?`,
    ({ subject }) =>
      `The question is not about ${subject}. The question is why you feel the need to ask about ${subject}.`,
    ({ subject }) =>
      `If ${subject} happens and no one names it, did it happen? Discuss among yourselves.`,
    ({ subject }) =>
      `${subject} is a mirror. When you look into it, you mostly see your own confusion. Profound, really.`,
    ({ subject }) =>
      `Perhaps ${subject} is simply the universe's way of asking itself a very small question.`,
  ],

  corporate: [
    ({ subject }) =>
      `Let's circle back on ${subject} and leverage our core competencies to drive synergy.`,
    ({ subject }) =>
      `I've looped in the stakeholder team. We'll align on ${subject} before we can move the needle.`,
    ({ subject }) =>
      `Quick sync: ${subject} is now a Q4 initiative. Please add it to the tracker.`,
    ({ subject }) =>
      `Per my last email, the ${subject} deliverable requires a thirty-minute stand-up.`,
    ({ subject }) =>
      `We should double-click on ${subject}, then take it offline and circle back next sprint.`,
    ({ subject }) =>
      `Action item: all hands on deck for ${subject}. Let's put a pin in it and schedule a call.`,
  ],

  npc: [
    ({ subject }) =>
      `Have you completed the quest: "Investigate ${subject}"? [Accept] [Decline] [Accept anyway]`,
    ({ subject }) =>
      `You approach the elders. "Ah, traveler. You seek the wisdom of ${subject}?" [Continue]`,
    ({ subject }) => `Quest updated: Understand ${subject}. Reward: +1 confusion, −2 dignity.`,
    ({ subject }) =>
      `"${subject}"? I have heard of it. It costs three gold and one small favor. [Buy] [Leave]`,
    ({ subject }) =>
      `The village merchant says: "Best ${subject} in the realm." He has said this every day for forty years.`,
    ({ subject }) =>
      `*${subject} has appeared.* What will you do? [Stare] [Poke] [Ask a confusing question]`,
  ],
}

export const ANALYSIS_STEPS = [
  'Establish whether the ${subject} is aware that it is a ${subject}.',
  'Determine whether the universe is emotionally prepared for this level of ${subject}.',
  'Introduce a spreadsheet to track ${subject}-related anxiety.',
  'Realize that "${subject}" is, on closer inspection, a social construct.',
  'Consult a colleague who does not exist.',
  'Re-read the question and conclude it was probably about a sandwich.',
  'Measure the emotional weight of the letter "e" in your prompt.',
  'Check whether the moon is in a supportive phase.',
  'Acknowledge that lunch occurred at some point today.',
  'Attempt to draw a flowchart; abandon flowchart after eleven minutes.',
  'Confirm that the ${subject} has been properly labeled and emotionally validated.',
  'Ask the ${subject} for its opinion. It declines to comment.',
  'Cross-reference with a fact I made up this morning.',
  'Decide a short meeting would clarify nothing, but schedule it anyway.',
]

export const TANGENTS = [
  'Small footnote: pigeons are basically just vegetables with opinions.',
  'This answer has been approved by exactly no one, including me.',
  'Spoiler: the answer was in the question all along. It was not.',
  'I tried to make a flowchart, but the arrows started arguing.',
  'Fun fact: "uh" is the most productive word in any meeting.',
  'We should probably schedule a meeting about this meeting.',
  'The spreadsheet now has four hundred tabs. None contain data.',
  'My calculator started gently weeping at step three.',
  'Note to self: buy more index cards. None will be used.',
  'Somewhere, a rubber duck is taking notes.',
  'I once lost an argument to a houseplant. I stand by that decision.',
  'There is a twelve percent chance this is all a dream. I did the math wrong.',
]

export const COMPLICATION_STEPS = [
  'Acquire a notarized statement from a houseplant.',
  'Fill out Form 27B in triplicate, using a pen that no longer works.',
  'Wait six to eight weeks for approval from a committee that has not been formed.',
  'Open "final_final_v7.xlsx" and immediately rename it to "final_final_v8.xlsx".',
  'Schedule a thirty-minute alignment call to discuss the agenda of another call.',
  'Travel to the attic and retrieve the certificate you never earned.',
  'Ask three strangers to nod thoughtfully at your plan.',
  'Place the idea in a drawer and label it "later."',
  'Measure twice. Cut once. Regret forever.',
  'Send an email titled "Quick question" that is fourteen paragraphs long.',
]

export const CONCLUSIONS = [
  'In conclusion: ${subject}. Sorry.',
  'Final answer: do the thing, but only after a forty-five-minute alignment call.',
  'Put the ${subject} in water and heat it. Alternatively, schedule a meeting with the ${subject}.',
  'The correct answer is "yes," just not to this question.',
  'We have reached a conclusion. It is mostly vibes.',
  'Recommendation: close this tab, open another, and pretend you never asked.',
  'Basically, ${subject} is a journey — and the journey is lost.',
  'I could explain further, but I would need a larger hat.',
  'The best course of action is a strongly worded letter to yourself.',
  'Answer: blue. Confidence: unreasonable.',
]

export const ABSURD_OPENERS = [
  'After considerable deliberation and one small nap: ',
  'I consulted the ancient texts (a cereal box): ',
  'Warning: this answer contains three lies and a flowchart. ',
  'Following an intense four-minute brainstorming session: ',
  'With the full authority of a sticky note: ',
]

const TOPIC_NOTES = {
  coffee: 'Important: the beans have feelings and are opposed to this plan.',
  food: 'A committee has been formed to determine whether dinner is a valid concept.',
  money: 'Your wallet is in a committed relationship with itself. Do not interfere.',
  sky: 'The sky has requested a more flattering narrative.',
  code: 'The code was not broken. It was merely taking a personal day.',
  love: 'Romance has been temporarily renamed to "logistics."',
  sleep: 'Sleep is a social construct invented by people who own pillows.',
  work: 'A meeting about a meeting has already been scheduled.',
  fitness: 'The treadmill has filed a formal complaint.',
}

export function topicNote(topic) {
  return TOPIC_NOTES[topic] ?? null
}

export { pick }
