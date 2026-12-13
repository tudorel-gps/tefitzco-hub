# Rules for AI coding agents

## The project

The Tefitzco Hub is the home of the Tefitzco family of free, open-source tools
for engineers and students. It shows what each tool does, what it does not do,
and how the tools connect. It is a static website, MIT licensed. Read
**NOTES.md first**.

## Rules

- **One data file**: the tool list is `src/data/tools.json`. Do not hard-code a
  tool in the HTML or in `main.ts`.
- **Both languages**: every visible text is in English and Romanian in
  `src/i18n.ts` (or in both fields of `tools.json`). Romanian uses the formal
  address in instructions.
- **No tracking, no cookies, no accounts, no external requests.** Preferences
  may use `localStorage`; nothing else leaves the browser. Keep
  `public/_headers` strict.
- **No invented claims**: no tool URLs, users, numbers or features that do not
  exist. Coming-soon tools are never linked.
- **See-also links are symmetric** and point to existing ids.
- **The flow** in `src/tools.ts` uses existing tool ids plus the simulator node
  `ltspice`.
- **Checks**: `npm run lint`, `npm test` and `npm run build` must pass before a
  commit.
- **Git**: small commits. Never push or create repositories unless the person
  asks.
- **Notes**: update NOTES.md and CHANGELOG.md? This project has no CHANGELOG;
  keep NOTES.md current instead.
