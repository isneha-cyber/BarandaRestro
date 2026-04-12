import React from 'react'

const Activities = () => {
	return (
		<>
			<div className="pt-8 sm:pt-12 md:pt-16 lg:pt-24 px-4 sm:px-6 md:px-8 lg:px-12 xl:px-24">
				<h2 className='text-4xl sm:text-5xl md:text-6xl lg:text-7xl mb-6 sm:mb-8'>Activities Around Us</h2>
				<p className='text-base sm:text-lg md:text-xl mb-6 max-w-xl text-gray-700 leading-relaxed'>Discover a world of adventure right at our doorstep. From serene nature trails to vibrant cultural experiences, find your perfect escape.</p>
				<button className="flex items-center gap-2 text-sm sm:text-base font-medium uppercase tracking-wider hover:gap-4 transition-all group">
					VIEW MORE
					<span className="inline-block w-6 h-6 sm:w-7 sm:h-7 border-2 border-black rounded-full flex items-center justify-center group-hover:translate-x-1 transition-transform">
						→
					</span>
				</button>

				{/* Desktop Layout (lg and above) */}
				<div className="hidden lg:grid lg:grid-cols-5 gap-6 mt-12">
					<div className="col-span-2">
						<img className='h-[45vh] w-full object-cover  shadow-md' src="/images/lamjung.jpg" alt="Lamjung" />
					</div>
					<div className="col-span-3">
						<div className="flex justify-center items-start gap-6">
							<div className="flex-1">
								<img className='h-[60vh] w-full object-cover  shadow-md mb-4' src="/images/bhujung.jpg" alt="Bhujung Village" />
								<h3 className='text-2xl font-semibold mb-2'>Bhujung Village</h3>
								<p className='text-lg text-gray-600 leading-relaxed'>A charming village nestled in the mountains, offering a serene escape from the hustle and bustle of the city.</p>
							</div>
							<div className="flex-1">
								<img className='h-[60vh] w-full object-cover  shadow-md mb-4' src="/images/puranokot.jpg" alt="Purnakot Lamjung" />
								<h3 className='text-2xl font-semibold mb-2'>Purnakot Lamjung</h3>
								<p className='text-lg text-gray-600 leading-relaxed'>A picturesque village nestled in the mountains, offering a serene escape from the hustle and bustle of the city.</p>
							</div>
						</div>
					</div>
				</div>

				{/* Mobile/Tablet Layout (below lg) */}
				<div className="lg:hidden mt-8 sm:mt-12 space-y-6 sm:space-y-8">
					<div className="w-full">
						<img className='h-[40vh] sm:h-[45vh] w-full object-cover shadow-md' src="/images/lamjung.jpg" alt="Lamjung" />
					</div>
					
					<div className="grid grid-cols-1 sm:grid-cols-2 gap-6 sm:gap-8">
						<div>
							<img className='h-[35vh] sm:h-[40vh] w-full object-cover shadow-md mb-3 sm:mb-4' src="/images/bhujung.jpg" alt="Bhujung Village" />
							<h3 className='text-xl sm:text-2xl font-semibold mb-2'>Bhujung Village</h3>
							<p className='text-base sm:text-lg text-gray-600 leading-relaxed'>A charming village nestled in the mountains, offering a serene escape from the hustle and bustle of the city.</p>
						</div>
						<div>
							<img className='h-[35vh] sm:h-[40vh] w-full object-cover shadow-md mb-3 sm:mb-4' src="/images/puranokot.jpg" alt="Purnakot Lamjung" />
							<h3 className='text-xl sm:text-2xl font-semibold mb-2'>Purnakot Lamjung</h3>
							<p className='text-base sm:text-lg text-gray-600 leading-relaxed'>A picturesque village nestled in the mountains, offering a serene escape from the hustle and bustle of the city.</p>
						</div>
					</div>
				</div>
			</div>
		</>
	)
}

export default Activities