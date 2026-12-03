'use client'

import React from 'react'
import Link from 'next/link'
import styles from './yata-admin.module.css'

export interface AdminHeaderLocaleProps {
	className?: string
}

export const AdminHeaderLocale: React.FC<AdminHeaderLocaleProps> = ({
	className = '',
}) => {
	return (
		<div className={`${styles.headerActions} ${className}`}>
			<span className={styles.statusBadge}>
				<span aria-hidden='true' className={styles.statusDot} />
				<span>Bahasa Indonesia</span>
			</span>

			<Link
				href='/'
				target='_blank'
				rel='noopener noreferrer'
				tabIndex={0}
				aria-label='Pratinjau situs YATA di tab baru'
				className={styles.previewLink}
			>
				<span>Lihat Situs</span>
				<svg
					width={13}
					height={13}
					viewBox='0 0 24 24'
					fill='none'
					stroke='currentColor'
					strokeWidth={2.2}
					strokeLinecap='round'
					strokeLinejoin='round'
					aria-hidden='true'
				>
					<path d='M7 17L17 7' />
					<path d='M7 7h10v10' />
				</svg>
			</Link>
		</div>
	)
}

export default AdminHeaderLocale
