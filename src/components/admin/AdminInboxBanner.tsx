import React from 'react'
import styles from './yata-admin.module.css'

export const AdminInboxBanner: React.FC = () => {
	return (
		<div role='note' className={styles.inboxNoticeBanner}>
			<svg
				width={16}
				height={16}
				viewBox='0 0 24 24'
				fill='none'
				stroke='#2563eb'
				strokeWidth={2}
				strokeLinecap='round'
				strokeLinejoin='round'
				aria-hidden='true'
			>
				<rect x='3' y='11' width='18' height='11' rx='2' ry='2' />
				<path d='M7 11V7a5 5 0 0 1 10 0v4' />
			</svg>
			<span>
				Isi pesan pengirim di bawah dikunci (<strong>Read-Only</strong>) agar data asli
				masyarakat tidak terubah. Gunakan panel sebelah kanan untuk memperbarui{' '}
				<strong>Status Tindak Lanjut</strong> dan <strong>Catatan Internal</strong>.
			</span>
		</div>
	)
}

export default AdminInboxBanner
