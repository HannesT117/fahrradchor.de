<script lang="ts">
	import type { Snippet } from 'svelte';

	type Props = {
		before?: Date;
		after?: Date;
		children: Snippet;
	};

	const { children, before, after }: Props = $props();
	const now = new Date();
	const show = $derived((!before || now < before) && (!after || now > after));
</script>

{#if show}
	{@render children?.()}
{/if}
