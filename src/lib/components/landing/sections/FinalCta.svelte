<script lang="ts">
	import { resolve } from '$app/paths';
	import { landingContent } from '$lib/content/landing';

	const { finalCta } = landingContent;
</script>

<section id="final-cta" class="px-4 pb-20 sm:px-6 sm:pb-24 lg:px-12 lg:pb-28">
	<div class="mx-auto w-full max-w-[1180px]">
		<div
			class="relative isolate overflow-hidden rounded-2xl bg-[#0665B6] px-6 py-14 text-center shadow-[0_24px_60px_-28px_rgba(6,40,90,0.45)] sm:px-10 sm:py-16 lg:px-14 lg:py-20"
		>
			<div
				aria-hidden="true"
				class="pointer-events-none absolute inset-0 -z-10 bg-[repeating-linear-gradient(0deg,rgba(255,255,255,0.05)_0px,rgba(255,255,255,0.05)_1px,transparent_1px,transparent_4px)]"
			></div>
			<div
				aria-hidden="true"
				class="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top_right,rgba(255,255,255,0.10),transparent_60%)]"
			></div>
			<div
				aria-hidden="true"
				class="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgba(6,101,182,0)_55%,rgba(4,60,110,0.45)_100%)]"
			></div>

			<h2
				class="mx-auto max-w-[760px] text-balance text-[clamp(1.65rem,3.2vw,2.25rem)] leading-[1.15] font-bold tracking-[-0.02em] text-white"
			>
				{finalCta.title}
			</h2>
			<p
				class="mx-auto mt-5 max-w-[640px] text-[15px] leading-[1.55] tracking-[-0.005em] text-white/85 sm:text-base"
			>
				{finalCta.copy}
			</p>
			<div class="mt-8">
				<a
					href={resolve(finalCta.ctaHref)}
					class="inline-flex h-[44px] items-center rounded-md border border-white/80 bg-white px-6 text-sm font-bold tracking-[-0.005em] text-[#0a1428] transition hover:bg-white/95 hover:border-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
				>
					{finalCta.ctaLabel}
				</a>
			</div>
			<p class="mx-auto mt-6 max-w-[520px] text-[13px] leading-normal text-white/65">
				Questions? Talk to our team. We'll walk you through the whole program.
			</p>
		</div>
	</div>
</section>
