import React from 'react'
import { Link } from 'react-router-dom'

const About = () => {
	return (
		<div className="bg-white">
			{/* Hero Section */}
			<div className="text-center px-6 sm:px-8 py-16 sm:py-20 lg:py-24 max-w-5xl mx-auto">
				<p className="text-xl sm:text-2xl md:text-3xl lg:text-5xl font-light leading-relaxed sm:leading-tight lg:leading-tight mb-6">
					Immerse yourself in an authentic Nepali dining experience as our restaurant proudly embraces the
					local community, with our team comprising solely of passionate individuals who hail from the
					very land that inspires our cuisine.
				</p>
			</div>

			{/* Immerse Yourself Section */}
			<div className="px-6 sm:px-8 lg:px-12 xl:px-24 py-12 sm:py-24">
				<h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl  mb-8 sm:mb-10 md:mb-12">
					Our unparalleled hospitality
					<br className="hidden sm:block" /> offers you a luxurious embrace
				</h2>

				{/* Images and Text Grid */}
				<div className="grid grid-cols-1 lg:grid-cols-5 gap-8 sm:gap-12 lg:gap-24 items-start mt-8">
					{/* Images Container */}
					<div className="lg:col-span-3 flex flex-col sm:flex-row gap-6 sm:gap-8">
						{/* Left Image */}
						<div className="w-full sm:w-1/2 lg:flex-1">
							<img 
								src="images/about.jpeg" 
								alt="Pool view with nature" 
								className="w-full h-64 sm:h-96 lg:h-[80vh] object-cover"
							/>
						</div>

						{/* Right Image */}
						<div className="w-full sm:w-1/2 lg:flex-1">
							<img 
								src="images/about2.jpeg" 
								alt="Modern hotel interior" 
								className="w-full h-64 sm:h-80 lg:h-[50vh] object-cover"
							/>
						</div>
					</div>
					
					{/* Text Content */}
					<div className="lg:col-span-2">
						<div className="flex flex-col justify-start">
							<p className="text-base sm:text-lg leading-relaxed mb-6 sm:mb-8 max-w-full lg:max-w-md">
								Indulge in the comforting flavors of home as our talented chefs, who happen to be skilled
								housewives, bring you the warmth and nostalgia of traditional Nepali cuisine.
							</p>
							<Link to="/about"className="flex items-center gap-2 text-sm sm:text-md  uppercase tracking-wider hover:gap-4 transition-all w-fit">
								ABOUT US
								<span className=" w-8 h-8 border border-black rounded-full flex items-center justify-center">
									→
								</span>
							</Link>
						</div>
					</div>
				</div>
			</div>
		</div>
	)
}

export default About