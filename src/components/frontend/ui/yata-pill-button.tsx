import React from 'react'
import Link from 'next/link'

export type YataPillButtonVariant = 'plum' | 'sky-navy' | 'sky-light' | 'navy' | 'sky'
export type YataPillButtonSize = 'sm' | 'md' | 'lg'

export interface YataPillButtonProps {
	href?: string
	external?: boolean
	type?: 'button' | 'submit' | 'reset'
	disabled?: boolean
	label: string
	variant?: YataPillButtonVariant
	size?: YataPillButtonSize
	fullWidthOnMobile?: boolean
	className?: string
	pillClassName?: string
	surfaceClassName?: string
	ariaLabel?: string
	onClick?: () => void
}

interface VariantStyleConfig {
	surfaceBg: string
	textColor: string
	focusRing: string
}

const VARIANT_CONFIG: Record<YataPillButtonVariant, VariantStyleConfig> = {
	plum: {
		surfaceBg:
			'bg-[#9C3B7E] [@media(hover:hover)_and_(pointer:fine)]:group-hover:bg-[#25639A] group-focus-visible:bg-[#25639A]',
		textColor: 'text-[#FCF7F8]',
		focusRing: 'focus-visible:ring-[#A0E2FA]',
	},
	'sky-navy': {
		surfaceBg:
			'bg-[#A0E2FA] [@media(hover:hover)_and_(pointer:fine)]:group-hover:bg-[#131A33] group-focus-visible:bg-[#131A33]',
		textColor:
			'text-[#131A33] [@media(hover:hover)_and_(pointer:fine)]:group-hover:text-[#FCF7F8] group-focus-visible:text-[#FCF7F8]',
		focusRing: 'focus-visible:ring-[#131A33]',
	},
	sky: {
		surfaceBg:
			'bg-[#A0E2FA] [@media(hover:hover)_and_(pointer:fine)]:group-hover:bg-[#131A33] group-focus-visible:bg-[#131A33]',
		textColor:
			'text-[#131A33] [@media(hover:hover)_and_(pointer:fine)]:group-hover:text-[#FCF7F8] group-focus-visible:text-[#FCF7F8]',
		focusRing: 'focus-visible:ring-[#131A33]',
	},
	'sky-light': {
		surfaceBg:
			'bg-[#A0E2FA] [@media(hover:hover)_and_(pointer:fine)]:group-hover:bg-[#FCF7F8] group-focus-visible:bg-[#FCF7F8]',
		textColor: 'text-[#131A33]',
		focusRing: 'focus-visible:ring-[#FCF7F8]',
	},
	navy: {
		surfaceBg:
			'bg-[#131A33] [@media(hover:hover)_and_(pointer:fine)]:group-hover:bg-[#25639A] group-focus-visible:bg-[#25639A]',
		textColor: 'text-[#FCF7F8]',
		focusRing: 'focus-visible:ring-[#131A33]',
	},
}

const FULL_WIDTH_MOBILE_PILL_CLASSES: Record<YataPillButtonSize, string> = {
	sm: 'flex-1 min-w-0 sm:flex-none sm:min-w-[182px]',
	md: 'flex-1 min-w-0 sm:flex-none sm:min-w-[303px]',
	lg: 'flex-1 min-w-0 sm:min-w-[300px] lg:min-w-0 xl:min-w-[420px]',
}

const SIZE_PILL_CLASSES: Record<YataPillButtonSize, string> = {
	sm: 'min-w-[182px]',
	md: 'min-w-[230px] sm:min-w-[303px]',
	lg: 'flex-1 min-w-[220px] sm:min-w-[300px] lg:min-w-0 xl:min-w-[420px]',
}

const SparkleIcon: React.FC = () => (
	<svg
		aria-hidden='true'
		viewBox='0 0 22 22'
		width={22}
		height={22}
		fill='none'
		className='block w-[22px] h-[22px] transition-transform duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] [@media(hover:hover)_and_(pointer:fine)]:group-hover:rotate-12 motion-reduce:transform-none'
	>
		<path
			d='M10.9284 0H11.0604C11.1745 0.0797935 11.2749 0.100052 11.3301 0.227433C11.4161 0.426213 11.4468 0.633872 11.4939 0.843854L11.6595 1.56659L11.9402 2.77105C12.0301 3.15336 12.1104 3.524 12.2357 3.90215C12.6651 5.19899 13.3678 6.35 14.291 7.35485C14.5558 7.64312 14.8595 7.89265 15.1567 8.14577C16.1462 8.94568 17.2934 9.53862 18.519 9.88197C18.8574 9.97675 19.1987 10.0458 19.5367 10.1236L20.7602 10.407L21.3293 10.5366C21.4926 10.5722 21.8172 10.611 21.9238 10.7477C22.0233 10.8751 22.0258 11.1166 21.9287 11.2452C21.8808 11.3128 21.7788 11.3612 21.699 11.3825C21.3771 11.455 21.0481 11.5317 20.7268 11.6035L19.4539 11.8969C18.6729 12.0785 17.9908 12.2442 17.249 12.5733C15.1547 13.5025 13.4681 15.181 12.5485 17.2778C12.0979 18.3052 11.8786 19.4789 11.6274 20.5751L11.4831 21.2101C11.4416 21.3965 11.4071 21.5984 11.3321 21.7749C11.2803 21.8969 11.1632 21.9311 11.0645 22H10.9264C10.8609 21.946 10.7165 21.9553 10.6531 21.8048C10.5723 21.6132 10.5393 21.3968 10.4947 21.1943L10.328 20.465L10.0435 19.2631C9.94996 18.8661 9.8581 18.4233 9.7223 18.0385C9.49443 17.3927 9.14942 16.6574 8.78582 16.0786C7.65374 14.2798 5.9305 12.9296 3.91096 12.259C3.38366 12.0866 2.88687 11.9792 2.34794 11.8562L0.478309 11.4314C0.222023 11.3726 0.135002 11.3628 0 11.148V10.8478C0.0527 10.7647 0.118154 10.6688 0.219592 10.642C2.15142 10.1305 4.15094 9.94631 5.86438 8.81928C6.5002 8.40106 7.2577 7.85693 7.75271 7.25237C7.78575 7.21203 7.83297 7.16803 7.86774 7.13039C8.71423 6.21395 9.33931 5.07326 9.74349 3.89742C9.8631 3.54912 9.93611 3.18968 10.0221 2.83289L10.4461 1.0229C10.5044 0.772448 10.5623 0.364999 10.6908 0.133519C10.7198 0.0813021 10.8657 0.0389021 10.9284 0Z'
			fill='currentColor'
		/>
	</svg>
)

export const YataPillButton: React.FC<YataPillButtonProps> = ({
	href,
	external = false,
	type = 'button',
	disabled = false,
	label,
	variant = 'sky-navy',
	size = 'md',
	fullWidthOnMobile = false,
	className = '',
	pillClassName,
	surfaceClassName = '',
	ariaLabel,
	onClick,
}) => {
	const styles = VARIANT_CONFIG[variant]
	const resolvedPillWidth =
		pillClassName ??
		(fullWidthOnMobile
			? FULL_WIDTH_MOBILE_PILL_CLASSES[size]
			: SIZE_PILL_CLASSES[size])

	const mobileWidthClass = fullWidthOnMobile ? 'w-full sm:w-auto' : ''
	const textSizeClass =
		'text-[16px] sm:text-[18px] tracking-[-0.16px] sm:tracking-[-0.18px]'

	const rootClassName = `group inline-flex items-center rounded-[25px] focus:outline-hidden focus-visible:ring-2 focus-visible:ring-offset-2 active:scale-[0.97] transition-transform duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] motion-reduce:transform-none disabled:opacity-60 disabled:cursor-not-allowed ${styles.focusRing} ${mobileWidthClass} ${className}`

	const innerContent = (
		<>
			<span
				className={`inline-flex items-center justify-center min-h-11 px-7 rounded-[25px] font-signika font-normal leading-none whitespace-nowrap transition-[background-color,color] duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] ${textSizeClass} ${styles.surfaceBg} ${styles.textColor} ${surfaceClassName} ${resolvedPillWidth}`}
			>
				{label}
			</span>
			<span
				aria-hidden='true'
				className={`relative inline-flex items-center justify-center w-11 h-11 rounded-full shrink-0 transition-[background-color,color,transform] duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] [@media(hover:hover)_and_(pointer:fine)]:group-hover:scale-105 motion-reduce:transform-none ${styles.surfaceBg} ${styles.textColor} ${surfaceClassName}`}
			>
				<SparkleIcon />
			</span>
		</>
	)

	if (!href) {
		return (
			<button
				type={type}
				disabled={disabled}
				onClick={onClick}
				tabIndex={0}
				aria-label={ariaLabel ?? label}
				className={`cursor-pointer ${rootClassName}`}
			>
				{innerContent}
			</button>
		)
	}

	if (external) {
		return (
			<a
				href={href}
				target='_blank'
				rel='noopener noreferrer'
				onClick={onClick}
				tabIndex={0}
				aria-label={ariaLabel ?? `${label} (buka di tab baru)`}
				className={rootClassName}
			>
				{innerContent}
			</a>
		)
	}

	return (
		<Link
			href={href}
			onClick={onClick}
			tabIndex={0}
			aria-label={ariaLabel ?? label}
			className={rootClassName}
		>
			{innerContent}
		</Link>
	)
}
