// The whole Hugeicons free library for pickers, without shipping it: Vite lists every per-icon file of the
// package at build time (import.meta.glob), so all the names are known for search, but each icon is fetched
// only when it is shown (about 1 KB each). iconOf() resolves a stored icon name: the post-type icons are
// bundled, any other one is fetched on first use and appears once it arrives.
import type { IconSvgElement } from '@hugeicons/svelte';
import { TYPE_ICONS } from './typeicons.ts';

const files = import.meta.glob<IconSvgElement>('/node_modules/@hugeicons/core-free-icons/dist/esm/*Icon.js', { import: 'default' });
const nameOf = (path: string) => path.slice(path.lastIndexOf('/') + 1, -3);
const byName = new Map(Object.entries(files).map(([path, load]) => [nameOf(path), load]));
export const ALL_ICONS = [...byName.keys()].sort();

const bundled = TYPE_ICONS as Record<string, IconSvgElement>;
const loaded = $state<Record<string, IconSvgElement>>({});
const asked = new Set<string>();

// Start fetching an icon (once); it shows up in `loaded` when it arrives
export function want(name: string) {
	if (bundled[name] || asked.has(name)) return;
	const load = byName.get(name);
	if (!load) return;
	asked.add(name);
	load().then((icon) => (loaded[name] = icon));
}
// The icon for a name, or null while it is still on its way
export function iconOf(name: string): IconSvgElement | null {
	if (bundled[name]) return bundled[name];
	want(name);
	return loaded[name] ?? null;
}

// "MoneyBag01Icon" -> "money bag", for search and labels
export const iconLabel = (name: string) =>
	name
		.replace(/Icon$/, '')
		.replace(/\d+$/, '')
		.replace(/([a-z])([A-Z0-9])/g, '$1 $2')
		.toLowerCase();
