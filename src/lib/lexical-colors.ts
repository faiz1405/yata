export interface YataRichTextColorOption {
	label: string
	css: {
		color?: string
		'background-color'?: string
	}
}

export const YATA_TEXT_COLORS: Record<string, YataRichTextColorOption> = {
	'text-plum': {
		label: 'Teks Ungu YATA',
		css: { color: '#70095D' },
	},
	'text-blue': {
		label: 'Teks Biru',
		css: { color: '#25639A' },
	},
	'text-slate': {
		label: 'Teks Abu Tua',
		css: { color: '#475569' },
	},
	'text-emerald': {
		label: 'Teks Hijau',
		css: { color: '#047857' },
	},
	'text-amber': {
		label: 'Teks Oranye Hangat',
		css: { color: '#B45309' },
	},
	'bg-sky': {
		label: 'Stabilo Biru Muda',
		css: { 'background-color': '#E0F2FE', color: '#131A33' },
	},
	'bg-plum-soft': {
		label: 'Stabilo Merah Muda',
		css: { 'background-color': '#FCE7F3', color: '#70095D' },
	},
	'bg-amber-soft': {
		label: 'Stabilo Kuning',
		css: { 'background-color': '#FEF3C7', color: '#131A33' },
	},
}
