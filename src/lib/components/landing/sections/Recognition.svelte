<script lang="ts">
	import { landingContent } from '$lib/content/landing';
	import copsLogo from '$lib/assets/COPS.png';
	import uccLogo from '$lib/assets/UCC-Logo.png';

	const { recognition } = landingContent;

	const partnerLogos: Record<string, string> = {
		'COPS Monitoring': copsLogo,
		UCC: uccLogo
	};

	const partnerUrls: Record<string, string> = {
		'COPS Monitoring': 'https://copsmonitoring.com/',
		UCC: 'https://teamucc.com/'
	};
</script>

<section class="py-16 sm:py-20 lg:py-24">
	<div class="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
		<header class="mx-auto max-w-2xl text-center">
			<p class="text-base font-bold tracking-[0.25em] uppercase text-[#0665B6]">POWERED BY</p>
			<p class="mt-4 text-base text-[#0a2540] leading-tight">
				{recognition.title}<br />
				{recognition.copy}
			</p>
		</header>

		<div class="mt-10 sm:mt-12 flex flex-wrap items-stretch justify-center gap-6 sm:gap-8">
			{#each recognition.partners as partner (partner.name)}
				<a
					href={partnerUrls[partner.name] ?? '#'}
					target="_blank"
					rel="noopener noreferrer"
					aria-label="Visit {partner.name}"
					class="flex aspect-square w-full max-w-[300px] items-center justify-center rounded-2xl bg-white p-8 shadow-[0_8px_24px_rgba(15,40,80,0.08)] ring-1 ring-black/5 transition hover:-translate-y-0.5 hover:shadow-[0_14px_32px_rgba(15,40,80,0.14)]"
				>
					{#if partnerLogos[partner.name]}
						<img
							src={partnerLogos[partner.name]}
							alt="{partner.name} logo"
							class="max-h-full max-w-full object-contain"
							loading="lazy"
						/>
					{:else}
						<p
							class="text-center text-xl sm:text-2xl font-bold tracking-[-0.01em] text-[#0665B6]"
						>
							{partner.name}
						</p>
					{/if}
				</a>
			{/each}
		</div>
	</div>
</section>
