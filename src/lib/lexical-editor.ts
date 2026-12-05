import {
	EXPERIMENTAL_TableFeature,
	FixedToolbarFeature,
	HeadingFeature,
	TextStateFeature,
	lexicalEditor,
} from '@payloadcms/richtext-lexical'
import { YATA_TEXT_COLORS } from './lexical-colors'

/**
 * Shared YATA Rich Text editor configured with a permanent CKEditor-like top toolbar,
 * semantic H2–H4 headings, text color/highlight, tables, and media uploads.
 */
export const createYataLexicalEditor = () =>
	lexicalEditor({
		admin: {
			hideGutter: true,
			placeholder:
				'Tulis isi artikel di sini... Gunakan toolbar di atas untuk Heading, Bold, List, Tabel, atau Sisip Gambar.',
		},
		features: ({ defaultFeatures }) => [
			...defaultFeatures,
			HeadingFeature({
				enabledHeadingSizes: ['h2', 'h3', 'h4'],
			}),
			TextStateFeature({
				state: {
					color: YATA_TEXT_COLORS,
				},
			}),
			EXPERIMENTAL_TableFeature(),
			FixedToolbarFeature(),
		],
	})
