<script lang="ts">
	import { landingContent } from '$lib/content/landing';

	const { steps } = landingContent;
</script>

<section id="steps" class="px-4 pb-16 sm:px-6 sm:pb-20 lg:px-12 lg:pb-24">
	<div class="mx-auto w-full max-w-[1180px]">
		<header class="mx-auto mb-10 max-w-3xl text-center sm:mb-12">
			<h2
				class="text-balance text-[clamp(1.75rem,3.4vw,2.5rem)] leading-[1.1] font-bold tracking-[-0.02em] text-[#0665B6]"
			>
				{steps.title}
			</h2>
			<p class="mt-3 text-[15px] text-slate-500 sm:text-base">
				{steps.copy}
			</p>
		</header>

		<div class="grid gap-5 sm:gap-6 lg:grid-cols-3">
			{#each steps.items as step (step.id)}
				<article
					class="relative isolate flex min-h-[280px] flex-col overflow-hidden rounded-2xl bg-white p-8 shadow-[0_18px_40px_-24px_rgba(6,40,90,0.25)] sm:min-h-[300px] sm:p-10"
				>
					<span
						aria-hidden="true"
						class="pointer-events-none absolute -bottom-12 -left-4 -z-10 font-black leading-none opacity-30 select-none sm:-bottom-16 sm:-left-6"
						style="font-size: clamp(180px, 22vw, 220px); color: transparent; -webkit-text-stroke: 2px #0665B6; text-stroke: 2px #0665B6;"
					>
						{step.id}
					</span>

					<div class="text-center">
						<p class="text-base font-semibold tracking-[0.08em] text-[#0a1428] uppercase">
							Step {step.id}
						</p>
						<h3
							class="mt-2 text-[20px] font-bold tracking-[0.22em] text-[#0665B6] uppercase"
						>
							{step.title}
						</h3>
						<p
							class="mt-5 text-[20px] leading-[1.55] text-slate-500 sm:text-base"
						>
							{step.copy}
						</p>
					</div>
				</article>
			{/each}
		</div>
	</div>
</section>
