<!-- Placeholder page while the next page loads: a title, a row of figures and a few lines. Still under reduced motion. -->
<div aria-busy="true" class="skeleton flex flex-col gap-(--section-gap) py-(--page-pad)">
	<span class="block h-8 w-48 rounded-sm bg-surface-sunken"></span>
	<div class="grid grid-cols-2 gap-px border-y border-line md:grid-cols-4">
		{#each [0, 1, 2, 3] as i (i)}
			<div class="flex flex-col gap-3 px-(--row-pad) py-5">
				<span class="block h-3 w-20 rounded-sm bg-surface-sunken"></span>
				<span class="block h-8 w-28 rounded-sm bg-surface-sunken"></span>
			</div>
		{/each}
	</div>
	<div class="flex flex-col gap-(--block-gap)">
		{#each [0, 1, 2, 3, 4, 5] as i (i)}
			<span class="block h-(--row-h) rounded-sm bg-surface-sunken"></span>
		{/each}
	</div>
</div>

<style>
	.skeleton {
		animation: pulse 1.2s ease-in-out infinite;
	}
	@keyframes pulse {
		50% {
			opacity: 0.55;
		}
	}
	:global(html.reduced) .skeleton {
		animation: none;
	}
</style>
