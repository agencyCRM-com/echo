export type RouteHref = '/' | `/#${string}` | `/?${string}`;

export type Partner = {
	name: string;
};

export type Step = {
	id: string;
	title: string;
	copy: string;
};

export type Benefit = {
	lead: string;
	rest: string;
};

export type FeaturePanel = {
	title: string;
	paragraphs: string[];
	ctaLabel: string;
	ctaHref: RouteHref;
};

export type FeatureChecklist = {
	title: string;
	items: Benefit[];
	ctaLabel: string;
	ctaHref: RouteHref;
};

export const landingContent = {
	nav: {
		brand: 'ECHO AV',
		links: ['Homepage', 'About', 'Contact Us'],
		ctaLabel: 'Inquire Now',
		ctaHref: '/#contact'
	},
	hero: {
		eyebrow: '',
		title: 'Turn your clients into Active Video Revenue.',
		copy: "ECHO Active Video gives security integrators a complete, ready-to-run video monitoring program. No infrastructure. No setup headaches. Just a new revenue stream you can offer tomorrow.",
		primaryCtaLabel: 'Inquire Now',
		primaryCtaHref: '/#contact',
		secondaryCtaLabel: '',
		secondaryCtaHref: '/'
	},
	recognition: {
		title: "The industry's most trusted monitoring networks",
		copy: 'Protecting millions of accounts across North America',
		partners: [{ name: 'COPS Monitoring' }, { name: 'UCC' }] as Partner[]
	},
	valueProp: {
		titleLines: ['Your Clients Want More Than Cameras.', 'They Want Action.'],
		paragraphs: [
			[
				"Passive video is yesterday's solution.",
				"Today's clients expect someone to be watching \u2014 and responding."
			],
			[
				"ECHO Active Video bridges that gap, giving your clients professional, live video monitoring that doesn't just record incidents. It stops them."
			]
		],
		ctaLabel: 'Contact Us',
		ctaHref: '/#contact'
	},
	programPanel: {
		title: 'A Turnkey Active Video Program Built for Security Professionals',
		paragraphs: [
			"ECHO Active Video is a wholesale program designed exclusively for security integrators and dealers. We've already built the infrastructure, the monitoring partnerships, and the support systems.",
			'You just bring your clients \u2014 we handle the rest.'
		],
		ctaLabel: 'Inquire Now',
		ctaHref: '/#contact'
	} as FeaturePanel,
	steps: {
		title: 'Up and Running in 30 Days',
		copy: "Here's how we set ECHO and you up for success.",
		items: [
			{
				id: '1',
				title: 'Apply',
				copy: 'Sign up as an ECHO dealer. Approval is fast, onboarding is straightforward.'
			},
			{
				id: '2',
				title: 'Brand It',
				copy: "Get your co-branded materials. Your clients see your business - backed by Echo's monitoring power."
			},
			{
				id: '3',
				title: 'Sell It',
				copy: 'Offer active video monitoring to your existing and new clients at a margin that works for you. We handle the monitoring. You grow your RMR.'
			}
		] as Step[]
	},
	checklist: {
		title: 'Built So You Win',
		items: [
			{ lead: 'Wholesale pricing', rest: 'that protects your margins' },
			{ lead: '30-day onboarding', rest: "\u2014 you're selling in a month, not a year" },
			{
				lead: 'Powered by COPS & UCC',
				rest: '\u2014 the most recognized names in professional monitoring'
			},
			{
				lead: 'Co-branded dealer portal',
				rest: '\u2014 your clients, your brand, your business'
			},
			{
				lead: 'Dedicated dealer support',
				rest: "\u2014 we're in your corner, not competing with you"
			},
			{
				lead: 'Recurring monthly revenue',
				rest: '\u2014 active video commands higher RMR than traditional alarm monitoring'
			}
		] as Benefit[],
		ctaLabel: 'Inquire Now',
		ctaHref: '/#contact'
	} as FeatureChecklist,
	finalCta: {
		title: 'Ready to Add Active Video to Your Business?',
		copy: 'Spots are limited. ECHO works with a focused network of dealers to make sure every partner gets the support they need to succeed.',
		ctaLabel: 'Become an ECHO Partner',
		ctaHref: '/#contact'
	},
	footer: {
		brand: 'ECHO',
		copy: 'Powered by COPS Monitoring\nPowered by UCC',
		phone: '651.243.2364',
		contactEmail: 'hello@echoactivevideo.com'
	}
} as const;
