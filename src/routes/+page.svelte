<script lang="ts">
	import Hero from '$lib/components/landing/sections/Hero.svelte';
	import Video from '$lib/components/landing/sections/Video.svelte';
	import Recognition from '$lib/components/landing/sections/Recognition.svelte';
	import ValueProp from '$lib/components/landing/sections/ValueProp.svelte';
	import ProgramPanel from '$lib/components/landing/sections/ProgramPanel.svelte';
	import Steps from '$lib/components/landing/sections/Steps.svelte';
	import Checklist from '$lib/components/landing/sections/Checklist.svelte';
	import FinalCta from '$lib/components/landing/sections/FinalCta.svelte';
	import SiteFooter from '$lib/components/landing/sections/SiteFooter.svelte';
</script>

<main class="min-h-screen bg-[#ecf8ff] text-[#0a2040]">
	<Hero />
	<Video />
	<Recognition />
	<ValueProp />
	<ProgramPanel />
	<Steps />
	<Checklist />
	<FinalCta />
	<SiteFooter />
</main>
