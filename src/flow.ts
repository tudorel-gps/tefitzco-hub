// Hand-drawn SVG flow for the home page: filters → LTspice → plot → lab → calc.

import { WORDS, fill, type Lang } from './i18n';
import { flowNodes } from './tools';

const escapeXml = (text: string): string =>
  text.replace(/[<>&"']/g, (c) => `&#${c.charCodeAt(0)};`);

export function flowSvg(lang: Lang): string {
  const nodes = flowNodes();
  const words = WORDS[lang];
  const chain = nodes.map((node) => node.label).join(' → ');
  const description = fill(words.flowDesc, { chain });

  const nodeWidth = 138;
  const nodeHeight = 52;
  const gap = 34;
  const margin = 16;
  const width = margin * 2 + nodes.length * nodeWidth + (nodes.length - 1) * gap;
  const height = 112;
  const top = 26;
  const mid = top + nodeHeight / 2;

  const parts = nodes.map((node, index) => {
    const x = margin + index * (nodeWidth + gap);
    const classes = ['flow-node', node.isTool ? 'flow-tool' : 'flow-simulation'];
    const label = node.isTool ? node.label : 'LTspice';
    const dot =
      node.status === 'live'
        ? `<circle class="flow-dot flow-dot-live" cx="${x + nodeWidth - 14}" cy="${top + 14}" r="4"><title>${escapeXml(words.live)}</title></circle>`
        : node.status === 'soon'
          ? `<circle class="flow-dot flow-dot-soon" cx="${x + nodeWidth - 14}" cy="${top + 14}" r="4"><title>${escapeXml(words.soon)}</title></circle>`
          : '';
    const sub = node.isTool
      ? ''
      : `<text class="flow-sub" x="${x + nodeWidth / 2}" y="${top + 36}" text-anchor="middle">${escapeXml(words.flowSimulation)}</text>`;
    return `
      <g class="${classes.join(' ')}">
        <rect x="${x}" y="${top}" width="${nodeWidth}" height="${nodeHeight}" rx="9" />
        <text class="flow-label" x="${x + nodeWidth / 2}" y="${top + (node.isTool ? 31 : 23)}" text-anchor="middle">${escapeXml(label)}</text>
        ${sub}
        ${dot}
      </g>`;
  });

  const arrows = nodes.slice(0, -1).map((_, index) => {
    const from = margin + index * (nodeWidth + gap) + nodeWidth;
    const to = from + gap;
    return `<line class="flow-arrow" x1="${from + 4}" y1="${mid}" x2="${to - 6}" y2="${mid}" marker-end="url(#flow-arrow-head)" />`;
  });

  return `
<svg class="flow-svg" viewBox="0 0 ${width} ${height}" role="img" aria-labelledby="flow-title flow-desc" xmlns="http://www.w3.org/2000/svg">
  <title id="flow-title">${escapeXml(words.flowHeading)}</title>
  <desc id="flow-desc">${escapeXml(description)}</desc>
  <defs>
    <marker id="flow-arrow-head" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
      <path d="M 0 0 L 10 5 L 0 10 z" class="flow-arrow-head" />
    </marker>
  </defs>
  ${arrows.join('')}
  ${parts.join('')}
</svg>`;
}
