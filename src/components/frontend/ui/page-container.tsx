import React from 'react'

export const PAGE_CONTAINER_CLASS =
	'max-w-[1512px] mx-auto w-full px-5 sm:px-8 lg:px-10'

export interface PageContainerProps {
	children: React.ReactNode
	className?: string
}

/**
 * Shared frontend layout container aligning content to 20px mobile,
 * 32px tablet, and 40px desktop horizontal margins inside a 1512px frame.
 */
export const PageContainer: React.FC<PageContainerProps> = ({
	children,
	className,
}) => {
	return (
		<div
			data-page-container=''
			className={
				className ? `${PAGE_CONTAINER_CLASS} ${className}` : PAGE_CONTAINER_CLASS
			}
		>
			{children}
		</div>
	)
}
