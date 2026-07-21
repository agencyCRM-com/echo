<script lang="ts">
	import { resolve } from '$app/paths';

	type Tab = {
		label: string;
		href: string;
	};

	type Props = {
		tabs?: Tab[];
		active?: string;
	};

	const defaultTabs: Tab[] = [
		{ label: 'Homepage', href: '/' },
		{ label: 'About', href: '/about' },
		{ label: 'Contact Us', href: '/contact' },
		{ label: 'Inquire Now', href: '/inquire' }
	];

	let { tabs = defaultTabs, active = 'Homepage' }: Props = $props();
</script>

<div
	class="grid grid-cols-2 bg-[#EEEEEE] text-[11px] font-bold uppercase sm:grid-cols-5 sm:text-sm"
>
	{#each tabs as tab, i (tab.label)}
		{@const isActive = tab.label === active}
		<a
			href={resolve(tab.href as '/')}
			aria-current={isActive ? 'page' : undefined}
			class={[
				'flex h-[44px] items-center justify-center tracking-[0.22em] transition',
				isActive
					? 'bg-[#0665B6] text-white shadow-[inset_0_-1px_0_0_#0665B6]'
					: 'text-[#0665B6]/60 hover:text-[#0665B6]',
				isActive && i === 0 && 'rounded-tl-2xl rounded-tr-2xl sm:rounded-tr-none',
				isActive && i === tabs.length - 1 && 'rounded-tr-2xl'
			]}
		>
			{tab.label}
		</a>
	{/each}

	<!-- Dealer Portal: styled as a button, distinct from the nav tabs -->
	<a
		href={resolve('/dealer')}
		class="col-span-2 flex h-[44px] items-center justify-center gap-1.5 bg-[#0a1428] tracking-[0.18em] text-white transition hover:bg-[#11203d] sm:col-span-1"
	>
		Dealer Portal
	</a>
</div>
