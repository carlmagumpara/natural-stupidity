import {
  Shuffle,
  BrainCircuit,
  Glasses,
  Workflow,
  BadgeCheck,
  Orbit,
  BriefcaseBusiness,
  Gamepad2,
} from 'lucide-react'

export const MODES = [
  {
    id: 'random',
    name: 'Random',
    tag: 'Chaos',
    icon: Shuffle,
    shortDescription: 'Answers from a completely unrelated galaxy.',
    description:
      'Unpredictable answers that may have nothing to do with your question. Consistency is for people with fewer ideas.',
  },
  {
    id: 'overthink',
    name: 'Overthink',
    tag: 'Philosophical',
    icon: BrainCircuit,
    shortDescription: 'One question becomes forty existential doubts.',
    description:
      'Turns a simple question into an unnecessarily complex philosophical analysis with at least three perspectives, including the carpet’s.',
  },
  {
    id: 'misinterpret',
    name: 'Misinterpret',
    tag: 'Wrong ears',
    icon: Glasses,
    shortDescription: 'Hears a different question entirely.',
    description:
      'Deliberately misunderstands your question in the most confident way possible, then answers the question it invented instead.',
  },
  {
    id: 'complicate',
    name: 'Complicate',
    tag: 'Bureaucracy',
    icon: Workflow,
    shortDescription: 'A five-minute task becomes a fourteen-step process.',
    description:
      'Transforms straightforward tasks into ridiculous multi-step procedures involving committees, forms, and emotionally significant stationery.',
  },
  {
    id: 'confidentlyWrong',
    name: 'Confidently Wrong',
    tag: 'Certainty',
    icon: BadgeCheck,
    shortDescription: 'Absurd conclusions, zero hesitation.',
    description:
      'Presents completely fabricated conclusions with the unwavering confidence of a person who has never once checked a fact.',
  },
  {
    id: 'philosopher',
    name: 'Philosopher',
    tag: 'Deeply meaningless',
    icon: Orbit,
    shortDescription: 'Questions the question, then questions itself.',
    description:
      'Questions the meaning of everything, including your question, the concept of asking, and whether you really exist.',
  },
  {
    id: 'corporate',
    name: 'Corporate',
    tag: 'Synergy',
    icon: BriefcaseBusiness,
    shortDescription: 'Every answer needs a meeting and a tracker.',
    description:
      'Answers simple questions with meaningless business jargon, unnecessary meetings, and an action item nobody will complete.',
  },
  {
    id: 'npc',
    name: 'NPC',
    tag: 'Side quest',
    icon: Gamepad2,
    shortDescription: 'Robotic dialogue with dialogue options.',
    description:
      'Responds with repetitive, game-like dialogue, quest updates, item costs, and several options you were never given.',
  },
]

export const MODE_MAP = Object.fromEntries(MODES.map((mode) => [mode.id, mode]))

export function getMode(id) {
  return MODE_MAP[id] ?? MODE_MAP.random
}
