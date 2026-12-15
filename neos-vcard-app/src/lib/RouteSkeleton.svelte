<script lang="ts">
	// A tab page as skeletons, shown the moment its tab is tapped while the page itself gets ready, so a
	// tap never leaves the old page frozen on screen. Each layout follows its page's real shape.
	import Skeleton from '#lib/Skeleton.svelte';

	let { tab }: { tab: string } = $props();
</script>

{#snippet row()}
	<div class="flex items-center gap-3 py-2">
		<Skeleton shape="circle" w="40px" h="40px" />
		<div class="flex flex-1 flex-col gap-2">
			<Skeleton shape="line" w="45%" h="12px" />
			<Skeleton shape="line" w="30%" h="10px" />
		</div>
	</div>
{/snippet}

{#snippet post()}
	<div class="flex flex-col gap-3 bg-surface-card p-5 max-nav:-mx-(--layout-gutter) nav:rounded-md">
		<div class="flex items-center gap-3">
			<Skeleton shape="circle" w="40px" h="40px" />
			<div class="flex flex-1 flex-col gap-2"><Skeleton shape="line" w="40%" h="12px" /><Skeleton shape="line" w="55%" h="10px" /></div>
		</div>
		<div class="-mx-5"><Skeleton ratio="1.91" /></div>
		<Skeleton shape="line" w="92%" h="12px" />
		<Skeleton shape="line" w="70%" h="12px" />
	</div>
{/snippet}

<div aria-busy="true" class="min-h-[calc(100dvh-var(--layout-nav-h)-var(--bottom-nav-h))]">
	{#if tab === '/preview'}
		<div class="border-b border-line bg-surface-card">
			<div class="vc-frame flex flex-col items-center gap-5 py-8">
				<div class="w-full max-w-[340px]"><Skeleton ratio="1.586" /></div>
				<div class="grid w-full max-w-[340px] grid-cols-3 gap-3">
					{#each [0, 1, 2] as i (i)}<div class="flex flex-col items-center gap-2"><Skeleton shape="line" w="60%" h="22px" /><Skeleton shape="line" w="80%" h="10px" /></div>{/each}
				</div>
			</div>
		</div>
		<div class="bg-ground-alt">
			<div class="vc-frame flex flex-col gap-3 py-6">
				<Skeleton h="44px" />
				{#each [0, 1, 2, 3, 4, 5] as i (i)}{@render row()}{/each}
			</div>
		</div>
	{:else if tab === '/preview/feed'}
		<div class="bg-ground-alt">
			<div class="vc-frame flex flex-col items-center py-10 max-nav:pt-0">
				<div class="flex w-full max-w-[640px] flex-col gap-2 nav:gap-4">
					<div class="max-nav:-mx-(--layout-gutter)"><Skeleton h="44px" /></div>
					{#each [0, 1] as i (i)}{@render post()}{/each}
				</div>
			</div>
		</div>
	{:else if tab === '/preview/qr'}
		<div class="vc-frame flex flex-col items-center gap-8 py-8 max-nav:pt-0">
			<div class="w-full max-w-[400px] max-nav:-mx-(--layout-gutter) nav:hidden"><Skeleton h="44px" /></div>
			<Skeleton w="min(64vw, 300px)" ratio="1" />
			<div class="flex w-full flex-col items-center gap-2"><Skeleton shape="line" w="40%" h="16px" /><Skeleton shape="line" w="30%" h="12px" /></div>
		</div>
	{:else if tab === '/preview/gears'}
		<div class="vc-frame flex flex-col items-center py-10 max-nav:pt-0">
			<div class="flex w-full max-w-[720px] flex-col gap-6">
				<div class="max-nav:-mx-(--layout-gutter)"><Skeleton h="44px" /></div>
				{#each [0, 1] as i (i)}
					<div class="flex flex-col gap-4 nav:flex-row nav:gap-8">
						<div class="w-full nav:max-w-[400px]"><Skeleton ratio="1.586" /></div>
						<div class="flex flex-1 flex-col gap-2"><Skeleton shape="line" w="50%" h="16px" /><Skeleton shape="line" w="30%" h="12px" /><Skeleton h="44px" /></div>
					</div>
				{/each}
			</div>
		</div>
	{:else}
		<div class="vc-frame flex flex-col items-center py-8">
			<div class="flex w-full max-w-[720px] flex-col gap-4">
				<Skeleton ratio="1.586" />
				<div class="-mt-14 pl-5"><Skeleton shape="circle" w="88px" h="88px" /></div>
				<Skeleton shape="line" w="45%" h="22px" />
				<Skeleton shape="line" w="30%" h="14px" />
				<Skeleton h="72px" />
				{#each [0, 1, 2, 3] as i (i)}{@render row()}{/each}
			</div>
		</div>
	{/if}
</div>
