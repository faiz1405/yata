import React from 'react'

export interface AdminLogoProps {
	className?: string
}

export const AdminLogo: React.FC<AdminLogoProps> = ({ className = '' }) => {
	return (
		<div
			className={`flex items-center gap-3 select-none ${className}`}
			aria-label='Haus Kayu Logo'
		>
			<div className='w-8 h-8 bg-zinc-900 text-white rounded-lg flex items-center justify-center font-bold tracking-tighter shadow-xs'>
				<span className='text-sm leading-none font-black'>//</span>
			</div>
			<div className='flex flex-col text-left'>
				<span className='text-sm font-bold text-zinc-900 leading-tight'>Haus Kayu</span>
				<span className='text-[11px] text-zinc-400 font-medium leading-none mt-0.5'>
					hauskayu.id · hauskayu.com
				</span>
			</div>
		</div>
	)
}

export default AdminLogo
