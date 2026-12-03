import React, { Suspense } from 'react'
import type { Metadata } from 'next'
import { ContactHeroSection } from '@/components/frontend/sections/contact-hero-section'
import { ContactFormSection } from '@/components/frontend/sections/contact-form-section'
import { JsonLd } from '@/components/frontend/ui/json-ld'
import { getSiteSettings } from '@/lib/payload-queries'
import { buildContactPageSchema, buildPageMetadata } from '@/lib/seo'

export const metadata: Metadata = buildPageMetadata({
	title: 'Hubungi Kami',
	description:
		'Hubungi Yayasan Aswana Tumbuh Ananda (YATA) untuk pertanyaan program, kolaborasi, dukungan, maupun informasi operasional kantor kami di Jakarta Selatan.',
	path: '/contact',
	ogImage: '/images/contact/hero-photo.png',
	ogImageAlt: 'Hubungi Yayasan Aswana Tumbuh Ananda (YATA)',
})

const ContactPage: React.FC = async () => {
	const siteSettings = await getSiteSettings()

	return (
		<div className='bg-[#FCF7F8] text-[#131A33] overflow-x-clip'>
			<JsonLd data={buildContactPageSchema()} />
			<ContactHeroSection settings={siteSettings} />
			<Suspense
				fallback={
					<section className='bg-[#70095D] py-24 text-center font-signika text-[18px] text-[#A0E2FA]'>
						Memuat formulir kontak...
					</section>
				}
			>
				<ContactFormSection />
			</Suspense>
		</div>
	)
}

export default ContactPage
