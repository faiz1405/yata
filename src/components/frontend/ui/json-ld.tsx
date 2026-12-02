import React from 'react'

export interface JsonLdProps {
	data: Record<string, unknown>
}

export const JsonLd: React.FC<JsonLdProps> = ({ data }) => {
	const safeJson = JSON.stringify(data).replace(/</g, '\\u003c')

	return (
		<script
			type='application/ld+json'
			dangerouslySetInnerHTML={{ __html: safeJson }}
		/>
	)
}
