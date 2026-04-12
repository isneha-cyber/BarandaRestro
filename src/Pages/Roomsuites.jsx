import React, { useRef } from 'react';
import { Helmet } from 'react-helmet-async'
import { Link } from 'react-router-dom'
import roomData from '../data/roomData.json'

const Roomsuites = () => {
  const properties = roomData.rooms;
  const targetSectionRef = useRef(null);

  const scrollToSection = () => {
    if (targetSectionRef.current) {
      targetSectionRef.current.scrollIntoView({
        behavior: 'smooth',
        block: 'start',
      });
    }
  };

  return (
    <>
      <Helmet>
<title>Rooms & Suites-Offical Website | Baranda Restro & Events </title>  
      <meta name="description" content="Discover luxury rooms and suites at Baranda Restro and Events. Elegant accommodations with modern amenities and stunning views in Pokhara." />
        <meta name="keywords" content="luxury rooms Pokhara, suites Baranda, premium accommodation, hotel rooms Nepal, executive suites, deluxe rooms, Pokhara hotel accommodation" />
        
        {/* SINGLE Canonical */}
        <link rel="canonical" href="https://barandarestro.com/rooms-suites" />
        
        {/* Open Graph / Facebook */}
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://barandarestro.com/rooms-suites" />
        <meta property="og:title" content="Luxury Rooms & Suites | Baranda Restro and Events Pokhara" />
        <meta property="og:description" content="Discover our collection of elegantly designed rooms and spacious suites offering modern comfort and stunning views at Baranda Restro and Events." />
        <meta property="og:image" content="https://barandarestro.com/images/rooms/executive/exe-3.jpg" />

        {/* Twitter */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Luxury Rooms & Suites | Baranda Restro and Events Pokhara" />
        <meta name="twitter:description" content="Discover our collection of elegantly designed rooms and spacious suites offering modern comfort and stunning views at Baranda Restro and Events." />
        <meta name="twitter:image" content="https://barandarestro.com/images/rooms/executive/exe-3.jpg" />

        {/* Structured Data */}
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "CollectionPage",
            "name": "Rooms & Suites - Baranda Restro and Events",
            "description": "Explore our premium accommodation options including rooms and suites at Baranda Restro and Events in Pokhara",
            "url": "https://barandarestro.com/rooms-suites",
            "image": "https://barandarestro.com/images/rooms/executive/exe-3.jpg",
            "mainEntity": {
              "@type": "ItemList",
              "itemListElement": properties.map((room, index) => ({
                "@type": "ListItem",
                "position": index + 1,
                "item": {
                  "@type": "HotelRoom",
                  "name": room.name,
                  "description": room.description,
                  "image": room.images[0],
                  "url": `https://barandarestro.com/rooms/${room.slug}`,
                  "amenities": room.amenities || ["Air Conditioning", "Free WiFi", "Private Bathroom", "Room Service"]
                }
              }))
            },
            "provider": {
              "@type": "Hotel",
              "name": "Baranda Restro and Events",
              "description": "Premier lakeside hotel and restaurant offering luxury accommodation and event services in Pokhara",
              "url": "https://barandarestro.com",
              "logo": "https://barandarestro.com/logo.png",
             "address": {
  "@type": "PostalAddress",
  "streetAddress": "7 Besisahar - Chame Sadak, Besisahar 3",
  "addressLocality": "Lamjung", 
  "addressRegion": "Gandaki Province",
  "postalCode": "3600",
  "addressCountry": "Nepal"
},
              "amenities": [
                "Restaurant & Bar",
                "Event Spaces",
                "Room Service",
                "Free WiFi",
                "Lake View Rooms",
                "Conference Facilities"
              ]
            }
          })}
        </script>
      </Helmet>

      <div className="pt-24 px-4 sm:px-6 md:px-8 lg:px-12 xl:px-24">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-8 sm:mb-12">
            <h1 className='text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-medium pt-6 sm:pt-8 md:pt-12'>
              Rooms & Suites
            </h1>
            <p className='text-base sm:text-lg md:text-xl text-gray-600 max-w-2xl mx-auto mt-4 sm:mt-6 px-4'>
              Our rooms offer modern comfort for restful nights, while our suites provide spacious luxury for unforgettable stays at Baranda Restro and Events.
            </p>
          </div>
          
          <div className="flex justify-center mt-8 sm:mt-10 md:mt-12">
            <button 
              onClick={scrollToSection}
              className="relative group cursor-pointer focus:outline-none focus:ring-2 focus:ring-black focus:ring-opacity-50 rounded-full"
              aria-label="Scroll to rooms section"
            >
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
            </button>
          </div>
        </div>
      </div>
  
      <div className="relative overflow-hidden mt-12">
        <img 
          className='w-full h-[50vh] sm:h-[60vh] md:h-[70vh] lg:h-[80vh] object-cover transition-transform duration-700 hover:scale-105'
          src="/images/rooms/executive/exe-3.jpg" 
          alt="Executive suite at Baranda Restro and Events with luxurious interior design" 
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/10 to-transparent"></div>
      </div>
      
      <div ref={targetSectionRef} className="px-4 sm:px-6 md:px-8 lg:px-12 xl:px-24">
        <div className="text-center pt-18">
          <h2 className='text-5xl'>Elegant Rooms at Baranda</h2>
          <p className='text-lg mt-8 max-w-2xl mx-auto'>Our rooms are serene havens with every essential, while our suites offer expansive living areas and premium amenities for a truly elevated experience at Baranda Restro and Events.</p>
        </div>
      </div>
      
      <div className="px-4 sm:px-6 md:px-8 lg:px-12 xl:px-24 py-12 sm:py-16 md:py-20">
        <div className="max-w-7xl mx-auto space-y-16 sm:space-y-20 md:space-y-32">
          {properties.map((property) => (
            <div key={property.id}>
              {property.layout === "left" ? (
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12 items-center">
                  <div className="order-2 lg:order-1 space-y-4 sm:space-y-6">
                    <h3 className='text-3xl sm:text-4xl md:text-5xl' >
                      {property.name}
                    </h3>
                    <p className='text-sm sm:text-base text-gray-700 leading-relaxed'>
                      {property.description}
                    </p>
                    <Link 
                      to={`/rooms/${property.slug}`}
                      className='inline-flex items-center gap-2 rounded text-sm sm:text-base border border-black px-4 sm:px-6 py-2 sm:py-3 mt-4 hover:bg-black hover:text-white transition-colors duration-300 group'
                      aria-label={`View more details about ${property.name}`}
                    >
                      VIEW MORE
                      <span className='transform group-hover:translate-x-1 transition-transform duration-300'>→</span>
                    </Link>
                  </div>

                  <div className="order-1 lg:order-2">
                    {property.images.length >= 3 ? (
                      <div className="grid grid-cols-2 gap-3 sm:gap-4">
                        <div className="col-span-2 overflow-hidden">
                          <img 
                            src={property.images[0]} 
                            alt={`${property.name} suite at Baranda Restro - interior view`}
                            className='w-full h-48 sm:h-56 md:h-64 object-cover transition-transform duration-500 hover:scale-105'
                            loading="lazy"
                          />
                        </div>
                        <div className="overflow-hidden">
                          <img 
                            src={property.images[1]} 
                            alt={`${property.name} bathroom at Baranda Restro`}
                            className='w-full h-40 sm:h-48 md:h-56 object-cover transition-transform duration-500 hover:scale-105'
                            loading="lazy"
                          />
                        </div>
                        <div className="overflow-hidden">
                          <img 
                            src={property.images[2]} 
                            alt={`${property.name} bedroom at Baranda Restro`}
                            className='w-full h-40 sm:h-48 md:h-56 object-cover transition-transform duration-500 hover:scale-105'
                            loading="lazy"
                          />
                        </div>
                      </div>
                    ) : (
                      <div className="space-y-3 sm:space-y-4">
                        {property.images.slice(0, 3).map((img, idx) => (
                          <div key={idx} className="overflow-hidden">
                            <img 
                              src={img} 
                              alt={`${property.name} accommodation at Baranda Restro - view ${idx + 1}`}
                              className='w-full h-48 sm:h-56 md:h-64 object-cover transition-transform duration-500 hover:scale-105'
                              loading="lazy"
                            />
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              ) : (
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12 items-center">
                  <div className="order-1">
                    <div className="grid grid-cols-2 gap-3 sm:gap-4">
                      <div className="overflow-hidden">
                        <img 
                          src={property.images[0]} 
                          alt={`${property.name} suite bathroom at Baranda Restro`}
                          className='w-full h-40 sm:h-48 md:h-56 object-cover transition-transform duration-500 hover:scale-105'
                          loading="lazy"
                        />
                      </div>
                      <div className="overflow-hidden">
                        <img 
                          src={property.images[1]} 
                          alt={`${property.name} living area at Baranda Restro`}
                          className='w-full h-40 sm:h-48 md:h-56 object-cover transition-transform duration-500 hover:scale-105'
                          loading="lazy"
                        />
                      </div>
                      <div className="col-span-2 overflow-hidden">
                        <img 
                          src={property.images[2] || property.images[1]} 
                          alt={`${property.name} bedroom view at Baranda Restro and Events`}
                          className='w-full h-48 sm:h-56 md:h-64 object-cover transition-transform duration-500 hover:scale-105'
                          loading="lazy"
                        />
                      </div>
                    </div>
                  </div>

                  <div className="order-2 space-y-4 sm:space-y-6">
                    <h3 className='text-3xl sm:text-4xl md:text-5xl font-light' style={{fontFamily: 'Georgia, serif'}}>
                      {property.name}
                    </h3>
                    <p className='text-sm sm:text-base text-gray-700 leading-relaxed'>
                      {property.description}
                    </p>
                    <Link 
                      to={`/rooms/${property.slug}`}
                      className='inline-flex items-center rounded gap-2 text-sm sm:text-base border border-black px-4 sm:px-6 py-2 sm:py-3 mt-4 hover:bg-black hover:text-white transition-colors duration-300 group'
                      aria-label={`Explore ${property.name} details at Baranda Restro`}
                    >
                      VIEW MORE
                      <span className='transform group-hover:translate-x-1 transition-transform duration-300'>→</span>
                    </Link>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>    
    </>
  );
};

export default Roomsuites;