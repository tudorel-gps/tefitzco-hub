// Every text a person can see, in English and Romanian. Add a key to `en`
// first; TypeScript and tests/i18n.test.ts then insist on the Romanian one.

export type Lang = 'en' | 'ro';
export const LANGS: readonly Lang[] = ['en', 'ro'];

const en = {
  docTitle: 'Tefitzco · tools for engineers and students',
  tagline: 'What each tool does, and how they connect',
  mission: 'Free, open-source tools for engineers and students',
  lead: 'Small tools that each do one job and pass data to each other as CSV.',
  toolsHeading: 'Tools',
  noteSoon: 'Tools marked “coming soon” are not linked yet.',
  live: 'Live',
  soon: 'Coming soon',
  open: 'Open',
  seeAlso: 'See also',
  notDoLabel: 'Does not do',
  flowHeading: 'How the tools connect',
  flowIntro:
    'One path through the family: design a filter, simulate it, plot it, analyse the measurements, then calculate.',
  flowCaption: 'Each hand-off is a CSV file.',
  flowDesc: 'Arrow diagram: {chain}. Each hand-off is a CSV file.',
  flowSimulation: 'simulation',
  rulesHeading: 'Rules',
  ruleOneJob: 'One job per tool: each tool does one thing well.',
  ruleCsv: 'The link is made through CSV: one tool’s export is the next tool’s input.',
  ruleSeeAlso: '“See also” links connect neighbouring tools.',
  ruleSame: 'The same look and the same license (MIT) across the family.',
  footerMadeBy: 'Made by Tefitzco',
  footerSource: 'Source code on GitHub',
  footerLicense: 'MIT license',
  footerThirdParty: 'Third-party licenses',
  footerPrivacy: 'No tracking, no cookies: everything runs in your browser.',
  skip: 'Skip to the content',
  menu: 'Menu',
  language: 'Language',
  theme: 'Theme',
  themeAuto: 'Same as system',
  themeLight: 'Light',
  themeDark: 'Dark',
};

export type Words = typeof en;

const ro: Words = {
  docTitle: 'Tefitzco · instrumente pentru ingineri și studenți',
  tagline: 'Ce face fiecare unealtă și cum se leagă între ele',
  mission: 'Instrumente gratuite și open-source pentru ingineri și studenți',
  lead: 'Instrumente mici, fiecare cu o singură treabă, care își transmit datele prin CSV.',
  toolsHeading: 'Instrumente',
  noteSoon: 'Instrumentele marcate „În curând” nu sunt încă linkuite.',
  live: 'Disponibil',
  soon: 'În curând',
  open: 'Deschide',
  seeAlso: 'Vezi și',
  notDoLabel: 'Nu face',
  flowHeading: 'Cum se leagă uneltele',
  flowIntro:
    'Un drum prin familie: proiectezi un filtru, îl simulezi, îl reprezinți grafic, analizezi măsurătorile, apoi calculezi.',
  flowCaption: 'Fiecare transfer este un fișier CSV.',
  flowDesc: 'Diagramă cu săgeți: {chain}. Fiecare transfer este un fișier CSV.',
  flowSimulation: 'simulare',
  rulesHeading: 'Reguli',
  ruleOneJob: 'O singură treabă per unealtă: fiecare instrument face un lucru bine.',
  ruleCsv: 'Legătura se face prin CSV: exportul unei unelte este intrarea următoarei.',
  ruleSeeAlso: 'Linkurile „Vezi și” leagă uneltele vecine.',
  ruleSame: 'Același aspect și aceeași licență (MIT) în toată familia.',
  footerMadeBy: 'Realizat de Tefitzco',
  footerSource: 'Codul sursă pe GitHub',
  footerLicense: 'Licență MIT',
  footerThirdParty: 'Licențe terțe',
  footerPrivacy: 'Fără urmărire, fără cookie-uri: totul rulează în browser.',
  skip: 'Salt la conținut',
  menu: 'Meniu',
  language: 'Limba',
  theme: 'Temă',
  themeAuto: 'Ca sistemul',
  themeLight: 'Luminoasă',
  themeDark: 'Întunecată',
};

export const WORDS: Record<Lang, Words> = { en, ro };

/** Replace {name} placeholders; unknown ones are left as they are. */
export function fill(text: string, params: Record<string, string | number> = {}): string {
  return text.replace(/\{(\w+)\}/g, (m, k: string) => (k in params ? String(params[k]) : m));
}

/** The language to start in: a saved choice, else the first supported browser language, else English. */
export function initialLang(saved: string | null, browser: readonly string[]): Lang {
  if (saved && (LANGS as readonly string[]).includes(saved)) return saved as Lang;
  for (const l of browser) {
    const code = l.toLowerCase().slice(0, 2);
    if ((LANGS as readonly string[]).includes(code)) return code as Lang;
  }
  return 'en';
}

/** Put the texts of `lang` into every element marked with data-i18n attributes. */
export function applyWords(root: ParentNode, lang: Lang): void {
  const w = WORDS[lang] as Record<string, string>;
  const text = (key: string | undefined) => (key && key in w ? w[key] : undefined);
  root.querySelectorAll<HTMLElement>('[data-i18n]').forEach((e) => {
    const t = text(e.dataset.i18n);
    if (t !== undefined) e.textContent = t;
  });
  root.querySelectorAll<HTMLElement>('[data-i18n-label]').forEach((e) => {
    const t = text(e.dataset.i18nLabel);
    if (t !== undefined) e.setAttribute('aria-label', t);
  });
}
