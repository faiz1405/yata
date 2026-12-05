import type { Locale } from '@/i18n/config'
import { getDictionary } from '@/i18n/get-dictionary'
import {
	ABOUT_TEAM_MEMBERS,
	DEFAULT_SITE_SETTINGS,
	HOME_PROGRAM_CARDS,
	NEWS_STORIES,
	WHAT_WE_DO_CARDS,
	type AboutTeamMember,
	type HomePageContentData,
	type HomeProgramCardItem,
	type SiteSettingsData,
	type StoryItem,
	type WhatWeDoCardItem,
} from './yata-data'

export const ABOUT_TEAM_MEMBERS_EN: AboutTeamMember[] = [
	{
		id: 'rizkiati-mulan-hamami',
		role: 'Chairperson',
		name: 'Rizkiati Mulan Hamami',
	},
	{
		id: 'siti-rahmawati',
		role: 'Vice Chairperson',
		name: 'Siti Rahmawati',
	},
	{
		id: 'andi-pratama',
		role: 'Secretary',
		name: 'Andi Pratama',
	},
	{
		id: 'dewi-anggraini',
		role: 'Treasurer',
		name: 'Dewi Anggraini',
	},
]

export const WHAT_WE_DO_CARDS_EN: WhatWeDoCardItem[] = [
	{
		slug: 'parent-family-education',
		titleLines: ['Parent &', 'Family Education'],
		tone: 'sky',
		tilt: 'left',
		row: 1,
		image: '/images/what-we-do/program-1.png',
		imageAlt: 'Father and child building a wooden miniature house together in a family room',
		badgeSrc: '/images/what-we-do/badge-plum.svg',
		description: 'Seminars, workshops, discussion groups, and practical education for parents.',
		bullets: [
			'Understanding your child’s needs',
			'Recognizing child development milestones',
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
		imageAlt: 'Two children drawing together enthusiastically in a playroom',
		badgeSrc: '/images/what-we-do/badge-sky.svg',
		description:
			'Initiatives designed to strengthen public understanding of children with special needs.',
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
		imageAlt: 'A smiling teacher carrying books inside a colorful inclusive classroom',
		badgeSrc: '/images/what-we-do/badge-plum.svg',
		description:
			'Training and mentoring programs for teachers, caregivers, schools, and professionals working with children.',
	},
	{
		slug: 'family-support-program',
		titleLines: ['Family Support', 'Program'],
		tone: 'plum',
		tilt: 'left',
		row: 2,
		image: '/images/what-we-do/program-4.png',
		imageAlt: 'Parent and child reading a book together in a shady green park',
		badgeSrc: '/images/what-we-do/badge-sky.svg',
		description:
			'Compassionate support for families navigating challenges along their child’s developmental journey.',
	},
	{
		slug: 'children-youth-programs',
		titleLines: ['Children &', 'Youth Programs'],
		tone: 'sky',
		tilt: 'right',
		row: 2,
		image: '/images/what-we-do/program-5.png',
		imageAlt: 'A child stacking colorful blocks during a social skills session',
		badgeSrc: '/images/what-we-do/badge-plum.svg',
		description:
			'Programs focused on life skills, social participation, communication, and independence tailored to each child’s needs.',
	},
]

export const HOME_PROGRAM_CARDS_EN: HomeProgramCardItem[] = [
	{
		slug: 'parent-family-education',
		titleLines: ['Parent &', 'Family Education'],
		description: 'Seminars, workshops, discussion groups, and practical education for parents.',
		image: '/images/home/program-1.png',
		imageAlt: 'Parent guiding a child through an educational game at home',
		tiltDirection: 'left',
	},
	{
		slug: 'community-awareness',
		titleLines: ['Community', 'Awareness'],
		description:
			'Initiatives designed to strengthen public understanding of children with special needs.',
		image: '/images/home/program-2.png',
		imageAlt: 'Mother and children sharing a warm conversation together in the living room',
		tiltDirection: 'right',
	},
	{
		slug: 'professional-teacher-program',
		titleLines: ['Professional &', 'Teacher Education'],
		description:
			'Training and mentoring programs for teachers, caregivers, schools, and professionals working with children.',
		image: '/images/home/program-3.png',
		imageAlt: 'Educators and professionals discussing together in an inclusive teacher workshop',
		tiltDirection: 'left',
	},
	{
		slug: 'family-support-program',
		titleLines: ['Family', 'Support Program'],
		description:
			'Compassionate support for families navigating challenges along their child’s developmental journey.',
		image: '/images/home/program-4.png',
		imageAlt: 'Parent lifting a smiling child joyfully in an open park',
		tiltDirection: 'right',
		imagePositionClass: 'object-[50%_20%]',
	},
	{
		slug: 'children-youth-programs',
		titleLines: ['Children &', 'Youth Programs'],
		description:
			'Programs focused on life skills, social participation, communication, and independence tailored to each child’s needs.',
		image: '/images/home/program-5.png',
		imageAlt: 'Two children playing with wooden blocks together in a social skills program',
		tiltDirection: 'left',
	},
]

export const DEFAULT_SITE_SETTINGS_EN: SiteSettingsData = {
	...DEFAULT_SITE_SETTINGS,
	addressCity: 'South Jakarta, DKI Jakarta 12730',
	jbcDescription:
		'Get to know Applied Behavior Analysis more closely and discover how this approach supports your child’s growth and development.',
}

export const NEWS_STORIES_EN: StoryItem[] = NEWS_STORIES.map((story) => {
	if (story.slug === 'our-first-step-working-with-sigab-in-bantul') {
		return {
			...story,
			imageAlt:
				'Yayasan Aswana Tumbuh Ananda team alongside partners and participants during the SIGAB session in Bantul',
			author: 'YATA Team',
			authorRole: 'Field Notes & Partnerships',
		}
	}

	return {
		...story,
		authorRole: story.authorRole || 'YATA Team',
	}
})

export const getFallbackHomePrograms = (locale: Locale): HomeProgramCardItem[] => {
	return locale === 'en' ? HOME_PROGRAM_CARDS_EN : HOME_PROGRAM_CARDS
}

export const getFallbackWhatWeDoCards = (locale: Locale): WhatWeDoCardItem[] => {
	return locale === 'en' ? WHAT_WE_DO_CARDS_EN : WHAT_WE_DO_CARDS
}

export const getFallbackTeamMembers = (locale: Locale): AboutTeamMember[] => {
	return locale === 'en' ? ABOUT_TEAM_MEMBERS_EN : ABOUT_TEAM_MEMBERS
}

export const getFallbackSiteSettings = (locale: Locale): SiteSettingsData => {
	return locale === 'en' ? DEFAULT_SITE_SETTINGS_EN : DEFAULT_SITE_SETTINGS
}

export const getFallbackNewsStories = (locale: Locale): StoryItem[] => {
	return locale === 'en' ? NEWS_STORIES_EN : NEWS_STORIES
}

export const getFallbackHomePageContent = (locale: Locale): HomePageContentData => {
	const dict = getDictionary(locale)

	return {
		heroHeading: dict.home.heroHeading,
		heroDescription: dict.home.heroDescription,
		heroImageDesktop: '/images/home/hero-kv.png',
		heroImageAlt: dict.home.heroImageAlt,
		aboutHeading: dict.home.aboutHeading,
		aboutParagraphs: [
			dict.home.aboutParagraph1,
			dict.home.aboutParagraph2,
			dict.home.aboutParagraph3,
		],
		aboutImageDesktop: '/images/home/about-photo.png',
		aboutImageWidth: 736,
		aboutImageHeight: 981,
		aboutImageAlt: dict.home.aboutImageAlt,
		programsHeading: dict.home.programsHeading,
		programCards: getFallbackHomePrograms(locale),
		newsHeading: dict.home.newsHeading,
	}
}
