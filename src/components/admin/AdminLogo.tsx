import React from 'react'
import { AdminIcon } from './AdminIcon'
import styles from './yata-admin.module.css'

export interface AdminLogoProps {
	className?: string
}

export const AdminLogo: React.FC<AdminLogoProps> = ({ className = '' }) => {
	return (
		<div
			className={`${styles.logoWrap} ${className}`}
			aria-label='Logo YATA CMS'
		>
			<AdminIcon />
			<div className={styles.logoTextWrap}>
				<span className={styles.logoTitle}>YATA CMS</span>
				<span className={styles.logoSubtitle}>Yayasan Aswana Tumbuh Ananda</span>
			</div>
		</div>
	)
}

export default AdminLogo
