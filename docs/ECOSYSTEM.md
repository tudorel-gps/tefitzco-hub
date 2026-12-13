# The Tefitzco ecosystem

Free, open-source tools for engineers and students. Each tool does one job,
and the tools pass data to each other as CSV. They share the same look, the
same English/Romanian interface and the MIT license.

## The tools

| Tool | Status | What it does | What it does not do |
| --- | --- | --- | --- |
| **Tefitzco Calc** (`calc`) | Live: calc.tefitzco.com | Calculations: formulas, units, complex numbers, uncertainty. | It does not plot files and does not handle measurements. |
| **Lab Data Plotter** (`lab`) | Live: lab.tefitzco.com | Measurement analysis: table, regression with uncertainties, plot, millimetre-paper guide. | It does not read simulation files. |
| **Tefitzco Plot** (`plot`) | Live: plot.tefitzco.com | Simulation presentation: LTspice files into report-ready plots. | It does not fit measured data. |
| **Filter Studio** (`filters`) | Coming soon (audited, not deployed) | Filter design: component values and the frequency response. | It does not simulate whole circuits. |
| **Tefitzco Signal** (`signal`) | Coming soon | In development; not described here yet. | — |

The canonical list, with both languages and the "see also" links, is
[`src/data/tools.json`](../src/data/tools.json). Update that file first; this
document follows it.

## The flow

```
filters → LTspice → plot → lab → calc
```

- **filters** designs a filter and exports its frequency response.
- **LTspice** simulates it (the simulator is not one of our tools).
- **plot** turns the simulation files into report-ready plots.
- **lab** analyses measurements and fits.
- **calc** does the final engineering calculations.

Each arrow is a CSV hand-off: the export of one tool is the input of the next.
The home page draws this flow as an SVG.

## Rules

1. **One job per tool.** If a feature belongs to another step of the chain,
   it goes there.
2. **The link is CSV**, in the one format described in
   [tefitzco-calc `docs/CSV-FORMAT.md`](https://github.com/tudorel-gps/tefitzco-calc/blob/main/docs/CSV-FORMAT.md):
   UTF-8, comma separated, dot decimals, `#` comments above one header row
   whose cells are `name [unit]` (dB goes in the name with an empty unit),
   for example `frequency [Hz],gain dB [],phase [deg]`. No hidden state
   between tools.
3. **"See also" links** connect neighbouring tools. They are stored in
   `seeAlso` and kept symmetric: if A links B, B links A.
4. **The same look and the same license.** The shared palette, header and
   footer, English and Romanian, light and dark themes, MIT.

## Adding a tool

1. Add an object to `src/data/tools.json`: `id`, `name`, `url` (or `null` if
   there is no public address yet), `status` (`live` or `soon`), `role` and
   `notDo` in English and Romanian, and `seeAlso`.
2. Add its id to `FLOW` in `src/tools.ts` if it belongs to the chain.
3. Keep the see-also links symmetric.
4. Run `npm test`, `npm run lint` and `npm run build`.
5. Update this document.

## Privacy and hosting

All tools are static sites: no backend, no accounts, no cookies and no
tracking. They are meant to run entirely in the browser and to be deployed on
Cloudflare Pages. The interfaces are bilingual; data files stay
language-neutral.
