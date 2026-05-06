<script lang="ts">
	import heroImage from './hero-image.png';

	type Props = {
		alt?: string;
	};

	let { alt = 'Security technician installing a ceiling-mounted dome camera' }: Props = $props();
</script>

<div
	class="relative min-h-[300px] overflow-hidden bg-[linear-gradient(155deg,#e2ecf6_0%,#a8c2dc_100%)] lg:min-h-[560px]"
>
	<img src={heroImage} {alt} class="absolute inset-0 h-full w-full object-cover" />
</div>
