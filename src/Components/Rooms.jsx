import React from 'react'
import { Link } from 'react-router-dom';

const Rooms = () => {
  const rooms = [
    {
      id: 1,
      title: "Deluxe Room",
      description: "Queen size bed, up to 3 guests",
      image: "/images/deluxe.jpg",
      alt: "Deluxe room with traditional Nepali decor",
      price: "Rs. 5000"
    },
    {
      id: 2,
      title: "Executive Suite",
      description: "King size bed, separate living area, up to 2 guests",
      image: "/images/executive.jpg",
      alt: "Executive suite with mountain view",
       price: "Rs. 5000"
    },
    {
      id: 3,
      title: "Superior Room",
      description: "Twin beds or king size bed, up to 3 guests",
      image: "/images/superior.jpg",
      alt: "Superior room with balcony",
       price: "Rs. 5000"
    }
  ];

  return (
    <section className="py-8 sm:py-12 md:py-16 lg:py-24 px-4 sm:px-6 md:px-8 lg:px-12 xl:px-24">
      {/* Header Section */}
      <div className="mb-6 md:mb-10 lg:mb-16">
        <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl   text-gray-900 mb-3 md:mb-4">
          Exclusive Rooms and Suites
        </h2>
        
        <div className="flex flex-col lg:flex-row lg:justify-between lg:items-start gap-4 md:gap-6 mt-8">
          <p className="text-sm sm:text-base md:text-lg text-gray-600 max-w-2xl">
            Relax in our thoughtfully designed rooms, where comfort meets traditional Nepali charm.
            Wake up to serene surroundings and breathtaking sights that connect you with nature and culture.
          </p>
          
          <Link 
            to="/rooms"
            className="group flex items-center gap-2 text-sm sm:text-base md:text-md  uppercase tracking-wider text-gray-900 hover:text-gray-700 transition-colors self-start mt-2 md:mt-0"
            aria-label="Select accommodation"
          >
            Select Accommodation
            <span className="flex items-center justify-center w-6 h-6 sm:w-7 sm:h-7 md:w-8 md:h-8 border border-gray-900 rounded-full group-hover:border-gray-700 group-hover:translate-x-1 transition-all duration-300">
              <span className="transform group-hover:translate-x-0.5 transition-transform text-sm sm:text-base">→</span>
            </span>
          </Link>
        </div>
      </div>

      {/* Rooms Grid - Improved Responsiveness */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5 md:gap-6 lg:gap-8 xl:gap-12">
        {rooms.map((room) => (
          <div 
            key={room.id}
            className=""
          >
            {/* Image Container with Responsive Height */}
            <div className="relative overflow-hidden  mb-3 md:mb-4">
              <img 
                className=" w-full h-[40vh] sm:h-[50vh] md:h-[60vh] lg:h-[70vh] object-cover transition-transform duration-500 group-hover:scale-105"
                src={room.image}
                alt={room.alt}
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </div>

            {/* Room Info - Improved Responsive Layout */}
            <div className="  sm:gap-3 md:gap-4">
              <div className="flex-1 min-w-0"> {/* Added min-w-0 to prevent text overflow */}
                <h3 className="text-base sm:text-2xl  font-semibold uppercase text-gray-900 mb-1 line-clamp-1">
                  {room.title}
                </h3>
                <p className="text-xs sm:text-sm md:text-lg text-gray-600 line-clamp-2">
                  {room.description}
                </p>

                <Link to={`/rooms`}>
                  <button className='text-white bg-[#a1503a] mt-4 cursor-pointer rounded'>
                    <p className='text-lg px-2 py-1'>View Details</p>
                  </button>
                </Link>
              </div>
              
              
            </div>
          </div>
        ))}
      </div>

      {/* View All Button - Better Responsive Handling */}
      {/* <div className="mt-6 md:mt-10 text-center lg:hidden">
        <button 
          className="inline-flex items-center gap-2 px-4 sm:px-6 py-2.5 sm:py-3 bg-gray-900 text-white rounded-full hover:bg-gray-800 transition-colors text-sm sm:text-base font-medium"
          aria-label="View all rooms and suites"
        >
          View All Rooms
          <span className="inline-block w-5 h-5 sm:w-6 sm:h-6 border border-white rounded-full flex items-center justify-center text-xs sm:text-sm">
            →
          </span>
        </button>
      </div> */}


        
    </section>
  )
}

export default Rooms