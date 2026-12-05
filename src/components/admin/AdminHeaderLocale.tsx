'use client'

import React from 'react'
import Link from 'next/link'
import { useConfig, useLocale } from '@payloadcms/ui'
import { formatAdminURL } from 'payload/shared'
import styles from './yata-admin.module.css'

export interface AdminHeaderLocaleProps {
	className?: string
}

export const AdminHeaderLocale: React.FC<AdminHeaderLocaleProps> = ({
	className = '',
}) => {
	const { config } = useConfig()
	const locale = useLocale()
	const activeCode = locale?.code === 'en' ? 'en' : 'id'
	const previewHref = activeCode === 'en' ? '/en' : '/'

	const logoutHref = formatAdminURL({
		adminRoute: config.routes.admin,
		path: config.admin.routes.logout,
	})

	return (
		<div className={`${styles.headerActions} ${className}`}>
			<Link
				href={previewHref}
				target='_blank'
				rel='noopener noreferrer'
				tabIndex={0}
				aria-label='Pratinjau situs YATA di tab baru'
				className={styles.previewLink}
			>
				<span>Lihat Website ({activeCode.toUpperCase()})</span>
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

			<Link
				href={logoutHref}
				prefetch={false}
				tabIndex={0}
				aria-label='Keluar dari YATA CMS'
				className={styles.logoutLink}
			>
				<span>Keluar</span>
				<svg
					width={14}
					height={14}
					viewBox='0 0 24 24'
					fill='none'
					stroke='currentColor'
					strokeWidth={2.1}
					strokeLinecap='round'
					strokeLinejoin='round'
					aria-hidden='true'
				>
					<path d='M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4' />
					<polyline points='16 17 21 12 16 7' />
					<line x1='21' y1='12' x2='9' y2='12' />
				</svg>
			</Link>
		</div>
	)
}

export default AdminHeaderLocale
