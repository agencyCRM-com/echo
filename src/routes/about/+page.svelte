<script lang="ts">
	import { resolve } from '$app/paths';
	import { goto } from '$app/navigation';
	import wifiLogoUrl from '$lib/components/landing/hero/WifiLogo.svg';
	import HeroCard from '$lib/components/landing/hero/HeroCard.svelte';
	import SiteFooter from '$lib/components/landing/sections/SiteFooter.svelte';
	import { aboutContent } from '$lib/content/landing';

	const { story, differentiators, stats, leadership, cta } = aboutContent;

	function handleCtaClick() {
		goto(resolve(cta.ctaHref));
	}
</script>

<svelte:head>
	<title>About | ECHO Active Video</title>
</svelte:head>

<main class="min-h-screen bg-[#ecf8ff] text-[#0a2040]">
	<!-- Hero -->
	<section class="px-4 pt-8 pb-12 sm:px-6 lg:px-10 lg:pt-10">
		<div class="mx-auto w-full max-w-[1286px]">
			<div class="flex justify-center pb-5 sm:pb-7">
				<img src={wifiLogoUrl} alt="ECHO Active Video" width="58" height="40" />
			</div>
			<HeroCard
				title={aboutContent.hero.title}
				copy={aboutContent.hero.copy}
				ctaLabel={aboutContent.hero.ctaLabel}
				ctaHref={aboutContent.hero.ctaHref}
				activeTab="About"
				image="https://images.pexels.com/photos/32391513/pexels-photo-32391513.jpeg"
				imageAlt="Security technicians working in a workshop"
			/>
		</div>
	</section>

	<!-- Our Story -->
	<section class="px-4 py-16 sm:px-6 lg:px-10 lg:py-24">
		<div class="mx-auto w-full max-w-[1100px]">
			<p
				class="text-center text-[11px] font-bold uppercase tracking-[0.22em] text-[#0665B6]"
			>
				{story.eyebrow}
			</p>
			<h2
				class="mt-3 text-center text-[clamp(1.6rem,3.2vw,2.2rem)] leading-[1.1] font-bold tracking-[-0.02em] text-[#0a1428]"
			>
				{story.title}
			</h2>

			<div class="mt-10 grid gap-8 lg:grid-cols-[1fr_1.2fr] lg:gap-16">
				<div class="space-y-5 text-[15px] leading-[1.65] text-[#0a2040]/80">
					<p>{story.paragraphs[0]}</p>
				</div>
				<div class="space-y-5 text-[15px] leading-[1.65] text-[#0a2040]/80">
					<p>{story.paragraphs[1]}</p>
					<p>{story.paragraphs[2]}</p>
				</div>
			</div>
		</div>
	</section>

	<!-- How We're Different -->
	<section class="px-4 py-16 sm:px-6 lg:px-10 lg:py-24">
		<div class="mx-auto w-full max-w-[1100px]">
			<p
				class="text-center text-[11px] font-bold uppercase tracking-[0.22em] text-[#0665B6]"
			>
				{differentiators.eyebrow}
			</p>
			<p
				class="mx-auto mt-5 max-w-[640px] text-center text-[15px] leading-[1.6] text-[#0a2040]/75"
			>
				{differentiators.lead}
				<span class="font-semibold text-[#0a2040]">{differentiators.leadHighlight}</span>
			</p>

			<div class="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
				{#each differentiators.items as item}
					<div
						class="rounded-xl border border-[#0a2040]/8 bg-white p-7 shadow-[0_2px_12px_-4px_rgba(6,40,90,0.06)]"
					>
						<div
							class="mb-4 flex h-10 w-10 items-center justify-center rounded-lg bg-[#0665B6]/10"
						>
							{#if item.icon === 'handshake'}
								<svg class="h-5 w-5 text-[#0665B6]" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
									<path d="m11 17 2 2a1 1 0 1 0 3-3" /><path d="m14 14 2.5 2.5a1 1 0 1 0 3-3l-3.88-3.88a3 3 0 0 0-4.24 0l-.88.88" /><path d="m16 16 1.5 1.5" /><path d="M7 21a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" /><path d="M21 15V5a2 2 0 0 0-2-2h-4" /><path d="m5 11 4 4" />
								</svg>
							{:else if item.icon === 'bolt'}
								<svg class="h-5 w-5 text-[#0665B6]" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
									<path d="M13 2 3 14h9l-1 8 10-12h-9l1-8z" />
								</svg>
							{:else if item.icon === 'chart'}
								<svg class="h-5 w-5 text-[#0665B6]" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
									<path d="M3 3v18h18" /><path d="m19 9-5 5-4-4-3 3" />
								</svg>
							{:else if item.icon === 'shield'}
								<svg class="h-5 w-5 text-[#0665B6]" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
									<path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" /><path d="m9 12 2 2 4-4" />
								</svg>
							{:else if item.icon === 'rocket'}
								<svg class="h-5 w-5 text-[#0665B6]" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
									<path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z" /><path d="m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z" /><path d="M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0" /><path d="M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5" />
								</svg>
							{:else if item.icon === 'support'}
								<svg class="h-5 w-5 text-[#0665B6]" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
									<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M22 21v-2a4 4 0 0 0-3-3.87" /><path d="M16 3.13a4 4 0 0 1 0 7.75" />
								</svg>
							{/if}
						</div>
						<h3 class="text-[15px] font-bold text-[#0a1428]">{item.title}</h3>
						<p class="mt-2 text-[13.5px] leading-[1.6] text-[#0a2040]/70">{item.copy}</p>
					</div>
				{/each}
			</div>
		</div>
	</section>

	<!-- ECHO at a Glance -->
	<section class="px-4 py-16 sm:px-6 lg:px-10 lg:py-24">
		<div class="mx-auto w-full max-w-[1100px]">
			<p
				class="text-center text-[11px] font-bold uppercase tracking-[0.22em] text-[#0665B6]"
			>
				{stats.eyebrow}
			</p>
			<h2
				class="mt-3 text-center text-[clamp(1.6rem,3.2vw,2.2rem)] leading-[1.1] font-bold tracking-[-0.02em] text-[#0a1428]"
			>
				{stats.title}
			</h2>

			<div class="mt-12 grid grid-cols-2 gap-4 lg:grid-cols-4 lg:gap-5">
				{#each stats.items as stat}
					<div
						class="flex flex-col items-center justify-center rounded-xl py-8 text-center"
						style="background-color: {stat.color}"
					>
						<span class="text-[clamp(2rem,4vw,2.8rem)] font-bold leading-none text-white">
							{stat.value}
						</span>
						<span class="mt-2 px-4 text-[13px] leading-[1.4] text-white/80">
							{stat.label}
						</span>
					</div>
				{/each}
			</div>
		</div>
	</section>

	<!-- Leadership -->
	<section class="px-4 py-16 sm:px-6 lg:px-10 lg:py-24">
		<div class="mx-auto w-full max-w-[1100px]">
			<p
				class="text-center text-[11px] font-bold uppercase tracking-[0.22em] text-[#0665B6]"
			>
				{leadership.eyebrow}
			</p>
			<p
				class="mx-auto mt-5 max-w-[640px] text-center text-[15px] leading-[1.6] text-[#0a2040]/75"
			>
				{leadership.copy}
			</p>

			<div class="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
				{#each leadership.members as member}
					<div
						class="rounded-xl border border-[#0a2040]/8 bg-white p-7 shadow-[0_2px_12px_-4px_rgba(6,40,90,0.06)]"
					>
						<div
							class="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full text-xl font-bold text-white"
							style="background-color: {member.color}"
						>
							{member.initials}
						</div>
						<h3 class="text-center text-[16px] font-bold text-[#0a1428]">
							{member.name}
						</h3>
						<p
							class="mt-1 text-center text-[12px] font-semibold uppercase tracking-[0.12em] text-[#0665B6]"
						>
							{member.role}
						</p>
						<p class="mt-3 text-center text-[13.5px] leading-[1.6] text-[#0a2040]/70">
							{member.bio}
						</p>
					</div>
				{/each}
			</div>
		</div>
	</section>

	<!-- CTA -->
	<section class="px-4 py-16 sm:px-6 lg:px-10 lg:py-20">
		<div
			class="mx-auto w-full max-w-[900px] rounded-2xl bg-[#0665B6] px-8 py-14 text-center sm:px-12 lg:px-20"
		>
			<h2
				class="text-[clamp(1.4rem,3vw,2rem)] leading-[1.15] font-bold tracking-[-0.02em] text-white"
			>
				{cta.title}
			</h2>
			<p class="mx-auto mt-4 max-w-[520px] text-[15px] leading-[1.55] text-white/80">
				{cta.copy}
			</p>
			<div class="mt-8">
				<button
					type="button"
					onclick={handleCtaClick}
					class="inline-flex h-[44px] cursor-pointer items-center rounded-md bg-white px-7 text-sm font-semibold tracking-[-0.005em] text-[#0665B6] transition hover:bg-white/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
				>
					{cta.ctaLabel}
				</button>
			</div>
		</div>
	</section>

	<SiteFooter />
</main>
