<script lang="ts">
	// A labelled text field with its error under it; the error is announced and linked to the field.
	let {
		id,
		label,
		value = $bindable(),
		error = '',
		type = 'text',
		area = false,
		prefix = '',
		inputmode,
		width = 'w-full'
	}: { id: string; label: string; value: string | number; error?: string; type?: string; area?: boolean; prefix?: string; inputmode?: 'numeric' | 'email' | 'tel' | 'text'; width?: string } = $props();
	const cls = $derived(
		`label w-full rounded-sm border bg-surface-card px-3 text-ink transition-colors duration-(--dur-base) ease-(--ease-out) hover:border-ink-muted ${error ? 'border-critical' : 'border-line-control'} ${prefix ? 'pl-7' : ''}`
	);
</script>

<label for={id} class="flex flex-col gap-1 {width}">
	<span class="caption text-ink-muted">{label}</span>
	<span class="relative flex items-center">
		{#if prefix}<span aria-hidden="true" class="label pointer-events-none absolute left-3 text-ink-muted">{prefix}</span>{/if}
		{#if area}
			<textarea {id} bind:value rows="2" aria-invalid={!!error} aria-describedby={error ? `${id}-err` : undefined} class="{cls} py-2 font-normal"></textarea>
		{:else}
			<input {id} {type} {inputmode} bind:value aria-invalid={!!error} aria-describedby={error ? `${id}-err` : undefined} class="{cls} h-10 {type === 'number' ? 'tabular-nums' : ''}" />
		{/if}
	</span>
	{#if error}<span id="{id}-err" aria-live="polite" class="caption text-critical">{error}</span>{/if}
</label>
