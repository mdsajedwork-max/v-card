<script lang="ts">
	import { HugeiconsIcon } from '@hugeicons/svelte';
	let { icon, size = 24, class: cls = '' } = $props();
</script>

<HugeiconsIcon {icon} {size} class={cls} />
