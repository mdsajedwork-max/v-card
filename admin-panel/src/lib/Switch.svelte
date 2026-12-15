<script lang="ts">
	// An on/off switch: a styled native checkbox with role="switch". `locked` keeps it as is and points at
	// the reason (lockedBy), so it says why it cannot change.
	let {
		checked,
		label,
		onchange,
		locked = false,
		lockedBy,
		describedby
	}: { checked: boolean; label: string; onchange: (on: boolean) => void; locked?: boolean; lockedBy?: string; describedby?: string } = $props();
</script>

<label class="relative inline-block shrink-0 {locked ? 'cursor-not-allowed' : 'cursor-pointer'}">
	<input
		type="checkbox"
		role="switch"
		class="peer sr-only"
		aria-label={label}
		aria-describedby={locked ? lockedBy : describedby}
		{checked}
		disabled={locked}
		onchange={(e) => onchange(e.currentTarget.checked)}
	/>
	<span
		aria-hidden="true"
		class="relative block h-6 w-10 rounded-pill bg-line-control transition-colors duration-(--dur-base) ease-(--ease-out) peer-checked:bg-brand peer-disabled:opacity-60 peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-(--focus-ring) after:absolute after:top-0.5 after:left-0.5 after:size-5 after:rounded-full after:bg-ground after:transition-transform after:duration-(--dur-base) after:ease-(--ease-out) peer-checked:after:translate-x-4"
	></span>
</label>
