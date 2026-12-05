import type { AboutMissionItem } from '@/data/yata-data'

export interface YataDictionary {
	common: {
		skipToContent: string
		siteName: string
		legalName: string
		homeAriaLabel: string
		languageSwitcherAriaLabel: string
		switchToIndonesian: string
		switchToEnglish: string
		copyright: string
	}
	nav: {
		home: string
		about: string
		whatWeDo: string
		newsStories: string
		contact: string
		contactButton: string
		supportButton: string
		openMenuAriaLabel: string
		closeMenuAriaLabel: string
		exitMenuLabel: string
		primaryNavAriaLabel: string
		mobileDrawerAriaLabel: string
		footerNavAriaLabel: string
	}
	footer: {
		headlineLine1: string
		headlineLine2: string
	}
	home: {
		heroHeading: string
		heroDescription: string
		heroImageAlt: string
		aboutBadge: string
		aboutHeading: string
		aboutImageAlt: string
		aboutParagraph1: string
		aboutParagraph2: string
		aboutParagraph3: string
		aboutCta: string
		programsHeading: string
		programsCta: string
		programCardAriaSuffix: string
		newsBadge: string
		newsHeading: string
		newsCta: string
	}
	about: {
		heroHeading: string
		heroDescription: string
		heroImageAlt: string
		historyHeading: string
		historyParagraph1: string
		historyParagraph2: string
		historyImageAlts: [string, string, string]
		valuesHeading: string
		valuesScrollLabel: string
		valuesScrollAriaLabel: string
		valuesListAriaLabel: string
		missionHeading: string
		missionImageAlt: string
		missions: AboutMissionItem[]
		teamHeading: string
		teamDescription: string
		teamListAriaLabel: string
		teamPhotoFallbackPrefix: string
		jbcHeadingPrefix: string
		jbcCta: string
		jbcCtaAriaTemplate: string
		jbcImageAlt: string
	}
	whatWeDo: {
		heroHeading: string
		heroDescription: string
		heroImageAlt: string
		programsHeading: string
		programCardAriaSuffix: string
		programCloseAriaPrefix: string
		merchandiseHeading: string
		merchandiseCta: string
		merchandiseCtaAriaLabel: string
	}
	news: {
		heroHeadingLine1: string
		heroHeadingLine2: string
		heroDescription: string
		heroImageAlt: string
		browserSrHeading: string
		filterAriaLabel: string
		tabs: {
			all: string
			articles: string
			events: string
		}
		emptyState: string
		paginationAriaLabel: string
		pageAriaPrefix: string
		categoryArticle: string
		categoryEvent: string
		writtenByPrefix: string
		watchOnYoutube: string
		watchOnYoutubeAriaLabel: string
		backLabel: string
		backAriaLabel: string
		backAsideAriaLabel: string
		referencesHeading: string
		keyTakeawaysHeading: string
		notFoundTitle: string
		fallbackAuthorRole: string
	}
	contact: {
		heroHeading: string
		heroImageAlt: string
		officeLabel: string
		phoneLabel: string
		emailLabel: string
		formHeading: string
		loadingFormText: string
		subjectPresets: {
			sponsor: string
			collab: string
			join: string
			merchandise: string
		}
		fields: {
			nameLabel: string
			namePlaceholder: string
			emailLabel: string
			emailPlaceholder: string
			phoneLabel: string
			phonePlaceholder: string
			subjectLabel: string
			subjectPlaceholder: string
			questionLabel: string
			questionPlaceholder: string
		}
		submitLabel: string
		submittingLabel: string
		submitAriaLabel: string
		thankYouPrefix: string
		thankYouBodyBeforeSubject: string
		thankYouBodyAfterSubject: string
		sendAnotherButton: string
		errors: {
			missingRequired: string
			invalidEmail: string
			genericSubmitError: string
		}
	}
	metadata: {
		defaultTitle: string
		titleTemplate: string
		defaultDescription: string
		defaultOgAlt: string
		homeTitle: string
		homeDescription: string
		homeOgAlt: string
		aboutTitle: string
		aboutDescription: string
		aboutOgAlt: string
		whatWeDoTitle: string
		whatWeDoDescription: string
		whatWeDoOgAlt: string
		newsTitle: string
		newsDescription: string
		newsOgAlt: string
		contactTitle: string
		contactDescription: string
		contactOgAlt: string
	}
	breadcrumbs: {
		home: string
		about: string
		whatWeDo: string
		newsStories: string
		contact: string
	}
}
