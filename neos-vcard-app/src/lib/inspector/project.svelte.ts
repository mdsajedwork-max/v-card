// Live view of the project's own files: flow map, page routes and simulator tools. Vite re-runs this
// module whenever flow.ts or sim-tools.ts changes or a +page.svelte is added or removed; the hot handler
// copies the new data into the existing state, so the map and panel update in place and keep their state.
import { toRoute, type FlowFile } from './flow';
import type { ToolFile } from './tools';

const files = import.meta.glob<{ default: FlowFile }>('/src/routes/preview/flow.ts', { eager: true });
const tools = import.meta.glob<{ default: ToolFile }>('/src/routes/preview/sim-tools.ts', { eager: true });
const pages = import.meta.glob('/src/routes/preview/**/+page.svelte'); // keys only, never loaded

export const project = $state({
	file: Object.values(files)[0]?.default ?? { flows: [] },
	tools: Object.values(tools)[0]?.default ?? { tools: [] },
	routes: Object.keys(pages).map(toRoute).sort()
});

if (import.meta.hot)
	import.meta.hot.accept((next) => {
		// Plain assignment, not a snapshot: tools hold functions
		if (next) Object.assign(project, { file: next.project.file, tools: next.project.tools, routes: next.project.routes });
	});
