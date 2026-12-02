'use client'

import React from 'react'
import { motion, useScroll, useSpring } from 'motion/react'

export const ReadingProgressBar: React.FC = () => {
	const { scrollYProgress } = useScroll()
	const scaleX = useSpring(scrollYProgress, {
		stiffness: 180,
		damping: 32,
		restDelta: 0.001,
	})

	return (
		<motion.div
			style={{ scaleX }}
			className='fixed top-0 left-0 right-0 h-[2px] bg-[#5398D3] origin-left z-[60] pointer-events-none'
			aria-hidden='true'
		/>
	)
}
