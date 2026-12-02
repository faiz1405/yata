import React from 'react'

export interface AdminIconProps {
	className?: string
}

export const AdminIcon: React.FC<AdminIconProps> = ({ className = 'w-7 h-7' }) => {
	return (
		<div
			className={`bg-zinc-900 text-white rounded-lg flex items-center justify-center font-black tracking-tighter select-none shadow-xs shrink-0 ${className}`}
			aria-label='Haus Kayu Icon'
		>
			<span className='text-xs leading-none font-black'>//</span>
		</div>
	)
}

export default AdminIcon
