import React, { Suspense } from 'react'
import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { DEFAULT_LOCALE, isLocale, type Locale } from '@/i18n/config'
import { getDictionary } from '@/i18n/get-dictionary'
import { ContactHeroSection } from '@/components/frontend/sections/contact-hero-section'
import { ContactFormSection } from '@/components/frontend/sections/contact-form-section'
import { JsonLd } from '@/components/frontend/ui/json-ld'
import { getSiteSettings } from '@/lib/payload-queries'
import { buildContactPageSchema, buildPageMetadata } from '@/lib/seo'

export interface ContactPageProps {
	params: Promise<{ locale: string }>
}

export const generateMetadata = async ({
	params,
}: ContactPageProps): Promise<Metadata> => {
	const { locale: rawLocale } = await params
	const locale: Locale = isLocale(rawLocale) ? rawLocale : DEFAULT_LOCALE
	const dict = getDictionary(locale)

	return buildPageMetadata({
		title: dict.metadata.contactTitle,
		description: dict.metadata.contactDescription,
		path: '/contact',
		locale,
		ogImage: '/images/contact/hero-photo.png',
		ogImageAlt: dict.metadata.contactOgAlt,
	})
}

const ContactPage: React.FC<ContactPageProps> = async ({ params }) => {
	const { locale: rawLocale } = await params
	if (!isLocale(rawLocale)) {
		notFound()
	}

	const locale: Locale = rawLocale
	const dict = getDictionary(locale)
	const siteSettings = await getSiteSettings(locale)

	return (
		<div className='bg-[#FCF7F8] text-[#131A33] overflow-x-clip'>
			<JsonLd data={buildContactPageSchema(locale)} />
			<ContactHeroSection settings={siteSettings} locale={locale} />
			<Suspense
				fallback={
					<section className='bg-[#70095D] py-24 text-center font-signika text-[18px] text-[#A0E2FA]'>
						{dict.contact.loadingFormText}
					</section>
				}
			>
				<ContactFormSection locale={locale} />
			</Suspense>
		</div>
	)
}

export default ContactPage
