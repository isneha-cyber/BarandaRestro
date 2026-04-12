import React, { useState, useEffect } from 'react';
import { ChevronDown, ChevronLeft, ChevronRight } from 'lucide-react';

const Hero = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  
  const images = [
    {
      src: "images/hero3.jpg",
      alt: "Luxury villa with pool",
      className: "md:col-span-1"
    },
    {
      src: "images/hero.jpg",
      alt: "Mountain landscape",
      className: "md:col-span-2 lg:col-span-1"
    },
    {
      src: "images/hero2.jpg",
      alt: "Infinity pool with mountain view",
      className: "md:col-span-1 lg:col-span-1"
    }
  ];

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev === images.length - 1 ? 0 : prev + 1));
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev === 0 ? images.length - 1 : prev - 1));
  };

  // Auto-slide for small screens (optional)
  useEffect(() => {
    const interval = setInterval(() => {
      nextSlide();
    }, 5000);
    
    return () => clearInterval(interval);
  }, [currentSlide]);

  return (
    <div className="pt-16 sm:pt-20">
      {/* Hero Text Section */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:pt-16 lg:pt-24 text-center">
        <h1 className="text-md sm:text-lg font-semibold uppercase mb-4 sm:mb-6 text-gray-600">
          Brewed Perfection, Served Serenely
        </h1>
        
        <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-8xl text-[#a1503a] mb-6 sm:mb-8">
          Welcome to Baranda <br className="hidden sm:block" /> Restro & Events
        </h2>
        
        <p className="text-md sm:text-lg font-semibold uppercase mb-6 sm:mb-8 text-gray-700">
          SELECT YOUR STAY
        </p>
        <a href="/rooms">
        <button 
          className="w-10 h-10 sm:w-12 sm:h-12 md:w-14 md:h-14 rounded-full border border-gray-300 flex items-center justify-center mx-auto hover:bg-gray-50 transition-colors"
          aria-label="Scroll down"
        >
          <ChevronDown size={20} className="sm:w-6 sm:h-6 text-gray-600" />
        </button>
        </a>
      </div>

      {/* Small Screen Slider (Mobile) */}
      <div className="md:hidden relative">
        <div className="overflow-hidden">
          <div 
            className="flex transition-transform duration-500 ease-in-out"
            style={{ transform: `translateX(-${currentSlide * 100}%)` }}
          >
            {images.map((image, index) => (
              <div 
                key={index}
                className="w-full flex-shrink-0"
              >
                <div className="relative h-64 sm:h-80 overflow-hidden group mx-4">
                  <img 
                    src={image.src} 
                    alt={image.alt}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    loading="lazy"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
        
   
        {/* Slider Dots Indicator */}
        <div className="flex justify-center mt-4 space-x-2">
          {images.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentSlide(index)}
              className={`w-2 h-2 rounded-full transition-all ${
                index === currentSlide ? 'bg-[#a1503a] w-4' : 'bg-gray-300'
              }`}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>
      </div>

      {/* Large Screen Grid (Hidden on mobile) */}
      <div className="hidden md:grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="relative h-64 sm:h-80 lg:h-[70vh] overflow-hidden group md:col-span-1">
          <img 
            src="images/hero3.jpg" 
            alt="Luxury villa with pool"
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
            loading="lazy"
          />
        </div>
        
        <div className="relative h-64 sm:h-80 lg:h-[70vh] overflow-hidden group md:col-span-2">
          <img 
            src="images/hero.jpg" 
            alt="Mountain landscape"
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
            loading="lazy"
          />
        </div>
        
        <div className="relative h-64 sm:h-80 lg:h-[70vh] overflow-hidden group md:col-span-1">
          <img 
            src="images/hero2.jpg" 
            alt="Infinity pool with mountain view"
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
            loading="lazy"
          />
        </div>
      </div>
    
        
  <div className="px-4 sm:px-6   pt-12">
      <div id="block-search"><div id="be-search-form" class="be-container">
     
      </div></div> </div>
       
    </div>
  );
};

export default Hero;