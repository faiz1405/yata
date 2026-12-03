import React from 'react'
import styles from './yata-admin.module.css'

export interface AdminIconProps {
	className?: string
}

export const AdminIcon: React.FC<AdminIconProps> = ({ className = '' }) => {
	return (
		<div className={`${styles.iconFrame} ${className}`} aria-label='Emblem YATA'>
			<svg
				width={18}
				height={18}
				viewBox='0 0 24 24'
				fill='none'
				aria-hidden='true'
			>
				<path
					d='M12 2C12.7 7.1 14.9 9.3 22 12C14.9 14.7 12.7 16.9 12 22C11.3 16.9 9.1 14.7 2 12C9.1 9.3 11.3 7.1 12 2Z'
					fill='#A0E2FA'
				/>
			</svg>
		</div>
	)
}

export default AdminIcon
