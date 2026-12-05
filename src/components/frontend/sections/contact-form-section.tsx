'use client'

import React, { useEffect, useState, useTransition } from 'react'
import { useSearchParams } from 'next/navigation'
import { DEFAULT_LOCALE, type Locale } from '@/i18n/config'
import { getDictionary } from '@/i18n/get-dictionary'
import { submitContactInquiry } from '@/lib/contact-actions'
import { EditorialReveal } from '@/components/frontend/motion/editorial-reveal'
import { YataPillButton } from '@/components/frontend/ui/yata-pill-button'

interface ContactFormState {
	name: string
	email: string
	phone: string
	subject: string
	question: string
}

const INITIAL_FORM_STATE: ContactFormState = {
	name: '',
	email: '',
	phone: '',
	subject: '',
	question: '',
}

const INPUT_BASE_CLASS =
	'w-full h-[48px] px-5 rounded-[50px] bg-[#6E3762] border-2 border-[#A0E2FA] font-signika font-light text-[16px] leading-none text-[#FCF7F8] placeholder:text-[#FCF7F8]/85 transition-colors duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] focus:outline-hidden focus:bg-[#7A3D6D] focus:border-[#FCF7F8]'

export interface ContactFormSectionProps {
	locale?: Locale
}

export const ContactFormSection: React.FC<ContactFormSectionProps> = ({
	locale = DEFAULT_LOCALE,
}) => {
	const dict = getDictionary(locale)
	const searchParams = useSearchParams()
	const queryType = searchParams.get('type')

	const subjectPresets: Record<string, string> = dict.contact.subjectPresets

	const [formState, setFormState] = useState<ContactFormState>(() => ({
		...INITIAL_FORM_STATE,
		subject: queryType && subjectPresets[queryType] ? subjectPresets[queryType] : '',
	}))
	const [formError, setFormError] = useState<string>('')
	const [isSubmitted, setIsSubmitted] = useState<boolean>(false)
	const [isPending, startTransition] = useTransition()

	useEffect(() => {
		if (!queryType || !subjectPresets[queryType]) return
		setFormState((prev) => ({
			...prev,
			subject: prev.subject || subjectPresets[queryType],
		}))
	}, [queryType, subjectPresets])

	const handleChange = (
		event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
	) => {
		const { name, value } = event.target
		setFormState((prev) => ({
			...prev,
			[name]: value,
		}))
		if (formError) {
			setFormError('')
		}
	}

	const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
		event.preventDefault()

		if (
			!formState.name.trim() ||
			!formState.email.trim() ||
			!formState.phone.trim() ||
			!formState.subject.trim()
		) {
			setFormError(dict.contact.errors.missingRequired)
			return
		}

		if (!formState.email.includes('@') || !formState.email.includes('.')) {
			setFormError(dict.contact.errors.invalidEmail)
			return
		}

		setFormError('')

		startTransition(async () => {
			const result = await submitContactInquiry({
				...formState,
				inquiryType: queryType,
				locale,
			})

			if (!result.ok) {
				setFormError(result.error || dict.contact.errors.genericSubmitError)
				return
			}

			setIsSubmitted(true)
		})
	}

	const handleReset = () => {
		setFormState(INITIAL_FORM_STATE)
		setFormError('')
		setIsSubmitted(false)
	}

	return (
		<section
			aria-labelledby='contact-form-heading'
			className='relative overflow-hidden bg-[#70095D] text-[#FCF7F8] pt-20 pb-12 sm:py-24 lg:pt-[126px] lg:pb-[96px]'
		>
			<div
				aria-hidden='true'
				className='pointer-events-none absolute inset-0 overflow-hidden'
			>
				<div className='relative max-w-[1512px] mx-auto h-full'>
					<img
						src='/images/contact/form-ribbon-mobile.svg'
						alt=''
						width={393}
						height={852}
						className='lg:hidden absolute left-0 top-0 w-full h-auto max-w-none'
					/>
					<img
						src='/images/contact/form-ribbon.svg'
						alt=''
						width={1396}
						height={1309}
						className='hidden lg:block absolute left-[-12%] top-[-36%] w-[1560px] h-auto max-w-none rotate-[-162.81deg]'
					/>
				</div>
			</div>

			<div className='relative z-10 max-w-[746px] mx-auto w-full px-5 sm:px-8 lg:px-10'>
				<EditorialReveal>
					<h2
						id='contact-form-heading'
						className='text-center font-signika font-light text-[44px] min-[390px]:text-[50px] sm:text-[68px] lg:text-[88px] leading-[1.08] text-[#A0E2FA]'
					>
						{dict.contact.formHeading}
					</h2>
				</EditorialReveal>

				<EditorialReveal delay={0.07}>
					{isSubmitted ? (
						<div
							role='status'
							aria-live='polite'
							className='mt-9 sm:mt-12 rounded-[25px] bg-[#6E3762] border-2 border-[#A0E2FA] p-6 sm:p-10 text-center flex flex-col items-center gap-5'
						>
							<h3 className='font-signika font-medium text-[28px] sm:text-[32px] text-[#FCF7F8]'>
								{dict.contact.thankYouPrefix} {formState.name}!
							</h3>
							<p className='max-w-[520px] font-dm-sans text-[16px] sm:text-[18px] leading-[26px] text-[#FCF7F8]/90 text-pretty'>
								{dict.contact.thankYouBodyBeforeSubject}{' '}
								<strong className='font-semibold'>{formState.subject}</strong>{' '}
								{dict.contact.thankYouBodyAfterSubject}
							</p>
							<div className='pt-2'>
								<YataPillButton
									type='button'
									label={dict.contact.sendAnotherButton}
									variant='sky-light'
									size='sm'
									onClick={handleReset}
								/>
							</div>
						</div>
					) : (
						<form
							onSubmit={handleSubmit}
							noValidate
							className='mt-9 sm:mt-12 flex flex-col gap-6 sm:gap-8'
						>
							<div className='grid grid-cols-1 sm:grid-cols-2 gap-6 sm:gap-5'>
								<div>
									<label htmlFor='contact-name' className='sr-only'>
										{dict.contact.fields.nameLabel}
									</label>
									<input
										id='contact-name'
										name='name'
										type='text'
										required
										autoComplete='name'
										value={formState.name}
										onChange={handleChange}
										aria-invalid={Boolean(formError && !formState.name.trim()) || undefined}
										aria-describedby={formError ? 'contact-form-error' : undefined}
										placeholder={dict.contact.fields.namePlaceholder}
										className={INPUT_BASE_CLASS}
									/>
								</div>

								<div>
									<label htmlFor='contact-email' className='sr-only'>
										{dict.contact.fields.emailLabel}
									</label>
									<input
										id='contact-email'
										name='email'
										type='email'
										required
										autoComplete='email'
										value={formState.email}
										onChange={handleChange}
										aria-invalid={
											Boolean(
												formError &&
													(!formState.email.trim() ||
														!formState.email.includes('@') ||
														!formState.email.includes('.'))
											) || undefined
										}
										aria-describedby={formError ? 'contact-form-error' : undefined}
										placeholder={dict.contact.fields.emailPlaceholder}
										className={INPUT_BASE_CLASS}
									/>
								</div>
							</div>

							<div className='grid grid-cols-1 sm:grid-cols-2 gap-6 sm:gap-5'>
								<div>
									<label htmlFor='contact-phone' className='sr-only'>
										{dict.contact.fields.phoneLabel}
									</label>
									<input
										id='contact-phone'
										name='phone'
										type='tel'
										required
										autoComplete='tel'
										value={formState.phone}
										onChange={handleChange}
										aria-invalid={Boolean(formError && !formState.phone.trim()) || undefined}
										aria-describedby={formError ? 'contact-form-error' : undefined}
										placeholder={dict.contact.fields.phonePlaceholder}
										className={INPUT_BASE_CLASS}
									/>
								</div>

								<div>
									<label htmlFor='contact-subject' className='sr-only'>
										{dict.contact.fields.subjectLabel}
									</label>
									<input
										id='contact-subject'
										name='subject'
										type='text'
										required
										value={formState.subject}
										onChange={handleChange}
										aria-invalid={Boolean(formError && !formState.subject.trim()) || undefined}
										aria-describedby={formError ? 'contact-form-error' : undefined}
										placeholder={dict.contact.fields.subjectPlaceholder}
										className={INPUT_BASE_CLASS}
									/>
								</div>
							</div>

							<div>
								<label htmlFor='contact-question' className='sr-only'>
									{dict.contact.fields.questionLabel}
								</label>
								<textarea
									id='contact-question'
									name='question'
									rows={8}
									value={formState.question}
									onChange={handleChange}
									placeholder={dict.contact.fields.questionPlaceholder}
									className='w-full min-h-[255px] px-5 py-4 rounded-[25px] bg-[#6E3762] border-2 border-[#A0E2FA] font-signika font-light text-[16px] leading-[1.5] text-[#FCF7F8] placeholder:text-[#FCF7F8]/85 transition-colors duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] focus:outline-hidden focus:bg-[#7A3D6D] focus:border-[#FCF7F8] resize-y'
								/>
							</div>

							{formError && (
								<p
									id='contact-form-error'
									role='alert'
									className='rounded-[16px] bg-[#131A33]/75 border border-[#A0E2FA]/60 px-5 py-3 font-dm-sans text-[14px] sm:text-[15px] text-[#FCF7F8]'
								>
									{formError}
								</p>
							)}

							<div className='pt-2 sm:pt-4 flex sm:justify-end'>
								<YataPillButton
									type='submit'
									disabled={isPending}
									label={isPending ? dict.contact.submittingLabel : dict.contact.submitLabel}
									variant='sky-navy'
									size='sm'
									fullWidthOnMobile
									ariaLabel={dict.contact.submitAriaLabel}
								/>
							</div>
						</form>
					)}
				</EditorialReveal>
			</div>
		</section>
	)
}
