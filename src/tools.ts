// The tool list is the single source of truth: edit src/data/tools.json to
// add a tool or change a status, role or "see also" link.

import data from './data/tools.json';

export type ToolStatus = 'live' | 'soon';

export interface LocalizedText {
  en: string;
  ro: string;
}

export interface Tool {
  id: string;
  name: string;
  url: string | null;
  status: ToolStatus;
  role: LocalizedText;
  notDo: LocalizedText;
  seeAlso: string[];
}

export const TOOLS: Tool[] = data.tools as Tool[];
export const TOOL_BY_ID = new Map(TOOLS.map((tool) => [tool.id, tool]));

/** The URL the interface may link to: only live tools are ever linked. */
export function publicUrl(tool: Tool): string | null {
  return tool.status === 'live' ? tool.url : null;
}

/**
 * The path drawn on the home page. "ltspice" is the simulator, not one of our
 * tools; the other ids must exist in tools.json.
 */
export const FLOW = ['filters', 'ltspice', 'plot', 'lab', 'calc'] as const;

export interface FlowNode {
  id: string;
  label: string;
  isTool: boolean;
  status?: ToolStatus;
}

export function flowNodes(): FlowNode[] {
  return FLOW.map((id) => {
    if (id === 'ltspice') return { id, label: 'LTspice', isTool: false };
    const tool = TOOL_BY_ID.get(id);
    if (!tool) throw new Error(`Unknown tool in the flow: ${id}`);
    return { id, label: id, isTool: true, status: tool.status };
  });
}
