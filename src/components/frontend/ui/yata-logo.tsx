import React from 'react'

export interface YataLogoProps {
	variant?: 'color' | 'dark' | 'white'
	className?: string
}

interface LogoAssetLayer {
	src: string
	insetClass: string
}

const COLOR_LOGO_LAYERS: LogoAssetLayer[] = [
	{
		src: '/images/header/logo-emblem.svg',
		insetClass: 'inset-[3.53%_68.64%_3.52%_0]',
	},
	{
		src: '/images/header/logo-wordmark-top.svg',
		insetClass: 'inset-[26.59%_31.49%_46.91%_38.65%]',
	},
	{
		src: '/images/header/logo-wordmark-bottom.svg',
		insetClass: 'inset-[53.51%_1.14%_26.44%_39.37%]',
	},
	{
		src: '/images/header/logo-letter-1.svg',
		insetClass: 'inset-[31.65%_13.23%_55.11%_80.53%]',
	},
	{
		src: '/images/header/logo-letter-2.svg',
		insetClass: 'inset-[31.72%_4.81%_55.1%_91.07%]',
	},
	{
		src: '/images/header/logo-letter-3.svg',
		insetClass: 'inset-[31.71%_19.76%_54.83%_76.85%]',
	},
	{
		src: '/images/header/logo-letter-4.svg',
		insetClass: 'inset-[31.71%_9.37%_54.97%_87.02%]',
	},
	{
		src: '/images/header/logo-letter-5.svg',
		insetClass: 'inset-[31.71%_0.48%_54.97%_95.91%]',
	},
	{
		src: '/images/header/logo-letter-6.svg',
		insetClass: 'inset-[26.6%_23.44%_54.84%_71.29%]',
	},
]

const DARK_LOGO_LAYERS: LogoAssetLayer[] = [
	{
		src: '/images/header/logo-emblem.svg',
		insetClass: 'inset-[3.53%_68.64%_3.52%_0]',
	},
	{
		src: '/images/header/logo-dark-top.svg',
		insetClass: 'inset-[26.59%_31.49%_46.91%_38.65%]',
	},
	{
		src: '/images/header/logo-dark-bottom.svg',
		insetClass: 'inset-[53.51%_1.14%_26.44%_39.37%]',
	},
	{
		src: '/images/header/logo-dark-letter-1.svg',
		insetClass: 'inset-[31.65%_13.23%_55.11%_80.53%]',
	},
	{
		src: '/images/header/logo-dark-letter-2.svg',
		insetClass: 'inset-[31.72%_4.81%_55.1%_91.07%]',
	},
	{
		src: '/images/header/logo-dark-letter-3.svg',
		insetClass: 'inset-[31.71%_19.76%_54.83%_76.85%]',
	},
	{
		src: '/images/header/logo-dark-letter-4.svg',
		insetClass: 'inset-[31.71%_9.37%_54.97%_87.02%]',
	},
	{
		src: '/images/header/logo-dark-letter-5.svg',
		insetClass: 'inset-[31.71%_0.48%_54.97%_95.91%]',
	},
	{
		src: '/images/header/logo-dark-letter-6.svg',
		insetClass: 'inset-[26.6%_23.44%_54.84%_71.29%]',
	},
]

const WHITE_LOGO_LAYERS: LogoAssetLayer[] = [
	{
		src: '/images/footer/logo-white-emblem.svg',
		insetClass: 'inset-[0%_68.52%_0%_0%]',
	},
	{
		src: '/images/footer/logo-white-top.svg',
		insetClass: 'inset-[24.82%_31.17%_46.72%_38.79%]',
	},
	{
		src: '/images/footer/logo-white-bottom.svg',
		insetClass: 'inset-[53.72%_0.72%_24.73%_39.51%]',
	},
	{
		src: '/images/footer/logo-white-letter-1.svg',
		insetClass: 'inset-[30.23%_12.86%_55.50%_80.86%]',
	},
	{
		src: '/images/footer/logo-white-letter-2.svg',
		insetClass: 'inset-[30.32%_4.42%_55.50%_91.46%]',
	},
	{
		src: '/images/footer/logo-white-letter-3.svg',
		insetClass: 'inset-[30.32%_19.44%_55.23%_77.16%]',
	},
	{
		src: '/images/footer/logo-white-letter-4.svg',
		insetClass: 'inset-[30.32%_8.95%_55.41%_87.45%]',
	},
	{
		src: '/images/footer/logo-white-letter-5.svg',
		insetClass: 'inset-[30.32%_0%_55.41%_96.30%]',
	},
	{
		src: '/images/footer/logo-white-letter-6.svg',
		insetClass: 'inset-[24.82%_23.15%_55.23%_71.60%]',
	},
]

export const YataLogo: React.FC<YataLogoProps> = ({
	variant = 'color',
	className,
}) => {
	const layers =
		variant === 'white'
			? WHITE_LOGO_LAYERS
			: variant === 'dark'
				? DARK_LOGO_LAYERS
				: COLOR_LOGO_LAYERS

	const defaultSize =
		variant === 'white'
			? 'h-[38px] w-[119px] sm:h-[46px] sm:w-[147px]'
			: 'h-[57px] w-[168px] sm:h-[67px] sm:w-[198px]'

	return (
		<span
			className={`relative block shrink-0 overflow-clip ${className ?? defaultSize}`}
			aria-hidden='true'
		>
			{layers.map((layer) => (
				<span key={layer.src} className={`absolute block ${layer.insetClass}`}>
					<img
						src={layer.src}
						alt=''
						className='absolute inset-0 block max-w-none size-full'
					/>
				</span>
			))}
		</span>
	)
}
