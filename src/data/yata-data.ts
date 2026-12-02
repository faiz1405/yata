export interface NavLinkItem {
	label: string
	href: string
}

export interface ImpactMetric {
	id: string
	value: string
	label: string
	context: string
}

export interface HistoryMilestone {
	year: string
	title: string
	summary: string
}

export interface ValuePillar {
	indexLabel: string
	title: string
	description: string
}

export interface OrganizationMember {
	id: string
	name: string
	role: string
	division: string
	bio: string
	initials: string
	tone: 'sage' | 'terracotta' | 'oat'
}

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
	slug: ProgramItem['slug']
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

export interface ProgramActivity {
	title: string
	detail: string
}

export interface ProgramItem {
	slug:
		| 'parent-family-education'
		| 'community-awareness'
		| 'professional-teacher-program'
		| 'family-support-program'
		| 'children-youth-programs'
	indexLabel: string
	title: string
	tagline: string
	audience: string
	scheduleFormat: string
	heroImage: string
	heroAlt: string
	shortSummary: string
	overview: string[]
	keyActivities: ProgramActivity[]
	outcomes: string[]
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
	isoDate?: string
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
	introBlocks?: StoryBlock[]
	richSections?: StoryRichSection[]
	references?: StoryReference[]
	isFeatured?: boolean
}

export type ContactPathwayId = 'collab' | 'sponsor' | 'join'

export interface ContactPathway {
	id: ContactPathwayId
	label: string
	eyebrow: string
	headline: string
	description: string
	email: string
	responseTime: string
	highlights: string[]
	subjectPlaceholder: string
	messagePlaceholder: string
}

export const SITE_INFO = {
	name: 'YATA',
	legalName: 'Yayasan Aswana Tumbuh Ananda',
	tagline: 'Inclusive Education, Family Care & Community Roots.',
	addressLine1: 'Jl. Kemang Timur Raya No. 48, Bangka',
	addressLine2: 'Mampang Prapatan, Jakarta Selatan 12730',
	officeHours: 'Mon – Fri, 08:30 – 17:00 WIB',
	email: 'hello@yatafoundation.org',
	phone: '+62 21 719 4820',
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

export const NAV_LINKS: NavLinkItem[] = [
	{ label: 'Home', href: '/' },
	{ label: 'About Us', href: '/about' },
	{ label: 'What We Do', href: '/what-we-do' },
	{ label: 'News & Stories', href: '/news-stories' },
	{ label: 'Contact Us', href: '/contact' },
]

export const IMPACT_METRICS: ImpactMetric[] = [
	{
		id: 'families',
		value: '1,400+',
		label: 'Families Supported',
		context: 'Parents and caregivers equipped through monthly workshops and peer circles.',
	},
	{
		id: 'educators',
		value: '320',
		label: 'Teachers Trained',
		context: 'Classroom educators across Greater Jakarta practicing sensory-aware instruction.',
	},
	{
		id: 'sessions',
		value: '86',
		label: 'Community Circles',
		context: 'Open neighborhood dialogues, screenings, and inclusive play mornings.',
	},
	{
		id: 'schools',
		value: '28',
		label: 'Partner Schools',
		context: 'Primary and secondary campuses building calmer learning spaces.',
	},
]

export const YATA_HISTORY: HistoryMilestone[] = [
	{
		year: '2019',
		title: 'Kitchen-Table Parent Circles',
		summary:
			'Four Jakarta mothers and developmental educators began gathering monthly in Kemang to share honest, practical guidance for raising neurodivergent children without stigma.',
	},
	{
		year: '2021',
		title: 'Formal Foundation & Clinical Bridge',
		summary:
			'Established Yayasan YATA Indonesia alongside clinical ally Jakarta Behavior Center (JBC) so behavioral insights could reach ordinary households and public classrooms.',
	},
	{
		year: '2023',
		title: 'Teacher Fellowships & Bilingual Resources',
		summary:
			'Launched structured cohorts for Indonesian classroom teachers and began publishing Bahasa Indonesia and English family guides, toolkits, and podcast conversations.',
	},
	{
		year: '2025 – Now',
		title: 'Five Integrated Community Programs',
		summary:
			'Expanded into a year-round ecosystem bridging home, school, clinic, and youth spaces across five dedicated pillars—always grounded in dignity and measurable care.',
	},
]

export const YATA_VALUES: ValuePillar[] = [
	{
		indexLabel: '01',
		title: 'Dignity Before Diagnosis',
		description:
			'Every child and family enters our space as a whole person with strengths, curiosity, and belonging—never reduced to a checklist of deficits.',
	},
	{
		indexLabel: '02',
		title: 'Evidence With Warmth',
		description:
			'We pair clinical rigor from partners like JBC with unhurried, culturally grounded Indonesian hospitality so guidance feels doable at home.',
	},
	{
		indexLabel: '03',
		title: 'The Shared Village',
		description:
			'Supporting a child means supporting their grandparents, siblings, classroom teachers, and neighborhood spaces together.',
	},
	{
		indexLabel: '04',
		title: 'Practical Open Access',
		description:
			'Knowledge should not remain behind clinic walls. We subsidize cohorts, publish open playbooks, and host free community forums.',
	},
]

export const VISION_MISSION = {
	vision:
		'An Indonesian society where neurodivergent children, young people, and their families learn, gather, and belong in calm, understanding communities.',
	missions: [
		'Equip parents and extended families with practical, compassionate everyday strategies grounded in developmental science.',
		'Partner with schools and teachers to turn inclusion policy into sensory-respectful classroom habits.',
		'Provide affordable peer support, guided navigation, and youth spaces that honor diverse communication styles.',
		'Bridge grassroots neighborhood empathy with clinical standards alongside Jakarta Behavior Center and regional practitioners.',
	],
}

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

export const ORGANIZATION_MEMBERS: OrganizationMember[] = [
	{
		id: 'ratna-kusuma',
		name: 'Ratna Kusumawardhani',
		role: 'Executive Director',
		division: 'Foundation Leadership',
		bio: 'Former inclusive school principal with 14 years shaping family-centered learning programs across Jakarta and Bandung.',
		initials: 'RK',
		tone: 'sage',
	},
	{
		id: 'dimas-prakoso',
		name: 'Dr. Dimas Prakoso',
		role: 'Head of Education & Curriculum',
		division: 'Academic & Teacher Track',
		bio: 'Developmental specialist designing practical classroom accommodation guides for Indonesian primary and preschool educators.',
		initials: 'DP',
		tone: 'terracotta',
	},
	{
		id: 'nadia-halim',
		name: 'Nadia Halim, M.Psi.',
		role: 'Family Support Lead',
		division: 'Caregiver Navigation',
		bio: 'Child and family psychologist guiding YATA listening circles, sibling workshops, and parent resilience cohorts.',
		initials: 'NH',
		tone: 'oat',
	},
	{
		id: 'bagas-santoso',
		name: 'Bagas Santoso',
		role: 'Community & Youth Director',
		division: 'Public Engagement',
		bio: 'Leads neighborhood awareness mornings, accessible arts studios, and youth mentorship across partner community hubs.',
		initials: 'BS',
		tone: 'sage',
	},
	{
		id: 'clara-wijaya',
		name: 'Clara Wijaya',
		role: 'Clinical Liaison (JBC Partner)',
		division: 'Standards & Research',
		bio: 'Coordinates evidence-based referral pathways and joint workshops between YATA facilitators and Jakarta Behavior Center.',
		initials: 'CW',
		tone: 'terracotta',
	},
	{
		id: 'farhan-alamsyah',
		name: 'Farhan Alamsyah',
		role: 'Partnerships & Operations',
		division: 'Sponsorship & Governance',
		bio: 'Oversees foundation transparency, scholarship allocations, and collaborative grants with corporate and civic allies.',
		initials: 'FA',
		tone: 'oat',
	},
]

export const PROGRAMS: ProgramItem[] = [
	{
		slug: 'parent-family-education',
		indexLabel: '01',
		title: 'Parent & Family Education',
		tagline: 'Practical workshops translating developmental science into calm home routines.',
		audience: 'Parents, grandparents & household caregivers',
		scheduleFormat: 'Bi-weekly Saturday cohorts · Hybrid Jakarta & Online',
		heroImage: '/images/program-parent-education.jpg',
		heroAlt: 'Indonesian parents gathered around a warm wooden table sharing notes during a family education workshop',
		shortSummary:
			'Structured workshops helping parents, grandparents, and caregivers build confident, compassionate communication and daily routines at home.',
		overview: [
			'Raising a neurodivergent child often arrives with conflicting advice, medical jargon, and quiet exhaustion. Our Parent & Family Education track clears away the noise through small-group, jargon-free conversations led by seasoned facilitators and clinical advisors.',
			'Rather than abstract theory, every session focuses on real household moments: morning transitions, sensory regulation during family meals, sibling inclusion, and communicating boundaries gently with extended family members.',
		],
		keyActivities: [
			{
				title: 'Foundations of Sensory & Emotional Regulation',
				detail:
					'Four-week guided series helping parents recognize sensory triggers and co-regulate calmly before overwhelm escalates.',
			},
			{
				title: 'Grandparents & Caregiver Table',
				detail:
					'Culturally sensitive Indonesian-language sessions welcoming extended family and household nannies into shared care habits.',
			},
			{
				title: 'Everyday Visual Routines Workshop',
				detail:
					'Hands-on studio session where families craft customized visual schedules and choice boards they take home the same day.',
			},
			{
				title: 'JBC Clinical Q&A Evenings',
				detail:
					'Monthly open floor with supervised practitioners from Jakarta Behavior Center answering developmental questions honestly.',
			},
		],
		outcomes: [
			'Clearer shared language across mothers, fathers, and extended household caregivers.',
			'Take-home visual communication kits tailored to each child’s pace and interests.',
			'Reduced caregiver isolation through small, ongoing peer cohorts.',
		],
	},
	{
		slug: 'community-awareness',
		indexLabel: '02',
		title: 'Community Awareness',
		tagline: 'Neighborhood dialogues, open gardens, and cultural storytelling that dissolve stigma.',
		audience: 'General public, local neighborhoods & civic spaces',
		scheduleFormat: 'Monthly open community mornings & public forums',
		heroImage: '/images/program-community-awareness.jpg',
		heroAlt: 'Indonesian neighborhood families, elders, and children sharing a calm inclusive morning in a shaded tropical garden',
		shortSummary:
			'Public gatherings, neighborhood dialogues, and bilingual publications making public spaces warmer and more welcoming for diverse minds.',
		overview: [
			'A supportive home cannot thrive if the surrounding neighborhood remains unfamiliar or judgmental. Our Community Awareness program invites local residents, cafe owners, librarians, and families into shared experiences where inclusion feels natural rather than clinical.',
			'From shaded garden picnics and sensory-friendly storytelling hours to clear Indonesian media toolkits, we normalize neurodiversity in everyday civic life.',
		],
		keyActivities: [
			{
				title: 'Courtyard Open Mornings',
				detail:
					'Unrushed weekend gatherings combining inclusive play tables, shared tea, and informal conversations between neighbors.',
			},
			{
				title: 'Sensory-Friendly Space Audits',
				detail:
					'Practical guidance for bookstores, museums, and community cafes looking to introduce quiet hours and clear wayfinding.',
			},
			{
				title: 'YATA Field Notes & Podcasts',
				detail:
					'Bilingual essays, short documentary reels, and YouTube podcast episodes spotlighting lived Indonesian family voices.',
			},
			{
				title: 'Campus & Civic Townhalls',
				detail:
					'Interactive talks demystifying autism, ADHD, and speech differences for university students and community leaders.',
			},
		],
		outcomes: [
			'Measurably warmer neighborhood literacy around invisible disabilities and sensory needs.',
			'Growing directory of sensory-considerate local venues across South Jakarta.',
			'Accessible bilingual open-access materials downloaded by families nationwide.',
		],
	},
	{
		slug: 'professional-teacher-program',
		indexLabel: '03',
		title: 'Professional & Teacher Program',
		tagline: 'Equipping classroom educators and early practitioners with inclusive teaching craft.',
		audience: 'Preschool & K–12 teachers, shadow teachers & school counselors',
		scheduleFormat: '6-week term fellowships & on-campus coaching',
		heroImage: '/images/program-teacher.jpg',
		heroAlt: 'Editorial illustration of calm architectural classroom space, study folios, and wooden learning blocks',
		shortSummary:
			'Hands-on training fellowships and school coaching helping teachers adapt classrooms, lesson pacing, and peer culture for diverse learners.',
		overview: [
			'Teachers want their classrooms to feel inclusive, yet few receive practical preparation for sensory differences, executive-function support, or collaborative Individualized Education Plans (IEPs).',
			'Through our Professional & Teacher Program, educators move beyond generic awareness seminars into real classroom practice—co-designing calmer seating layouts, multi-modal instructions, and respectful peer routines.',
		],
		keyActivities: [
			{
				title: 'Inclusive Classroom Design Studio',
				detail:
					'Auditing classroom acoustics, lighting, visual clutter, and transition cues using low-cost, realistic school materials.',
			},
			{
				title: 'Behavior-Informed Empathy Practicum',
				detail:
					'Joint workshops with Jakarta Behavior Center teaching educators how to read behavior as communication rather than defiance.',
			},
			{
				title: 'Shadow Teacher Mentorship Circle',
				detail:
					'Reflective bi-weekly peer supervision empowering learning support aides with boundaries, fading prompts, and student autonomy.',
			},
			{
				title: 'School Leadership Inclusion Charter',
				detail:
					'Advisory partnership with principals and admissions teams to build dignified intake and parent-teacher review workflows.',
			},
		],
		outcomes: [
			'Teachers leave with ready-to-use lesson adaptation templates for Indonesian curricula.',
			'Stronger trust and transparent communication between parents and classroom educators.',
			'Reduced classroom burnout and higher student engagement in partner schools.',
		],
	},
	{
		slug: 'family-support-program',
		indexLabel: '04',
		title: 'Family Support Program',
		tagline: 'Confidential listening circles, care navigation, and subsidized family assistance.',
		audience: 'Newly navigating families, single caregivers & siblings',
		scheduleFormat: 'Weekly drop-in circles & scheduled 1-on-1 navigation',
		heroImage: '/images/program-family-support.jpg',
		heroAlt: 'Editorial illustration of two sheltering warm terracotta arches and ceramic tea vessels representing family support',
		shortSummary:
			'Peer support circles, emotional respite, and guided care navigation for households facing early questions or financial barriers.',
		overview: [
			'The months following a child’s first developmental evaluation can feel disorienting. Our Family Support Program ensures no household walks that stretch alone—offering grounded emotional solidarity alongside practical pathway navigation.',
			'For families facing financial strain, YATA administers donor-backed micro-grants that subsidize initial developmental screenings, transport, and essential learning tools through trusted partner clinics.',
		],
		keyActivities: [
			{
				title: 'Guided Parent Listening Circles',
				detail:
					'Small confidential groups held over tea where caregivers speak candidly without unsolicited judgment or comparison.',
			},
			{
				title: 'Care Pathway Navigation Desk',
				detail:
					'One-on-one orientation helping families understand assessment steps, school options, and realistic therapy goals.',
			},
			{
				title: 'Sibling Belonging Mornings',
				detail:
					'Creative play and honest conversation groups designed specifically for brothers and sisters of neurodivergent children.',
			},
			{
				title: 'Care Access Scholarship Fund',
				detail:
					'Targeted financial subsidies funded by sponsors to cover developmental consultations and community workshop fees.',
			},
		],
		outcomes: [
			'Faster, clearer transition from initial parent worry to informed community or clinical support.',
			'Sustained emotional wellbeing for primary caregivers and siblings.',
			'Equitable access for underserved households regardless of income.',
		],
	},
	{
		slug: 'children-youth-programs',
		indexLabel: '05',
		title: 'Children & Youth Programs',
		tagline: 'Sensory-calm creative studios, interest clubs, and peer mentoring for ages 5–19.',
		audience: 'Neurodivergent & inclusive peer groups (Children & Teens)',
		scheduleFormat: 'Weekday afternoons & Saturday creative studios',
		heroImage: '/images/program-children-youth.jpg',
		heroAlt: 'Editorial illustration of balanced natural wooden Montessori arches, tactile blocks, and calm botanical light',
		shortSummary:
			'Low-pressure art, woodwork, gardening, and teen interest studios where young people explore strengths and build real friendships at their own pace.',
		overview: [
			'Children and teenagers deserve spaces created purely for joy, curiosity, and genuine friendship—not endless remediation. Every Children & Youth studio at YATA is intentionally designed with soft natural light, predictable visual flow, and low sensory overload.',
			'Young participants join based on shared interests—botanical sketching, gentle ceramics, storytelling, or teen board-game clubs—guided by patient mentors who honor different ways of listening, moving, and expressing ideas.',
		],
		keyActivities: [
			{
				title: 'Little Builders & Sensory Art Lab (Ages 5–9)',
				detail:
					'Tactile clay, timber block architecture, and nature collage tables encouraging calm focus and parallel-to-shared play.',
			},
			{
				title: 'Curiosity & Nature Courtyard Club (Ages 9–13)',
				detail:
					'Guided herb gardening, photography walks, and collaborative tabletop storytelling in small groups of six.',
			},
			{
				title: 'Youth Transition & Life-Craft Studio (Ages 14–19)',
				detail:
					'Practical communication, self-advocacy, digital creativity, and independent daily-living confidence workshops for teens.',
			},
			{
				title: 'Inclusive Buddy Mentorship',
				detail:
					'Trained university mentors partnering alongside youth participants to foster natural social reciprocity without forced masking.',
			},
		],
		outcomes: [
			'Authentic peer friendships anchored around shared hobbies and mutual respect.',
			'Growth in self-advocacy, creative confidence, and comfortable group participation.',
			'Safe weekend respite time for parents while children thrive nearby.',
		],
	},
]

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

export const CONTACT_PATHWAYS: ContactPathway[] = [
	{
		id: 'collab',
		label: 'Collab',
		eyebrow: '01 · Partnerships & Schools',
		headline: 'Build a workshop, campus cohort, or community dialogue together.',
		description:
			'We partner with schools, pediatric practices, bookstores, civic spaces, researchers, and media platforms to bring sensory-aware education directly to local neighborhoods.',
		email: 'collab@yatafoundation.org',
		responseTime: 'Typically replies within 2 business days',
		highlights: [
			'Co-host Parent & Family Education workshops at your school or workplace',
			'Invite YATA & JBC speakers for teacher training or campus townhalls',
			'Joint bilingual publications, documentary storytelling, or podcast features',
		],
		subjectPlaceholder: 'e.g. Teacher Workshop Proposal — SD Harapan Kemang',
		messagePlaceholder:
			'Tell us about your school, community space, or organization, preferred dates, and the audience you hope to reach.',
	},
	{
		id: 'sponsor',
		label: 'Sponsor',
		eyebrow: '02 · Grants & Family Scholarships',
		headline: 'Underwrite direct family care access and subsidized teacher fellowships.',
		description:
			'Every sponsorship fuels tangible impact: free family counseling circles, subsidized assessments with partner clinics, open-access Bahasa Indonesia toolkits, and full teacher cohorts.',
		email: 'sponsor@yatafoundation.org',
		responseTime: 'Dedicated stewardship reply within 24–48 hours',
		highlights: [
			'Sponsor a full Family Support scholarship cycle for underserved households',
			'Fund an entire school’s participation in our 6-week Teacher Fellowship',
			'CSR & philanthropic grants with transparent quarterly impact reporting',
		],
		subjectPlaceholder: 'e.g. Sponsoring Teacher Cohort or Family Access Fund',
		messagePlaceholder:
			'Share whether you are exploring individual patronage, corporate CSR, or program-specific grants so our operations lead can send our stewardship brief.',
	},
	{
		id: 'join',
		label: 'Join',
		eyebrow: '03 · Volunteers, Facilitators & Families',
		headline: 'Lend your time as a mentor, facilitator, or join our next circle.',
		description:
			'Whether you are a parent looking for your first listening table, a university student hoping to mentor in our Youth Studios, or an educator ready to volunteer, there is a place for you here.',
		email: 'join@yatafoundation.org',
		responseTime: 'Volunteer & family intakes reviewed every Tuesday',
		highlights: [
			'Apply as a weekend studio mentor in Children & Youth Programs',
			'Contribute bilingual writing, translation, or creative event documentation',
			'Register your household for upcoming Parent & Family Support cohorts',
		],
		subjectPlaceholder: 'e.g. Weekend Youth Studio Volunteer / Joining Parent Circle',
		messagePlaceholder:
			'Tell us a little about your background, availability, or which YATA program feels closest to what you are looking for.',
	},
]

export const getProgramBySlug = (slug: string): ProgramItem | undefined => {
	return PROGRAMS.find((program) => program.slug === slug)
}

export const getStoryBySlug = (slug: string): StoryItem | undefined => {
	return NEWS_STORIES.find((story) => story.slug === slug)
}
