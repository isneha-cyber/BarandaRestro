import { useState, useEffect } from 'react'
import './App.css'
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom'
import Navbar from './Components/Navbar'
import BacktoTop from './Components/BacktoTop'
import { Home } from './Pages/Home'
import Footer from './Components/Footer'
import Services from './Pages/Services'
import Aboutus from './Pages/Aboutus'
import Roomsuites from './Pages/Roomsuites'
import Contact from './Pages/Contact'
import Booking from './Pages/Booking'
import RoomDetail from './Components/RoomDetail'
import { HelmetProvider } from 'react-helmet-async'


// Smooth scrolling behavior setup
const setupSmoothScroll = () => {
  // Enable smooth scrolling for anchor links
  const anchors = document.querySelectorAll('a[href^="#"]');
  anchors.forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const href = this.getAttribute('href');
      
      // Only handle internal anchor links
      if (href.startsWith('#') && href.length > 1) {
        e.preventDefault();
        const targetId = href.substring(1);
        const targetElement = document.getElementById(targetId);
        
        if (targetElement) {
          targetElement.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
          });
        }
      }
    });
  });
};

// Scroll to top on route change
const ScrollToTop = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    // Scroll to top smoothly when route changes
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: 'smooth'
    });
    
    // Set up smooth scroll for anchor links
    setupSmoothScroll();
  }, [pathname]);

  return null;
};

// ScriptLoader Component
function ScriptLoader() {
  const location = useLocation();

  useEffect(() => {
    // Remove existing booking engine scripts and containers
    document.querySelectorAll('script[data-booking-engine]').forEach(s => s.remove());
    document.querySelectorAll('#be-search-form, #be-booking-form').forEach(c => c.innerHTML = '');

    // Add new booking engine script
    const script = document.createElement('script');
    script.type = 'text/javascript';
    script.setAttribute('data-booking-engine', 'true');
    script.innerHTML = `!function(e,n){
      var t="bookingengine",o="integration",i=e[t]=e[t]||{},a=i[o]=i[o]||{},r="_cq",c="_loader",d="getElementsByTagName";
      if(n=n||[],a[r]=a[r]?a[r].concat(n):n,!a[c]){a[c]=!0;var l=e.document,g=l[d]("head")[0]||l[d]("body")[0];
      !function n(i){if(0!==i.length){var a=l.createElement("script");a.type="text/javascript",a.async=!0,a.src="https://"+i[0]+"/integration/loader.js",
      a.onerror=a.onload=function(n,i){return function(){e[t]&&e[t][o]&&e[t][o].loaded||(g.removeChild(n),i())}}(a,(function(){n(i.slice(1,i.length))})),g.appendChild(a)}}(
      ["np-ibe.hopenapi.com","ibe.hopenapi.com","ibe.behopenapi.com"])}}(window,[
        ["setContext","BE-INT-gatewayhimalayaresort-com_2025-11-19","en"],
        ["embed","booking-form",{container:"be-booking-form"}],
        ["embed","search-form",{container:"be-search-form"}]
    ]);`;
    document.head.appendChild(script);

    return () => { script.remove(); };
  }, [location.pathname]);

  return null;
}

function App() {
  const [count, setCount] = useState(0);

  // Initialize smooth scroll on component mount
  useEffect(() => {
    // Add CSS for smooth scroll behavior
    const style = document.createElement('style');
    style.textContent = `
      html {
        scroll-behavior: smooth;
      }
      @media screen and (prefers-reduced-motion: reduce) {
        html {
          scroll-behavior: auto;
        }
      }
    `;
    document.head.appendChild(style);
    
    // Set up smooth scroll
    setupSmoothScroll();

    return () => {
      document.head.removeChild(style);
    };
  }, []);

  // Function to scroll to top (can be called from anywhere)
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  // Function to scroll to a specific element
  const scrollToElement = (elementId, offset = 0) => {
    const element = document.getElementById(elementId);
    if (element) {
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };
  




  return (
    <>
    <HelmetProvider>
      <BrowserRouter>
        
        <Navbar/>
        <BacktoTop/>
        {/* Scroll to top on route change */}
        <ScrollToTop />
        {/* Add ScriptLoader component here */}
        <ScriptLoader />
        <Routes>
          {/* Only one route for root path */}
          <Route path="/" element={<Home />} />
          
          <Route path="/services" element={<Services/>} />
          <Route path="/about" element={<Aboutus />} />
          <Route path="/rooms" element={<Roomsuites />} />
          
          {/* Individual room detail pages */}
          <Route path="/rooms/:slug" element={<RoomDetail />} />
          
          <Route path='/contact' element={<Contact />} />
          <Route path='/booking' element={<Booking/>} />
        </Routes>
        <Footer/>
       
      </BrowserRouter>
      </HelmetProvider>
    </>
  )
}

export default App