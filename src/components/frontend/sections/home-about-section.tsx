import React from 'react'
import Image from 'next/image'
import { EditorialReveal } from '@/components/frontend/motion/editorial-reveal'
import { YataPillButton } from '@/components/frontend/ui/yata-pill-button'

export const HomeAboutSection: React.FC = () => {
	return (
		<section
			aria-labelledby='home-about-heading'
			className='relative overflow-hidden bg-[#9C3B7E] text-[#FCF7F8]'
		>
			<div
				aria-hidden='true'
				className='pointer-events-none absolute inset-0 overflow-hidden'
			>
				<div className='absolute left-[-699px] top-[80px] w-[1290px] h-[1176px] lg:left-[-10px] lg:top-[-190px] lg:w-[1492px] lg:h-[1399px] max-w-none'>
					<img
						src='/images/home/about-ribbon.svg'
						alt=''
						className='block size-full max-w-none'
					/>
				</div>
			</div>

			<div className='relative z-10 max-w-[1432px] mx-auto w-full px-5 sm:px-8 xl:px-10 py-10 sm:py-20 lg:pt-[56px] lg:pb-[104px]'>
				<EditorialReveal>
					<span className='inline-flex items-center justify-center h-[32px] lg:h-[35px] px-[18px] lg:px-5 rounded-[20px] border-[1.25px] border-[#FCF7F8] font-signika font-light text-[14px] lg:text-[16px] leading-none text-[#FCF7F8]'>
						Tentang Kami
					</span>

					<h2
						id='home-about-heading'
						className='mt-12 sm:mt-14 lg:mt-[72px] max-w-[948px] font-signika font-medium text-[28px] sm:text-[38px] lg:text-[48px] leading-[1.22] text-[#FCF7F8]'
					>
						Yayasan Aswana Tumbuh Ananda hadir untuk mendukung kesejahteraan anak dan
						keluarga, khususnya keluarga yang memiliki anak berkebutuhan Khusus.
					</h2>
				</EditorialReveal>

				<div className='mt-12 sm:mt-14 lg:mt-[72px] grid grid-cols-1 lg:grid-cols-12 gap-10 xl:gap-14 items-center'>
					<EditorialReveal className='hidden lg:block lg:col-span-7'>
						<div className='relative w-full max-w-[706px] aspect-[706/429] rounded-[25px] overflow-hidden bg-[#7E2C65]'>
							<Image
								src='/images/home/about-photo.png'
								alt='Pendamping bersama anak sedang bermain dan belajar di ruang aktivitas Yayasan Aswana Tumbuh Ananda'
								fill
								sizes='(min-width: 1024px) 52vw, 100vw'
								className='object-cover object-[50%_26%]'
							/>
						</div>
					</EditorialReveal>

					<EditorialReveal
						delay={0.08}
						className='lg:col-span-5 min-w-0 flex flex-col gap-10 lg:gap-11 sm:max-w-[464px]'
					>
						<div className='flex flex-col gap-6 font-dm-sans font-normal text-[16px] sm:text-[18px] leading-[24px] sm:leading-[26px] text-[#FCF7F8]'>
							<p>
								Kami percaya bahwa setiap anak memiliki hak untuk tumbuh, berkembang,
								belajar, dan diterima sebagai dirinya sendiri. Kesejahteraan anak tidak
								dapat dipisahkan dari kesejahteraan dan kesiapan keluarganya.
							</p>
							<p>
								Karena itu, kami berkomitmen untuk memberikan edukasi, pendampingan,
								pemberdayaan keluarga, serta membangun awareness di masyarakat agar anak
								dan keluarganya mendapatkan lingkungan yang lebih memahami, mendukung, dan
								inklusif.
							</p>
						</div>

						<YataPillButton
							href='/about'
							label='Baca Selengkapnya'
							variant='sky-light'
							size='md'
							fullWidthOnMobile
							className='sm:self-start'
						/>
					</EditorialReveal>
				</div>
			</div>
		</section>
	)
}
