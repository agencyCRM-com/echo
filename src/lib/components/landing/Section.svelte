<script lang="ts">
	import type { Snippet } from 'svelte';

	type Tone = 'default' | 'soft' | 'brand';

	type Props = {
		id?: string;
		eyebrow?: string;
		title?: string;
		description?: string;
		tone?: Tone;
		className?: string;
		containerClassName?: string;
		children?: Snippet;
	};

	const toneClasses: Record<Tone, string> = {
		default: 'bg-transparent',
		soft: 'bg-white/70',
		brand: 'bg-[#0a6dcd] text-white'
	};

	let {
		id,
		eyebrow,
		title,
		description,
		tone = 'default',
		className = '',
		containerClassName = '',
		children
	}: Props = $props();
</script>

<section {id} class={`py-12 sm:py-16 ${toneClasses[tone]} ${className}`}>
	<div class={`mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8 ${containerClassName}`}>
		{#if eyebrow || title || description}
			<header class="mx-auto mb-8 max-w-3xl text-center sm:mb-10">
				{#if eyebrow}
					<p class="mb-3 text-xs font-semibold tracking-[0.2em] uppercase opacity-80">{eyebrow}</p>
				{/if}
				{#if title}
					<h2 class="text-balance text-2xl font-bold sm:text-3xl lg:text-4xl">{title}</h2>
				{/if}
				{#if description}
					<p class="mt-3 text-pretty text-sm sm:text-base">{description}</p>
				{/if}
			</header>
		{/if}
		{@render children?.()}
	</div>
</section>
