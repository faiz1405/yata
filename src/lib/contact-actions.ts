'use server'

import { revalidatePath } from 'next/cache'
import { getPayload } from 'payload'
import config from '@payload-config'
import { DEFAULT_LOCALE, isLocale, type Locale } from '@/i18n/config'
import { getDictionary } from '@/i18n/get-dictionary'
import { isCmsDatabaseConfigured } from '@/lib/payload-queries'

export type ContactInquiryType = 'general' | 'collab' | 'sponsor' | 'join' | 'merchandise'

export interface ContactSubmissionInput {
	name: string
	email: string
	phone: string
	subject: string
	question: string
	inquiryType?: string | null
	locale?: Locale | string | null
}

export interface ContactSubmissionResult {
	ok: boolean
	error?: string
	mode: 'cms' | 'preview'
}

const VALID_INQUIRY_TYPES: ContactInquiryType[] = [
	'general',
	'collab',
	'sponsor',
	'join',
	'merchandise',
]

const normalizeInquiryType = (rawType?: string | null): ContactInquiryType => {
	if (rawType && VALID_INQUIRY_TYPES.includes(rawType as ContactInquiryType)) {
		return rawType as ContactInquiryType
	}
	return 'general'
}

export const submitContactInquiry = async (
	input: ContactSubmissionInput
): Promise<ContactSubmissionResult> => {
	const locale: Locale =
		typeof input.locale === 'string' && isLocale(input.locale)
			? input.locale
			: DEFAULT_LOCALE
	const dict = getDictionary(locale)

	const name = input.name.trim()
	const email = input.email.trim()
	const phone = input.phone.trim()
	const subject = input.subject.trim()
	const question = input.question.trim()

	if (!name || !email || !phone || !subject) {
		return {
			ok: false,
			mode: 'preview',
			error: dict.contact.errors.missingRequired,
		}
	}

	if (!email.includes('@') || !email.includes('.') || email.length > 254) {
		return {
			ok: false,
			mode: 'preview',
			error: dict.contact.errors.invalidEmail,
		}
	}

	if (!isCmsDatabaseConfigured()) {
		return {
			ok: true,
			mode: 'preview',
		}
	}

	try {
		const payload = await getPayload({ config })
		await payload.create({
			collection: 'contact-submissions',
			data: {
				name: name.slice(0, 120),
				email: email.slice(0, 254),
				phone: phone.slice(0, 40),
				subject: subject.slice(0, 200),
				question: question.slice(0, 4000),
				inquiryType: normalizeInquiryType(input.inquiryType),
				locale,
				status: 'baru',
			},
		})

		try {
			revalidatePath('/admin')
			revalidatePath('/admin/collections/contact-submissions')
		} catch {
			// Safe no-op outside Next request scope
		}

		return {
			ok: true,
			mode: 'cms',
		}
	} catch (err) {
		console.error('submitContactInquiry error:', err)
		return {
			ok: false,
			mode: 'cms',
			error: dict.contact.errors.genericSubmitError,
		}
	}
}
