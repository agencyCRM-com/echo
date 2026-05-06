<script lang="ts">
	import { resolve } from '$app/paths';
	import type { RouteHref } from '$lib/content/landing';

	type Tab = {
		label: string;
		href: RouteHref;
		active?: boolean;
	};

	type Props = {
		tabs?: Tab[];
	};

	const defaultTabs: Tab[] = [
		{ label: 'Homepage', href: '/#!', active: true },
		{ label: 'About', href: '/#!' },
		{ label: 'Contact Us', href: '/#!' },
		{ label: 'Inquire Now', href: '/#!' }
	];

	let { tabs = defaultTabs }: Props = $props();
</script>

<div
	class="grid grid-cols-2 bg-[#EEEEEE] text-[11px] font-bold uppercase sm:grid-cols-4 sm:text-sm"
>
	{#each tabs as tab, i (tab.label)}
		<a
			href={resolve(tab.href)}
			aria-current={tab.active ? 'page' : undefined}
			class={[
				'flex h-[44px] items-center justify-center tracking-[0.22em] transition',
				tab.active
					? 'bg-[#0665B6] text-white shadow-[inset_0_-1px_0_0_#0665B6]'
					: 'text-[#0665B6]/60 hover:text-[#0665B6]',
				tab.active && i === 0 && 'rounded-tl-2xl rounded-tr-2xl sm:rounded-tr-none',
				tab.active && i === tabs.length - 1 && 'rounded-tr-2xl'
			]}
		>
			{tab.label}
		</a>
	{/each}
</div>
