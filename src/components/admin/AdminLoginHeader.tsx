import React from 'react'
import styles from './yata-admin.module.css'

export const AdminLoginHeader: React.FC = () => {
	return (
		<div className={`yata-login-header ${styles.loginFormHeader}`}>
			<h1 className={styles.loginFormTitle}>Masuk ke Akun Admin</h1>
			<p className={styles.loginFormSubtitle}>
				Masukkan email dan kata sandi Anda untuk melanjutkan.
			</p>
		</div>
	)
}

export default AdminLoginHeader
