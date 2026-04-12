import React, { useState, useRef } from 'react'
import { Helmet } from 'react-helmet-async'

const Services = () => {
  const [isScrolling, setIsScrolling] = useState(false)
  const servicesSectionRef = useRef(null)

  const services = [
    {
      title: "Restaurant & Bars",
      description: "Experience authentic Nepali cuisine crafted by skilled chefs who bring traditional family recipes to life. Our restaurants and bars offer a perfect blend of local flavors and contemporary dining in a warm, inviting atmosphere.",
      image: "images/rest.jpg",
      alignment: "left"
    },
    {
      title: "Lodge House",
      description: "Stay in our rustic-luxury lodge accommodations that combine traditional charm with modern comforts. Each room is thoughtfully designed to provide a serene retreat with authentic Nepali hospitality and scenic views.",
      image: "/images/lodge.jpg",
      alignment: "right"
    },
    {
      title: "Marriage Ceremony & Reception ",
      description: "Host unforgettable celebrations in our beautifully designed event spaces. From intimate gatherings to grand weddings, our venues offer flexible layouts, premium amenities, and professional event planning services.",
      image: "/images/hall.jpg",
      alignment: "left"
    },
    {
      title: "Banquet Hall",
      description: "Celebrate special occasions in our spacious banquet halls, offering a perfect backdrop for elegant events, intimate celebrations, and family gatherings.",
      image: "/images/hall-3.jpg",
      alignment: "right"
    },
    {
      title: "Meeting Hall",
      description: "Spend quality time with loved ones in our spacious meeting rooms, offering a perfect backdrop for professional gatherings, intimate celebrations, and family gatherings.",
      image: "/images/hall-7.jpg",
      alignment: "left"
    },
    {
      title: "Coffee Point",
      description: "Enjoy expertly crafted coffee and light refreshments at our cozy café. Featuring locally sourced beans and artisanal brewing methods, it's the perfect spot for casual meetings or a relaxing break.",
      image: "/images/coffee.jpg",
      alignment: "right"
    },
    {
      title: "Ice Cream Parlour",
      description: "Delight in our handcrafted ice creams and frozen treats made with natural ingredients and unique local flavors. A sweet escape for families and dessert enthusiasts alike.",
      image: "/images/ice.jpg",
      alignment: "left"
    }
  ]

  const handleDiscoverClick = () => {
    setIsScrolling(true)
    
    const button = document.querySelector('.discover-button')
    if (button) {
      button.classList.add('animate-bounce')
    }

    if (servicesSectionRef.current) {
      const element = servicesSectionRef.current
      const elementPosition = element.getBoundingClientRect().top + window.pageYOffset
      const offsetPosition = elementPosition - 80
      
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      })
    }

    setTimeout(() => {
      if (button) {
        button.classList.remove('animate-bounce')
      }
      setIsScrolling(false)
    }, 1000)
  }

  return (
    <>
      <Helmet>
<title>Services | Baranda Restro & Events-Offical Website</title>        <meta name="description" content="Discover comprehensive hospitality services at Baranda Restro & Events including dining, accommodation, event venues, and specialty cafes in Pokhara." />
        <meta name="keywords" content="Baranda services, restaurant Pokhara, event venue, accommodation services, banquet hall, meeting rooms, coffee shop, ice cream parlor, Pokhara hospitality" />
        
        {/* SINGLE Canonical URL */}
        <link rel="canonical" href="https://barandarestro.com/services" />
        
        {/* Open Graph / Facebook */}
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://barandarestro.com/services" />
        <meta property="og:title" content="Comprehensive Hospitality Services | Baranda Restro & Events" />
        <meta property="og:description" content="Discover Baranda's full range of services including dining, accommodation, event venues, and specialty cafes in the heart of Pokhara." />
        <meta property="og:image" content="https://barandarestro.com/images/coffeepoint.jpg" />
        <meta property="og:site_name" content="Baranda Restro & Events" />

        {/* Twitter */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Our Services | Baranda Restro & Events" />
        <meta name="twitter:description" content="Premium hospitality services including authentic dining, luxury stays, and event venues in Pokhara." />
        <meta name="twitter:image" content="https://barandarestro.com/images/coffeepoint.jpg" />
        <meta name="twitter:site" content="@barandarestro" />

        {/* Structured Data / JSON-LD */}
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "WebPage",
            "name": "Services - Baranda Restro & Events",
            "description": "Comprehensive hospitality services offered by Baranda Restro & Events in Pokhara",
            "url": "https://barandarestro.com/services",
            "mainEntity": {
              "@type": "Service",
              "name": "Hospitality Services",
              "serviceType": [
                "Restaurant Services",
                "Accommodation Services",
                "Event Planning Services",
                "Catering Services",
                "Banquet Services"
              ],
              "provider": {
                "@type": "LocalBusiness",
                "name": "Baranda Restro & Events",
                "image": "https://barandarestro.com/images/logo.png",
                "description": "Premium hospitality venue offering dining, accommodation, and event services in Pokhara",
                "address": {
                  "@type": "PostalAddress",
                  "streetAddress": "Lakeside",
                  "addressLocality": "Pokhara",
                  "addressRegion": "Gandaki",
                  "postalCode": "33700",
                  "addressCountry": "Nepal"
                },
"telephone": "+977-66-590688",             
   "openingHours": "Mo-Su 07:00-22:00",
                "priceRange": "$$",
                "servesCuisine": ["Nepali", "Indian", "Continental"],
                "amenities": [
                  "Fine Dining Restaurant",
                  "Bar & Lounge",
                  "Lodge Accommodation",
                  "Wedding Venue",
                  "Banquet Hall",
                  "Conference Room",
                  "Coffee Shop",
                  "Ice Cream Parlor",
                  "Free WiFi",
                  "Parking"
                ]
              },
              "areaServed": {
                "@type": "City",
                "name": "Pokhara"
              },
              "hasOfferCatalog": {
                "@type": "OfferCatalog",
                "name": "Baranda Services",
                "itemListElement": services.map((service, index) => ({
                  "@type": "Offer",
                  "itemOffered": {
                    "@type": "Service",
                    "name": service.title,
                    "description": service.description
                  }
                }))
              }
            },
            "breadcrumb": {
              "@type": "BreadcrumbList",
              "itemListElement": [
                {
                  "@type": "ListItem",
                  "position": 1,
                  "name": "Home",
                  "item": "https://barandarestro.com"
                },
                {
                  "@type": "ListItem",
                  "position": 2,
                  "name": "Services",
                  "item": "https://barandarestro.com/services"
                }
              ]
            }
          })}
        </script>
      </Helmet>

      {/* Hero Section */}
      <div className="pt-24 md:pt-32 px-4 sm:px-6 md:px-8 lg:px-12 xl:px-24">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-6 sm:mb-12">
            <h1 className='text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-medium text-gray-900'>
              Services We Offer
            </h1>
            <p className='text-base sm:text-lg md:text-xl text-gray-600 max-w-2xl mx-auto mt-2 sm:mt-6 md:mt-8 px-2 sm:px-4'>
              Discover our comprehensive range of hospitality services designed to provide memorable experiences for every guest.
            </p>
          </div>

          {/* Discover Button */}
          <div className="flex justify-center mt-6 sm:mt-10">
            <div 
              className="relative group cursor-pointer discover-button"
              onClick={handleDiscoverClick}
            >
              <div className={`w-12 h-12 sm:w-14 sm:h-14 border-2 border-gray-900 rounded-full flex items-center justify-center transition-all duration-300 group-hover:scale-110 group-hover:bg-gray-900 ${isScrolling ? 'animate-bounce' : ''}`}>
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
      <div className="relative overflow-hidden mt-8 sm:mt-12 md:mt-16 px-4 sm:px-6 lg:px-0">
        <img 
          className='w-full h-[40vh] sm:h-[50vh] md:h-[60vh] lg:h-[70vh] xl:h-[80vh] object-cover transition-transform duration-700 hover:scale-105' 
          src="/images/coffeepoint.jpg" 
          alt="Luxurious café interior with comfortable seating at Baranda Restro & Events" 
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/10 to-transparent"></div>
      </div>

      {/* Services Section with ref */}
      <div 
        ref={servicesSectionRef}
        className="px-4 sm:px-6 md:px-8 lg:px-12 xl:px-24 py-12 sm:py-16 md:py-24 transition-all duration-1000 ease-in-out"
      >
        <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl text-gray-900 mb-6 sm:mb-8 md:mb-12 animate-fadeIn">
          Our Comprehensive Services from
          <br className="hidden sm:block" />
          Baranda Restro & Events
        </h2>

        {/* Images and Text Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 sm:gap-10 md:gap-12 lg:gap-24 items-center mt-8 sm:mt-12 animate-slideUp">
          {/* Images Container */}
          <div className="lg:col-span-3 flex flex-col sm:flex-row gap-6 sm:gap-8">
            {/* Left Image */}
            <div className="w-full sm:w-1/2">
              <img 
                src="images/about.jpeg" 
                alt="Traditional Nepali dining setting at Baranda Restaurant" 
                className="w-full h-48 sm:h-64 md:h-80 lg:h-[70vh] object-cover transition-transform duration-500 hover:scale-105"
              />
            </div>
            {/* Right Image */}
            <div className="w-full sm:w-1/2 mt-0 sm:mt-20 md:mt-24 lg:mt-32">
              <img 
                src="images/rest.jpg" 
                alt="Modern restaurant interior at Baranda Restro" 
                className="w-full h-48 sm:h-56 md:h-64 lg:h-[50vh] object-cover transition-transform duration-500 hover:scale-105"
              />
            </div>
          </div>

          {/* Text Content */}
          <div className="lg:col-span-2">
            <div className="text-center sm:text-left">
              <h2 className='text-3xl sm:text-4xl md:text-5xl text-gray-900 mb-4 sm:mb-6'>
                Our Services
              </h2>
              <p className="text-base sm:text-lg text-gray-600 leading-relaxed max-w-full lg:max-w-md">
                Baranda Restro & Events offers a complete hospitality experience where every detail matters. From authentic dining and comfortable accommodations to memorable celebrations, we provide exceptional services designed to create lasting impressions for every guest.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Services List */}
      <div className="space-y-12 sm:space-y-14 md:space-y-16 px-4 sm:px-6 md:px-8 lg:px-12 xl:px-24 pb-12 sm:pb-16 md:pb-24">
        {services.map((service, index) => (
          <div 
            key={index}
            className={`flex flex-col ${service.alignment === 'right' ? 'lg:flex-row' : 'lg:flex-row-reverse'} gap-6 sm:gap-8 md:gap-10 items-center lg:items-stretch animate-fadeIn`}
            style={{ animationDelay: `${index * 100}ms` }}
          >
            {/* Text Content */}
            <div className={`lg:w-1/2 ${service.alignment === 'right' ? 'lg:pr-8 xl:pr-12' : 'lg:pl-8 xl:pl-12'} relative`}>
              {/* Number Badge */}
              <div className={`
                ${service.alignment === 'right' 
                  ? 'lg:absolute lg:left-0 lg:top-0 lg:-translate-x-full lg:pr-8' 
                  : 'lg:absolute lg:right-0 lg:top-0 lg:translate-x-full lg:pl-8'
                }
                flex items-start mb-4 sm:mb-5 lg:mb-0
              `}>
                <span className="text-4xl sm:text-5xl md:text-6xl font-bold text-gray-300 leading-none">
                  {(index + 1).toString().padStart(2, '0')}
                </span>
              </div>
              
              {/* Content Container */}
              <div className="lg:pt-2">
                <div className="flex items-center gap-3 sm:gap-4 mb-3 sm:mb-4">
                  <div className="w-8 sm:w-10 h-0.5 bg-gray-900"></div>
                  <span className="text-xs sm:text-sm font-medium text-gray-500 uppercase tracking-wider">
                    Service {(index + 1).toString().padStart(2, '0')}
                  </span>
                </div>
                
                <h3 className='text-2xl sm:text-3xl md:text-4xl text-gray-900 mb-4 sm:mb-5 md:mb-6'>
                  {service.title}
                </h3>
                <p className='text-base sm:text-lg text-gray-600 leading-relaxed'>
                  {service.description}
                </p>
              </div>
            </div>
            
            {/* Image */}
            <div className="lg:w-1/2 w-full">
              <div className="relative overflow-hidden">
                <img 
                  src={service.image} 
                  alt={`${service.title} service at Baranda Restro & Events`}
                  className="w-full h-56 sm:h-64 md:h-72 lg:h-[60vh] object-cover transition-transform duration-700 hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent opacity-60 lg:opacity-0 transition-opacity duration-500 lg:hover:opacity-60"></div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <style jsx>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        @keyframes slideUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        .animate-fadeIn {
          animation: fadeIn 0.8s ease-out forwards;
        }
        
        .animate-slideUp {
          animation: slideUp 1s ease-out forwards;
        }
        
        html {
          scroll-behavior: smooth;
        }
      `}</style>
    </>
  )
}

export default Services