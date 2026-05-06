<script lang="ts">
	import { resolve } from '$app/paths';
	import { landingContent } from '$lib/content/landing';
	import programPanelImage from '$lib/assets/programpanel.png';

	const { programPanel } = landingContent;
</script>

<section class="px-4 pb-16 sm:px-6 sm:pb-20 lg:px-12 lg:pb-24">
	<div class="mx-auto w-full max-w-[1180px]">
		<div
			class="grid overflow-hidden rounded-2xl bg-white shadow-[0_24px_60px_-28px_rgba(6,40,90,0.25)] lg:grid-cols-[minmax(0,7fr)_minmax(0,3fr)]"
		>
			<div class="flex flex-col justify-center p-8 sm:p-12 lg:p-14">
				<h2
					class="text-balance text-[clamp(1.65rem,3.2vw,2.25rem)] leading-[1.15] font-bold tracking-[-0.02em] text-[#0a1428]"
				>
					{programPanel.title}
				</h2>
				<div class="mt-6 space-y-4 text-[15px] leading-[1.6] text-slate-600 sm:text-base">
					{#each programPanel.paragraphs as paragraph, i (i)}
						<p>{paragraph}</p>
					{/each}
				</div>
				<div class="mt-8">
					<a
						href={resolve(programPanel.ctaHref)}
						class="inline-flex h-[40px] items-center rounded-md bg-[#0a1428] px-5 text-sm font-semibold tracking-[-0.005em] text-white transition hover:bg-[#11203d] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0665B6]"
					>
						{programPanel.ctaLabel}
					</a>
				</div>
			</div>

			<div
				class="relative min-h-[280px] overflow-hidden bg-[radial-gradient(ellipse_at_top_right,rgba(255,255,255,0.08),transparent_60%),linear-gradient(155deg,#0f2240_0%,#091628_100%)] lg:min-h-full"
				aria-hidden="true"
			>
				<img
					src={programPanelImage}
					alt=""
					class="absolute inset-0 h-full w-full object-cover"
					loading="lazy"
				/>
				<div
					class="absolute inset-0 bg-[linear-gradient(180deg,rgba(8,20,40,0)_55%,rgba(0,0,0,0.45)_100%)]"
				></div>
			</div>
		</div>
	</div>
</section>
