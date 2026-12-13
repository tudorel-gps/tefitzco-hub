# Tefitzco Hub

The home of the Tefitzco family of free, open-source tools for engineers and
students: what each tool does, what it does not do, and how the tools connect.

Live: **not deployed yet.**

## The tools

The list lives in one place: [`src/data/tools.json`](src/data/tools.json).
The home page renders it, with status and "see also" links.

- **Tefitzco Calc** - live at <https://calc.tefitzco.com>.
- **Lab Data Plotter** - live at <https://lab.tefitzco.com>.
- **Tefitzco Plot** - live at <https://plot.tefitzco.com>.
- **Filter Studio** and **Tefitzco Signal** - coming soon, not linked yet.

## How the tools connect

```
filters → LTspice → plot → lab → calc
```

Each hand-off is a CSV file. The rules (one job per tool, CSV links, "see
also" links, same look and license) are on the home page and in
[`docs/ECOSYSTEM.md`](docs/ECOSYSTEM.md).

## Development

Node.js 20.19+ or 22.12+.

```
npm install
npm run dev        # http://localhost:5173
npm test
npm run lint
npm run build      # dist/
npm run preview    # http://localhost:4173
```

## Adding a tool

1. Add it to `src/data/tools.json` with both languages, a status and
   `seeAlso`.
2. Add its id to `FLOW` in `src/tools.ts` if it belongs to the chain.
3. `npm test` checks the ids, the links and the two languages.

## Project structure

```
index.html              home: mission, tool cards, flow, rules
src/main.ts             rendering, language and theme
src/i18n.ts             English and Romanian texts
src/tools.ts            typed tool list and the flow
src/flow.ts             the SVG flow
src/style.css           palette, layout, light/dark
src/data/tools.json     the single tool list
tests/                  tool list and text checks
docs/ECOSYSTEM.md       the family overview
```

## License

MIT, see [LICENSE](LICENSE).

Made by Tefitzco · contact@tefitzco.com
