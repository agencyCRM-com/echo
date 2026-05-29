<script lang="ts">
	import { goto } from '$app/navigation';
	import { resolve } from '$app/paths';
	import { landingContent } from '$lib/content/landing';
	import HeroTabs from './HeroTabs.svelte';
	import HeroCameraPlaceholder from './HeroCameraPlaceholder.svelte';

	type Props = {
		title?: string;
		copy?: string;
		ctaLabel?: string;
		ctaHref?: string;
		activeTab?: string;
		image?: string | false;
		imageAlt?: string;
	};

	const { hero } = landingContent;

	let {
		title = hero.title,
		copy = hero.copy,
		ctaLabel = hero.primaryCtaLabel,
		ctaHref = hero.primaryCtaHref,
		activeTab = 'Homepage',
		image = undefined,
		imageAlt = 'ECHO Active Video'
	}: Props = $props();

	const showImage = image !== false;

	function handleCtaClick() {
		goto(resolve(ctaHref));
	}
</script>

<div class="overflow-hidden rounded-2xl shadow-[0_24px_60px_-28px_rgba(6,40,90,0.35)]">
	<HeroTabs active={activeTab} />

	<div class={['grid bg-[#0665B6]', showImage && 'lg:grid-cols-[1.22fr_1fr]']}>
		<div class="relative overflow-hidden">
			<div
				aria-hidden="true"
				class="absolute inset-0 bg-[repeating-linear-gradient(0deg,rgba(255,255,255,0.05)_0px,rgba(255,255,255,0.05)_1px,transparent_1px,transparent_4px)]"
			></div>
			<div
				aria-hidden="true"
				class="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(255,255,255,0.10),transparent_60%)]"
			></div>
			<div
				aria-hidden="true"
				class="absolute inset-0 bg-[linear-gradient(180deg,rgba(6,101,182,0)_55%,rgba(4,60,110,0.45)_100%)]"
			></div>
			<div
				class="relative flex h-full min-h-[420px] flex-col justify-end p-8 sm:p-10 lg:min-h-[560px] lg:p-12"
			>
				<h1
					class="max-w-[540px] text-[clamp(2rem,4vw,2.6rem)] leading-[1.05] font-bold tracking-[-0.02em] text-white"
				>
					{title}
				</h1>
				<p
					class="mt-5 max-w-[480px] text-[15px] leading-[1.55] tracking-[-0.005em] text-white/85"
				>
					{copy}
				</p>
				<div class="mt-7">
					<button
						type="button"
						onclick={handleCtaClick}
						class="inline-flex h-[40px] cursor-pointer items-center rounded-md bg-[#0a1428] px-5 text-sm font-semibold tracking-[-0.005em] text-white transition hover:bg-[#11203d] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
					>
						{ctaLabel}
					</button>
				</div>
			</div>
		</div>

		{#if showImage}
			{#if typeof image === 'string'}
				<div
					class="relative min-h-[300px] overflow-hidden bg-[linear-gradient(155deg,#e2ecf6_0%,#a8c2dc_100%)] lg:min-h-[560px]"
				>
					<img
						src={image}
						alt={imageAlt}
						class="absolute inset-0 h-full w-full object-cover"
					/>
				</div>
			{:else}
				<HeroCameraPlaceholder />
			{/if}
		{/if}
	</div>
</div>
