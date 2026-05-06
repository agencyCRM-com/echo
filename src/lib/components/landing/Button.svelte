<script lang="ts">
	import { resolve } from '$app/paths';
	import type { RouteHref } from '$lib/content/landing';

	type Variant = 'primary' | 'secondary';

	type Props = {
		href: RouteHref;
		label: string;
		variant?: Variant;
		block?: boolean;
	};

	const variantClasses: Record<Variant, string> = {
		primary: 'bg-[#07203f] text-white hover:bg-[#0f3261]',
		secondary: 'bg-white text-[#07203f] ring-1 ring-[#07203f]/20 hover:bg-sky-50'
	};

	let { href, label, variant = 'primary', block = false }: Props = $props();
</script>

<a
	href={resolve(href)}
	class={`inline-flex items-center justify-center rounded-full px-5 py-2.5 text-sm font-semibold transition-colors duration-200 ${variantClasses[variant]} ${block ? 'w-full' : ''}`}
>
	{label}
</a>
