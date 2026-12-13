import './style.css';
import { WORDS, applyWords, initialLang, type Lang } from './i18n';
import { TOOLS, TOOL_BY_ID, publicUrl } from './tools';
import { flowSvg } from './flow';

type Theme = 'auto' | 'light' | 'dark';

interface Prefs {
  lang?: Lang;
  theme: Theme;
}

const PREFS_KEY = 'tefitzco-hub:prefs';

const $ = <T extends HTMLElement>(id: string): T => {
  const element = document.getElementById(id);
  if (!element) throw new Error(`Missing element #${id}`);
  return element as T;
};

function loadPrefs(): Prefs {
  try {
    const value = JSON.parse(localStorage.getItem(PREFS_KEY) ?? '{}') as Partial<Prefs>;
    const theme: Theme =
      value.theme === 'light' || value.theme === 'dark' ? value.theme : 'auto';
    return { lang: value.lang, theme };
  } catch {
    return { theme: 'auto' };
  }
}

function savePrefs(prefs: Prefs): void {
  try {
    localStorage.setItem(PREFS_KEY, JSON.stringify(prefs));
  } catch {
    /* Preferences are optional. */
  }
}

const prefs = loadPrefs();
let lang: Lang = initialLang(prefs.lang ?? null, navigator.languages ?? [navigator.language]);

const langEl = $<HTMLSelectElement>('lang');
const themeEl = $<HTMLSelectElement>('theme');

function applyTheme(theme: Theme): void {
  if (theme === 'auto') delete document.documentElement.dataset.theme;
  else document.documentElement.dataset.theme = theme;
}

function renderTools(): void {
  const list = $<HTMLUListElement>('tool-list');
  const words = WORDS[lang];

  list.replaceChildren(
    ...TOOLS.map((tool) => {
      const item = document.createElement('li');
      item.className = 'tool-card';
      item.id = `tool-${tool.id}`;

      const head = document.createElement('div');
      head.className = 'tool-head';
      const name = document.createElement('h3');
      name.textContent = tool.name;
      const status = document.createElement('span');
      status.className = `status status-${tool.status}`;
      status.textContent = tool.status === 'live' ? words.live : words.soon;
      head.append(name, status);

      const role = document.createElement('p');
      role.className = 'tool-role';
      role.textContent = tool.role[lang];

      const notDo = document.createElement('p');
      notDo.className = 'tool-not';
      const notDoLabel = document.createElement('span');
      notDoLabel.className = 'label';
      notDoLabel.textContent = `${words.notDoLabel}: `;
      notDo.append(notDoLabel, document.createTextNode(tool.notDo[lang]));

      item.append(head, role, notDo);

      if (tool.seeAlso.length > 0) {
        const see = document.createElement('p');
        see.className = 'tool-see';
        const label = document.createElement('span');
        label.className = 'label';
        label.textContent = `${words.seeAlso}: `;
        see.append(label);
        tool.seeAlso.forEach((id, index) => {
          const target = TOOL_BY_ID.get(id);
          if (!target) return;
          if (index > 0) see.append(document.createTextNode(', '));
          const link = document.createElement('a');
          link.href = `#tool-${target.id}`;
          link.textContent = target.name;
          see.append(link);
        });
        item.append(see);
      }

      const url = publicUrl(tool);
      if (url) {
        const link = document.createElement('a');
        link.className = 'tool-open';
        link.href = url;
        link.rel = 'noopener';
        link.textContent = words.open;
        const arrow = document.createElement('span');
        arrow.setAttribute('aria-hidden', 'true');
        arrow.textContent = ' ↗';
        link.append(arrow);
        item.append(link);
      }

      return item;
    }),
  );
}

function renderFlow(): void {
  $('flow-svg').innerHTML = flowSvg(lang);
}

function renderAll(): void {
  document.documentElement.lang = lang;
  document.title = WORDS[lang].docTitle;
  langEl.value = lang;
  applyWords(document, lang);
  renderTools();
  renderFlow();
}

langEl.addEventListener('change', () => {
  lang = langEl.value as Lang;
  prefs.lang = lang;
  savePrefs(prefs);
  renderAll();
});

themeEl.addEventListener('change', () => {
  prefs.theme = themeEl.value as Theme;
  savePrefs(prefs);
  applyTheme(prefs.theme);
});

themeEl.value = prefs.theme;
applyTheme(prefs.theme);
renderAll();
