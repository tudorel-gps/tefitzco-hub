# Tefitzco Hub: development notes

The home of the Tefitzco family of tools: mission, tool cards, the connection
flow and the family rules. Static website, MIT, no backend, no accounts, no
tracking, no cookies. Not deployed yet.

## Important: how this repository started

The person asked for changes to an **existing** `tefitzco-hub`, but no such
folder or repository was present on this machine. I searched the workspace,
the whole user profile and the temp folder, and the public GitHub repository
`tudorel-gps/tefitzco-hub` does not exist either. Rather than stop, I created
this hub from the task description. It does **not** recover any earlier hub
content. If the original hub exists elsewhere, merge these files into it.

## Status

- Home page, tool data, SVG flow, rules, English/Romanian, light/dark.
- `npm test` (9 tests), `npm run lint` and `npm run build` pass.

### What exists

```
index.html                 mission, tool list, flow, rules
src/data/tools.json        the only tool list (role, not-do, see also, status)
src/tools.ts               typed list, publicUrl() and FLOW
src/flow.ts                the SVG flow filters → LTspice → plot → lab → calc
src/main.ts                cards, flow, language and theme
src/i18n.ts                all texts, EN and RO
src/style.css              palette, layout, chart classes
tests/                     tool data, links, flow and text parity
docs/ECOSYSTEM.md          the family overview
```

### How to run

```
npm install
npm run dev
npm test
npm run lint
npm run build
npm run preview
```

## Decisions

- **See also is a symmetric chain**, following the flow: filters ↔ plot,
  plot ↔ lab, lab ↔ calc. The links point to the cards on the hub, not to
  external sites, so a coming-soon target is never linked.
- **Filter Studio has `url: null`**: it has no public subdomain yet. The UI
  shows "coming soon" and no link.
- **The flow includes `ltspice`**, although it is a simulator, not one of our
  tools. The node is drawn dashed with the word "simulation".
- **The flow is generated from data**, not pasted into the HTML: the labels and
  the accessible description follow the language and `tools.json`.
- **The hub has no framework and no runtime dependencies**: Vite +
  TypeScript, a hand-built SVG, system fonts.
- **Preferences** (language, theme) are the only stored data, in
  `localStorage` under `tefitzco-hub:prefs`.
- **No deployment URL was invented.** The GitHub footer links to the
  repository, https://github.com/tudorel-gps/tefitzco-hub (public since 13 December 2026). The hub is not
  deployed: https://tefitzco.com is served by another project.

## Verified

- The four tool ids are unique and all present.
- Every see-also id exists, is not the tool itself, and links back.
- Live tools have an https URL; coming-soon tools are never rendered as links
  (`publicUrl()` returns null and is tested).
- The flow is exactly `filters → ltspice → plot → lab → calc`.
- English and Romanian have the same keys and placeholders.
- The page renders under the strict CSP of `public/_headers` in Chromium,
  with no console errors; switching to Romanian translates the cards, the
  flow description and the document title.

## Not verified

- There is no original hub to compare with: the layout and the see-also
  choices are mine, not the person's earlier design.
- Firefox and Safari are not tested.
- Nothing is deployed.

## Known issues

- `docs/ECOSYSTEM.md` describes the family as of this repository; the original
  hub's version (if it exists) may be different.
- Filter Studio is not published, so the hub can only mark it "coming soon".
