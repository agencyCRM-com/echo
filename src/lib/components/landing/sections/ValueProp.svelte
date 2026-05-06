<script lang="ts">
	import { resolve } from '$app/paths';
	import { landingContent } from '$lib/content/landing';

	const { valueProp } = landingContent;
</script>

<section class="px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
	<div class="mx-auto w-full max-w-3xl text-center">
		<h2
			class="text-balance text-2xl font-bold leading-[1.15] tracking-[-0.01em] text-[#0665B6] sm:text-3xl lg:text-[2.25rem]"
		>
			{#each valueProp.titleLines as line, i (i)}
				<span class="block">{line}</span>
			{/each}
		</h2>

		<div class="mt-6 space-y-5 text-sm leading-[1.6] text-slate-600 sm:text-base">
			{#each valueProp.paragraphs as paragraph, i (i)}
				<p>
					{#each paragraph as line, j (j)}
						{line}{#if j < paragraph.length - 1}<br />{/if}
					{/each}
				</p>
			{/each}
		</div>

		<div class="mt-8">
			<a
				href={resolve(valueProp.ctaHref)}
				class="inline-flex h-[40px] items-center rounded-md bg-[#0a1428] px-5 text-sm font-semibold tracking-[-0.005em] text-white transition hover:bg-[#11203d] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0665B6]"
			>
				{valueProp.ctaLabel}
			</a>
		</div>
	</div>
</section>
