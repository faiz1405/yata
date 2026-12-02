'use client'

import React from 'react'
import { motion, useReducedMotion } from 'motion/react'

export const EASE_OUT = [0.23, 1, 0.32, 1] as const
export const EASE_IN_OUT = [0.77, 0, 0.175, 1] as const
export const EASE_DRAWER = [0.32, 0.72, 0, 1] as const
export const EDITORIAL_EASE = EASE_OUT

export interface HeroEntranceProps {
	children: React.ReactNode
	delay?: number
	yOffset?: number
	scaleFrom?: number
	className?: string
}

export const HeroEntrance: React.FC<HeroEntranceProps> = ({
	children,
	delay = 0,
	yOffset = 16,
	scaleFrom = 1,
	className = '',
}) => {
	const shouldReduceMotion = useReducedMotion()

	return (
		<motion.div
			initial={{
				opacity: 0,
				y: shouldReduceMotion ? 0 : yOffset,
				scale: shouldReduceMotion ? 1 : scaleFrom,
			}}
			animate={{ opacity: 1, y: 0, scale: 1 }}
			transition={{
				duration: shouldReduceMotion ? 0.15 : 0.44,
				delay: shouldReduceMotion ? 0 : delay,
				ease: EASE_OUT,
			}}
			className={className}
		>
			{children}
		</motion.div>
	)
}

export interface EditorialRevealProps {
	children: React.ReactNode
	delay?: number
	className?: string
	yOffset?: number
}

export const EditorialReveal: React.FC<EditorialRevealProps> = ({
	children,
	delay = 0,
	className = '',
	yOffset = 14,
}) => {
	const shouldReduceMotion = useReducedMotion()

	return (
		<motion.div
			initial={{ opacity: 0, y: shouldReduceMotion ? 0 : yOffset }}
			whileInView={{ opacity: 1, y: 0 }}
			viewport={{ once: true, amount: 'some' }}
			transition={{
				duration: shouldReduceMotion ? 0.15 : 0.42,
				delay: shouldReduceMotion ? 0 : delay,
				ease: EASE_OUT,
			}}
			className={className}
		>
			{children}
		</motion.div>
	)
}

export interface StaggerListProps {
	children: React.ReactNode
	as?: 'div' | 'ul' | 'ol'
	ariaLabel?: string
	className?: string
	staggerDelay?: number
	delayChildren?: number
}

export const StaggerList: React.FC<StaggerListProps> = ({
	children,
	as = 'div',
	ariaLabel,
	className = '',
	staggerDelay = 0.055,
	delayChildren = 0.02,
}) => {
	const shouldReduceMotion = useReducedMotion()
	const MotionTag = as === 'ul' ? motion.ul : as === 'ol' ? motion.ol : motion.div

	return (
		<MotionTag
			aria-label={ariaLabel}
			initial='hidden'
			whileInView='visible'
			viewport={{ once: true, amount: 'some' }}
			variants={{
				hidden: {},
				visible: {
					transition: {
						delayChildren: shouldReduceMotion ? 0 : delayChildren,
						staggerChildren: shouldReduceMotion ? 0 : staggerDelay,
					},
				},
			}}
			className={className}
		>
			{children}
		</MotionTag>
	)
}

export interface StaggerItemProps {
	children: React.ReactNode
	as?: 'div' | 'li'
	className?: string
	yOffset?: number
}

export const StaggerItem: React.FC<StaggerItemProps> = ({
	children,
	as = 'div',
	className = '',
	yOffset = 14,
}) => {
	const shouldReduceMotion = useReducedMotion()
	const MotionTag = as === 'li' ? motion.li : motion.div

	return (
		<MotionTag
			variants={{
				hidden: { opacity: 0, y: shouldReduceMotion ? 0 : yOffset },
				visible: {
					opacity: 1,
					y: 0,
					transition: {
						duration: shouldReduceMotion ? 0.15 : 0.4,
						ease: EASE_OUT,
					},
				},
			}}
			className={className}
		>
			{children}
		</MotionTag>
	)
}
