import React, { useState, useEffect } from 'react';

const testimonials = [
  {
    id: 1,
    text: "An unforgettable dining experience! The ambiance, the service, and especially the local-inspired cuisine made our anniversary celebration perfect. We can't wait to return.",
    author: "Samundra Ghimire",
  },
  {
    id: 2,
    text: "Our stay was absolute perfection. From the luxurious room with mountain views to the impeccable hospitality, every detail was considered. This hotel is a true sanctuary.",
    author: "Nisha Gurung",
  },
  {
    id: 3,
    text: "The flavors here are exceptional! As a frequent traveler, I can confidently say this restaurant serves the most inventive and delicious food in the region. A must-visit.",
    author: "Shaiyam Shrestha",
  }
];

export default function TestimonialSection() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  // Auto slide every 5 seconds
  useEffect(() => {
    if (isPaused) return;
    
    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => 
        prevIndex === testimonials.length - 1 ? 0 : prevIndex + 1
      );
    }, 5000);

    return () => clearInterval(interval);
  }, [isPaused]);

  const handleDotClick = (index) => {
    setCurrentIndex(index);
  };

  const nextSlide = () => {
    setCurrentIndex((prevIndex) => 
      prevIndex === testimonials.length - 1 ? 0 : prevIndex + 1
    );
  };

  const prevSlide = () => {
    setCurrentIndex((prevIndex) => 
      prevIndex === 0 ? testimonials.length - 1 : prevIndex - 1
    );
  };

  return (
    <div className="pt-12 md:pt-16 lg:pt-24">
      <div 
        className="bg-[#9e4f39] flex items-center justify-center p-4 md:p-6 "
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
      >
        <div className="max-w-5xl w-full text-center relative py-12 md:py-16 lg:py-24 px-4 sm:px-6">
          {/* Header - Responsive adjustments */}
          <div className="mb-8 md:mb-12 ">
            <p className="text-white text-base sm:text-lg md:text-xl lg:text-2xl  tracking-[0.1em] md:tracking-[0.15em] lg:tracking-[0.2em] mb-2 md:mb-4">
              CLIENT
            </p>
            <h2 className="text-white text-3xl sm:text-4xl md:text-5xl  mb-6 md:mb-10 lg:mb-12">
              TESTIMONIAL
            </h2>
          </div>

          {/* Testimonial Content - Desktop Layout (unchanged for large screens) */}
          <div className="hidden lg:block">
            {/* Main Current Testimonial */}
            <div className="space-y-2 transition-opacity duration-500">
              <p className="text-white text-4xl italic min-h-[180px]">
                "{testimonials[currentIndex].text}"
              </p>
              
              <div>
                <p className="text-white text-lg font-normal tracking-wide mb-1 uppercase">
                  {testimonials[currentIndex].author}
                </p>
               
              </div>
            </div>

            {/* Navigation Dots */}
            <div className="flex justify-center items-center space-x-4 mt-8">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => handleDotClick(index)}
                  className={`w-3 h-3 rounded-full transition-all duration-300 ${
                    index === currentIndex 
                      ? 'bg-white scale-110' 
                      : 'bg-white/50 hover:bg-white/80'
                  }`}
                  aria-label={`Go to testimonial ${index + 1}`}
                />
              ))}
            </div>
          </div>

          {/* Testimonial Content - Tablet Layout (768px to 1023px) */}
          <div className="hidden md:block lg:hidden">
            {/* Main Current Testimonial for Tablet */}
            <div className="space-y-6 transition-opacity duration-500">
              <p className="text-white text-2xl md:text-3xl italic min-h-[140px] md:min-h-[160px] px-4">
                "{testimonials[currentIndex].text}"
              </p>
              
              <div>
                <p className="text-white text-base md:text-lg font-normal tracking-wide mb-1 uppercase">
                  {testimonials[currentIndex].author}
                </p>
                <p className="text-white/80 text-sm">
                  {testimonials[currentIndex].position}
                </p>
              </div>
            </div>

            {/* Navigation Dots for Tablet */}
            <div className="flex justify-center items-center space-x-3 md:space-x-4 mt-8 md:mt-10">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => handleDotClick(index)}
                  className={`w-2.5 h-2.5 md:w-3 md:h-3 rounded-full transition-all duration-300 ${
                    index === currentIndex 
                      ? 'bg-white scale-110' 
                      : 'bg-white/50 hover:bg-white/80'
                  }`}
                  aria-label={`Go to testimonial ${index + 1}`}
                />
              ))}
            </div>

            {/* Navigation Arrows for Tablet */}
            <div className="flex justify-between items-center mt-8 md:mt-10">
              <button 
                onClick={prevSlide}
                className="text-white text-base md:text-lg hover:text-white/80 transition-colors px-4 py-2"
                aria-label="Previous testimonial"
              >
                ← Prev
              </button>
              <button 
                onClick={nextSlide}
                className="text-white text-base md:text-lg hover:text-white/80 transition-colors px-4 py-2"
                aria-label="Next testimonial"
              >
                Next →
              </button>
            </div>
          </div>

          {/* Testimonial Content - Mobile Layout (below 768px) */}
          <div className="md:hidden">
            {/* Carousel Container */}
            <div className="overflow-hidden">
              <div 
                className="flex transition-transform duration-500 ease-in-out"
                style={{ transform: `translateX(-${currentIndex * 100}%)` }}
              >
                {testimonials.map((testimonial) => (
                  <div 
                    key={testimonial.id}
                    className="w-full flex-shrink-0 px-2 sm:px-4"
                  >
                    <div className="space-y-6">
                      <p className="text-white text-base sm:text-lg italic min-h-[120px] sm:min-h-[140px]">
                        "{testimonial.text}"
                      </p>
                      
                      <div>
                        <p className="text-white text-sm sm:text-base font-normal tracking-wide mb-1 uppercase">
                          {testimonial.author}
                        </p>
                        <p className="text-white/80 text-xs sm:text-sm">
                          {testimonial.position}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Mobile Navigation Dots */}
            <div className="flex justify-center items-center space-x-3 mt-8 sm:mt-10">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => handleDotClick(index)}
                  className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${
                    index === currentIndex 
                      ? 'bg-white scale-110' 
                      : 'bg-white/50 hover:bg-white/80'
                  }`}
                  aria-label={`Go to testimonial ${index + 1}`}
                />
              ))}
            </div>

            {/* Mobile Navigation Arrows */}
            {/* <div className="flex justify-between items-center mt-6 sm:mt-8">
              <button 
                onClick={prevSlide}
                className="text-white text-sm sm:text-base hover:text-white/80 transition-colors px-3 sm:px-4 py-2"
                aria-label="Previous testimonial"
              >
                ← Prev
              </button>
              <button 
                onClick={nextSlide}
                className="text-white text-sm sm:text-base hover:text-white/80 transition-colors px-3 sm:px-4 py-2"
                aria-label="Next testimonial"
              >
                Next →
              </button>
            </div> */}
          </div>

          {/* Desktop Navigation Arrows (hidden on mobile/tablet) */}
          {/* <div className="hidden lg:flex justify-between items-center absolute top-1/2 left-0 right-0 -translate-y-1/2">
            <button 
              onClick={prevSlide}
              className="text-white text-2xl hover:text-white/80 transition-colors -ml-4"
              aria-label="Previous testimonial"
            >
              ←
            </button>
            <button 
              onClick={nextSlide}
              className="text-white text-2xl hover:text-white/80 transition-colors -mr-4"
              aria-label="Next testimonial"
            >
              →
            </button>
          </div> */}
        </div>
      </div>
    </div>
  );
}