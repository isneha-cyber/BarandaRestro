import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, Check, Users, Maximize2, Calendar, ChevronDown } from 'lucide-react';
import { Helmet } from 'react-helmet-async'; // ADD THIS IMPORT
// Import the entire JSON file
import roomData from '../data/roomData.json';

const RoomDetail = () => {
  const { slug } = useParams();
  const navigate = useNavigate();
  const [room, setRoom] = useState(null);
  const [mainImage, setMainImage] = useState('');
  const [loading, setLoading] = useState(true);
  const [expandedSections, setExpandedSections] = useState({
    features: false,
    amenities: false,
    entertainment: false
  });

  const toggleSection = (section) => {
    setExpandedSections(prev => ({
      ...prev,
      [section]: !prev[section]
    }));
  };

  const handleBookNow = () => {
    // Navigate to booking page with room information
    navigate('/booking', { state: { room } });
  };

  useEffect(() => {
    // Find the room by slug
    const foundRoom = roomData.rooms.find(r => r.slug === slug);
    if (foundRoom) {
      setRoom(foundRoom);
      setMainImage(foundRoom.images[0]);
    }
    setLoading(false);
  }, [slug]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center pt-24">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-gray-900 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading room details...</p>
        </div>
      </div>
    );
  }

  if (!room) {
    return (
      <div className="min-h-screen pt-24 px-4 sm:px-6 md:px-8 lg:px-12 xl:px-24">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl font-bold text-gray-800 mb-4">Room Not Found</h1>
          <p className="text-gray-600 mb-8">The room you're looking for doesn't exist or has been moved.</p>
          <Link 
            to="/rooms"
            className="inline-flex items-center gap-2 text-black border border-black px-6 py-3 hover:bg-black hover:text-white transition-colors duration-300"
          >
            <ArrowLeft size={20} />
            Back to Rooms
          </Link>
        </div>
      </div>
    );
  }

  // DYNAMIC SEO CONTENT BASED ON ROOM
  const metaDescription = `${room.name} at Baranda Restro and Events Pokhara. ${room.description.substring(0, 150)}... Features include ${room.amenities?.slice(0, 3).join(', ')}. Book your luxury stay now.`;
  
  const pageTitle = `${room.name} | Baranda Restro and Events - Premium Hotel Accommodation in Pokhara`;
  const pageUrl = `https://barandarestro.com/rooms/${room.slug}`;
  const primaryKeyword = `${room.name.toLowerCase()} Pokhara hotel room`;
  
  // Prepare breadcrumb items
  const breadcrumbItems = [
    { name: 'Home', url: 'https://barandarestro.com' },
    { name: 'Rooms & Suites', url: 'https://barandarestro.com/rooms-suites' },
    { name: room.name, url: pageUrl }
  ];

  return (
    <>
      {/* ==================== HELMET SEO SECTION ==================== */}
      <Helmet>
        {/* DYNAMIC TITLE */}
        <title>{pageTitle}</title>
        
        {/* DYNAMIC META DESCRIPTION */}
        <meta name="description" content={metaDescription} />
        
        {/* DYNAMIC KEYWORDS */}
        <meta name="keywords" content={`${room.name}, luxury room Pokhara, hotel accommodation Pokhara, ${room.type || 'suite'} Baranda, book hotel in Pokhara, ${primaryKeyword}, Nepal hotel room`} />
        
        {/* ROBOTS */}
        <meta name="robots" content="index, follow" />
        
        {/* CANONICAL URL */}
        <link rel="canonical" href={pageUrl} />
        
        {/* OPEN GRAPH / FACEBOOK */}
        <meta property="og:type" content="website" />
        <meta property="og:url" content={pageUrl} />
        <meta property="og:title" content={`${room.name} - Luxury Accommodation at Baranda Restro Pokhara`} />
        <meta property="og:description" content={`Experience premium comfort in our ${room.name}. ${room.description.substring(0, 100)}... Book your stay today.`} />
        <meta property="og:image" content={room.images[0]} />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta property="og:locale" content="en_US" />
        <meta property="og:site_name" content="Baranda Restro and Events" />
        
        {/* TWITTER CARD */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:site" content="@barandarestro" />
        <meta name="twitter:title" content={`${room.name} | Baranda Restro Pokhara`} />
        <meta name="twitter:description" content={`Luxury ${room.name} accommodation with premium amenities in Pokhara, Nepal. Book your perfect stay.`} />
        <meta name="twitter:image" content={room.images[0]} />
        
        {/* STRUCTURED DATA - BREADCRUMB */}
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            "itemListElement": breadcrumbItems.map((item, index) => ({
              "@type": "ListItem",
              "position": index + 1,
              "name": item.name,
              "item": item.url
            }))
          })}
        </script>
        
        {/* STRUCTURED DATA - HOTEL ROOM */}
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "HotelRoom",
            "name": room.name,
            "description": room.description,
            "image": room.images,
            "url": pageUrl,
            "bed": {
              "@type": "BedDetails",
              "numberOfBeds": room.beds || 1,
              "type": room.bedType || "Queen"
            },
            "occupancy": {
              "@type": "QuantitativeValue",
              "maxValue": room.maxGuests || 2,
              "minValue": 1
            },
            "amenities": room.amenities || [
              "Air Conditioning", 
              "Free WiFi", 
              "Private Bathroom", 
              "Room Service"
            ],
            "numberOfRooms": room.rooms || 1,
            "floorSize": {
              "@type": "QuantitativeValue",
              "value": room.size || "30",
              "unitCode": "MTK"
            },
            "isPartOf": {
              "@type": "Hotel",
              "name": "Baranda Restro and Events",
              "description": "Premier lakeside hotel and restaurant offering luxury accommodation and event services in Pokhara, Nepal",
              "url": "https://barandarestro.com",
              "telephone": "+977-XXXXXXX",
              "priceRange": "$$",
              "address": {
                "@type": "PostalAddress",
                "streetAddress": "Lakeside",
                "addressLocality": "Pokhara",
                "addressRegion": "Gandaki",
                "postalCode": "33700",
                "addressCountry": "NP"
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
        
        {/* STRUCTURED DATA - LOCAL BUSINESS */}
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": ["Hotel", "LocalBusiness"],
            "name": "Baranda Restro and Events",
            "description": "Luxury hotel accommodation and fine dining restaurant in Pokhara, Nepal",
            "url": "https://barandarestro.com",
            "logo": "https://barandarestro.com/logo.png",
            "image": room.images[0],
            "telephone": "+977-XXXXXXX",
            "priceRange": "$$",
            "address": {
              "@type": "PostalAddress",
              "streetAddress": "Lakeside",
              "addressLocality": "Pokhara",
              "addressRegion": "Gandaki",
              "postalCode": "33700",
              "addressCountry": "NP"
            },
            "geo": {
              "@type": "GeoCoordinates",
              "latitude": "28.2096",
              "longitude": "83.9856"
            },
            "openingHours": "Mo-Su 00:00-23:59",
            "sameAs": [
              "https://www.facebook.com/barandarestro",
              "https://www.instagram.com/barandarestro",
              "https://twitter.com/barandarestro"
            ]
          })}
        </script>
      </Helmet>
      {/* ==================== END HELMET SEO SECTION ==================== */}

      <div className="min-h-screen pt-20 ">
        {/* Hero Section with Title */}
        <div className="bg-white">
          <div className="px-4 sm:px-6 md:px-8 lg:px-12 xl:px-24 py-8 ">
            <div className="max-w-7xl mx-auto">
              {/* Breadcrumb Navigation - Enhanced for SEO */}
              <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-md text-gray-600 pb-2">
                <Link to="/" className="hover:text-black transition-colors" aria-label="Go to homepage">
                  Home
                </Link>
                <span aria-hidden="true">/</span>
                <Link to="/rooms" className="hover:text-black transition-colors" aria-label="Browse all rooms">
                  Rooms & Suites
                </Link>
                <span aria-hidden="true">/</span>
                <span className="text-black font-medium" aria-current="page">
                  {room.name}
                </span>
              </nav>
              
              <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-8">
                <div className="flex-1">
                  {/* MAIN H1 HEADING */}
                  <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-light text-gray-900 mb-4" style={{fontFamily: 'Georgia, serif'}}>
                    {room.name}
                  </h1>
                  <p className="text-base sm:text-lg md:text-xl text-gray-600 max-w-4xl leading-relaxed">
                    {room.description}
                  </p>
                </div>
                
                {/* Book Now Button - Consistent across all screen sizes */}
                <div className="lg:self-start">
                  <button
                    onClick={handleBookNow}
                    className="bg-black rounded  text-white px-8 py-4 hover:bg-gray-900 transition-colors duration-300 font-medium text-lg flex items-center justify-center gap-2 w-full lg:w-auto"
                    aria-label={`Book ${room.name} now`}
                  >
                    <Calendar size={20} />
                    Book Now
                  </button>
                </div>
              </div>

            
            </div>
          </div>
        </div>

        {/* Main Image Section */}
        <div className="px-4 sm:px-6 md:px-8 lg:px-12 xl:px-24 ">
          <div className="max-w-7xl mx-auto">
            <div className="relative ">
              <img 
                src={mainImage} 
                alt={`${room.name} - Luxury hotel accommodation interior at Baranda Restro, Pokhara`}
                className="w-full h-64 sm:h-80 md:h-96 lg:h-[600px] object-cover"
              />
              
              {/* Thumbnail Strip */}
              <div className="mt-4 grid grid-cols-4 sm:grid-cols-6 md:grid-cols-8 lg:grid-cols-10 gap-2">
                {room.images.map((image, index) => (
                  <button
                    key={index}
                    onClick={() => setMainImage(image)}
                    className={`focus:outline-none rounded overflow-hidden transition-all ${
                      mainImage === image ? 'ring-2 ring-black scale-105' : 'opacity-70 hover:opacity-100'
                    }`}
                    aria-label={`View ${room.name} image ${index + 1}`}
                  >
                    <img 
                      src={image} 
                      alt={`${room.name} hotel room view ${index + 1} - Baranda Restro Pokhara`}
                      className="w-full h-16 sm:h-20 object-cover"
                    />
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Content Sections */}
        <div className="px-4 sm:px-6 md:px-8 lg:px-12 xl:px-24 pb-16">
          <div className="max-w-7xl mx-auto">
            <div className="bg-white rounded-lg shadow-sm">
              
              {/* Features - Collapsible */}
              {room.features && room.features.length > 0 && (
                <div className="border-b border-gray-200">
                  <button
                    onClick={() => toggleSection('features')}
                    className="w-full p-6 sm:p-8 md:p-12 flex items-center justify-between hover:bg-gray-50 transition-colors"
                    aria-expanded={expandedSections.features}
                    aria-label={`${expandedSections.features ? 'Collapse' : 'Expand'} room features section`}
                  >
                    <h2 className="text-2xl sm:text-3xl md:text-4xl font-light text-gray-900" style={{fontFamily: 'Georgia, serif'}}>
                      Room Features
                    </h2>
                    <ChevronDown 
                      size={28} 
                      className={`text-gray-500 transition-transform ${expandedSections.features ? 'transform rotate-180' : ''}`}
                      aria-hidden="true"
                    />
                  </button>
                  {expandedSections.features && (
                    <div className="px-6 sm:px-8 md:px-12 pb-8">
                      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                        {room.features.map((feature, index) => (
                          <div key={index} className="flex items-start gap-3">
                            <Check size={20} className="text-gray-600 flex-shrink-0 mt-1" aria-hidden="true" />
                            <span className="text-gray-700">{feature}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* Services and Room Amenities - Collapsible */}
              <div className="border-b border-gray-200">
                <button
                  onClick={() => toggleSection('amenities')}
                  className="w-full p-6 sm:p-8 md:p-12 flex items-center justify-between hover:bg-gray-50 transition-colors"
                  aria-expanded={expandedSections.amenities}
                  aria-label={`${expandedSections.amenities ? 'Collapse' : 'Expand'} room amenities section`}
                >
                  <h2 className="text-2xl sm:text-3xl md:text-4xl font-light text-gray-900" style={{fontFamily: 'Georgia, serif'}}>
                    Services and Room Amenities
                  </h2>
                  <ChevronDown 
                    size={28} 
                    className={`text-gray-500 transition-transform ${expandedSections.amenities ? 'transform rotate-180' : ''}`}
                    aria-hidden="true"
                  />
                </button>
                {expandedSections.amenities && (
                  <div className="px-6 sm:px-8 md:px-12 pb-8">
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                      {room.amenities.map((amenity, index) => (
                        <div key={index} className="flex items-start gap-3">
                          <Check size={20} className="text-gray-600 flex-shrink-0 mt-1" aria-hidden="true" />
                          <span className="text-gray-700">{amenity}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Entertainment - Collapsible */}
              <div>
                <button
                  onClick={() => toggleSection('entertainment')}
                  className="w-full p-6 sm:p-8 md:p-12 flex items-center justify-between hover:bg-gray-50 transition-colors"
                  aria-expanded={expandedSections.entertainment}
                  aria-label={`${expandedSections.entertainment ? 'Collapse' : 'Expand'} house rules section`}
                >
                  <h2 className="text-2xl sm:text-3xl md:text-4xl font-light text-gray-900" style={{fontFamily: 'Georgia, serif'}}>
                    HOUSE RULE
                  </h2>
                  <ChevronDown 
                    size={28} 
                    className={`text-gray-500 transition-transform ${expandedSections.entertainment ? 'transform rotate-180' : ''}`}
                    aria-hidden="true"
                  />
                </button>
                {expandedSections.entertainment && (
                  <div className="px-6 sm:px-8 md:px-12 pb-8">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <p className='py-4 font-medium'>NO SMOKING</p>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default RoomDetail;