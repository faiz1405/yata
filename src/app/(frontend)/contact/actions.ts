'use server'

import { revalidatePath } from 'next/cache'
import { getPayload } from 'payload'
import config from '@payload-config'
import { isCmsDatabaseConfigured } from '@/lib/payload-queries'

export type ContactInquiryType = 'general' | 'collab' | 'sponsor' | 'join' | 'merchandise'

export interface ContactSubmissionInput {
	name: string
	email: string
	phone: string
	subject: string
	question: string
	inquiryType?: string | null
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
	const name = input.name.trim()
	const email = input.email.trim()
	const phone = input.phone.trim()
	const subject = input.subject.trim()
	const question = input.question.trim()

	if (!name || !email || !phone || !subject) {
		return {
			ok: false,
			mode: 'preview',
			error: 'Mohon lengkapi Nama, Email, No. HP, dan Subjek terlebih dahulu.',
		}
	}

	if (!email.includes('@') || !email.includes('.') || email.length > 254) {
		return {
			ok: false,
			mode: 'preview',
			error: 'Mohon masukkan alamat email yang valid agar tim kami dapat membalas.',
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
				status: 'baru',
			},
		})

		try {
			revalidatePath('/admin')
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
			error:
				'Terjadi kendala saat menyimpan pesan Anda. Silakan coba lagi atau hubungi tim kami via WhatsApp/email.',
		}
	}
}
