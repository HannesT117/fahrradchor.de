<script lang="ts">
	import type { Picture } from '@sveltejs/enhanced-img';

	type Props = {
		images: Picture[];
		chunkSize?: number;
	};

	const { images, chunkSize = 7 }: Props = $props();

	const imageGroups = $derived.by(() => {
		return images.flatMap((x, i) => (i % chunkSize === 0 ? [images.slice(i, i + chunkSize)] : []));
	});
</script>

<div class="grid grid-cols-1 gap-4 md:grid-cols-3">
	{#each imageGroups as imageGroup, i (i)}
		<div class="grid gap-4">
			{#each imageGroup as image (image.img.src)}
				<enhanced:img class="h-auto rounded-lg object-cover" src={image} />
			{/each}
		</div>
	{/each}
</div>
