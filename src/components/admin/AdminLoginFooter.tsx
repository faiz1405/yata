import React from 'react'
import styles from './yata-admin.module.css'

export const AdminLoginFooter: React.FC = () => {
	return (
		<div className={`yata-login-footer ${styles.loginFormFooter}`}>
			<p className={styles.loginHelpCaption}>
				Belum punya akses atau lupa akun? Hubungi admin utama YATA.
			</p>
		</div>
	)
}

export default AdminLoginFooter
