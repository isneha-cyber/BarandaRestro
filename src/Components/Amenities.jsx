import React from 'react'
import { Link } from 'react-router-dom'

const Amenities = () => {
	return (
		<>
			<div className="pt-8 sm:pt-12 md:pt-16 lg:pt-24 px-4 sm:px-6 md:px-8 lg:px-12 xl:px-24">
				<h2 className='text-2xl sm:text-3xl md:text-5xl '>Facilities</h2>
				<h2 className="text-2xl sm:text-3xl md:text-5xl  mb-6 ">and Amenities</h2>
			
			<div className="grid grid-cols-1 lg:grid-cols-5 gap-6 sm:gap-8  ">
				{/* Left Column - Description */}
				<div className="lg:col-span-2">
					<div className="max-w-xl">
						<p className='text-base sm:text-lg  text-gray-600 max-w-xl mb-6  '>
							Enjoy thoughtfully curated facilities and amenities designed for your comfort, including modern rooms, seamless connectivity, attentive service, and peaceful spaces that make your stay relaxing and convenient.
						</p>
						<Link to="/services" className="flex items-center gap-2 text-sm sm:text-md font-medium uppercase tracking-wider hover:gap-4 transition-all  group">
							VIEW ALL
							<span className=" w-6 h-6 sm:w-7 sm:h-7 border border-black rounded-full flex items-center justify-center group-hover:translate-x-1 transition-transform">
								→
							</span>
						</Link>
						
						{/* Image Card - Only shows on mobile/tablet or as part of left column on desktop */}
						<div className="mt-8">
							<div className="relative overflow-hidden ">
								<img 
									className='w-full h-[40vh] sm:h-[50vh]  lg:h-[60vh] object-cover hover:scale-105 transition-transform duration-500' 
									src="/images/ice-cream1.jpg" 
									alt="Swimming pool" 
								/>
							</div>
							<h2 className='text-lg sm:text-xl md:text-2xl font-medium uppercase pt-4 sm:pt-6'>Ice Cream Point</h2>
							<p className='text-sm sm:text-base md:text-lg text-gray-600 pt-2 sm:pt-3'>
								A sweet oasis of swirls and sprinkles, where laughter melts like summer frost. Every cone is a tiny celebration in your hand.scape.
							</p>
						</div>
					</div>
				</div>
				
				{/* Right Column - Image Gallery */}
				<div className="lg:col-span-3">
					<div className=" ">
						<div className="grid grid-cols-1 md:grid-cols-2 gap-8 ">
							{/* Top Image on mobile, Left on desktop */}
							<div className="space-y-4 sm:space-y-6">
								<div className="relative overflow-hidden  ">
									<img 
										className=' h-[40vh] sm:h-[45vh] md:h-[50vh] lg:h-[80vh] object-cover hover:scale-105 transition-transform duration-500' 
										src="/images/coffeepoint.jpg" 
										alt="Bar zone" 
									/>
								</div>
								<div>
									<h2 className='text-lg sm:text-xl md:text-2xl font-medium uppercase'>Coffee Point</h2>
									<p className='text-sm sm:text-base md:text-lg text-gray-600 pt-2 sm:pt-3'>
										An elegant coffee area serving premium beverages in a sophisticated atmosphere.
									</p>
								</div>
							</div>
							
							{/* Bottom Image on mobile, Right on desktop */}
							<div className="space-y-4 sm:space-y-6">
								<div className="relative overflow-hidden ">
									<img 
										className=' h-[30vh] sm:h-[35vh] md:h-[40vh] lg:h-[50vh] object-cover hover:scale-105 transition-transform duration-500' 
										src="/images/meetinghall.jpg" 
										alt="Swimming pool view" 
									/>
								</div>
								<div>
									<h2 className='text-lg sm:text-xl md:text-2xl font-medium uppercase'>Meeting Hall</h2>
									<p className='text-sm sm:text-base md:text-lg text-gray-600 pt-2 sm:pt-3'>
A space where ideas echo and decisions take shape, under the quiet hum of focused minds. Here, conversations build the future, one discussion at a time.									</p>
								</div>
							</div>
						</div>
					</div>
				</div>
			</div>
            </div>
		</>
	)
}

export default Amenities