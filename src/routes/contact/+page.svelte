<script lang="ts">
	import wifiLogoUrl from '$lib/components/landing/hero/WifiLogo.svg';
	import HeroCard from '$lib/components/landing/hero/HeroCard.svelte';
	import SiteFooter from '$lib/components/landing/sections/SiteFooter.svelte';
	import { contactContent } from '$lib/content/landing';
	import { submitToSheet } from '$lib/forms';

	const { hero, info, form } = contactContent;

	let firstName = $state('');
	let lastName = $state('');
	let email = $state('');
	let company = $state('');
	let phone = $state('');
	let topic = $state('');
	let message = $state('');
	let honeypot = $state('');
	let status = $state<'idle' | 'submitting' | 'success' | 'error'>('idle');

	// When the form was rendered — used to reject bot-speed submissions.
	const startedAt = Date.now();

	async function handleSubmit(e: SubmitEvent) {
		e.preventDefault();
		status = 'submitting';
		try {
			await submitToSheet(
				{
					formType: 'contact',
					firstName,
					lastName,
					email,
					company,
					phone,
					topic,
					message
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
	<title>Contact Us | ECHO Active Video</title>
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
				copy={hero.subtitle}
				ctaLabel="Inquire Now"
				ctaHref="/contact"
				activeTab="Contact Us"
				image={false}
			/>
		</div>
	</section>

	<!-- Contact Content -->
	<section class="px-4 py-16 sm:px-6 lg:px-10 lg:py-24">
		<div class="mx-auto grid w-full max-w-[1100px] gap-12 lg:grid-cols-[1fr_1.2fr] lg:gap-16">
			<!-- Left: Contact Info -->
			<div>
				<h2
					class="text-[22px] font-bold leading-[1.2] tracking-[-0.02em] text-[#0a1428]"
				>
					{info.title}
				</h2>
				<p class="mt-3 text-[14px] leading-[1.65] text-[#0a2040]/70">
					{info.copy}
				</p>

				<div class="mt-8 space-y-5">
					<!-- Phone -->
					<div class="flex items-start gap-3.5">
						<div
							class="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#0665B6]/10"
						>
							<svg
								class="h-4 w-4 text-[#0665B6]"
								viewBox="0 0 24 24"
								fill="none"
								stroke="currentColor"
								stroke-width="1.6"
								stroke-linecap="round"
								stroke-linejoin="round"
							>
								<path
									d="M22 16.92v3a2 2 0 0 1-2.18 2 19.86 19.86 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.86 19.86 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.37 1.9.72 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.35 1.85.59 2.81.72A2 2 0 0 1 22 16.92z"
								/>
							</svg>
						</div>
						<div>
							<p
								class="text-[11px] font-bold uppercase tracking-[0.18em] text-[#0a2040]/45"
							>
								Phone
							</p>
							<a
								href={`tel:${info.phone}`}
								class="text-[14px] font-medium text-[#0a1428] transition hover:text-[#0665B6]"
							>
								{info.phone}
							</a>
						</div>
					</div>

					<!-- Email -->
					<div class="flex items-start gap-3.5">
						<div
							class="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#0665B6]/10"
						>
							<svg
								class="h-4 w-4 text-[#0665B6]"
								viewBox="0 0 24 24"
								fill="none"
								stroke="currentColor"
								stroke-width="1.6"
								stroke-linecap="round"
								stroke-linejoin="round"
							>
								<rect x="2.5" y="4.5" width="19" height="15" rx="2" />
								<path d="m3 6 9 7 9-7" />
							</svg>
						</div>
						<div>
							<p
								class="text-[11px] font-bold uppercase tracking-[0.18em] text-[#0a2040]/45"
							>
								Email
							</p>
							<a
								href={`mailto:${info.email}`}
								class="text-[14px] font-medium text-[#0a1428] transition hover:text-[#0665B6]"
							>
								{info.email}
							</a>
						</div>
					</div>

					<!-- Serving -->
					<div class="flex items-start gap-3.5">
						<div
							class="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#0665B6]/10"
						>
							<svg
								class="h-4 w-4 text-[#0665B6]"
								viewBox="0 0 24 24"
								fill="none"
								stroke="currentColor"
								stroke-width="1.6"
								stroke-linecap="round"
								stroke-linejoin="round"
							>
								<circle cx="12" cy="10" r="3" />
								<path
									d="M12 2a8 8 0 0 0-8 8c0 1.892.402 3.13 1.5 4.5L12 22l6.5-7.5c1.098-1.37 1.5-2.608 1.5-4.5a8 8 0 0 0-8-8z"
								/>
							</svg>
						</div>
						<div>
							<p
								class="text-[11px] font-bold uppercase tracking-[0.18em] text-[#0a2040]/45"
							>
								Serving
							</p>
							<p class="text-[14px] font-medium text-[#0a1428]">
								{info.serving}
							</p>
						</div>
					</div>
				</div>

				<!-- Business Hours -->
				<div
					class="mt-8 rounded-xl border border-[#0a2040]/8 bg-white p-5 shadow-[0_2px_12px_-4px_rgba(6,40,90,0.06)]"
				>
					<h3
						class="text-[13px] font-bold uppercase tracking-[0.12em] text-[#0a2040]/45"
					>
						{info.hours.title}
					</h3>
					<div class="mt-3 space-y-2">
						{#each info.hours.items as hour}
							<div class="flex justify-between text-[13px]">
								<span class="text-[#0a2040]/60">{hour.day}</span>
								<span class="font-medium text-[#0a1428]">{hour.time}</span>
							</div>
						{/each}
					</div>
				</div>

				<!-- Follow Us -->
				<div class="mt-8">
					<p class="text-[13px] text-[#0a2040]/50">Follow us</p>
					<div class="mt-3 flex gap-3">
						<a
							href="#!"
							class="inline-flex h-[38px] items-center gap-2 rounded-md border border-[#0a2040]/10 bg-white px-4 text-[13px] font-medium text-[#0a1428] shadow-[0_1px_4px_-1px_rgba(6,40,90,0.06)] transition hover:border-[#0665B6]/30"
						>
							<svg class="h-4 w-4" viewBox="0 0 24 24" fill="currentColor">
								<path
									d="M13.5 22v-8h2.7l.4-3.2h-3.1V8.7c0-.9.3-1.6 1.6-1.6h1.6V4.2c-.3 0-1.3-.1-2.4-.1-2.4 0-4 1.5-4 4.1v2.6H7.6V14h2.7v8h3.2z"
								/>
							</svg>
							Facebook
						</a>
						<a
							href="#!"
							class="inline-flex h-[38px] items-center gap-2 rounded-md border border-[#0a2040]/10 bg-white px-4 text-[13px] font-medium text-[#0a1428] shadow-[0_1px_4px_-1px_rgba(6,40,90,0.06)] transition hover:border-[#0665B6]/30"
						>
							<svg class="h-4 w-4" viewBox="0 0 24 24" fill="currentColor">
								<path
									d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9.5h4v11H3v-11zm6 0h3.8v1.5h.1c.5-.9 1.8-1.9 3.7-1.9 4 0 4.7 2.6 4.7 6v5.4h-4v-4.8c0-1.1 0-2.6-1.6-2.6s-1.8 1.2-1.8 2.5v4.9H9v-11z"
								/>
							</svg>
							LinkedIn
						</a>
					</div>
				</div>
			</div>

			<!-- Right: Contact Form -->
			<div
				class="rounded-xl border border-[#0a2040]/8 bg-white p-7 shadow-[0_2px_12px_-4px_rgba(6,40,90,0.06)] sm:p-8"
			>
				<h2 class="text-[20px] font-bold tracking-[-0.02em] text-[#0a1428]">
					{form.title}
				</h2>
				<p class="mt-1 text-[13px] text-[#0a2040]/55">
					{form.subtitle}
				</p>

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

					<div class="grid grid-cols-2 gap-4">
						<div>
							<label
								for="firstName"
								class="block text-[12px] font-medium text-[#0a2040]/60"
							>
								First name
							</label>
							<input
								id="firstName"
								type="text"
								bind:value={firstName}
								placeholder="Jane"
								class="mt-1.5 h-[42px] w-full rounded-md border border-[#0a2040]/12 bg-[#ecf8ff]/50 px-3.5 text-[14px] text-[#0a1428] placeholder:text-[#0a2040]/30 focus:border-[#0665B6] focus:outline-none"
							/>
						</div>
						<div>
							<label
								for="lastName"
								class="block text-[12px] font-medium text-[#0a2040]/60"
							>
								Last name
							</label>
							<input
								id="lastName"
								type="text"
								bind:value={lastName}
								placeholder="Smith"
								class="mt-1.5 h-[42px] w-full rounded-md border border-[#0a2040]/12 bg-[#ecf8ff]/50 px-3.5 text-[14px] text-[#0a1428] placeholder:text-[#0a2040]/30 focus:border-[#0665B6] focus:outline-none"
							/>
						</div>
					</div>

					<div>
						<label for="email" class="block text-[12px] font-medium text-[#0a2040]/60">
							Business email
						</label>
						<input
							id="email"
							type="email"
							bind:value={email}
							placeholder="jane@yourcompany.com"
							class="mt-1.5 h-[42px] w-full rounded-md border border-[#0a2040]/12 bg-[#ecf8ff]/50 px-3.5 text-[14px] text-[#0a1428] placeholder:text-[#0a2040]/30 focus:border-[#0665B6] focus:outline-none"
						/>
					</div>

					<div>
						<label for="company" class="block text-[12px] font-medium text-[#0a2040]/60">
							Company / Business name
						</label>
						<input
							id="company"
							type="text"
							bind:value={company}
							placeholder="Smith Security Solutions"
							class="mt-1.5 h-[42px] w-full rounded-md border border-[#0a2040]/12 bg-[#ecf8ff]/50 px-3.5 text-[14px] text-[#0a1428] placeholder:text-[#0a2040]/30 focus:border-[#0665B6] focus:outline-none"
						/>
					</div>

					<div>
						<label for="phone" class="block text-[12px] font-medium text-[#0a2040]/60">
							Phone number
						</label>
						<input
							id="phone"
							type="tel"
							bind:value={phone}
							placeholder="(555) 000-0000"
							class="mt-1.5 h-[42px] w-full rounded-md border border-[#0a2040]/12 bg-[#ecf8ff]/50 px-3.5 text-[14px] text-[#0a1428] placeholder:text-[#0a2040]/30 focus:border-[#0665B6] focus:outline-none"
						/>
					</div>

					<div>
						<label for="topic" class="block text-[12px] font-medium text-[#0a2040]/60">
							How can we help?
						</label>
						<select
							id="topic"
							bind:value={topic}
							class="mt-1.5 h-[42px] w-full appearance-none rounded-md border border-[#0a2040]/12 bg-[#ecf8ff]/50 px-3.5 text-[14px] text-[#0a2040]/45 focus:border-[#0665B6] focus:outline-none"
						>
							<option value="" disabled selected>Select a topic...</option>
							{#each form.topics as topic}
								<option value={topic}>{topic}</option>
							{/each}
						</select>
					</div>

					<div>
						<label for="message" class="block text-[12px] font-medium text-[#0a2040]/60">
							Your message
						</label>
						<textarea
							id="message"
							bind:value={message}
							rows={4}
							placeholder="Tell us a bit about your business and what you're looking for..."
							class="mt-1.5 w-full resize-none rounded-md border border-[#0a2040]/12 bg-[#ecf8ff]/50 px-3.5 py-3 text-[14px] leading-normal text-[#0a1428] placeholder:text-[#0a2040]/30 focus:border-[#0665B6] focus:outline-none"
						></textarea>
					</div>

					<button
						type="submit"
						disabled={status === 'submitting' || status === 'success'}
						class="inline-flex h-[44px] w-full cursor-pointer items-center justify-center rounded-md bg-[#0a1428] text-[14px] font-semibold text-white transition hover:bg-[#11203d] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0665B6] disabled:cursor-not-allowed disabled:opacity-60"
					>
						{#if status === 'submitting'}
							Sending…
						{:else if status === 'success'}
							Message sent ✓
						{:else}
							{form.submitLabel}
						{/if}
					</button>

					{#if status === 'success'}
						<p class="text-center text-[12px] font-medium text-[#0665B6]">
							Thanks for reaching out! We typically respond within one business day.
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

	<SiteFooter />
</main>
