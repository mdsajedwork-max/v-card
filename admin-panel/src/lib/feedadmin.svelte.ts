// Feed management as changed in this page: report decisions laid over the generated reports
// (moderation.ts), hidden posts, and the editable post types with deleted ones moved.
// ponytail: in-page only, reset on reload; nothing reaches the app.
import { statusAfter, type Action, type Item } from './moderation.ts';
import { deleteType, TYPE_SEED, type PostTypeDef } from './posttypes.ts';

type ItemChange = Pick<Item, 'status' | 'history'>;
export const itemChanges = $state<Record<string, ItemChange>>({});
export const hidden = $state<Record<string, boolean>>({}); // post id -> hidden (true) or restored (false)
export const withItemChanges = (i: Item): Item => (itemChanges[i.id] ? { ...i, ...itemChanges[i.id] } : i);

// Act on a reported item; hiding a post also hides it in Posts
export function act(i: Item, a: Action) {
	const at = Date.now();
	const kind = a === 'dismiss' ? 'dismissed' : a === 'hide' ? 'hidden' : a === 'warn' ? 'warned' : 'reviewing';
	itemChanges[i.id] = { status: statusAfter(a), history: [...i.history, { at, kind }] };
	if (a === 'hide' && i.post) hidden[i.post.id] = true;
}
// A post is hidden when moderation hid it (and it was not restored since)
export const types = $state({ list: structuredClone(TYPE_SEED) as PostTypeDef[], moved: {} as Record<string, string> });
export function saveType(t: PostTypeDef) {
	const i = types.list.findIndex((x) => x.id === t.id);
	if (i >= 0) types.list[i] = t;
	else types.list.push(t);
}
export function removeType(id: string, to: string) {
	const next = deleteType(types.list, types.moved, id, to);
	if (!next) return false;
	types.list = next.types;
	types.moved = next.moved;
	return true;
}
