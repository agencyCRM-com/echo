export type RouteHref =
	| '/'
	| '/about'
	| '/contact'
	| '/inquire'
	| `/#${string}`
	| `/?${string}`
	| `/about#${string}`
	| `/contact#${string}`
	| `/inquire#${string}`;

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
		phone: '800.308.0095',
		contactEmail: 'sales@echoactivevideo.com'
	}
} as const;

export type TeamMember = {
	initials: string;
	name: string;
	role: string;
	bio: string;
	color: string;
};

export type Differentiator = {
	title: string;
	copy: string;
	icon: string;
};

export type Stat = {
	value: string;
	label: string;
	color: string;
};

export const aboutContent = {
	hero: {
		title: 'Built by Security Professionals,\nfor Security Professionals.',
		copy: "ECHO Active Video was created with one mission: to help security integrators grow their business without growing their overhead. We're not a tech startup company pretending to understand your world — we live in it.",
		ctaLabel: 'Inquire Now',
		ctaHref: '/#contact'
	},
	story: {
		eyebrow: 'OUR STORY',
		title: 'Why We Built ECHO',
		paragraphs: [
			"ECHO Video monitoring began as one answer to the enterprise clients with deep pockets and in-house or outsourcing teams. Independent security integrators were left out. Why? Because building the infrastructure for monitoring was beyond a clear, easy way to participate.",
			"ECHO changed that. We built a wholesale, white-label active video program that gives integrators access to the same professional-grade real-time monitoring solutions used by the biggest names in the industry — powered by COPS Monitoring and SOC.",
			"Today, ECHO's partners across North America are building active video as a core service, generating recurring monthly revenue and giving clients products they actually expect from modern security."
		]
	},
	differentiators: {
		eyebrow: 'HOW WE\'RE DIFFERENT',
		lead: 'Everything we build, every partnership we form, and every decision we make stems from one core belief:',
		leadHighlight: 'security professionals deserve better tools.',
		items: [
			{
				title: 'Partner first',
				copy: "We're a dealer-made program. Your clients are your clients. We never compete with you.",
				icon: 'handshake'
			},
			{
				title: 'Reduced friction, easy',
				copy: "No billion-dollar investments. No massive overhead. Just a program set up for dealers to deploy.",
				icon: 'bolt'
			},
			{
				title: 'Dealer growth',
				copy: "We measure our success by yours. If you're not at their best, we're not doing our job.",
				icon: 'chart'
			},
			{
				title: 'Industry-grade quality',
				copy: "Powered by COPS & UCC, our monitoring is already trusted by professionals nationwide.",
				icon: 'shield'
			},
			{
				title: 'Speed to market',
				copy: "From approval to live in 30 days. We've removed the barriers so you can move fast.",
				icon: 'rocket'
			},
			{
				title: 'Dedicated support',
				copy: "A real team in your corner. Dedicated to helping you grow with training, tools, and experts for every account you grow.",
				icon: 'support'
			}
		] as Differentiator[]
	},
	stats: {
		eyebrow: 'ECHO AT A GLANCE',
		title: 'ECHO at a Glance',
		items: [
			{ value: '500+', label: 'Dealer partners installed', color: '#0665B6' },
			{ value: '30', label: 'Days average to first sale', color: '#0a1428' },
			{ value: '2', label: 'Tier 1 monitoring partners', color: '#0665B6' },
			{ value: '24/7', label: 'Live monitoring coverage', color: '#0a1428' }
		] as Stat[]
	},
	leadership: {
		eyebrow: 'LEADERSHIP',
		copy: 'Our leadership team brings decades of experience in security, technology, and building dealer-first networks.',
		members: [
			{
				initials: 'JM',
				name: 'James Mitchell',
				role: 'Chief Executive Officer',
				bio: 'An industry-tested operator who\'s spent his career building and scaling security companies. Before founding ECHO, he led operations at a top-tier monitoring company, believes in dealer-first.',
				color: '#0665B6'
			},
			{
				initials: 'SR',
				name: 'Sarah Rodriguez',
				role: 'Head of Dealer Partnerships',
				bio: 'Has devoted decades to delivering security solutions for its frontline dealers. She helps companies integrate into the active video market, turning concepts into fully operational programs.',
				color: '#1a5c5c'
			},
			{
				initials: 'DK',
				name: 'David Kim',
				role: 'Director of Technology',
				bio: 'Oversees everything technology at ECHO. Bringing experience from enterprise-class monitoring systems, he ensures every dealer gets reliable, scalable infrastructure.',
				color: '#c44b2b'
			}
		] as TeamMember[]
	},
	cta: {
		title: 'Ready to learn more about the ECHO program?',
		copy: 'Reach out to our team and discover how ECHO can help you build a profitable active video monitoring program.',
		ctaLabel: 'Contact Us',
		ctaHref: '/#contact'
	}
} as const;

export const contactContent = {
	hero: {
		title: "Let's Talk.",
		subtitle: 'Have a question about the program? Our team is ready to help.'
	},
	info: {
		title: 'Get in touch with our team',
		copy: "Whether you're an existing ECHO partner, a security integrator exploring your options, or you just have a quick question — we're here.",
		phone: '800.308.0095',
		email: 'sales@echoactivevideo.com',
		serving: 'Security integrators across North America',
		hours: {
			title: 'Business Hours',
			items: [
				{ day: 'Monday – Friday', time: '8:00 AM – 6:00 PM CST' },
				{ day: 'Saturday', time: '9:00 AM – 1:00 PM CST' },
				{ day: 'Sunday', time: 'Closed' }
			]
		}
	},
	form: {
		title: 'Send us a message',
		subtitle: 'We typically respond within one business day.',
		topics: [
			'Becoming an ECHO dealer',
			'Pricing & plans',
			'Technical support',
			'Partnership inquiry',
			'General question'
		],
		submitLabel: 'Send Message',
		disclaimer:
			'By submitting this form, you agree to be contacted by an ECHO team member. We never share your information with third parties.'
	}
} as const;

export const inquireContent = {
	hero: {
		title: 'Become an ECHO Partner.\nStart Earning Recurring Revenue.',
		copy: 'Spots are limited. ECHO works with a focused network of dealers to make sure every partner gets the support they need to succeed.'
	},
	benefits: [
		'No infrastructure investment required',
		'Co-branded with your business name',
		'Up and running in 30 days',
		'Powered by COPS Monitoring & UCC'
	],
	partners: ['COPS Monitoring', 'UCC'],
	form: {
		title: 'Apply to become an ECHO dealer',
		subtitle: "Takes about 3 minutes. We'll reach out within 1 business day.",
		steps: [
			{ number: 1, label: 'You' },
			{ number: 2, label: 'Business' },
			{ number: 3, label: 'Goals' }
		],
		accountRanges: [
			'1–50',
			'51–200',
			'201–500',
			'501–1,000',
			'1,000+'
		],
		states: [
			'AL', 'AK', 'AZ', 'AR', 'CA', 'CO', 'CT', 'DE', 'FL', 'GA',
			'HI', 'ID', 'IL', 'IN', 'IA', 'KS', 'KY', 'LA', 'ME', 'MD',
			'MA', 'MI', 'MN', 'MS', 'MO', 'MT', 'NE', 'NV', 'NH', 'NJ',
			'NM', 'NY', 'NC', 'ND', 'OH', 'OK', 'OR', 'PA', 'RI', 'SC',
			'SD', 'TN', 'TX', 'UT', 'VT', 'VA', 'WA', 'WV', 'WI', 'WY',
			'DC',
			'AB', 'BC', 'MB', 'NB', 'NL', 'NS', 'NT', 'NU', 'ON', 'PE',
			'QC', 'SK', 'YT'
		],
		businessTypes: [
			'Security integrator',
			'Alarm dealer',
			'IT/AV provider',
			'Smart home installer'
		],
		submitLabel: 'Submit Application',
		disclaimer:
			'Submitting does not commit you to anything. An ECHO team member will walk you through the program.'
	},
	nextSteps: {
		eyebrow: 'WHAT HAPPENS NEXT',
		title: "Here's what to expect after you apply",
		items: [
			{
				step: 'STEP 1 — WITHIN 24 HRS',
				title: 'Review call',
				copy: 'An ECHO team member reaches out to answer questions and make sure the program is a good fit for your business.'
			},
			{
				step: 'STEP 2 — WEEK 1',
				title: 'Onboarding & branding',
				copy: "Get approved as an ECHO dealer and receive your co-branded materials. Your clients see your brand — backed by ECHO's infrastructure."
			},
			{
				step: 'STEP 3 — BY DAY 30',
				title: 'Selling active video',
				copy: "You're live. Start offering active video monitoring to new and existing clients at margins that grow your RMR every month."
			}
		]
	}
} as const;
