<script lang="ts">
	import wifiLogoUrl from '../hero/WifiLogo.svg';
	import HeroCard from '../hero/HeroCard.svelte';
</script>

<section class="px-4 pt-8 pb-12 sm:px-6 lg:px-10 lg:pt-10">
	<div class="mx-auto w-full max-w-[1286px]">
		<div class="flex justify-center pb-5 sm:pb-7">
			<img src={wifiLogoUrl} alt="ECHO Active Video" width="58" height="40" />
		</div>
		<HeroCard />
	</div>
</section>

// change to push to vercel