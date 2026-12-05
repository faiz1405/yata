'use client'

import React, { useState, useTransition } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { seedInitialYataDataAction } from './actions'
import styles from './yata-admin.module.css'

export interface DashboardSubmissionItem {
	id: number
	name: string
	subject: string
	inquiryType: string
	status: string
	createdAtLabel: string
}

export interface DashboardStats {
	storiesCount: number
	publishedStoriesCount: number
	programsCount: number
	teamMembersCount: number
	mediaCount: number
	submissionsCount: number
	newSubmissionsCount: number
	hasHomePage: boolean
	hasSiteSettings: boolean
}

export interface AdminDashboardClientProps {
	adminDisplayName: string
	todayFormatted: string
	stats: DashboardStats
	recentSubmissions: DashboardSubmissionItem[]
}

const INQUIRY_TYPE_LABELS: Record<string, string> = {
	general: 'Umum',
	collab: 'Kolaborasi',
	sponsor: 'Sponsor & Donasi',
	join: 'Relawan',
	merchandise: 'Merchandise',
}

const STATUS_LABELS: Record<string, string> = {
	baru: 'Baru Masuk',
	diproses: 'Diproses',
	selesai: 'Selesai',
}

export const AdminDashboardClient: React.FC<AdminDashboardClientProps> = ({
	adminDisplayName,
	todayFormatted,
	stats,
	recentSubmissions,
}) => {
	const router = useRouter()
	const [isPending, startTransition] = useTransition()
	const [seedMessage, setSeedMessage] = useState<string>('')

	const needsInitialSeed =
		stats.storiesCount === 0 ||
		stats.programsCount === 0 ||
		stats.teamMembersCount === 0 ||
		!stats.hasHomePage

	const readinessChecklist = [
		{
			id: 'home-page',
			title: 'Konten Halaman Beranda',
			description:
				'Banner Hero (desktop & mobile), Tentang Kami, Kartu Program Beranda, serta judul Kabar.',
			href: '/admin/globals/home-page',
			isDone: stats.hasHomePage,
		},
		{
			id: 'programs',
			title: 'Daftar Program (Upaya Kami)',
			description: `${stats.programsCount} program aktif untuk halaman Upaya Kami.`,
			href: '/admin/collections/programs',
			isDone: stats.programsCount >= 1,
		},
		{
			id: 'stories',
			title: 'Publikasi Kabar & Inspirasi',
			description: `${stats.publishedStoriesCount} artikel/podcast tayang untuk pembaca.`,
			href: '/admin/collections/stories',
			isDone: stats.publishedStoriesCount > 0,
		},
		{
			id: 'team',
			title: 'Susunan Pengurus Yayasan',
			description: `${stats.teamMembersCount} pengurus ditampilkan pada halaman Tentang Kami.`,
			href: '/admin/collections/team-members',
			isDone: stats.teamMembersCount > 0,
		},
		{
			id: 'settings',
			title: 'Informasi Kontak & Mitra JBC',
			description: 'Alamat operasional Kemang, telepon, email, serta profil mitra JBC.',
			href: '/admin/globals/site-settings',
			isDone: stats.hasSiteSettings,
		},
	]

	const completedCount = readinessChecklist.filter((item) => item.isDone).length
	const progressPercent = Math.round((completedCount / readinessChecklist.length) * 100)

	const handleSeedClick = () => {
		setSeedMessage('')
		startTransition(async () => {
			const res = await seedInitialYataDataAction()
			if (!res.ok) {
				setSeedMessage(res.error || 'Gagal menjalankan pengisian data awal.')
				return
			}
			setSeedMessage('Data awal YATA berhasil dimuat ke PostgreSQL.')
			router.refresh()
		})
	}

	const resolveStatusBadgeClass = (status: string): string => {
		if (status === 'baru') {
			return `${styles.statBadge} ${styles.statBadgeWarning}`
		}
		if (status === 'selesai') {
			return `${styles.statBadge} ${styles.statBadgeSuccess}`
		}
		return styles.statBadge
	}

	return (
		<div className={styles.dashboardContainer}>
			<section aria-labelledby='yata-dashboard-greeting' className={styles.heroBanner}>
				<div className={styles.heroMeta}>
					<span className={styles.heroDateBadge}>{todayFormatted}</span>
					<h1 id='yata-dashboard-greeting' className={styles.heroTitle}>
						Halo, {adminDisplayName}
					</h1>
					<p className={styles.heroSubtitle}>
						Selamat datang di ruang kerja YATA CMS. Pilih menu di samping atau gunakan
						pintasan di bawah untuk memperbarui konten website dengan cepat.
					</p>
				</div>

				<div className={styles.heroActions}>
					<Link href='/admin/collections/stories/create' className={styles.btnPrimary}>
						<span>+ Tulis Artikel Baru</span>
					</Link>
					<Link
						href='/admin/collections/contact-submissions'
						className={styles.btnSecondary}
					>
						<span>Kotak Masuk ({stats.newSubmissionsCount} Baru)</span>
					</Link>
				</div>
			</section>

			<section aria-label='Panduan Singkat Pengisian Konten' className={styles.workflowBar}>
				<div className={styles.workflowStep}>
					<span className={styles.workflowStepNum}>1</span>
					<div className={styles.workflowStepText}>
						<span className={styles.workflowStepTitle}>Isi Bahasa Indonesia Dulu</span>
						<span className={styles.workflowStepDesc}>
							Tulis dan simpan konten utama dalam mode <strong>Indonesia (ID)</strong>.
						</span>
					</div>
				</div>

				<div className={styles.workflowStep}>
					<span className={styles.workflowStepNum}>2</span>
					<div className={styles.workflowStepText}>
						<span className={styles.workflowStepTitle}>Tambahkan Versi Inggris (Opsional)</span>
						<span className={styles.workflowStepDesc}>
							Klik tombol bahasa di kanan atas ke <strong>English</strong>. Jika dikosongkan,
							website otomatis menampilkan versi Indonesia.
						</span>
					</div>
				</div>

				<div className={styles.workflowStep}>
					<span className={styles.workflowStepNum}>3</span>
					<div className={styles.workflowStepText}>
						<span className={styles.workflowStepTitle}>Cek Tampilan Langsung</span>
						<span className={styles.workflowStepDesc}>
							Klik tombol <strong>Lihat Website</strong> di pojok kanan atas untuk memeriksa
							hasil publikasi.
						</span>
					</div>
				</div>
			</section>

			<section aria-label='Statistik Konten YATA' className={styles.statsGrid}>
				<Link href='/admin/collections/stories' className={styles.statCard}>
					<div className={styles.statTop}>
						<span className={styles.statLabel}>Kabar &amp; Inspirasi</span>
						<span className={`${styles.statBadge} ${styles.statBadgeSuccess}`}>
							{stats.publishedStoriesCount} tayang
						</span>
					</div>
					<span className={styles.statValue}>{stats.storiesCount}</span>
					<span className={styles.statFoot}>Artikel edukasi, liputan &amp; podcast</span>
				</Link>

				<Link href='/admin/collections/programs' className={styles.statCard}>
					<div className={styles.statTop}>
						<span className={styles.statLabel}>Program Kami</span>
						<span className={styles.statBadge}>Aktif</span>
					</div>
					<span className={styles.statValue}>{stats.programsCount}</span>
					<span className={styles.statFoot}>Program pendampingan di Beranda &amp; Upaya Kami</span>
				</Link>

				<Link href='/admin/collections/team-members' className={styles.statCard}>
					<div className={styles.statTop}>
						<span className={styles.statLabel}>Pengurus &amp; Media</span>
						<span className={styles.statBadge}>{stats.mediaCount} foto</span>
					</div>
					<span className={styles.statValue}>{stats.teamMembersCount}</span>
					<span className={styles.statFoot}>Profil pengurus yayasan &amp; pustaka foto</span>
				</Link>

				<Link
					href='/admin/collections/contact-submissions'
					className={styles.statCard}
				>
					<div className={styles.statTop}>
						<span className={styles.statLabel}>Pesan Kontak</span>
						<span
							className={`${styles.statBadge} ${
								stats.newSubmissionsCount > 0 ? styles.statBadgeWarning : ''
							}`}
						>
							{stats.newSubmissionsCount} baru
						</span>
					</div>
					<span className={styles.statValue}>{stats.submissionsCount}</span>
					<span className={styles.statFoot}>Pertanyaan umum, kolaborasi &amp; relawan</span>
				</Link>
			</section>

			<div className={styles.contentGrid}>
				<section aria-labelledby='readiness-heading' className={styles.panelCard}>
					<div className={styles.panelHeader}>
						<h2 id='readiness-heading' className={styles.panelTitle}>
							Kelengkapan Modul Konten
						</h2>
						<span className={styles.statBadge}>
							{completedCount}/{readinessChecklist.length} Siap ({progressPercent}%)
						</span>
					</div>

					<div
						className={styles.progressTrack}
						role='progressbar'
						aria-valuenow={progressPercent}
						aria-valuemin={0}
						aria-valuemax={100}
						aria-label='Persentase kesiapan konten YATA CMS'
					>
						<div
							className={styles.progressFill}
							style={{ width: `${progressPercent}%` }}
						/>
					</div>

					{needsInitialSeed && (
						<div className={styles.seedRow}>
							<div className={styles.itemRowMeta}>
								<span className={styles.itemRowTitle}>
									Beberapa koleksi konten masih kosong
								</span>
								<span className={styles.itemRowSub}>
									Muat otomatis konten bawaan YATA (ID &amp; EN) agar siap langsung disunting.
								</span>
							</div>
							<button
								type='button'
								onClick={handleSeedClick}
								disabled={isPending}
								className={styles.seedButton}
							>
								{isPending ? 'Memuat Data...' : 'Muat Data Bawaan'}
							</button>
						</div>
					)}

					{seedMessage && (
						<p role='status' className={styles.statFoot}>
							{seedMessage}
						</p>
					)}

					<ul className={styles.itemList}>
						{readinessChecklist.map((item) => (
							<li key={item.id}>
								<Link href={item.href} className={styles.itemRow}>
									<div className={styles.itemRowMeta}>
										<span className={styles.itemRowTitle}>{item.title}</span>
										<span className={styles.itemRowSub}>{item.description}</span>
									</div>
									<span
										aria-hidden='true'
										className={`${styles.checkCircle} ${
											item.isDone ? styles.checkDone : styles.checkPending
										}`}
									>
										{item.isDone ? '✓' : '•'}
									</span>
								</Link>
							</li>
						))}
					</ul>
				</section>

				<section aria-labelledby='inbox-heading' className={styles.panelCard}>
					<div className={styles.panelHeader}>
						<h2 id='inbox-heading' className={styles.panelTitle}>
							Pesan Kontak Terbaru
						</h2>
						<Link
							href='/admin/collections/contact-submissions'
							className={styles.panelLink}
						>
							Buka Semua Pesan →
						</Link>
					</div>

					{recentSubmissions.length === 0 ? (
						<div className={styles.itemRow}>
							<div className={styles.itemRowMeta}>
								<span className={styles.itemRowTitle}>Belum ada pesan masuk</span>
								<span className={styles.itemRowSub}>
									Pesan dari halaman Hubungi Kami akan otomatis tercatat di sini.
								</span>
							</div>
							<Link href='/contact' target='_blank' className={styles.panelLink}>
								Lihat Form ↗
							</Link>
						</div>
					) : (
						<ul className={styles.itemList}>
							{recentSubmissions.map((item) => (
								<li key={item.id}>
									<Link
										href={`/admin/collections/contact-submissions/${item.id}`}
										className={styles.itemRow}
									>
										<div className={styles.itemRowMeta}>
											<span className={styles.itemRowTitle}>{item.subject}</span>
											<span className={styles.itemRowSub}>
												{item.name} ·{' '}
												{INQUIRY_TYPE_LABELS[item.inquiryType] || item.inquiryType} ·{' '}
												{item.createdAtLabel}
											</span>
										</div>
										<span className={resolveStatusBadgeClass(item.status)}>
											{STATUS_LABELS[item.status] || item.status}
										</span>
									</Link>
								</li>
							))}
						</ul>
					)}
				</section>
			</div>
		</div>
	)
}
