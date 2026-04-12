import React, { useEffect } from 'react'
import { Helmet } from 'react-helmet-async'
import Hero from '../Components/Hero'
import About from '../Components/About'
import Rooms from '../Components/Rooms'
import Amenities from '../Components/Amenities'
import Nearby from '../Components/Nearby'
import Testimonial from '../Components/Testimonial'

export const Home = () => {
  const BookingEngineScript = () => {
      useEffect(() => {
          document.querySelectorAll('script[data-booking-engine]').forEach(s => s.remove());
          document.querySelectorAll('#be-booking-form, #be-search-form').forEach(c => c.innerHTML = '');
  
          const scriptContent = `
              !function(e,n){
                  var t="bookingengine",o="integration",i=e[t]=e[t]||{},a=i[o]=i[o]||{},r="__cq",c="__loader",d="getElementsByTagName";
                  if(n=n||[],a[r]=a[r]?a[r].concat(n):n,!a[c]){a[c]=!0;var l=e.document,g=l[d]("head")[0]||l[d]("body")[0];
                  !function n(i){if(0!==i.length){var a=l.createElement("script");a.type="text/javascript",a.async=!0,a.src="https://"+i[0]+"/integration/loader.js",
                  a.onerror=a.onload=function(n,i){return function(){e[t]&&e[t][o]&&e[t][o].loaded||(g.removeChild(n),i())}}(a,(function(){n(i.slice(1,i.length))})),g.appendChild(a)}}(
                  ["np-ibe.hopenapi.com","ibe.hopenapi.com","ibe.behopenapi.com"])}}(window, [
                        ["setContext", "BE-INT-barandarestro-com_2025-11-19", "en"],
                      ['embed', 'booking-form', { container: 'be-booking-form' }],
                      ['embed', 'search-form', { container: 'be-search-form' }]
                  ]);
          `;
  
          const script = document.createElement("script");
          script.type = "text/javascript";
          script.async = true;
          script.setAttribute("data-booking-engine", "true");
          script.textContent = scriptContent.trim();
          document.body.appendChild(script);
  
          return () => {
              if (script.parentNode) script.parentNode.removeChild(script);
          };
      }, []);
  
      return (<></>);
  };
  
  return (
    <>
      <Helmet>
        {/* Primary Meta Tags */}
        <title>Baranda Restro & Events-Offical Website | Nepali Dining & Hotel in Pokhara</title>
<meta name="description" content="Experience authentic Nepali cuisine & luxury accommodation at Baranda Restro & Events in Pokhara. Traditional flavors, warm hospitality, premium facilities." />
        <meta name="keywords" content="Baranda Restro Pokhara, Nepali restaurant, luxury accommodation Pokhara, event venue Nepal, authentic dining, traditional cuisine, Pokhara hotel, wedding venue" />
        
      
        
        {/* Open Graph / Facebook */}
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://barandarestro.com/" />
        <meta property="og:title" content="Baranda Restro & Events | Authentic Nepali Dining Experience" />
        <meta property="og:description" content="Immerse yourself in authentic Nepali dining prepared by local chefs from the community. Enjoy traditional cuisine, luxury rooms, and warm hospitality." />
        <meta property="og:image" content="https://barandarestro.com/images/main.jpg" />
        
        {/* Twitter */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Baranda Restro & Events | Authentic Nepali Dining Experience" />
        <meta name="twitter:description" content="Immerse yourself in authentic Nepali dining prepared by local chefs from the community. Enjoy traditional cuisine, luxury rooms, and warm hospitality." />
        <meta name="twitter:image" content="https://barandarestro.com/images/main.jpg" />
        
        {/* Structured Data / JSON-LD */}
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "WebPage",
            "name": "Baranda Restro & Events Home",
            "description": "Authentic Nepali dining restaurant and luxury accommodation offering traditional cuisine and premium facilities",
            "url": "https://barandarestro.com/",
            "image": "https://barandarestro.com/images/main.jpg",
            "mainEntity": {
              "@type": ["Restaurant", "Hotel"],
              "name": "Baranda Restro & Events",
              "description": "Authentic Nepali dining experience with luxury accommodation, featuring locally-inspired cuisine prepared by community chefs",
              "servesCuisine": "Nepali, Traditional",
              "hasMenu": "Traditional Nepali cuisine",
              "address": {
                "@type": "PostalAddress",
                "addressCountry": "Nepal"
              },
              "amenities": [
                "Ice Cream Point",
                "Coffee Point", 
                "Meeting Hall",
                "WiFi",
                "Modern Rooms",
                "Event Spaces"
              ]
            }
          })}
        </script>
        // ADD THIS SECOND script tag in Helmet:
<script type="application/ld+json">
{JSON.stringify({
  "@context": "https://schema.org",
  "@type": "Organization",
  "name": "Baranda Restro & Events",
  "url": "https://barandarestro.com/",
  "logo": "https://barandarestro.com/logo.png",
  "sameAs": [
    "https://facebook.com/barandarestro",
    "https://instagram.com/baranda.restro",
    "https://x.com/account"
  ],
  "contactPoint": {
    "@type": "ContactPoint",
    "telephone": "+977-66-590688",
    "contactType": "Customer Service",
    "areaServed": "NP",
    "availableLanguage": ["English", "Nepali"]
  }
})}
</script>
      </Helmet>
  
      <Hero/>
      <About/>
      <Rooms/>
      <Amenities/>
      <Testimonial/>
      <Nearby/>
      <BookingEngineScript />
    </>
  )
}