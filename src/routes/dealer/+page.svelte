<script lang="ts">
	import { onMount } from 'svelte';
	import { resolve } from '$app/paths';

	const PASSWORD = '4video';
	const VIDEO_ID = '9pGKWaMwerQ';

	type Chapter = {
		title: string;
		type: 'text' | 'video';
		body?: string[];
	};

	const chapters: Chapter[] = [
		{
			title: 'Introduction',
			type: 'text',
			body: [
				'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.',
				'Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum. Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae vitae dicta sunt explicabo.',
				'Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit aut fugit, sed quia consequuntur magni dolores eos qui ratione voluptatem sequi nesciunt. Neque porro quisquam est, qui dolorem ipsum quia dolor sit amet, consectetur, adipisci velit, sed quia non numquam eius modi tempora incidunt ut labore et dolore magnam aliquam quaerat voluptatem.',
				'Ut enim ad minima veniam, quis nostrum exercitationem ullam corporis suscipit laboriosam, nisi ut aliquid ex ea commodi consequatur. Quis autem vel eum iure reprehenderit qui in ea voluptate velit esse quam nihil molestiae consequatur, vel illum qui dolorem eum fugiat quo voluptas nulla pariatur.'
			]
		},
		{
			title: 'Getting Started',
			type: 'text',
			body: [
				'At vero eos et accusamus et iusto odio dignissimos ducimus qui blanditiis praesentium voluptatum deleniti atque corrupti quos dolores et quas molestias excepturi sint occaecati cupiditate non provident, similique sunt in culpa qui officia deserunt mollitia animi, id est laborum et dolorum fuga.',
				'Et harum quidem rerum facilis est et expedita distinctio. Nam libero tempore, cum soluta nobis est eligendi optio cumque nihil impedit quo minus id quod maxime placeat facere possimus, omnis voluptas assumenda est, omnis dolor repellendus. Temporibus autem quibusdam et aut officiis debitis aut rerum necessitatibus saepe eveniet.',
				'Ut et voluptates repudiandae sint et molestiae non recusandae. Itaque earum rerum hic tenetur a sapiente delectus, ut aut reiciendis voluptatibus maiores alias consequatur aut perferendis doloribus asperiores repellat. Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore.',
				'Quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.'
			]
		},
		{ title: 'Program Walkthrough', type: 'video' },
		{
			title: 'Account Setup',
			type: 'text',
			body: [
				'Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae vitae dicta sunt explicabo. Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit aut fugit.',
				'Neque porro quisquam est, qui dolorem ipsum quia dolor sit amet, consectetur, adipisci velit, sed quia non numquam eius modi tempora incidunt ut labore et dolore magnam aliquam quaerat voluptatem. Ut enim ad minima veniam, quis nostrum exercitationem ullam corporis suscipit laboriosam.',
				'Nisi ut aliquid ex ea commodi consequatur. Quis autem vel eum iure reprehenderit qui in ea voluptate velit esse quam nihil molestiae consequatur, vel illum qui dolorem eum fugiat quo voluptas nulla pariatur. At vero eos et accusamus et iusto odio dignissimos ducimus qui blanditiis praesentium.',
				'Voluptatum deleniti atque corrupti quos dolores et quas molestias excepturi sint occaecati cupiditate non provident, similique sunt in culpa qui officia deserunt mollitia animi, id est laborum et dolorum fuga. Et harum quidem rerum facilis est et expedita distinctio.'
			]
		},
		{ title: 'Installation Overview', type: 'video' },
		{
			title: 'Billing & Recurring Revenue',
			type: 'text',
			body: [
				'Nam libero tempore, cum soluta nobis est eligendi optio cumque nihil impedit quo minus id quod maxime placeat facere possimus, omnis voluptas assumenda est, omnis dolor repellendus. Temporibus autem quibusdam et aut officiis debitis aut rerum necessitatibus saepe eveniet ut et voluptates repudiandae sint.',
				'Et molestiae non recusandae. Itaque earum rerum hic tenetur a sapiente delectus, ut aut reiciendis voluptatibus maiores alias consequatur aut perferendis doloribus asperiores repellat. Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.',
				'Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim.',
				'Id est laborum. Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae vitae dicta sunt explicabo, nemo enim ipsam voluptatem quia voluptas sit aspernatur.'
			]
		},
		{ title: 'Live Demo', type: 'video' },
		{
			title: 'Support & Resources',
			type: 'text',
			body: [
				'Consequuntur magni dolores eos qui ratione voluptatem sequi nesciunt. Neque porro quisquam est, qui dolorem ipsum quia dolor sit amet, consectetur, adipisci velit, sed quia non numquam eius modi tempora incidunt ut labore et dolore magnam aliquam quaerat voluptatem quis nostrum.',
				'Exercitationem ullam corporis suscipit laboriosam, nisi ut aliquid ex ea commodi consequatur. Quis autem vel eum iure reprehenderit qui in ea voluptate velit esse quam nihil molestiae consequatur, vel illum qui dolorem eum fugiat quo voluptas nulla pariatur. At vero eos et accusamus.',
				'Et iusto odio dignissimos ducimus qui blanditiis praesentium voluptatum deleniti atque corrupti quos dolores et quas molestias excepturi sint occaecati cupiditate non provident, similique sunt in culpa qui officia deserunt mollitia animi, id est laborum et dolorum fuga et harum quidem rerum.',
				'Facilis est et expedita distinctio. Nam libero tempore, cum soluta nobis est eligendi optio cumque nihil impedit quo minus id quod maxime placeat facere possimus, omnis voluptas assumenda est, omnis dolor repellendus temporibus autem quibusdam et aut officiis debitis aut rerum.'
			]
		}
	];

	const STORAGE_KEY = 'dealer-unlocked';
	const serif = "font-family: Georgia, 'Times New Roman', serif;";

	let unlocked = $state(false);
	let passwordInput = $state('');
	let error = $state(false);
	let activeIndex = $state(0);
	let sidebarOpen = $state(true);

	const activeChapter = $derived(chapters[activeIndex]);

	onMount(() => {
		if (sessionStorage.getItem(STORAGE_KEY) === '1') {
			unlocked = true;
		}
	});

	function tryUnlock(e: SubmitEvent) {
		e.preventDefault();
		if (passwordInput === PASSWORD) {
			unlocked = true;
			error = false;
			sessionStorage.setItem(STORAGE_KEY, '1');
		} else {
			error = true;
			passwordInput = '';
		}
	}

	function goTo(i: number) {
		activeIndex = Math.max(0, Math.min(chapters.length - 1, i));
	}
</script>

<svelte:head>
	<title>Dealer Portal | ECHO Active Video</title>
	<meta name="robots" content="noindex" />
</svelte:head>

{#if !unlocked}
	<!-- Boom gate -->
	<main class="flex min-h-screen items-center justify-center bg-[#f4f1ea] px-4 text-[#0a2040]">
		<div class="w-full max-w-95 rounded-md border border-[#0a2040]/15 bg-white p-8 shadow-[0_2px_12px_-4px_rgba(6,40,90,0.1)]">
			<p class="text-[11px] font-bold uppercase tracking-[0.2em] text-[#0665B6]">ECHO Dealer Portal</p>
			<h1 class="mt-2 text-[22px] font-bold tracking-[-0.01em] text-[#0a1428]">Restricted Area</h1>
			<p class="mt-2 text-[13px] leading-[1.6] text-[#0a2040]/60">
				This area is for approved ECHO dealers. Enter the access password to continue.
			</p>

			<form class="mt-6 space-y-3" onsubmit={tryUnlock}>
				<input
					type="password"
					bind:value={passwordInput}
					placeholder="Access password"
					autocomplete="off"
					class="h-11 w-full rounded-md border border-[#0a2040]/15 bg-[#f4f1ea]/50 px-3.5 text-[14px] text-[#0a1428] placeholder:text-[#0a2040]/35 focus:border-[#0665B6] focus:outline-none"
				/>
				{#if error}
					<p class="text-[12px] font-medium text-[#c44b2b]">Incorrect password. Please try again.</p>
				{/if}
				<button
					type="submit"
					class="h-11 w-full cursor-pointer rounded-md bg-[#0a1428] text-[14px] font-semibold text-white transition hover:bg-[#11203d]"
				>
					Enter
				</button>
			</form>
		</div>
	</main>
{:else}
	<!-- Course / manual UI: two-panel app shell -->
	<div class="flex min-h-screen bg-white text-[#0a2040]">
		<!-- Aside: contents panel (collapsible) -->
		{#if sidebarOpen}
			<aside
				class="sticky top-0 flex h-screen w-[clamp(240px,28vw,340px)] shrink-0 flex-col border-r border-white/10 bg-[#0a1428] text-white"
			>
				<div class="flex items-start justify-between gap-2 border-b border-white/10 px-6 py-5">
					<div>
						<p class="text-[10px] font-bold uppercase tracking-[0.24em] text-[#7fb5e6]">ECHO Dealer Portal</p>
						<p class="mt-1 text-[16px] font-bold tracking-[-0.01em]">Dealer Training Manual</p>
					</div>
					<button
						type="button"
						onclick={() => (sidebarOpen = false)}
						aria-label="Collapse contents"
						class="-mr-2 shrink-0 cursor-pointer rounded p-1 text-[18px] leading-none text-white/45 transition hover:bg-white/10 hover:text-white"
					>
						&laquo;
					</button>
				</div>

				<nav class="flex-1 overflow-y-auto py-3">
					<p class="px-6 pb-2 text-[10px] font-bold uppercase tracking-[0.2em] text-white/40">Contents</p>
					<ol>
						{#each chapters as chapter, i (chapter.title)}
							<li>
								<button
									type="button"
									onclick={() => goTo(i)}
									class={[
										'flex w-full items-baseline gap-3 border-l-[3px] px-6 py-2.5 text-left text-[14px] transition',
										i === activeIndex
											? 'border-[#0665B6] bg-white/10 font-semibold text-white'
											: 'border-transparent text-white/65 hover:bg-white/5 hover:text-white'
									]}
								>
									<span class="w-4 shrink-0 tabular-nums text-[13px] text-white/40">{i + 1}</span>
									<span class="flex items-center gap-1.5">
										{chapter.title}
										{#if chapter.type === 'video'}
											<span class="text-[#7fb5e6]" aria-label="video">▶</span>
										{/if}
									</span>
								</button>
							</li>
						{/each}
					</ol>
				</nav>

				<div class="border-t border-white/10 px-6 py-4">
					<a href={resolve('/')} class="text-[12px] text-white/55 transition hover:text-white">&larr; Back to main site</a>
				</div>
			</aside>
		{/if}

		<!-- Main: reading panel -->
		<main class="min-w-0 flex-1">
			<!-- Sticky bar with collapse/expand toggle -->
			<div
				class="sticky top-0 z-10 flex h-12 items-center gap-3 border-b border-[#0a2040]/10 bg-white/90 px-5 backdrop-blur sm:px-8"
			>
				<button
					type="button"
					onclick={() => (sidebarOpen = !sidebarOpen)}
					aria-label={sidebarOpen ? 'Hide contents' : 'Show contents'}
					class="inline-flex cursor-pointer items-center gap-2 rounded-sm border border-[#0a2040]/15 px-2.5 py-1.5 text-[12px] font-medium text-[#0a1428] transition hover:border-[#0665B6] hover:text-[#0665B6]"
				>
					<span class="text-[13px] leading-none">&#9776;</span>
					Contents
				</button>
				<span class="text-[12px] text-[#0a2040]/45">Chapter {activeIndex + 1} of {chapters.length}</span>
			</div>

			<article class="mx-auto max-w-190 px-5 py-10 sm:px-8 lg:py-16">
				<p class="text-[11px] font-bold uppercase tracking-[0.18em] text-[#0665B6]">
					Chapter {activeIndex + 1} of {chapters.length}
				</p>
				<h1 class="mt-2 text-[clamp(1.6rem,3vw,2.15rem)] font-bold leading-[1.15] tracking-[-0.01em] text-[#0a1428]" style={serif}>
					{activeIndex + 1}. {activeChapter.title}
				</h1>

				<div class="mt-7 border-t border-[#0a2040]/10 pt-7">
					{#if activeChapter.type === 'video'}
						<div class="overflow-hidden border border-[#0a2040]/20">
							<iframe
								src={`https://www.youtube-nocookie.com/embed/${VIDEO_ID}?modestbranding=1&rel=0`}
								title={activeChapter.title}
								frameborder="0"
								allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
								referrerpolicy="strict-origin-when-cross-origin"
								allowfullscreen
								style="width: 100%; aspect-ratio: 16 / 9; display: block;"
							></iframe>
						</div>
						<p class="mt-3 text-[13px] italic text-[#0a2040]/55" style={serif}>
							Figure {activeIndex + 1}. {activeChapter.title} — training video.
						</p>
					{:else}
						<div class="space-y-5 text-[16px] leading-[1.8] text-[#0a2040]/85" style={serif}>
							{#each activeChapter.body ?? [] as paragraph, pi (pi)}
								<p>{paragraph}</p>
							{/each}
						</div>
					{/if}
				</div>

				<!-- Prev / Next -->
				<div class="mt-12 flex items-center justify-between border-t border-[#0a2040]/10 pt-6">
					<button
						type="button"
						onclick={() => goTo(activeIndex - 1)}
						disabled={activeIndex === 0}
						class="inline-flex h-10.5 items-center rounded-sm border border-[#0a2040]/20 px-4 text-[13px] font-medium text-[#0a1428] transition hover:border-[#0665B6] hover:text-[#0665B6] disabled:cursor-not-allowed disabled:opacity-35 disabled:hover:border-[#0a2040]/20 disabled:hover:text-[#0a1428]"
					>
						&#9666; Previous
					</button>
					<span class="text-[12px] text-[#0a2040]/40 tabular-nums">{activeIndex + 1} / {chapters.length}</span>
					<button
						type="button"
						onclick={() => goTo(activeIndex + 1)}
						disabled={activeIndex === chapters.length - 1}
						class="inline-flex h-10.5 items-center rounded-sm border border-[#0a2040]/20 px-4 text-[13px] font-medium text-[#0a1428] transition hover:border-[#0665B6] hover:text-[#0665B6] disabled:cursor-not-allowed disabled:opacity-35 disabled:hover:border-[#0a2040]/20 disabled:hover:text-[#0a1428]"
					>
						Next &#9656;
					</button>
				</div>
			</article>
		</main>
	</div>
{/if}
