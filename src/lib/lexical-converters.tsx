import React from 'react'
import type { JSXConvertersFunction } from '@payloadcms/richtext-lexical/react'
import type { SerializedTextNode } from '@payloadcms/richtext-lexical/lexical'
import { YATA_TEXT_COLORS } from './lexical-colors'

type SerializedTextNodeWithState = SerializedTextNode & {
	$?: {
		color?: string
	}
}

export const yataLexicalConverters: JSXConvertersFunction = ({ defaultConverters }) => ({
	...defaultConverters,
	text: (args) => {
		const baseNode =
			typeof defaultConverters.text === 'function'
				? defaultConverters.text(args)
				: args.node.text

		const textNode = args.node as SerializedTextNodeWithState
		const colorKey = textNode.$?.color
		const colorDef = colorKey ? YATA_TEXT_COLORS[colorKey] : undefined

		if (!colorDef) {
			return baseNode
		}

		const inlineStyle: React.CSSProperties = {}
		if (colorDef.css.color) {
			inlineStyle.color = colorDef.css.color
		}
		if (colorDef.css['background-color']) {
			inlineStyle.backgroundColor = colorDef.css['background-color']
			inlineStyle.padding = '0.08em 0.3em'
			inlineStyle.borderRadius = '4px'
		}

		return <span style={inlineStyle}>{baseNode}</span>
	},
})
