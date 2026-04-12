import React, {useRef} from 'react'
import {Helmet} from 'react-helmet-async'
import Testimonial from '../Components/Testimonial'
import {Link} from 'react-router-dom'

const Aboutus = () => {
	const welcomeSectionRef = useRef(null)

	const handleScrollToSection = () => {
		if (welcomeSectionRef.current) {
			welcomeSectionRef.current.scrollIntoView({behavior: 'smooth', block: 'start'})
		}
	}

	// Define structured data separately
	const structuredData = {
		"@context": "https://schema.org",
		"@type": "AboutPage",
		"name": "About Baranda Restro & Events",
		"description": "Learn about our authentic Nepali restaurant and event venue in Pokhara featuring locally-sourced cuisine and traditional hospitality",
		"url": "https://barandarestro.com/about-us",
		"image": "https://barandarestro.com/images/about.jpeg",
		"mainEntity": {
			"@type": "Restaurant",
			"@id": "https://barandarestro.com/#restaurant",
			"name": "Baranda Restro & Events",
			"description": "Authentic Nepali restaurant and event venue offering traditional cuisine prepared by local chefs and hosting cultural events",
			"url": "https://barandarestro.com",
"telephone": "+977-66-590688",
			"address": {
				"@type": "PostalAddress",
				"streetAddress": "Lakeside",
				"addressLocality": "Pokhara",
				"addressRegion": "Gandaki Province",
				"postalCode": "33700",
				"addressCountry": "Nepal"
			},
			"geo": {
				"@type": "GeoCoordinates",
				"latitude": "28.2096",
				"longitude": "83.9856"
			},
			"servesCuisine": [
				"Nepali", "Traditional", "Local"
			],
			"hasMenu": "https://barandarestro.com/menu",
			"openingHoursSpecification": [
				{
					"@type": "OpeningHoursSpecification",
					"dayOfWeek": [
						"Monday",
						"Tuesday",
						"Wednesday",
						"Thursday",
						"Friday"
					],
					"opens": "10:00",
					"closes": "22:00"
				}, {
					"@type": "OpeningHoursSpecification",
					"dayOfWeek": [
						"Saturday", "Sunday"
					],
					"opens": "09:00",
					"closes": "23:00"
				}
			],
			"priceRange": "$$",
			"aggregateRating": {
				"@type": "AggregateRating",
				"ratingValue": "4.5",
				"reviewCount": "120"
			}
		}
	}

	return (
		<>
			<Helmet>
<title>About Baranda Restro & Events-Offical Website | Nepali Restaurant Pokhara</title>
				<meta name="description" content="Experience authentic Nepali cuisine and hospitality at Baranda Restro & Events. Our all-Nepali team brings traditional flavors to life in Pokhara."/>
				<meta name="keywords" content="Nepali restaurant Pokhara, traditional cuisine, authentic dining, event venue Pokhara, Nepali hospitality, local cuisine, Pokhara dining"/>
				<meta property="og:type" content="website"/>
				<meta property="og:url" content="https://barandarestro.com/about-us"/>
				<meta property="og:title" content="About Baranda Restro & Events | Authentic Nepali Dining Experience"/>
				<meta property="og:description" content="Experience true Nepali hospitality with locally-inspired cuisine and expert event hosting. Our all-Nepali team brings authentic flavors to every dish."/>
				<meta property="og:image" content="https://barandarestro.com/images/about.jpeg"/>
				<meta property="og:image:alt" content="Baranda Restro & Events - Authentic Nepali Dining Venue"/>
				<meta name="twitter:card" content="summary_large_image"/>
				<meta name="twitter:title" content="About Baranda Restro & Events | Authentic Nepali Dining Experience"/>
				<meta name="twitter:description" content="Experience true Nepali hospitality with locally-inspired cuisine and expert event hosting. Our all-Nepali team brings authentic flavors to every dish."/>
				<meta name="twitter:image" content="https://barandarestro.com/images/about.jpeg"/>
				<meta name="twitter:image:alt" content="Baranda Restro & Events interior showcasing traditional Nepali design elements"/>
				<link rel="canonical" href="https://barandarestro.com/about-us"/>
				<script type="application/ld+json">
					{JSON.stringify(structuredData)}
				</script>
			</Helmet>

			{/* Hero Section */}
			<div className="pt-24 px-4 sm:px-6 md:px-8 lg:px-12 xl:px-24">
				<div className="max-w-6xl mx-auto">
					<div className="text-center mb-8 sm:mb-12">
						<h1 className='text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-medium pt-6 sm:pt-8 md:pt-12'>
							About Baranda Restro & Events
						</h1>
						<p className='text-base sm:text-lg md:text-xl text-gray-600 max-w-2xl mx-auto mt-4 sm:mt-6 px-4'>
							Experience authentic Nepali cuisine in a vibrant setting, perfect for dining and hosting memorable events.
						</p>
					</div>

					{/* Button to scroll to Welcome Section */}
					<div className="flex justify-center mt-8 sm:mt-10 md:mt-12">
						<div className="relative group cursor-pointer"
							onClick={handleScrollToSection}>
							<div className="w-12 h-12 sm:w-14 sm:h-14 border-2 border-black rounded-full flex items-center justify-center transition-all duration-300 group-hover:scale-110 group-hover:bg-black active:scale-95">
								<span className="text-xl sm:text-2xl transform rotate-90 transition-transform duration-300 group-hover:translate-y-1 group-hover:text-white">
									→
								</span>
							</div>

							<div className="absolute left-1/2 transform -translate-x-1/2 top-full mt-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
								<span className="text-xs sm:text-sm text-gray-500 whitespace-nowrap">
									Discover More
								</span>
							</div>
						</div>
					</div>
				</div>
			</div>

			{/* Hero Image */}
			<div className="relative overflow-hidden mt-12 px-4 sm:px-6 lg:px-0">
				<img className='w-full h-[40vh] sm:h-[50vh] md:h-[60vh] lg:h-[70vh] xl:h-[80vh] object-cover transition-transform duration-700 hover:scale-105' src="/images/about.jpeg" alt="Baranda Restro & Events interior showcasing traditional Nepali design" loading="lazy"/>
				<div className="absolute inset-0 bg-gradient-to-t from-black/10 to-transparent"></div>
			</div>

			{/* Quote Section */}
			<div className="text-center px-4 sm:px-6 md:px-8 py-12 sm:py-16 md:py-20 max-w-5xl mx-auto">
				<h2 className="text-lg sm:text-xl md:text-2xl lg:text-4xl xl:text-5xl font-light text-gray-700 leading-relaxed sm:leading-snug lg:leading-tight">
					Immerse yourself in an authentic Nepali dining experience as our restaurant proudly embraces the local community, with our team comprising solely of passionate individuals who hail from the very land that inspires our cuisine.
				</h2>
			</div>

			{/* Welcome Section - Add ref here */}
			<div ref={welcomeSectionRef}
				className="px-4 sm:px-6 md:px-8 lg:px-12 xl:px-24 py-8 sm:py-16 md:py-20 scroll-mt-20">
				<h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl mb-6 sm:mb-8 md:mb-10 tracking-[1px] sm:tracking-[2px]">
					Welcome to Baranda
					<br className="hidden sm:block"/>
					Restro & Events
				</h2>

				<div className="grid grid-cols-1 lg:grid-cols-5 gap-6 sm:gap-8 lg:gap-12 xl:gap-24 items-start">
					<div className="lg:col-span-3 flex flex-col sm:flex-row gap-4 sm:gap-6 lg:gap-8">
						<div className="w-full sm:w-1/2">
							<img src="images/about.jpeg" alt="Traditional Nepali dining area at Baranda Restro" className="w-full h-48 sm:h-64 md:h-80 lg:h-[70vh] xl:h-[80vh] object-cover"/>
						</div>
						<div className="w-full sm:w-1/2">
							<img src="images/about2.jpeg" alt="Event hosting space at Baranda Events venue" className="w-full h-48 sm:h-56 md:h-64 lg:h-[50vh] xl:h-[60vh] object-cover mt-0 sm:mt-8 lg:mt-12"/>
						</div>
					</div>

					<div className="lg:col-span-2 pt-4 lg:pt-0">
						<div className="flex flex-col justify-start h-full">
							<p className="text-sm sm:text-base md:text-lg leading-relaxed mb-6 sm:mb-8 max-w-full lg:max-w-md">
								At Baranda Restro & Events, we celebrate Nepal's rich culinary heritage through authentic dishes prepared with locally-sourced ingredients. Our venue provides the perfect setting for both intimate dining experiences and grand celebrations.
							</p>
							<Link to="/booking" className="flex items-center gap-2 text-sm sm:text-base font-medium uppercase tracking-wider hover:gap-4 transition-all w-fit mt-auto">
								book now
								<span className="w-8 h-8 border border-black rounded-full flex items-center justify-center">
									→
								</span>
							</Link>
						</div>
					</div>
				</div>
			</div>

			{/* Personalized Hospitality Section */}
			<div className="px-4 sm:px-6 md:px-8 lg:px-12 xl:px-24 py-8 sm:py-16 md:py-20">
				<div className="flex flex-col lg:flex-row items-center lg:items-start gap-6 sm:gap-8 lg:gap-12 xl:gap-24">
					<div className="w-full lg:w-1/2 order-2 lg:order-1">
						<img src="images/about.jpeg" alt="Cultural dining experience at Baranda Restro" className="w-full h-48 sm:h-64 md:h-80 lg:h-[500px] xl:h-[600px] object-cover"/>
					</div>

					<div className="w-full lg:w-1/2 order-1 lg:order-2">
						<div className="flex flex-col justify-start">
							<h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-light mb-4 sm:mb-6 md:mb-8 tracking-[1px] sm:tracking-[2px]">
								Authentic Nepali
								<br className="hidden sm:block"/>
								Hospitality
							</h2>
							<p className="text-sm sm:text-base md:text-lg sm:leading-[32px] mb-4 sm:mb-6 max-w-5xl">
								We take immense pride in our commitment to showcasing the true essence of Nepal through our food and the people who bring it to life. By employing local and native individuals as our staff members, we create a welcoming environment that celebrates the authentic flavors and traditions of Nepali cuisine.
							</p>
							<p className="text-sm sm:text-base md:text-lg sm:leading-[32px] max-w-5xl">
								Our team comprises individuals who have grown up in Nepal, having a deep understanding of local culinary traditions, cooking techniques, and flavor profiles. They bring their personal experiences and cultural knowledge to every dish they prepare, infusing it with a genuine sense of home and tradition.
							</p>
						</div>
					</div>
				</div>
				<Testimonial/>
			</div>
		</>
	)
}

export default Aboutus