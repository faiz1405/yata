import type { Story } from '@/payload-types'

export type ProgramSlug =
	| 'parent-family-education'
	| 'community-awareness'
	| 'professional-teacher-program'
	| 'family-support-program'
	| 'children-youth-programs'

export interface AboutValueCard {
	id: string
	title: string
	tone: 'plum' | 'sky'
	artworkSrc: string
	artworkPositionClass: string
}

export interface AboutMissionItem {
	id: string
	title: string
	description: string
	dotCount: 1 | 2 | 3
}

export interface AboutTeamMember {
	id: string
	role: string
	name: string
	photo?: string
}

export interface WhatWeDoCardItem {
	slug: string
	titleLines: [string, string]
	tone: 'sky' | 'plum'
	tilt: 'left' | 'right'
	row: 1 | 2
	image: string
	imageAlt: string
	badgeSrc: string
	description: string
	bullets?: string[]
	bulletColor?: string
}

export interface HomeProgramCardItem {
	slug: string
	titleLines: [string, string]
	description: string
	image: string
	imageMobile?: string
	imageAlt: string
	tiltDirection: 'left' | 'right'
	imagePositionClass?: string
}

export interface HomePageContentData {
	heroHeading: string
	heroDescription: string
	heroImageDesktop: string
	heroImageMobile?: string
	heroImageAlt: string
	aboutHeading: string
	aboutParagraphs: string[]
	aboutImageDesktop: string
	aboutImageWidth?: number
	aboutImageHeight?: number
	aboutImageMobile?: string
	aboutImageMobileWidth?: number
	aboutImageMobileHeight?: number
	aboutImageAlt: string
	programsHeading: string
	programCards: HomeProgramCardItem[]
	newsHeading: string
}

export interface SiteSettingsData {
	organizationName: string
	legalName: string
	tagline: string
	operationalAddress: string
	addressCity: string
	primaryPhone: string
	secondaryPhone: string
	contactEmail: string
	jbcName: string
	jbcUrl: string
	jbcDescription: string
}

export type StoryCategory = 'News' | 'Stories' | 'Insights' | 'Podcast'

export type RichTextSpan =
	| { type: 'text'; value: string }
	| { type: 'bold-plum'; value: string }
	| { type: 'bold'; value: string }
	| { type: 'italic'; value: string }
	| { type: 'link'; value: string; href: string }

export type StoryBlock =
	| { type: 'paragraph'; spans: RichTextSpan[] }
	| { type: 'subheading'; text: string }
	| { type: 'bullet-list'; items: string[] }
	| { type: 'ordered-list'; items: string[] }
	| { type: 'image'; src: string; alt: string; caption: string }

export interface StoryRichSection {
	id: string
	heading: string
	blocks: StoryBlock[]
}

export interface StoryReference {
	id: string
	citationPrefix: string
	italicTitle: string
	journalBold?: string
	journalSuffix?: string
	url: string
}

export interface StoryItem {
	slug: string
	category: StoryCategory
	title: string
	excerpt: string
	date: string
	shortDate?: string
	isoDate: string
	durationOrReadTime: string
	image: string
	imageAlt: string
	author: string
	authorRole: string
	youtubeUrl?: string
	episodeNumber?: string
	guestName?: string
	keyTakeaways?: string[]
	contentParagraphs: string[]
	lexicalContent?: Story['content'] | null
	introBlocks?: StoryBlock[]
	richSections?: StoryRichSection[]
	references?: StoryReference[]
	isFeatured?: boolean
}

export const SITE_INFO = {
	name: 'YATA',
	legalName: 'Yayasan Aswana Tumbuh Ananda',
	tagline: 'Inclusive Education, Family Care & Community Roots.',
	addressLine1: 'Jl. Kemang Dalam X No. E2A',
	addressLine2: 'Jakarta Selatan, DKI Jakarta 12730',
	officeHours: 'Mon – Fri, 08:30 – 17:00 WIB',
	email: 'hello@jakartabehaviorcenter.com',
	phone: '+62-21-2271-7746',
	registrationNote: 'Registered Indonesian Non-Profit Foundation — Kemenkumham RI AHU-0018492.AH.01.04',
	jbc: {
		name: 'Jakarta Behavior Center',
		shortName: 'JBC',
		url: 'https://jakartabehaviorcenter.com',
		location: 'Kemang Dalam, Jakarta Selatan',
		headline: 'Clinical evidence meets community warmth.',
		description:
			'Our dedicated clinical partner, Jakarta Behavior Center (JBC), provides BCBA-supervised behavioral therapy and developmental consultation, while YATA extends that expertise outward into accessible family education, teacher fellowships, and inclusive neighborhoods.',
	},
	socials: [
		{ label: 'YouTube', href: 'https://youtube.com' },
		{ label: 'Instagram', href: 'https://instagram.com' },
		{ label: 'LinkedIn', href: 'https://linkedin.com' },
	],
} as const

export const ABOUT_VALUE_CARDS: AboutValueCard[] = [
	{
		id: 'compassion',
		title: 'Compassion',
		tone: 'plum',
		artworkSrc: '/images/about/value-compassion.svg',
		artworkPositionClass: 'left-[25.9%] top-[26.1%] w-[75.3%] h-[73.9%]',
	},
	{
		id: 'acceptance',
		title: 'Acceptance',
		tone: 'sky',
		artworkSrc: '/images/about/value-acceptance.svg',
		artworkPositionClass: 'right-0 top-[23.3%] w-[76.5%] h-[67.5%]',
	},
	{
		id: 'empowerment',
		title: 'Empowerment',
		tone: 'plum',
		artworkSrc: '/images/about/value-empowerment.svg',
		artworkPositionClass: 'left-[11.9%] top-[24.8%] w-[88.8%] h-[77.8%]',
	},
	{
		id: 'inclusion',
		title: 'Inclusion',
		tone: 'sky',
		artworkSrc: '/images/about/value-inclusion.svg',
		artworkPositionClass: 'left-[15%] top-[21.5%] w-[85%] h-[78.6%]',
	},
	{
		id: 'respect',
		title: 'Respect',
		tone: 'plum',
		artworkSrc: '/images/about/value-respect.svg',
		artworkPositionClass: 'left-[6%] top-[20%] w-[94%] h-[80%]',
	},
	{
		id: 'collaboration',
		title: 'Collaboration',
		tone: 'sky',
		artworkSrc: '/images/about/value-collaboration.svg',
		artworkPositionClass: 'left-0 top-[22.3%] w-full h-[73.3%]',
	},
]

export const ABOUT_MISSIONS: AboutMissionItem[] = [
	{
		id: 'awareness',
		title: 'Meningkatkan Kesadaran & Pemahaman',
		description:
			'Meningkatkan pemahaman masyarakat tentang kesejahteraan anak, keluarga, autisme, dan kebutuhan khusus.',
		dotCount: 1,
	},
	{
		id: 'family-inclusion',
		title: 'Keluarga dan Inklusivitas',
		description:
			'Memberikan edukasi dan mendukung orang tua serta caregiver dalam menciptakan lingkungan yang inklusif bagi anak.',
		dotCount: 2,
	},
	{
		id: 'collaboration-quality',
		title: 'Mendorong Kolaborasi dan Kualitas Hidup',
		description:
			'Kolaborasi antara keluarga, profesional, sekolah, dan komunitas demi kualitas hidup yang lebih baik bagi anak dan keluarga.',
		dotCount: 3,
	},
]

export const ABOUT_TEAM_MEMBERS: AboutTeamMember[] = [
	{
		id: 'rizkiati-mulan-hamami',
		role: 'Ketua Yayasan',
		name: 'Rizkiati Mulan Hamami',
	},
	{
		id: 'siti-rahmawati',
		role: 'Wakil Ketua Yayasan',
		name: 'Siti Rahmawati',
	},
	{
		id: 'andi-pratama',
		role: 'Sekretaris',
		name: 'Andi Pratama',
	},
	{
		id: 'dewi-anggraini',
		role: 'Bendahara',
		name: 'Dewi Anggraini',
	},
]

export const WHAT_WE_DO_CARDS: WhatWeDoCardItem[] = [
	{
		slug: 'parent-family-education',
		titleLines: ['Parent &', 'Family Education'],
		tone: 'sky',
		tilt: 'left',
		row: 1,
		image: '/images/what-we-do/program-1.png',
		imageAlt: 'Ayah dan anak membuat miniatur rumah kayu bersama di ruang keluarga',
		badgeSrc: '/images/what-we-do/badge-plum.svg',
		description: 'Seminar, workshop, discussion group, dan edukasi untuk orang tua.',
		bullets: [
			'Memahami kebutuhan anak',
			'Mengenali perkembangan anak',
			'Autism awareness',
			'Communication',
			'Daily living skills',
			'Parenting',
			'Family well-being',
		],
		bulletColor: '#9C3B7E',
	},
	{
		slug: 'community-awareness',
		titleLines: ['Community', 'Awareness'],
		tone: 'plum',
		tilt: 'right',
		row: 1,
		image: '/images/what-we-do/program-2.png',
		imageAlt: 'Dua anak menggambar bersama dengan penuh antusiasme di ruang bermain',
		badgeSrc: '/images/what-we-do/badge-sky.svg',
		description:
			'Kegiatan untuk meningkatkan pemahaman masyarakat mengenai anak berkebutuhan khusus.',
		bullets: [
			'Public seminars',
			'Awareness campaigns',
			'Community talks',
			'School awareness programs',
			'Social media education',
		],
		bulletColor: '#5398D3',
	},
	{
		slug: 'professional-teacher-program',
		titleLines: ['Professional &', 'Teacher Education'],
		tone: 'sky',
		tilt: 'left',
		row: 1,
		image: '/images/what-we-do/program-3.png',
		imageAlt: 'Guru tersenyum membawa buku di ruang kelas inklusif yang penuh warna',
		badgeSrc: '/images/what-we-do/badge-plum.svg',
		description:
			'Program untuk guru, caregiver, sekolah, dan profesional yang bekerja bersama anak.',
	},
	{
		slug: 'family-support-program',
		titleLines: ['Family Support', 'Program'],
		tone: 'plum',
		tilt: 'left',
		row: 2,
		image: '/images/what-we-do/program-4.png',
		imageAlt: 'Orang tua dan anak membaca buku bersama di taman hijau yang teduh',
		badgeSrc: '/images/what-we-do/badge-sky.svg',
		description:
			'Dukungan bagi keluarga yang sedang menghadapi tantangan dalam perjalanan tumbuh kembang anak.',
	},
	{
		slug: 'children-youth-programs',
		titleLines: ['Children &', 'Youth Programs'],
		tone: 'sky',
		tilt: 'right',
		row: 2,
		image: '/images/what-we-do/program-5.png',
		imageAlt: 'Anak menyusun menara balok warna-warni dalam sesi keterampilan sosial',
		badgeSrc: '/images/what-we-do/badge-plum.svg',
		description:
			'Program yang berfokus pada keterampilan, partisipasi sosial, komunikasi, dan kemandirian anak sesuai kebutuhan masing-masing.',
	},
]

export const HOME_PROGRAM_CARDS: HomeProgramCardItem[] = [
	{
		slug: 'parent-family-education',
		titleLines: ['Parent &', 'Family Education'],
		description: 'Seminar, workshop, discussion group, dan edukasi untuk orang tua.',
		image: '/images/home/program-1.png',
		imageAlt: 'Orang tua mendampingi anak belajar permainan edukatif di rumah',
		tiltDirection: 'left',
	},
	{
		slug: 'community-awareness',
		titleLines: ['Community', 'Awareness'],
		description:
			'Kegiatan untuk meningkatkan pemahaman masyarakat mengenai anak berkebutuhan khusus.',
		image: '/images/home/program-2.png',
		imageAlt: 'Ibu dan anak-anak berdiskusi hangat bersama di ruang keluarga',
		tiltDirection: 'right',
	},
	{
		slug: 'professional-teacher-program',
		titleLines: ['Professional &', 'Teacher Education'],
		description:
			'Program untuk guru, caregiver, sekolah, dan profesional yang bekerja bersama anak.',
		image: '/images/home/program-3.png',
		imageAlt: 'Pendidik dan profesional berdiskusi dalam sesi pelatihan guru inklusif',
		tiltDirection: 'left',
	},
	{
		slug: 'family-support-program',
		titleLines: ['Family', 'Support Program'],
		description:
			'Dukungan bagi keluarga yang sedang menghadapi tantangan dalam perjalanan tumbuh kembang anak.',
		image: '/images/home/program-4.png',
		imageAlt: 'Orang tua mengangkat anak dengan penuh keceriaan di taman terbuka',
		tiltDirection: 'right',
		imagePositionClass: 'object-[50%_20%]',
	},
	{
		slug: 'children-youth-programs',
		titleLines: ['Children &', 'Youth Programs'],
		description:
			'Program yang berfokus pada keterampilan, partisipasi sosial, komunikasi, dan kemandirian anak sesuai kebutuhan masing-masing.',
		image: '/images/home/program-5.png',
		imageAlt: 'Dua anak bermain balok kayu bersama dalam program keterampilan sosial',
		tiltDirection: 'left',
	},
]

export const DEFAULT_SITE_SETTINGS: SiteSettingsData = {
	organizationName: SITE_INFO.name,
	legalName: SITE_INFO.legalName,
	tagline: SITE_INFO.tagline,
	operationalAddress: SITE_INFO.addressLine1,
	addressCity: SITE_INFO.addressLine2,
	primaryPhone: '(021) 2271 7746',
	secondaryPhone: '0813 8968 5847',
	contactEmail: SITE_INFO.email,
	jbcName: SITE_INFO.jbc.name,
	jbcUrl: SITE_INFO.jbc.url,
	jbcDescription:
		'Kenali Applied Behavior Analysis lebih dekat dan temukan bagaimana pendekatan ini mendukung tumbuh kembang anak Anda.',
}

export const NEWS_STORIES: StoryItem[] = [
	{
		slug: 'our-first-step-working-with-sigab-in-bantul',
		category: 'News',
		title: 'Our First Step: Working with SIGAB in Bantul',
		excerpt:
			'One of our first steps was a collaboration in Bantul with SIGAB, introducing practical early autism identification with M-CHAT-R/F and community-based support.',
		date: 'November 13, 2026',
		shortDate: '13/11/2026',
		isoDate: '2026-11-13',
		durationOrReadTime: '6 min read',
		image: '/images/home/news-sigab-bantul.png',
		imageAlt:
			'Tim Yayasan Aswana Tumbuh Ananda bersama mitra dan peserta kegiatan SIGAB di Bantul',
		author: 'Tim YATA',
		authorRole: 'Field Notes & Kemitraan',
		contentParagraphs: [
			'One of our first steps was a collaboration in Bantul with SIGAB, an organization that focuses on disability inclusion and advocacy in Indonesia.',
			'Our collaboration began when we joined one of their events—Temu Inklusi, Desa Durajaya, Cirebon.',
		],
		introBlocks: [
			{
				type: 'paragraph',
				spans: [
					{
						type: 'text',
						value: 'One of our first steps was a collaboration in Bantul with ',
					},
					{
						type: 'link',
						value: 'SIGAB',
						href: 'https://sigab.or.id',
					},
					{
						type: 'text',
						value:
							', an organization that focuses on disability inclusion and advocacy in Indonesia. What stood out to us about SIGAB is their ',
					},
					{
						type: 'link',
						value: 'approach',
						href: 'https://sigab.or.id',
					},
					{
						type: 'text',
						value:
							'. Their work is not only for individuals with disabilities, but is carried out alongside them, with lived experience at the center of their programs.',
					},
				],
			},
			{
				type: 'paragraph',
				spans: [
					{
						type: 'text',
						value:
							'Our collaboration began when we joined one of their events—Temu Inklusi, Desa Durajaya, Cirebon. Through conversations, we saw an opportunity to contribute our experience in autism, particularly in early identification and community-based support.',
					},
				],
			},
		],
		richSections: [
			{
				id: 'what-we-worked-on',
				heading: 'What We Worked On',
				blocks: [
					{
						type: 'paragraph',
						spans: [
							{
								type: 'text',
								value:
									'Together, we introduced a practical approach to support early identification of autism in the community using the ',
							},
							{
								type: 'bold-plum',
								value:
									'M-CHAT-R/F (Modified Checklist for Autism in Toddlers, Revised with Follow-Up)',
							},
							{
								type: 'text',
								value:
									'. The M-CHAT is a screening tool, not a diagnosis. It is designed for young children (around 16–30 months) to identify those who may be at risk and benefit from further assessment.',
							},
						],
					},
					{
						type: 'paragraph',
						spans: [
							{
								type: 'text',
								value:
									'When a child is identified as “at risk,” it is not a conclusion, but a signal for follow-up. It indicates that certain developmental patterns need closer attention—some children may later be identified as autistic, while others may simply need monitoring or early support.',
							},
						],
					},
					{
						type: 'paragraph',
						spans: [{ type: 'bold', value: 'Why we chose this tool:' }],
					},
					{
						type: 'bullet-list',
						items: [
							'Practical and easy to use in everyday settings',
							'Suitable for healthcare workers, educators, community workers and even parents with guidance',
							'Useful where access to specialists may not always be immediate',
						],
					},
					{
						type: 'subheading',
						text: 'Screening is only the first step',
					},
					{
						type: 'paragraph',
						spans: [
							{
								type: 'text',
								value:
									'Families can begin by discussing results with local providers such as puskesmas staff, pediatricians or child development clinics. From there, children may be guided toward observation, further assessment, or early support, depending on what is available locally. To support this process, we worked closely with SIGAB and the Ministry of Health to curate a list of professionals in the Bantul area, making it easier for families to know where to seek follow-up support.',
							},
						],
					},
					{
						type: 'subheading',
						text: 'Why early identification matters',
					},
					{
						type: 'paragraph',
						spans: [
							{
								type: 'text',
								value:
									'Early identification allows children to access support sooner, even before a formal diagnosis. This can include everyday strategies to support communication, interaction, play and daily routines, as well as structured therapies when needed. Acting early is important. Research shows that support during the early years—when the brain is rapidly developing—can lead to better developmental outcomes.',
							},
						],
					},
					{
						type: 'image',
						src: '/images/news/sigab-workshop-materials.png',
						alt: 'Peserta workshop di Bantul mempelajari lembar M-CHAT, panduan penilaian, dan brosur edukasi bersama fasilitator YATA',
						caption:
							'We also prepared supporting materials—including the M-CHAT, scoring guides and brochures—so participants could use them beyond the workshop and share them within their communities',
					},
				],
			},
			{
				id: 'the-workshop',
				heading: 'The Workshop',
				blocks: [
					{
						type: 'paragraph',
						spans: [
							{
								type: 'text',
								value:
									'From morning to afternoon, participants remained engaged throughout the sessions! Participants were not only listening, but actively asking questions, discussing real-life situations, and thinking about how this could be applied in their own communities. We conducted a two-day workshop in Bantul:',
							},
						],
					},
					{
						type: 'paragraph',
						spans: [
							{ type: 'bold-plum', value: 'Day 1:' },
							{ type: 'text', value: ' Healthcare workers' },
						],
					},
					{
						type: 'paragraph',
						spans: [
							{ type: 'bold-plum', value: 'Day 2:' },
							{ type: 'text', value: ' Early childhood educators (PAUD teachers)' },
						],
					},
					{
						type: 'paragraph',
						spans: [
							{
								type: 'text',
								value:
									'Participants shared that they felt engaged and positive throughout the workshop. They also reported a clear understanding of the purpose of the M-CHAT and found the material both practical and relevant to their work. Many participants expressed interest in having longer sessions or follow-up workshops. There was also strong interest in expanding the training to reach more teachers and healthcare workers as well as other topics, such as ADHD and supporting children with additional needs in school settings.',
							},
						],
					},
					{
						type: 'subheading',
						text: 'Learning Through Practice',
					},
					{
						type: 'paragraph',
						spans: [
							{
								type: 'text',
								value:
									'One of the most meaningful parts of the workshop was the roleplay session. Participants worked in groups of three with various roles:',
							},
						],
					},
					{
						type: 'bullet-list',
						items: [
							'The Assessor (conducting the M-CHAT)',
							'The Parent',
							'The Observer, providing feedback',
						],
					},
					{
						type: 'paragraph',
						spans: [
							{
								type: 'text',
								value:
									'This allowed them to move beyond understanding the questions—to actually practicing how to use them. ',
							},
							{
								type: 'italic',
								value:
									'Learning is not only about receiving information, but about trying and actively exploring how it can be applied in real life.',
							},
						],
					},
					{
						type: 'paragraph',
						spans: [
							{
								type: 'text',
								value:
									'Through this process, participants were able to ask questions more naturally and confidently, check their understanding in real time, and experience what it feels like to be on the receiving end as a parent. ',
							},
							{
								type: 'italic',
								value:
									'This last point was especially important, as in practice it is not only what we ask, but how we ask it.',
							},
						],
					},
					{
						type: 'paragraph',
						spans: [
							{
								type: 'text',
								value:
									'We emphasized the importance of following clear and consistent procedures to support accurate screening, using simple and understandable language, and approaching parents with warmth and sensitivity.',
							},
						],
					},
					{
						type: 'subheading',
						text: 'Learning Through Play',
					},
					{
						type: 'paragraph',
						spans: [
							{
								type: 'text',
								value: 'The workshop was not only about screening. We also shared ',
							},
							{
								type: 'bold-plum',
								value: 'practical, evidence-informed strategies',
							},
							{
								type: 'text',
								value:
									' that can be used in everyday settings—especially through play. This included building ',
							},
							{ type: 'italic', value: 'joint attention' },
							{
								type: 'text',
								value:
									' (a shared focus between child and adult), using simple language during interaction and creating opportunities for communication within daily routines.',
							},
						],
					},
					{
						type: 'paragraph',
						spans: [
							{
								type: 'text',
								value:
									'We introduced this approach through two simple steps, designed to be easy to use in daily life, both at home and in the classroom:',
							},
						],
					},
					{
						type: 'ordered-list',
						items: ['Follow the child’s lead', 'Add language to the interaction'],
					},
				],
			},
			{
				id: 'why-this-work-matters',
				heading: 'Why This Work Matters',
				blocks: [
					{
						type: 'paragraph',
						spans: [
							{
								type: 'text',
								value:
									'At its core, this work goes beyond tools and strategies. As a team shaped by both a parent’s experience and an educator’s perspective, we understand that behind every screening and every conversation, there is a family trying to make sense of something unexpected—and a child who deserves to be understood and supported.',
							},
						],
					},
					{
						type: 'paragraph',
						spans: [
							{ type: 'italic', value: 'This is why this work matters to us' },
							{
								type: 'text',
								value:
									'. Because advocacy is not only about sharing knowledge, but about making sure the information is ',
							},
							{ type: 'bold-plum', value: 'clear, practical, and usable' },
							{
								type: 'text',
								value:
									'—so parents and practitioners know what to look for and what they can do next.',
							},
						],
					},
					{
						type: 'paragraph',
						spans: [
							{
								type: 'text',
								value:
									'We are continuing to work closely with SIGAB to monitor how this is being used, gather feedback using a standardized rubric to help identify what to prioritize and plan future activities together.',
							},
						],
					},
				],
			},
		],
		references: [
			{
				id: 'cdc-treatment',
				citationPrefix: 'Centers for Disease Control and Prevention (CDC). (n.d.).',
				italicTitle: 'Treatment and Intervention Services for Autism Spectrum Disorder.',
				url: 'https://www.cdc.gov/ncbddd/autism/treatment.html',
			},
			{
				id: 'cdc-screening',
				citationPrefix: 'Centers for Disease Control and Prevention (CDC). (n.d.).',
				italicTitle: 'Screening and Diagnosis of Autism Spectrum Disorder.',
				url: 'https://www.cdc.gov/ncbddd/autism/hcp-screening.html',
			},
			{
				id: 'dawson-2010',
				citationPrefix: 'Geraldine Dawson, G., Jones, E. J. H., Merkle, K., et al. (2010).',
				italicTitle:
					'Early behavioral intervention is associated with normalized brain activity in young children with autism.',
				journalBold: 'Journal of the American Academy of Child & Adolescent Psychiatry, 49',
				journalSuffix: '(11), 1150–1159.',
				url: 'https://doi.org/10.1016/j.jaac.2010.08.018',
			},
		],
	},
]

export const getStoryBySlug = (slug: string): StoryItem | undefined => {
	return NEWS_STORIES.find((story) => story.slug === slug)
}
