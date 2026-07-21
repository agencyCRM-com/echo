<script lang="ts">
	const videoId = '9pGKWaMwerQ';
	let playing = $state(false);

	// maxresdefault isn't guaranteed to exist; fall back to hqdefault.
	let poster = $state(`https://img.youtube.com/vi/${videoId}/maxresdefault.jpg`);
	function onPosterError() {
		poster = `https://img.youtube.com/vi/${videoId}/hqdefault.jpg`;
	}
</script>

<section class="px-4 pb-12 sm:px-6 lg:px-10">
	<div class="mx-auto w-full max-w-[1286px]">
		<div
			class="overflow-hidden rounded-2xl shadow-[0_8px_24px_rgba(15,40,80,0.08)] ring-1 ring-black/5"
		>
			{#if playing}
				<iframe
					src={`https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1&modestbranding=1&rel=0`}
					title="ECHO Active Video"
					frameborder="0"
					allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
					referrerpolicy="strict-origin-when-cross-origin"
					allowfullscreen
					style="width: 100%; aspect-ratio: 16 / 9; max-width: 100%; display: block;"
				></iframe>
			{:else}
				<button
					type="button"
					onclick={() => (playing = true)}
					aria-label="Play video"
					class="group relative block w-full cursor-pointer border-0 p-0"
					style="aspect-ratio: 16 / 9;"
				>
					<img
						src={poster}
						onerror={onPosterError}
						alt="ECHO Active Video"
						class="absolute inset-0 h-full w-full object-cover"
					/>
					<span class="absolute inset-0 bg-black/10 transition group-hover:bg-black/20"></span>
					<span
						class="absolute top-1/2 left-1/2 flex h-[68px] w-[68px] -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-[#0665B6] shadow-[0_4px_20px_rgba(6,40,90,0.35)] transition group-hover:scale-105"
					>
						<svg class="ml-1 h-7 w-7 text-white" viewBox="0 0 24 24" fill="currentColor">
							<path d="M8 5v14l11-7z" />
						</svg>
					</span>
				</button>
			{/if}
		</div>
	</div>
</section>
