# Natural Stupidity

> Randomize, overthink, misinterpret, and make everything unnecessarily complicated.

A parody of an AI productivity assistant. It looks like a polished AI app and gives gloriously unhelpful answers — entirely from local JavaScript templates. No backend, no API key, no real intelligence.

## Run it

```bash
npm install
npm run dev
```

Build for production with `npm run build`, check code with `npm run lint`, and preview the build with `npm run preview`.

## What's inside

- **Stupidity Generator** — keyword-aware templates combined with eight distinct personalities.
- **Eight modes** — Random, Overthink, Misinterpret, Complicate, Confidently Wrong, Philosopher, Corporate, and NPC.
- **Stupidity level (1–100)** — controls answer length, fake reasoning steps, tangents, and absurdity.
- **Fake reasoning** — explicitly labelled parody, never presented as real AI reasoning.
- **Response actions** — copy, share (native share API with clipboard fallback), regenerate, make more stupid, make longer, make shorter, and switch mode.
- **Make Me Dumber** — random facts, fake tips, and nonsense with no prompt required.
- **Daily Dose** — a deterministic quote for each day plus a reveal-another button.
- **History** — localStorage-backed, searchable, with reopen, copy, individual delete, and clear-all.
- **Stupidity score** — a playful local metric from 0–100 with humorous labels.

## Structure

```
src/
  components/     reusable UI and feature components (ui/ holds primitives)
  pages/          Home, Modes, History, About, Privacy
  hooks/          history, localStorage, toast, hash routing
  utils/          response engine, question parsing, scoring, storage, clipboard
  data/           response templates and random/daily content
  constants/      modes, levels, navigation
```

## Notes

Questions never leave the browser. Preferences and history are stored under `natural-stupidity:` keys in localStorage; if storage is unavailable, the app keeps working and shows a warning. Fonts are loaded from Google Fonts, which may reveal your IP to Google as with most web-font usage.
