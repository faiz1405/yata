import { ABOUT_MISSIONS } from '@/data/yata-data'
import type { YataDictionary } from '../types'

export const ID_DICTIONARY: YataDictionary = {
	common: {
		skipToContent: 'Langsung ke konten utama',
		siteName: 'Yayasan Aswana Tumbuh Ananda (YATA)',
		legalName: 'Yayasan Aswana Tumbuh Ananda',
		homeAriaLabel: 'Beranda Yayasan Aswana Tumbuh Ananda',
		languageSwitcherAriaLabel: 'Pilih bahasa',
		switchToIndonesian: 'Ubah bahasa ke Bahasa Indonesia',
		switchToEnglish: 'Ubah bahasa ke Bahasa Inggris',
		copyright: 'Copyright 2026',
	},
	nav: {
		home: 'Beranda',
		about: 'Tentang Kami',
		whatWeDo: 'Upaya Kami',
		newsStories: 'Kabar & Inspirasi',
		contact: 'Kontak',
		contactButton: 'Hubungi Kami',
		supportButton: 'Dukung Kami',
		openMenuAriaLabel: 'Buka menu navigasi',
		closeMenuAriaLabel: 'Tutup menu navigasi',
		exitMenuLabel: 'Keluar dari menu navigasi',
		primaryNavAriaLabel: 'Navigasi utama',
		mobileDrawerAriaLabel: 'Menu navigasi seluler',
		footerNavAriaLabel: 'Navigasi footer',
	},
	footer: {
		headlineLine1: 'Mari Peduli,',
		headlineLine2: 'Mari Mendukung',
	},
	home: {
		heroHeading: 'Ruang untuk Semua',
		heroDescription:
			'Setiap anak berhak tumbuh, berkembang, diterima, dan memiliki kesempatan untuk menjalani kehidupan yang bermakna.',
		heroImageAlt:
			'Anak tersenyum gembira meluncur keluar dari terowongan bermain bersama pendamping dengan aksen pita visual YATA',
		aboutBadge: 'Tentang Kami',
		aboutHeading:
			'Yayasan Aswana Tumbuh Ananda hadir untuk mendukung kesejahteraan anak dan keluarga, khususnya keluarga yang memiliki anak berkebutuhan khusus.',
		aboutImageAlt:
			'Pendamping bersama anak sedang bermain dan belajar di ruang aktivitas Yayasan Aswana Tumbuh Ananda',
		aboutParagraph1:
			'Melalui berbagi pengetahuan dan membangun kesadaran, kami mendorong terciptanya lingkungan yang lebih inklusif serta memperluas kesempatan dan dukungan bagi anak dan keluarga. Kesejahteraan anak dan keluarga menjadi prioritas kami, karena bagaimana kita mendukung mereka hari ini turut membentuk dunia yang akan kita jalani bersama di masa depan.',
		aboutParagraph2:
			'Kami memastikan pengalaman dan perspektif anak, keluarga, serta komunitas menjadi landasan utama dalam setiap upaya kami. Untuk memperkuat pendekatan ini, kami memadukan perspektif tersebut dengan keahlian, penelitian, dan praktik terbaik.',
		aboutParagraph3:
			'Berawal dari langkah-langkah kecil, kami percaya bahwa setiap upaya hari ini turut membentuk masa depan yang lebih bermakna bagi semua.',
		aboutCta: 'Baca Selengkapnya',
		programsHeading: 'Program Kami',
		programsCta: 'Pelajari Lebih Lanjut',
		programCardAriaSuffix: 'lihat rincian program',
		newsBadge: 'Kabar & Inspirasi',
		newsHeading: 'Cerita, Berita & Inspirasi',
		newsCta: 'Jelajahi Lebih Lanjut',
	},
	about: {
		heroHeading: 'Tentang Kami',
		heroDescription:
			'Kami meyakini setiap anak berhak berkembang dan diterima apa adanya, dengan dukungan keluarga yang sejahtera dan siap mendampingi.',
		heroImageAlt:
			'Anak meniup gelembung sabun bersama keluarga di dekat jendela dengan penuh keceriaan',
		historyHeading: 'Sejarah Kami',
		historyParagraph1:
			'YATA merupakan yayasan yang berfokus pada pendampingan keluarga dengan anak berkebutuhan khusus melalui penyediaan informasi, edukasi, dan panduan yang mudah dipahami untuk mendukung tumbuh kembang anak.',
		historyParagraph2:
			'Berangkat dari pemahaman akan tantangan yang dihadapi keluarga, YATA hadir sebagai ruang untuk berbagi wawasan, serta membangun koneksi guna memberdayakan keluarga dalam memberikan dukungan terbaik bagi anak.',
		historyImageAlts: [
			'Pendamping bersama anak membuka buku aktivitas belajar di meja',
			'Pendidik mendampingi anak menggambar dan berkomunikasi dengan hangat',
			'Aktivitas motorik halus anak menyusun balok warna-warni bersama pendamping',
		],
		valuesHeading: 'Nilai Kami',
		valuesScrollLabel: 'Gulir untuk Selengkapnya',
		valuesScrollAriaLabel: 'Gulir kartu Nilai Kami ke kanan',
		valuesListAriaLabel: 'Daftar nilai inti Yayasan Aswana Tumbuh Ananda',
		missionHeading: 'Misi dari Yayasan',
		missionImageAlt:
			'Anak tersenyum riang bermain pita warna-warni di bawah langit biru bersama pita biru YATA',
		missions: ABOUT_MISSIONS,
		teamHeading: 'Anggota Organisasi',
		teamDescription:
			'YATA memahami tantangan yang dihadapi orang tua dan pengasuh anak berkebutuhan khusus. Melalui informasi dan edukasi, YATA terus menghadirkan dukungan untuk membantu keluarga mendampingi tumbuh kembang anak.',
		teamListAriaLabel: 'Daftar pengurus Yayasan Aswana Tumbuh Ananda',
		teamPhotoFallbackPrefix: 'Foto profil',
		jbcHeadingPrefix: 'Kemitraan',
		jbcCta: 'Kunjungi Kami',
		jbcCtaAriaTemplate: 'Kunjungi situs {name} (buka di tab baru)',
		jbcImageAlt:
			'Ibu dan anak belajar bersama menggunakan tablet dalam pendampingan Jakarta Behavior Center',
	},
	whatWeDo: {
		heroHeading: 'Upaya Kami',
		heroDescription:
			'Berkomitmen untuk mengedukasi, memberdayakan, dan mendampingi keluarga serta membangun masyarakat yang lebih memahami dan inklusif.',
		heroImageAlt: 'Tiga anak bermain bersama dengan ekspresi ceria di ruang aktivitas',
		programsHeading: 'Program Kami',
		programCardAriaSuffix: 'lihat rincian program',
		programCloseAriaPrefix: 'Tutup rincian',
		merchandiseHeading: 'Merchandise',
		merchandiseCta: 'Hubungi Kami',
		merchandiseCtaAriaLabel: 'Hubungi Kami untuk pemesanan Merchandise YATA',
	},
	news: {
		heroHeadingLine1: 'Kabar ',
		heroHeadingLine2: '& Inspirasi',
		heroDescription:
			'Kami meyakini setiap anak berhak berkembang dan diterima apa adanya, dengan dukungan keluarga yang sejahtera dan siap mendampingi.',
		heroImageAlt: 'Anak tersenyum bermain plastisin bersama pendamping di meja kayu',
		browserSrHeading: 'Daftar Kabar, Artikel, dan Acara YATA',
		filterAriaLabel: 'Filter kategori Kabar & Inspirasi',
		tabs: {
			all: 'Semua',
			articles: 'Artikel',
			events: 'Acara',
		},
		emptyState: 'Belum ada publikasi pada kategori ini.',
		paginationAriaLabel: 'Navigasi halaman Kabar & Inspirasi',
		pageAriaPrefix: 'Halaman',
		categoryArticle: 'Artikel',
		categoryEvent: 'Acara',
		writtenByPrefix: 'Ditulis Oleh',
		watchOnYoutube: 'Tonton di YouTube',
		watchOnYoutubeAriaLabel: 'Tonton episode lengkap di YouTube (buka di tab baru)',
		backLabel: 'Balik',
		backAriaLabel: 'Kembali ke daftar Kabar & Inspirasi',
		backAsideAriaLabel: 'Navigasi kembali',
		referencesHeading: 'Referensi',
		keyTakeawaysHeading: 'Poin Penting',
		notFoundTitle: 'Artikel Tidak Ditemukan',
		fallbackAuthorRole: 'Tim YATA',
	},
	contact: {
		heroHeading: 'Kontak',
		heroImageAlt: 'Tangan anak menyusun balok bentuk kayu warna-warni di atas meja belajar',
		officeLabel: 'Kantor Operasional',
		phoneLabel: 'Telepon',
		emailLabel: 'Email',
		formHeading: 'Formulir Kontak',
		loadingFormText: 'Memuat formulir kontak...',
		subjectPresets: {
			sponsor: 'Dukungan & Sponsor',
			collab: 'Kolaborasi & Kemitraan',
			join: 'Bergabung & Relawan',
			merchandise: 'Pemesanan Merchandise',
		},
		fields: {
			nameLabel: 'Nama (wajib diisi)',
			namePlaceholder: 'Nama*',
			emailLabel: 'Email (wajib diisi)',
			emailPlaceholder: 'Email*',
			phoneLabel: 'No. HP (wajib diisi)',
			phonePlaceholder: 'No. HP*',
			subjectLabel: 'Subjek (wajib diisi)',
			subjectPlaceholder: 'Subjek*',
			questionLabel: 'Pertanyaan',
			questionPlaceholder: 'Pertanyaan',
		},
		submitLabel: 'Kirim',
		submittingLabel: 'Mengirim...',
		submitAriaLabel: 'Kirim formulir kontak',
		thankYouPrefix: 'Terima kasih,',
		thankYouBodyBeforeSubject: 'Pesan Anda mengenai',
		thankYouBodyAfterSubject:
			'telah kami terima. Tim Yayasan Aswana Tumbuh Ananda akan segera menghubungi Anda melalui email atau nomor HP yang tertera.',
		sendAnotherButton: 'Kirim Pesan Lain',
		errors: {
			missingRequired: 'Mohon lengkapi Nama, Email, No. HP, dan Subjek terlebih dahulu.',
			invalidEmail: 'Mohon masukkan alamat email yang valid agar tim kami dapat membalas.',
			genericSubmitError: 'Terjadi kendala saat mengirim pesan. Silakan coba kembali.',
		},
	},
	metadata: {
		defaultTitle: 'YATA — Yayasan Aswana Tumbuh Ananda',
		titleTemplate: '%s | YATA',
		defaultDescription:
			'Yayasan Aswana Tumbuh Ananda (YATA) mendukung kesejahteraan anak, edukasi keluarga, pendampingan guru, dan lingkungan inklusif bersama Jakarta Behavior Center.',
		defaultOgAlt: 'Yayasan Aswana Tumbuh Ananda — Ruang untuk Semua',
		homeTitle: 'Yayasan Aswana Tumbuh Ananda (YATA) — Ruang untuk Semua',
		homeDescription:
			'Yayasan Aswana Tumbuh Ananda hadir untuk mendukung kesejahteraan anak dan keluarga, khususnya keluarga yang memiliki anak berkebutuhan khusus.',
		homeOgAlt: 'Anak bermain ceria di ruang inklusif Yayasan Aswana Tumbuh Ananda',
		aboutTitle: 'Tentang Kami',
		aboutDescription:
			'Kenali Yayasan Aswana Tumbuh Ananda (YATA): sejarah kami, nilai inti, misi yayasan, anggota organisasi, serta kemitraan bersama Jakarta Behavior Center.',
		aboutOgAlt: 'Tentang Yayasan Aswana Tumbuh Ananda (YATA)',
		whatWeDoTitle: 'Upaya Kami',
		whatWeDoDescription:
			'Jelajahi lima program utama Yayasan Aswana Tumbuh Ananda (YATA): Parent & Family Education, Community Awareness, Professional & Teacher Education, Family Support Program, dan Children & Youth Programs.',
		whatWeDoOgAlt: 'Program dan Upaya Yayasan Aswana Tumbuh Ananda (YATA)',
		newsTitle: 'Kabar & Inspirasi',
		newsDescription:
			'Cerita lapangan, artikel edukasi keluarga, kolaborasi inklusi, dan inspirasi terbaru dari Yayasan Aswana Tumbuh Ananda (YATA).',
		newsOgAlt: 'Kabar & Inspirasi Yayasan Aswana Tumbuh Ananda (YATA)',
		contactTitle: 'Hubungi Kami',
		contactDescription:
			'Hubungi Yayasan Aswana Tumbuh Ananda (YATA) untuk pertanyaan program, kolaborasi, dukungan, maupun informasi operasional kantor kami di Jakarta Selatan.',
		contactOgAlt: 'Hubungi Yayasan Aswana Tumbuh Ananda (YATA)',
	},
	breadcrumbs: {
		home: 'Beranda',
		about: 'Tentang Kami',
		whatWeDo: 'Upaya Kami',
		newsStories: 'Kabar & Inspirasi',
		contact: 'Kontak',
	},
}
