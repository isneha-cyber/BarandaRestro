import React, { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    setFormData({ name: '', email: '', message: '' });
    alert('Thank you for your message! We\'ll get back to you soon.');
  };

  return (
    <>
      <Helmet>
<title>Contact Baranda Restro & Events - Offical Website</title>    
    <meta name="description" content="Contact Baranda Restro & Events for reservations, event bookings, and inquiries about our authentic Nepali dining services in Lamjung, Nepal." />
        <meta name="keywords" content="contact Baranda Restro, event booking Lamjung, restaurant reservation, catering service Nepal, wedding venue Pokhara, corporate event venue" />
        
        {/* SINGLE Canonical */}
        <link rel="canonical" href="https://barandarestro.com/contact" />
        
        {/* Open Graph / Facebook */}
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://barandarestro.com/contact" />
        <meta property="og:title" content="Contact Baranda Restro & Events | Lamjung's Premier Dining Venue" />
        <meta property="og:description" content="Reach out to Baranda Restro & Events for reservations, event bookings, and inquiries about our dining services in Lamjung, Nepal." />
        <meta property="og:image" content="https://barandarestro.com/images/main.jpg" />

        {/* Twitter */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Contact Baranda Restro & Events | Lamjung's Premier Dining Venue" />
        <meta name="twitter:description" content="Reach out to Baranda Restro & Events for reservations, event bookings, and inquiries about our dining services in Lamjung, Nepal." />
        <meta name="twitter:image" content="https://barandarestro.com/images/main.jpg" />

        {/* Schema.org structured data */}
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "ContactPage",
            "name": "Contact Baranda Restro & Events",
            "description": "Contact page for Baranda Restro & Events in Lamjung, Nepal",
            "url": "https://barandarestro.com/contact",
            "mainEntity": {
              "@type": "Restaurant",
              "name": "Baranda Restro and Events",
              "description": "Premier restaurant and event venue in Lamjung, Nepal offering fine dining and event hosting services",
              "address": {
             "@type": "GeoCoordinates",
                  "latitude": "28.2096", 
  "longitude": "83.9856",
                "addressLocality": "Lamjung",
                "addressRegion": "Gandaki Province",
                "addressCountry": "Nepal"
              },
              "contactPoint": {
                "@type": "ContactPoint",
                "contactType": "Customer Service",
                "telephone": "+977-066-590688",
                "email": "lodge@barandarestro.com",
                "availableLanguage": ["English", "Nepali"]
              },
              "servesCuisine": ["Nepali", "Continental", "Asian"],
              "openingHours": "Mo-Su 10:00-22:00",
              "priceRange": "$$",
              "amenities": [
                "Event Halls",
                "Party Venue",
                "Fine Dining",
                "Catering Services",
                "Parking"
              ]
            }
          })}
        </script>
      </Helmet>

      <div className="min-h-screen bg-white">
        <div className="px-4 sm:px-6 lg:px-8 py-8 sm:py-12 lg:py-16">
          {/* Hero Section */}
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-12 lg:mb-16 mt-18 ">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-light text-gray-900 mb-4 sm:mb-6 leading-tight">
                Contact Us
              </h1>
              <p className="text-lg sm:text-xl text-gray-600 max-w-3xl mx-auto px-4">
                Get in touch with Baranda Restro & Events. Whether you're planning an event, making a reservation, or have questions about our services, we're here to help you create unforgettable experiences.
              </p>
            </div>

            {/* Hero Image */}
            <div className="mb-12 lg:mb-16">
              <div className="relative h-64 sm:h-80 md:h-96 lg:h-[500px] overflow-hidden">
                <img
                  src="/images/rooms/executive/exe-4.jpg"
                  alt="Baranda Restro & Events dining area interior"
                  className="w-full h-full object-cover object-center transition-transform duration-500 hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
              </div>
            </div>

            {/* Contact Information Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 mb-16 lg:mb-20">
              {/* Left Column - Contact Info */}
              <div className="space-y-10">
                <div className="border-t lg:border-0 lg:pt-0 pt-8">
                  <h2 className="text-2xl sm:text-3xl font-light text-gray-900 mb-2">
                    Send us a Message
                  </h2>
                  <p className="text-gray-600 mb-8">
                    Have questions or ready to plan your event? Fill out the form below and our team will get back to you within 24 hours.
                  </p>
                  
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div>
                      <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
                        Your Name *
                      </label>
                      <input
                        type="text"
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 border border-gray-300 focus:outline-none focus:ring-2 focus:ring-gray-800 focus:border-transparent transition-all duration-200 text-gray-900 placeholder-gray-500"
                        placeholder="Enter your full name"
                      />
                    </div>
                    
                    <div>
                      <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 border border-gray-300 focus:outline-none focus:ring-2 focus:ring-gray-800 focus:border-transparent transition-all duration-200 text-gray-900 placeholder-gray-500"
                        placeholder="Enter your email address"
                      />
                    </div>
                    
                    <div>
                      <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-2">
                        Your Message *
                      </label>
                      <textarea
                        id="message"
                        name="message"
                        value={formData.message}
                        onChange={handleChange}
                        required
                        rows="5"
                        className="w-full px-4 py-3 border border-gray-300  focus:outline-none focus:ring-2 focus:ring-gray-800 focus:border-transparent transition-all duration-200 text-gray-900 placeholder-gray-500 resize-none"
                        placeholder="Tell us about your inquiry, event details, or reservation request..."
                      />
                    </div>
                    
                    <button
                      type="submit"
                      className="w-full lg:w-auto px-8 py-4 rounded bg-gray-900 text-white font-medium text-sm hover:bg-gray-800 transition-all duration-300  shadow-md hover:shadow-lg"
                    >
                      Send Message
                    </button>
                  </form>
                </div>


                {/* Social Links - Mobile Only */}
                <div className="lg:hidden pt-6 border-t border-gray-200">
                  <h3 className="text-xl font-light text-gray-900 mb-4">Connect With Us</h3>
                  <div className="flex gap-6">
                    <a href="#" className="text-gray-600 hover:text-gray-900 transition-colors duration-200">
                      Facebook
                    </a>
                    <a href="#" className="text-gray-600 hover:text-gray-900 transition-colors duration-200">
                      Instagram
                    </a>
                    <a href="#" className="text-gray-600 hover:text-gray-900 transition-colors duration-200">
                      Twitter
                    </a>
                  </div>
                </div>
              </div>

              {/* Right Column - Contact Form */}
              <div>
               {/* Map Section */}
            <div className="mb-16 lg:mb-20">
              <div className="mb-8">
                <h2 className="text-2xl sm:text-3xl font-light text-gray-900 mb-4">
                  Find Us
                </h2>
                <p className="text-gray-600 max-w-3xl">
                  Visit us at our Lamjung location. We're conveniently situated with beautiful views and easy access. Use the map below for directions.
                </p>
              </div>
              
              <div className="relative w-full h-64 sm:h-80 md:h-96 lg:h-[500px] overflow-hidden ">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3515.0484823777783!2d84.37117227494217!3d28.23620810196879!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3995731f93bcea3b%3A0x50ce4266233af533!2sBaranda%20Restro%20and%20Events!5e0!3m2!1sen!2snp!4v1768978061402!5m2!1sen!2snp"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen=""
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className=" hover:grayscale-0 transition-all duration-500"
                  title="Baranda Restro & Events Location in Lamjung, Nepal"
                />
              </div>
            </div>
              
              </div>
            </div>

           

         
          </div>
        </div>
      </div>
    </>
  );
}