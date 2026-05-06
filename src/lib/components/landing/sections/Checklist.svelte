<script lang="ts">
	import { resolve } from '$app/paths';
	import { landingContent } from '$lib/content/landing';
	import handshakeImage from '$lib/assets/handshake.png';

	const { checklist } = landingContent;
</script>

<section id="offer" class="px-4 pb-16 sm:px-6 sm:pb-20 lg:px-12 lg:pb-24">
	<div class="mx-auto w-full max-w-[1180px]">
		<div
			class="grid overflow-hidden rounded-2xl bg-white shadow-[0_24px_60px_-28px_rgba(6,40,90,0.25)] lg:grid-cols-[minmax(0,7fr)_minmax(0,3fr)]"
		>
			<div class="flex flex-col justify-center p-8 sm:p-12 lg:p-14">
				<h2
					class="text-balance text-[clamp(1.65rem,3.2vw,2.25rem)] leading-[1.15] font-bold tracking-[-0.02em] text-[#0a1428]"
				>
					{checklist.title}
				</h2>

				<ul class="mt-7 space-y-4">
					{#each checklist.items as benefit (benefit.lead)}
						<li class="flex gap-3 text-[15px] leading-[1.55] text-slate-600 sm:text-base">
							<svg
								class="mt-0.5 h-5 w-5 shrink-0 text-[#0665B6]"
								viewBox="0 0 24 24"
								fill="none"
								stroke="currentColor"
								stroke-width="2"
								stroke-linecap="round"
								stroke-linejoin="round"
								aria-hidden="true"
							>
								<circle cx="12" cy="12" r="10" />
								<path d="m8 12 3 3 5-6" />
							</svg>
							<span>
								<span class="font-semibold text-[#0a1428]">{benefit.lead}</span>
								{benefit.rest}
							</span>
						</li>
					{/each}
				</ul>

				<div class="mt-8">
					<a
						href={resolve(checklist.ctaHref)}
						class="inline-flex h-[40px] items-center rounded-md bg-[#0a1428] px-5 text-sm font-semibold tracking-[-0.005em] text-white transition hover:bg-[#11203d] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0665B6]"
					>
						{checklist.ctaLabel}
					</a>
				</div>
			</div>

			<div
				class="relative min-h-[280px] overflow-hidden bg-[radial-gradient(ellipse_at_top_left,rgba(255,255,255,0.06),transparent_55%),linear-gradient(155deg,#3a2a20_0%,#1c140f_100%)] lg:min-h-full"
				aria-hidden="true"
			>
				<img
					src={handshakeImage}
					alt=""
					class="absolute inset-0 h-full w-full object-cover"
					loading="lazy"
				/>
				<div
					class="absolute inset-0 bg-[linear-gradient(180deg,rgba(28,20,15,0)_55%,rgba(0,0,0,0.5)_100%)]"
				></div>
			</div>
		</div>
	</div>
</section>
