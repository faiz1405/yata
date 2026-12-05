import React from 'react'

export interface SlideUpButtonLabelProps {
	label: string
	className?: string
}

/**
 * Dual-layer button label that slides the resting text upward while bringing
 * the matching copy up from below on pointer hover.
 */
export const SlideUpButtonLabel: React.FC<SlideUpButtonLabelProps> = ({
	label,
	className = '',
}) => {
	return (
		<span
			className={`relative inline-grid items-center justify-items-center overflow-hidden py-0.5 leading-[1.2] ${className}`}
		>
			<span className='col-start-1 row-start-1 block [transform:translate3d(0,0,0)] transition-transform duration-[280ms] ease-[cubic-bezier(0.77,0,0.175,1)] [@media(hover:hover)_and_(pointer:fine)]:group-hover:[transform:translate3d(0,-125%,0)] motion-reduce:transition-none motion-reduce:group-hover:[transform:translate3d(0,0,0)]'>
				{label}
			</span>
			<span
				aria-hidden='true'
				className='col-start-1 row-start-1 pointer-events-none select-none block [transform:translate3d(0,125%,0)] transition-transform duration-[280ms] ease-[cubic-bezier(0.77,0,0.175,1)] [@media(hover:hover)_and_(pointer:fine)]:group-hover:[transform:translate3d(0,0,0)] motion-reduce:hidden'
			>
				{label}
			</span>
		</span>
	)
}
