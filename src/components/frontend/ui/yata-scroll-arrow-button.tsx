import React from 'react'

export interface YataScrollArrowButtonProps {
	onClick: () => void
	ariaLabel: string
	direction?: 'right' | 'left'
	className?: string
}

export const YataScrollArrowButton: React.FC<YataScrollArrowButtonProps> = ({
	onClick,
	ariaLabel,
	direction = 'right',
	className = '',
}) => {
	const isLeft = direction === 'left'

	return (
		<button
			type='button'
			onClick={onClick}
			tabIndex={0}
			aria-label={ariaLabel}
			className={`group inline-flex items-center justify-center w-[47px] h-[47px] rounded-full bg-[#A0E2FA] text-[#131A33] [@media(hover:hover)_and_(pointer:fine)]:hover:bg-[#8CD9F7] active:scale-[0.95] transition-[background-color,transform] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] motion-reduce:transform-none cursor-pointer focus:outline-hidden focus-visible:ring-2 focus-visible:ring-[#FCF7F8] focus-visible:ring-offset-2 focus-visible:ring-offset-[#131A33] ${className}`}
		>
			<svg
				aria-hidden='true'
				viewBox='0 0 24 24'
				width={22}
				height={22}
				fill='none'
				className={`block transition-transform duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] motion-reduce:transform-none ${
					isLeft
						? 'rotate-180 translate-x-[1px] [@media(hover:hover)_and_(pointer:fine)]:group-hover:-translate-x-[3px]'
						: '-translate-x-[2px] [@media(hover:hover)_and_(pointer:fine)]:group-hover:translate-x-[2px]'
				}`}
			>
				<path
					d='M5 12H19M19 12L13 6M19 12L13 18'
					stroke='currentColor'
					strokeWidth='2'
					strokeLinecap='round'
					strokeLinejoin='round'
				/>
			</svg>
		</button>
	)
}
