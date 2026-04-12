import React, { useState, useEffect } from 'react';

const Nearby = () => {
  const images = [
    {
      id: 1,
      url: "images/bhujung.jpg",
      alt: "Luxury bedroom with mountain view",
      span: "md:col-span-1 md:row-span-1"
    },
    {
      id: 2,
      url: "images/puranokot.jpg",
      alt: "Infinity pool with mountain backdrop",
      span: "md:col-span-2 md:row-span-1"
    },
    {
      id: 3,
      url: "images/lamjung.jpg",
      alt: "Mountain cliff view",
      span: "md:col-span-1 md:row-span-1"
    },
    {
      id: 4,
      url: "images/ghalegaun.jpg",
      alt: "Modern bathroom with natural light",
      span: "md:col-span-1 md:row-span-1"
    },
    {
      id: 5,
      url: "images/khaulepani.jpg",
      alt: "Outdoor dining terrace",
      span: "md:col-span-1 md:row-span-1"
    },
    {
      id: 6,
      url: "images/rainaskot.jpg",
      alt: "Luxury villa with pool",
      span: "md:col-span-2 md:row-span-1"
    }
  ];

  const [currentSlide, setCurrentSlide] = useState(0);
  const [isMobile, setIsMobile] = useState(false);

  // Check if screen is mobile
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };
    
    checkMobile();
    window.addEventListener('resize', checkMobile);
    
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  // Auto slide for mobile
  useEffect(() => {
    if (!isMobile) return;
    
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % images.length);
    }, 3000);
    
    return () => clearInterval(interval);
  }, [isMobile, images.length]);

  // Manual slide navigation
  const goToSlide = (index) => {
    setCurrentSlide(index);
  };

  const goToNextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % images.length);
  };

  const goToPrevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + images.length) % images.length);
  };

  return (
    <div className="pt-8 sm:pt-12 md:pt-16 lg:py-24 px-4 sm:px-6 md:px-8 lg:px-12 xl:px-24 pb-24 text-center">
      <h2 className='text-3xl md:text-5xl mb-8'>Nearby Attractions</h2>
      <p className='text-sm md:text-base lg:text-lg mt-4 text-gray-600 max-w-2xl mx-auto'>
        When you travel and relax you can't miss the new discoveries tour, our hotel has a guided tour for
        tourists to explore the city, enjoy your stay one by one. fully, discover new things. What you need
        to do is keep your spirits up and enjoy your vacation to the fullest.
      </p>
      
      <div className="flex justify-center mt-8 mb-12">
        <a href="https://www.instagram.com/baranda.restro/" 
        target="_blank" 
  rel="noopener noreferrer"
  className="flex items-center gap-2 text-xs sm:text-lg font-medium justify-center uppercase tracking-wider hover:gap-4 transition-all group">
          SEE MORE ON INSTAGRAM
          <span className=" w-6 h-6 sm:w-7 sm:h-7 border-2 border-black rounded-full flex items-center justify-center group-hover:translate-x-1 transition-transform">
            →
          </span>
        </a>
      </div>

      {/* Mobile Slider */}
      <div className="md:hidden py-4 px-4">
        <div className="relative overflow-hidden ">
          {/* Slider Container */}
          <div 
            className="flex transition-transform duration-500 ease-in-out"
            style={{ transform: `translateX(-${currentSlide * 100}%)` }}
          >
            {images.map((image) => (
              <div
                key={image.id}
                className="w-full flex-shrink-0"
              >
                <div className="relative w-full h-64 sm:h-80 overflow-hidden ">
                  <img
                    src={image.url}
                    alt={image.alt}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-black opacity-0 hover:opacity-20 transition-opacity duration-300"></div>
                </div>
              </div>
            ))}
          </div>

          {/* Navigation Arrows */}
          <button
            onClick={goToPrevSlide}
            className="absolute left-2 top-1/2 transform -translate-y-1/2 bg-white/80 hover:bg-white p-2 rounded-full  transition-all"
            aria-label="Previous slide"
          >
            <span className="text-xl">←</span>
          </button>
          <button
            onClick={goToNextSlide}
            className="absolute right-2 top-1/2 transform -translate-y-1/2 bg-white/80 hover:bg-white p-2 rounded-full  transition-all"
            aria-label="Next slide"
          >
            <span className="text-xl">→</span>
          </button>

          {/* Dots Indicator */}
          <div className="flex justify-center mt-4 space-x-2">
            {images.map((_, index) => (
              <button
                key={index}
                onClick={() => goToSlide(index)}
                className={`w-2 h-2 rounded-full transition-all ${
                  index === currentSlide 
                    ? 'bg-black w-4' 
                    : 'bg-gray-300 hover:bg-gray-400'
                }`}
                aria-label={`Go to slide ${index + 1}`}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Desktop Grid Layout (unchanged) */}
      <div className="hidden md:block py-4 md:py-8 px-6 lg:px-12 xl:px-24">
        <div className="">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            {images.map((image) => (
              <div
                key={image.id}
                className={`${image.span} overflow-hidden transition-all duration-300 group cursor-pointer`}
              >
                <div className="relative w-full h-full">
                  <img
                    src={image.url}
                    alt={image.alt}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-black opacity-0 group-hover:opacity-20 transition-opacity duration-300"></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Nearby;