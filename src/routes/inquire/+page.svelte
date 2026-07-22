<script lang="ts">
	import wifiLogoUrl from '$lib/components/landing/hero/WifiLogo.svg';
	import HeroCard from '$lib/components/landing/hero/HeroCard.svelte';
	import SiteFooter from '$lib/components/landing/sections/SiteFooter.svelte';
	import { inquireContent } from '$lib/content/landing';
	import { submitToSheet } from '$lib/forms';

	const { hero, benefits, partners, form, nextSteps } = inquireContent;

	let selectedTypes = $state<string[]>(['Security integrator']);

	let firstName = $state('');
	let lastName = $state('');
	let email = $state('');
	let phone = $state('');
	let stateProvince = $state('');
	let company = $state('');
	let accounts = $state('');
	let notes = $state('');
	let honeypot = $state('');
	let status = $state<'idle' | 'submitting' | 'success' | 'error'>('idle');

	// When the form was rendered — used to reject bot-speed submissions.
	const startedAt = Date.now();

	function toggleType(type: string) {
		if (selectedTypes.includes(type)) {
			selectedTypes = selectedTypes.filter((t) => t !== type);
		} else {
			selectedTypes = [...selectedTypes, type];
		}
	}

	async function handleSubmit(e: SubmitEvent) {
		e.preventDefault();
		status = 'submitting';
		try {
			await submitToSheet(
				{
					formType: 'inquiry',
					firstName,
					lastName,
					email,
					phone,
					state: stateProvince,
					company,
					accounts,
					businessTypes: selectedTypes.join(', '),
					notes
				},
				{ honeypot, startedAt }
			);
			status = 'success';
		} catch {
			status = 'error';
		}
	}
</script>

<svelte:head>
	<title>Inquire Now | ECHO Active Video</title>
</svelte:head>

<main class="min-h-screen bg-[#ecf8ff] text-[#0a2040]">
	<!-- Hero -->
	<section class="px-4 pt-8 pb-12 sm:px-6 lg:px-10 lg:pt-10">
		<div class="mx-auto w-full max-w-[1286px]">
			<div class="flex justify-center pb-5 sm:pb-7">
				<img src={wifiLogoUrl} alt="ECHO Active Video" width="58" height="40" />
			</div>
			<HeroCard
				title={hero.title}
				copy={hero.copy}
				ctaLabel="Apply Now"
				ctaHref="/inquire"
				activeTab="Inquire Now"
				image={false}
			/>
		</div>
	</section>

	<!-- Application Section -->
	<section class="px-4 py-16 sm:px-6 lg:px-10 lg:py-24">
		<div class="mx-auto grid w-full max-w-[1100px] gap-12 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
			<!-- Left: Value Prop -->
			<div>
				<h2
					class="text-[clamp(1.6rem,3vw,2.2rem)] leading-[1.1] font-bold tracking-[-0.02em] text-[#0a1428]"
				>
					Become an ECHO Partner.<br />Start Earning Recurring Revenue.
				</h2>
				<p class="mt-4 text-[15px] leading-[1.65] text-[#0a2040]/70">
					{hero.copy}
				</p>

				<!-- Benefits checklist -->
				<ul class="mt-8 space-y-3">
					{#each benefits as benefit}
						<li class="flex items-start gap-3 text-[14px] text-[#0a2040]/80">
							<svg
								class="mt-0.5 h-4 w-4 shrink-0 text-[#0665B6]"
								viewBox="0 0 24 24"
								fill="none"
								stroke="currentColor"
								stroke-width="2"
								stroke-linecap="round"
								stroke-linejoin="round"
							>
								<rect x="3" y="3" width="18" height="18" rx="2" />
								<path d="m9 12 2 2 4-4" />
							</svg>
							{benefit}
						</li>
					{/each}
				</ul>

				<!-- Monitoring Partners -->
				<div class="mt-10">
					<p
						class="text-[11px] font-bold uppercase tracking-[0.18em] text-[#0a2040]/40"
					>
						Monitoring Partners
					</p>
					<div class="mt-3 flex gap-3">
						{#each partners as partner}
							<span
								class="inline-flex h-[36px] items-center rounded-md border border-[#0a2040]/10 bg-white px-4 text-[13px] font-medium text-[#0a1428] shadow-[0_1px_4px_-1px_rgba(6,40,90,0.06)]"
							>
								{partner}
							</span>
						{/each}
					</div>
				</div>
			</div>

			<!-- Right: Application Form -->
			<div
				class="rounded-xl border border-[#0a2040]/8 bg-white p-7 shadow-[0_2px_12px_-4px_rgba(6,40,90,0.06)] sm:p-8"
			>
				<h2 class="text-[20px] font-bold tracking-[-0.02em] text-[#0a1428]">
					{form.title}
				</h2>
				<p class="mt-1 text-[13px] text-[#0a2040]/55">
					{form.subtitle}
				</p>

				<!-- Step Indicator -->
				<div class="mt-6 flex items-center justify-between">
					{#each form.steps as step, i}
						<div class="flex flex-col items-center gap-1.5">
							<div
								class={[
									'flex h-8 w-8 items-center justify-center rounded-full text-[13px] font-bold',
									i === 0
										? 'bg-[#0665B6] text-white'
										: 'border border-[#0a2040]/15 text-[#0a2040]/40'
								]}
							>
								{step.number}
							</div>
							<span class="text-[11px] font-medium text-[#0a2040]/50">{step.label}</span>
						</div>
						{#if i < form.steps.length - 1}
							<div class="mb-5 h-px flex-1 bg-[#0a2040]/10"></div>
						{/if}
					{/each}
				</div>

				<form class="mt-6 space-y-5" onsubmit={handleSubmit}>
					<!-- Honeypot: hidden from real users, bots fill it and get dropped -->
					<div class="absolute -left-[9999px] h-0 w-0 overflow-hidden" aria-hidden="true">
						<label for="company_website">Company website</label>
						<input
							id="company_website"
							type="text"
							bind:value={honeypot}
							tabindex="-1"
							autocomplete="off"
						/>
					</div>

					<!-- Name -->
					<div class="grid grid-cols-2 gap-4">
						<div>
							<label
								for="firstName"
								class="block text-[12px] font-medium text-[#0a2040]/60"
							>
								First name <span class="text-[#0665B6]">*</span>
							</label>
							<input
								id="firstName"
								type="text"
								bind:value={firstName}
								placeholder="Jane"
								required
								class="mt-1.5 h-[42px] w-full rounded-md border border-[#0a2040]/12 bg-[#ecf8ff]/50 px-3.5 text-[14px] text-[#0a1428] placeholder:text-[#0a2040]/30 focus:border-[#0665B6] focus:outline-none"
							/>
						</div>
						<div>
							<label
								for="lastName"
								class="block text-[12px] font-medium text-[#0a2040]/60"
							>
								Last name <span class="text-[#0665B6]">*</span>
							</label>
							<input
								id="lastName"
								type="text"
								bind:value={lastName}
								placeholder="Smith"
								required
								class="mt-1.5 h-[42px] w-full rounded-md border border-[#0a2040]/12 bg-[#ecf8ff]/50 px-3.5 text-[14px] text-[#0a1428] placeholder:text-[#0a2040]/30 focus:border-[#0665B6] focus:outline-none"
							/>
						</div>
					</div>

					<!-- Email -->
					<div>
						<label for="email" class="block text-[12px] font-medium text-[#0a2040]/60">
							Business email <span class="text-[#0665B6]">*</span>
						</label>
						<input
							id="email"
							type="email"
							bind:value={email}
							placeholder="jane@yourcompany.com"
							required
							class="mt-1.5 h-[42px] w-full rounded-md border border-[#0a2040]/12 bg-[#ecf8ff]/50 px-3.5 text-[14px] text-[#0a1428] placeholder:text-[#0a2040]/30 focus:border-[#0665B6] focus:outline-none"
						/>
					</div>

					<!-- Phone + State -->
					<div class="grid grid-cols-[1fr_auto] gap-4">
						<div>
							<label for="phone" class="block text-[12px] font-medium text-[#0a2040]/60">
								Phone number <span class="text-[#0665B6]">*</span>
							</label>
							<input
								id="phone"
								type="tel"
								bind:value={phone}
								placeholder="(555) 000-0000"
								required
								class="mt-1.5 h-[42px] w-full rounded-md border border-[#0a2040]/12 bg-[#ecf8ff]/50 px-3.5 text-[14px] text-[#0a1428] placeholder:text-[#0a2040]/30 focus:border-[#0665B6] focus:outline-none"
							/>
						</div>
						<div>
							<label for="state" class="block text-[12px] font-medium text-[#0a2040]/60">
								State / Province <span class="text-[#0665B6]">*</span>
							</label>
							<select
								id="state"
								bind:value={stateProvince}
								required
								class="mt-1.5 h-[42px] w-full min-w-[120px] appearance-none rounded-md border border-[#0a2040]/12 bg-[#ecf8ff]/50 px-3.5 text-[14px] text-[#0a2040]/45 focus:border-[#0665B6] focus:outline-none"
							>
								<option value="" disabled selected>Select...</option>
								{#each form.states as st}
									<option value={st}>{st}</option>
								{/each}
							</select>
						</div>
					</div>

					<!-- Company -->
					<div>
						<label for="company" class="block text-[12px] font-medium text-[#0a2040]/60">
							Company name <span class="text-[#0665B6]">*</span>
						</label>
						<input
							id="company"
							type="text"
							bind:value={company}
							placeholder="Smith Security Solutions"
							required
							class="mt-1.5 h-[42px] w-full rounded-md border border-[#0a2040]/12 bg-[#ecf8ff]/50 px-3.5 text-[14px] text-[#0a1428] placeholder:text-[#0a2040]/30 focus:border-[#0665B6] focus:outline-none"
						/>
					</div>

					<!-- Account Range -->
					<div>
						<label for="accounts" class="block text-[12px] font-medium text-[#0a2040]/60">
							How many active accounts do you currently manage?
						</label>
						<select
							id="accounts"
							bind:value={accounts}
							class="mt-1.5 h-[42px] w-full appearance-none rounded-md border border-[#0a2040]/12 bg-[#ecf8ff]/50 px-3.5 text-[14px] text-[#0a2040]/45 focus:border-[#0665B6] focus:outline-none"
						>
							<option value="" disabled selected>Select range...</option>
							{#each form.accountRanges as range}
								<option value={range}>{range}</option>
							{/each}
						</select>
					</div>

					<!-- Business Type Multi-Select -->
					<div>
						<p class="text-[12px] font-medium text-[#0a2040]/60">
							What best describes your current business?
							<span class="text-[#0a2040]/35">(select all that apply)</span>
						</p>
						<div class="mt-2 flex flex-wrap gap-2">
							{#each form.businessTypes as btype}
								<button
									type="button"
									onclick={() => toggleType(btype)}
									class={[
										'inline-flex h-[34px] cursor-pointer items-center rounded-full border px-4 text-[13px] font-medium transition',
										selectedTypes.includes(btype)
											? 'border-[#0665B6] bg-[#0665B6]/10 text-[#0665B6]'
											: 'border-[#0a2040]/12 text-[#0a2040]/55 hover:border-[#0665B6]/30'
									]}
								>
									{btype}
								</button>
							{/each}
						</div>
					</div>

					<!-- Additional Notes -->
					<div>
						<label for="notes" class="block text-[12px] font-medium text-[#0a2040]/60">
							Anything else you'd like us to know?
						</label>
						<textarea
							id="notes"
							bind:value={notes}
							rows={3}
							placeholder="Tell us about your business, current services, or questions about the program."
							class="mt-1.5 w-full resize-none rounded-md border border-[#0a2040]/12 bg-[#ecf8ff]/50 px-3.5 py-3 text-[14px] leading-normal text-[#0a1428] placeholder:text-[#0a2040]/30 focus:border-[#0665B6] focus:outline-none"
						></textarea>
					</div>

					<!-- Submit -->
					<button
						type="submit"
						disabled={status === 'submitting' || status === 'success'}
						class="inline-flex h-[44px] w-full cursor-pointer items-center justify-center gap-2 rounded-md bg-[#0a1428] text-[14px] font-semibold text-white transition hover:bg-[#11203d] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0665B6] disabled:cursor-not-allowed disabled:opacity-60"
					>
						{#if status === 'submitting'}
							Submitting…
						{:else if status === 'success'}
							Application received ✓
						{:else}
							{form.submitLabel}
							<span aria-hidden="true">&rarr;</span>
						{/if}
					</button>

					{#if status === 'success'}
						<p class="text-center text-[12px] font-medium text-[#0665B6]">
							Thanks! We'll reach out within 1 business day.
						</p>
					{:else if status === 'error'}
						<p class="text-center text-[12px] font-medium text-[#c44b2b]">
							Something went wrong. Please try again or email sales@echoactivevideo.com.
						</p>
					{/if}

					<p class="text-center text-[11px] leading-normal text-[#0a2040]/40">
						{form.disclaimer}
					</p>
				</form>
			</div>
		</div>
	</section>

	<!-- What Happens Next -->
	<section class="px-4 py-16 sm:px-6 lg:px-10 lg:py-24">
		<div class="mx-auto w-full max-w-[1100px]">
			<p
				class="text-center text-[11px] font-bold uppercase tracking-[0.22em] text-[#0665B6]"
			>
				{nextSteps.eyebrow}
			</p>
			<h2
				class="mt-3 text-center text-[clamp(1.6rem,3.2vw,2.2rem)] leading-[1.1] font-bold tracking-[-0.02em] text-[#0a1428]"
			>
				{nextSteps.title}
			</h2>

			<div class="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
				{#each nextSteps.items as item}
					<div
						class="rounded-xl border border-[#0a2040]/8 bg-white p-7 shadow-[0_2px_12px_-4px_rgba(6,40,90,0.06)]"
					>
						<p
							class="text-[10px] font-bold uppercase tracking-[0.18em] text-[#0665B6]"
						>
							{item.step}
						</p>
						<h3 class="mt-2 text-[16px] font-bold text-[#0a1428]">{item.title}</h3>
						<p class="mt-2 text-[13.5px] leading-[1.6] text-[#0a2040]/70">
							{item.copy}
						</p>
					</div>
				{/each}
			</div>
		</div>
	</section>

	<SiteFooter />
</main>
