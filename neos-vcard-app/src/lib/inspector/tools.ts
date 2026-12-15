// Project tools: buttons a project adds to the simulator's left panel from its own file,
// src/routes/preview/sim-tools.ts, without touching the simulator's code.

export type Tool = {
	label: string;
	/** Short line under the label. */
	hint?: string;
	/** Open this page in the preview, e.g. '/preview/account?mock=empty'. */
	href?: string;
	/** Run against the preview's window (same origin): set storage, toggle a class, call app code. */
	run?: (preview: Window) => void;
};
export type ToolFile = { title?: string; tools: Tool[] };
