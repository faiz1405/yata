import React from 'react'
import Image from 'next/image'
import { EditorialReveal } from '@/components/frontend/motion/editorial-reveal'

export const AboutHistorySection: React.FC = () => {
	return (
		<section
			aria-labelledby='about-history-heading'
			className='bg-[#FCF7F8] text-[#131A33] py-14 sm:py-20 lg:pt-[95px] lg:pb-[96px]'
		>
			<div className='max-w-[1432px] mx-auto w-full px-5 sm:px-8 xl:px-10'>
				<EditorialReveal>
					<div className='grid grid-cols-1 lg:grid-cols-12 gap-7 sm:gap-8 lg:gap-6 items-start'>
						<div className='lg:col-span-3'>
							<h2
								id='about-history-heading'
								className='inline-flex items-center justify-center h-[32px] sm:h-[35px] px-5 rounded-[20px] border-[1.25px] border-[#131A33] font-signika font-light text-[16px] leading-none text-[#131A33]'
							>
								Sejarah Kami
							</h2>
						</div>

						<div className='lg:col-span-6 min-w-0 flex flex-col gap-7 font-dm-sans font-normal text-[20px] sm:text-[22px] lg:text-[24px] leading-[28px] sm:leading-[1.5] text-[#131A33] text-pretty'>
							<p>
								YATA merupakan yayasan yang berfokus pada pendampingan keluarga dengan anak
								berkebutuhan khusus melalui penyediaan informasi, edukasi, dan panduan yang
								mudah dipahami untuk mendukung tumbuh kembang anak.
							</p>
							<p>
								Berangkat dari pemahaman akan tantangan yang dihadapi keluarga, YATA hadir
								sebagai ruang untuk berbagi wawasan, serta membangun koneksi guna
								memberdayakan keluarga dalam memberikan dukungan terbaik bagi anak.
							</p>
						</div>
					</div>
				</EditorialReveal>

				<EditorialReveal delay={0.08}>
					<div className='mt-10 sm:mt-16 lg:mt-[96px] -mx-5 px-5 md:mx-0 md:px-0 flex overflow-x-auto no-scrollbar snap-x snap-mandatory gap-[15px] md:grid md:grid-cols-12 md:gap-5 md:overflow-visible'>
						<div className='shrink-0 snap-start w-[262px] md:w-auto md:col-span-3 relative h-[261px] md:h-[300px] lg:h-[342px] rounded-[16px] overflow-hidden bg-[#E9E4E6]'>
							<Image
								src='/images/about/history-1.png'
								alt='Pendamping bersama anak membuka buku aktivitas belajar di meja'
								fill
								sizes='(min-width: 1024px) 24vw, (min-width: 768px) 25vw, 262px'
								className='object-cover object-[86%_center]'
							/>
						</div>

						<div className='shrink-0 snap-start w-[88vw] max-w-[539px] md:w-auto md:max-w-none md:col-span-6 relative h-[261px] md:h-[300px] lg:h-[342px] rounded-[16px] overflow-hidden bg-[#E9E4E6]'>
							<Image
								src='/images/about/history-2.png'
								alt='Pendidik mendampingi anak menggambar dan berkomunikasi dengan hangat'
								fill
								sizes='(min-width: 1024px) 49vw, (min-width: 768px) 50vw, 88vw'
								className='object-cover object-center'
							/>
						</div>

						<div className='shrink-0 snap-start w-[263px] md:w-auto md:col-span-3 relative h-[261px] md:h-[300px] lg:h-[342px] rounded-[16px] overflow-hidden bg-[#E9E4E6]'>
							<Image
								src='/images/about/history-3.png'
								alt='Aktivitas motorik halus anak menyusun balok warna-warni bersama pendamping'
								fill
								sizes='(min-width: 1024px) 24vw, (min-width: 768px) 25vw, 263px'
								className='object-cover object-center'
							/>
						</div>
					</div>
				</EditorialReveal>
			</div>
		</section>
	)
}
