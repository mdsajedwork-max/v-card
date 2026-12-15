<script lang="ts">
	// A search box that is also the dropdown, for picking one of many options (combobox with a listbox).
	// Typing filters the list (case-insensitive, anywhere in the label or its search words); arrows move,
	// Enter picks, Escape closes, a tap outside closes. Closed, it shows the picked option's label.
	// options: [value, label, extra search words]
	let {
		options,
		value,
		label,
		placeholder,
		empty,
		onpick
	}: { options: [string, string, string?][]; value: string | null; label: string; placeholder: string; empty: string; onpick: (v: string) => void } = $props();

	const uid = $props.id();
	let query = $state('');
	let open = $state(false);
	let at = $state(0);
	let input: HTMLInputElement;
	let wrap: HTMLDivElement;

	const picked = $derived(options.find(([v]) => v === value)?.[1] ?? '');
	const found = $derived.by(() => {
		const q = query.trim().toLowerCase();
		return q ? options.filter(([v, l, w = '']) => `${l} ${v} ${w}`.toLowerCase().includes(q)) : options;
	});

	function show() {
		open = true;
		query = '';
		at = Math.max(0, options.findIndex(([v]) => v === value));
	}
	function pick(v: string) {
		onpick(v);
		open = false;
		query = '';
		input.blur();
	}
	function key(e: KeyboardEvent) {
		if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
			e.preventDefault();
			if (!open) return show();
			at = (at + (e.key === 'ArrowDown' ? 1 : -1) + found.length) % Math.max(1, found.length);
			document.getElementById(`${uid}-${at}`)?.scrollIntoView({ block: 'nearest' });
		} else if (e.key === 'Enter' && open) {
			e.preventDefault(); // inside a form: pick, do not submit
			if (found[at]) pick(found[at][0]);
		} else if (e.key === 'Escape' && open) {
			e.stopPropagation();
			open = false;
			query = '';
		}
	}
</script>

<svelte:window onpointerdown={(e) => open && !wrap.contains(e.target as Node) && ((open = false), (query = ''))} />

<div bind:this={wrap} class="relative">
	<label for="{uid}-input" class="caption mb-2 block text-ink-muted">{label}</label>
	<input
		bind:this={input}
		id="{uid}-input"
		type="text"
		role="combobox"
		autocomplete="off"
		aria-expanded={open}
		aria-controls="{uid}-list"
		aria-autocomplete="list"
		aria-activedescendant={open && found[at] ? `${uid}-${at}` : undefined}
		placeholder={picked || placeholder}
		value={open ? query : picked}
		oninput={(e) => {
			query = e.currentTarget.value;
			open = true;
			at = 0;
		}}
		onfocus={show}
		onclick={() => !open && show()}
		onkeydown={key}
		class="h-11 w-full rounded-sm border border-line-control bg-ground px-3 text-ink placeholder:text-ink-subtle focus:border-brand-ink focus:ring-4 focus:ring-brand-tint-strong focus:outline-none {picked && !open ? 'placeholder:text-ink' : ''}"
	/>
	{#if open}
		<ul
			id="{uid}-list"
			role="listbox"
			aria-label={label}
			class="absolute inset-x-0 top-full z-30 mt-1 max-h-64 overflow-y-auto rounded-md border border-line bg-surface-card p-1 shadow-float"
		>
			{#each found as [v, l], i (v)}
				<!-- Keyboard is on the input (combobox pattern: arrows, Enter, Escape); the list is for pointer and screen readers -->
				<!-- svelte-ignore a11y_click_events_have_key_events -->
				<li
					id="{uid}-{i}"
					role="option"
					aria-selected={v === value}
					onpointerdown={(e) => e.preventDefault()}
					onclick={() => pick(v)}
					onpointermove={() => (at = i)}
					class="label flex min-h-10 cursor-pointer items-center rounded-sm px-2.5 {i === at ? 'bg-surface-sunken' : ''} {v === value ? 'text-brand-ink' : 'text-ink'}"
				>
					{l}
				</li>
			{:else}
				<li class="body-sm px-2.5 py-2 text-ink-muted">{empty}</li>
			{/each}
		</ul>
	{/if}
</div>
