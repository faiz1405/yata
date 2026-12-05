'use client'

import React from 'react'
import { useLocale } from '@payloadcms/ui'
import styles from './yata-admin.module.css'

export const AdminLocaleBanner: React.FC = () => {
	const locale = useLocale()
	const isEnglish = locale?.code === 'en'

	return (
		<div
			role='status'
			className={`${styles.localeBanner} yata-locale-banner ${
				isEnglish ? styles.localeBannerActiveEn : ''
			}`}
		>
			<div className={styles.localeBannerLeft}>
				<span
					className={`${styles.localePill} ${
						isEnglish ? styles.localePillEn : ''
					}`}
				>
					{isEnglish ? 'ENGLISH (EN)' : 'INDONESIA (ID)'}
				</span>

				<div className={styles.localeBannerText}>
					<span className={styles.localeBannerTitle}>
						{isEnglish
							? 'Anda sedang mengedit versi Bahasa Inggris (/en)'
							: 'Anda sedang mengedit versi Bahasa Indonesia (Utama)'}
					</span>
					<span className={`${styles.localeBannerSub} yata-locale-banner__sub`}>
						{isEnglish
							? 'Teks yang diubah di sini khusus untuk pengunjung berbahasa Inggris. Foto, urutan, dan slug URL otomatis memakai pengaturan yang sama.'
							: 'Isi dan simpan versi Indonesia terlebih dahulu. Untuk mengisi terjemahan Inggris, ubah pemilih bahasa di pojok kanan atas.'}
					</span>
				</div>
			</div>
		</div>
	)
}

export default AdminLocaleBanner
