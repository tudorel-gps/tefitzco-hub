import { describe, expect, it } from 'vitest';
import { FLOW, TOOLS, TOOL_BY_ID, flowNodes, publicUrl } from '../src/tools';

describe('tool list', () => {
  it('has the five tools with unique ids', () => {
    expect(TOOLS.map((tool) => tool.id).sort()).toEqual(['calc', 'filters', 'lab', 'plot', 'signal']);
    expect(new Set(TOOLS.map((tool) => tool.id)).size).toBe(TOOLS.length);
  });

  it('has a role and a "does not do" in both languages', () => {
    for (const tool of TOOLS) {
      for (const text of [tool.role, tool.notDo]) {
        expect(text.en.trim(), tool.id).not.toBe('');
        expect(text.ro.trim(), tool.id).not.toBe('');
      }
    }
  });

  it('only links see-also entries that exist, never itself, and in both directions', () => {
    for (const tool of TOOLS) {
      for (const id of tool.seeAlso) {
        expect(TOOL_BY_ID.has(id), `${tool.id} → ${id}`).toBe(true);
        expect(id).not.toBe(tool.id);
        expect(TOOL_BY_ID.get(id)?.seeAlso, `${id} → ${tool.id}`).toContain(tool.id);
      }
    }
  });

  it('gives every live tool a URL and never exposes a coming-soon URL', () => {
    for (const tool of TOOLS) {
      if (tool.status === 'live') {
        expect(tool.url, tool.id).toMatch(/^https:\/\//);
        expect(publicUrl(tool), tool.id).toBe(tool.url);
      } else {
        expect(publicUrl(tool), tool.id).toBeNull();
      }
    }
  });

  it('links the live tools to their subdomains; filters and signal are not live yet', () => {
    const status = Object.fromEntries(TOOLS.map((tool) => [tool.id, [tool.status, tool.url]]));
    expect(status).toEqual({
      calc: ['live', 'https://calc.tefitzco.com'],
      lab: ['live', 'https://lab.tefitzco.com'],
      plot: ['live', 'https://plot.tefitzco.com'],
      filters: ['soon', null],
      signal: ['soon', null],
    });
  });

  it('draws the documented flow through LTspice', () => {
    expect(FLOW).toEqual(['filters', 'ltspice', 'plot', 'lab', 'calc']);
    expect(flowNodes().map((node) => node.id)).toEqual([...FLOW]);
    expect(flowNodes().find((node) => node.id === 'ltspice')?.isTool).toBe(false);
  });
});
