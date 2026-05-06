<script lang="ts">
	import type { Snippet } from 'svelte';

	type Props = {
		className?: string;
		as?: 'article' | 'div';
		children?: Snippet;
	};

	let { className = '', as = 'article', children }: Props = $props();
</script>

<svelte:element
	this={as}
	class={`rounded-2xl border border-sky-100/80 bg-white p-5 shadow-[0_20px_45px_-30px_rgba(10,109,205,0.45)] sm:p-7 ${className}`}
>
	{@render children?.()}
</svelte:element>
