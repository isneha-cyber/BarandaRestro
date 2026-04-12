import React from 'react'
import { Link } from 'react-router-dom'



const Footer = () => {
  const associates = [
    { 
      name: 'Booking.com', 
      src: '/images/booking.png', 
      height: 'h-16 sm:h-9 md:h-11 lg:h-16',
      href: "https://www.booking.com/searchresults.html?ss=baranda+restro+and+events&label=gen173bo-10CAEoggI46AdIM1gDaKsBiAEBmAEzuAEXyAEM2AED6AEB-AEBiAIBmAICqAIBuAKR87jKBsACAdICJGU4Zjk3NzQ1LWUzN2YtNDZlYS05NmJhLWY5MTgxYWFiODFmMNgCAeACAQ&aid=304142&lang=en-us&sb=1&src_elem=sb&src=index&dest_id=10243293&dest_type=hotel&ac_position=0&ac_click_type=b&ac_langcode=xu&ac_suggestion_list_length=1&search_selected=true&search_pageview_id=cf4e34c81e0e014c&ac_meta=GhBjZjRlMzRjODFlMGUwMTRjIAAoATICeHU6GWJhcmFuZGEgcmVzdHJvIGFuZCBldmVudHM%3D&group_adults=2&no_rooms=1&group_children=0" 
    },
    { 
      name: 'Expedia', 
      src: '/images/expedia.png', 
      height: 'h-16 sm:h-9 md:h-11 lg:h-16', 
      href: "https://www.expedia.com/Besishahar-Hotels-Baranda-Restro-And-Events.h95287821.Hotel-Information?chkin=2026-01-02&chkout=2026-01-04&x_pwa=1&rfrr=HSR&pwa_ts=1766734836809&referrerUrl=aHR0cHM6Ly93d3cuZXhwZWRpYS5jb20vSG90ZWwtU2VhcmNo&useRewards=false&rm1=a2&regionId=756789981008093184&destination=Besishahar%2C+Gandaki%2C+Nepal&destType=MARKET&selected=95287821&latLong=28.229677%2C84.377415&sort=RECOMMENDED&top_dp=49&top_cur=USD&userIntent=&selectedRoomType=322605850&selectedRatePlan=391429865&searchId=1b8de214-14ed-4021-b9ed-135983b288f2" 
    },
    { 
      name: 'MakeMyTrip', 
      src: '/images/makemytrip.png', 
      height: 'h-16 sm:h-9 md:h-11 lg:h-16', 
      href: "https://www.makemytrip.global/hotels/hotel-listing/?checkin=12272025&topHtlId=202310011627019138&city=CTGANDAK&checkout=12282025&roomStayQualifier=2e0e&locusId=CTGANDAK&country=NPL&locusType=city&searchText=Baranda%20Restro%20and%20Events&regionNearByExp=3&rsc=1e2e0e" 
    },
    { 
      name: 'Trip.com', 
      src: '/images/trip.com.png', 
      height: 'h-16 sm:h-9 md:h-11 lg:h-16',
      href: "https://www.trip.com/hotels/list?city=272332&cityName=Lamjung&provinceId=100740&countryId=74&checkIn=2025-12-26&checkOut=2025-12-27&lat=28.236204&lon=84.373748&districtId=0&barCurr=USD&searchType=H&searchWord=Baranda%20Restro%20and%20Events&searchValue=31|110607727*31*110607727*1&searchCoordinate=BAIDU_-1_-1_0|GAODE_-1_-1_0|GOOGLE_28.236204_84.373748_0|NORMAL_28.236204_84.373748_0&crn=1&adult=2&children=0&searchBoxArg=t&ctm_ref=ix_sb_dl&travelPurpose=0&domestic=false" 
    },
    { 
      name: 'Tripadvisor', 
      src: '/images/tripadvisor.png', 
      height: 'h-16 sm:h-9 md:h-11 lg:h-16',
      href: "https://www.tripadvisor.com/Restaurant_Review-g8798079-d26193964-Reviews-Baranda_Restro_and_Events-Besisahar_Gandaki_Zone_Western_Region.html" 
    },
  ]

  const quickLinks = [
    { name: 'Home', path: '/' },
    { name: 'About Us', path: '/about' },
    { name: 'Rooms', path: '/rooms' },
    { name: 'Services', path: '/services' },
    { name: 'Contact', path: '/contact' }
  ]

  const contactInfo = [
    {
      icon: (
        <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
        </svg>
      ),
      content: 'Lamjung, Nepal',
      type: 'text'
    },
    {
      icon: (
        <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
        </svg>
      ),
      content: '+977 066-590688',
      href: 'tel:+977066590688',
      type: 'phone'
    },
    {
      icon: (
        <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
        </svg>
      ),
      content: 'lodge@barandarestro.com',
      href: 'mailto:lodge@barandarestro.com',
      type: 'email'
    }
  ]
const socialMedia = [
  { 
    src: '/images/facebook.png', 
    alt: 'Facebook',
    
    href: 'https://www.facebook.com/barandarestro',
    name: 'Facebook'
  },
  { 
    src: '/images/linkedin.png', 
    alt: 'LinkedIn',
    
    href: 'https://linkedin.com',
    name: 'LinkedIn'
  },
  { 
    src: '/images/twitter.png', 
    alt: 'Twitter',
    
    href: 'https://x.com/account/access',
    name: 'Twitter'
  },
  { 
    src: '/images/social.png', 
    alt: 'Instagram',
    
    href: 'https://www.instagram.com/baranda.restro/',
    name: 'Instagram'
  },
]

  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-gray-50">
      {/* Associated with Section */}
      <div className="w-full py-8 sm:py-10 lg:py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-xl mx-auto">
          <h3 className="text-center text-base sm:text-lg md:text-3xl font-semibold text-primary mb-6 sm:mb-8 md:mb-10 uppercase tracking-wider">
            Associated with
          </h3>
          <div className="grid grid-cols-5 gap-4 sm:gap-6 md:gap-8 items-center">
            {associates.map((associate) => (
              <a 
                key={associate.name} 
                href={associate.href}
                target="_blank"
                rel="noopener noreferrer"
                className="flex justify-center hover:opacity-80 transition-opacity duration-200"
              >
                <img 
                  src={associate.src} 
                  alt={associate.name} 
                  className={`${associate.height} w-auto object-contain`}
                  loading="lazy"
                />
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* Main Footer Content */}
      <div className="pb-10 sm:pb-12 lg:pb-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
            
            {/* Brand & About Section */}
            <div className="lg:col-span-5">
              <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6 sm:gap-8">
                {/* Logo */}
                <div className="flex-shrink-0">
                  <Link to="/">
                    <img 
                      src="/images/remover.png" 
                      alt="Baranda Logo" 
                      className="w-24 sm:w-32 md:w-36 object-contain hover:opacity-90 transition-opacity"
                      loading="lazy"
                    />
                  </Link>
                </div>
                
                {/* About & Social Media */}
                <div className="flex-1 text-center sm:text-left">
                  <h3 className="text-lg sm:text-2xl font-semibold text-primary mb-4 uppercase tracking-wide text-[#a1503a]">
                    About Us
                  </h3>
                  <p className="mb-6 text-gray-700 text-sm sm:text-md leading-relaxed max-w-md">
                    Experience luxury and comfort at Baranda Restro & Events. Your perfect getaway in Lamjung, Nepal.
                  </p>
                  
                <div className="flex flex-wrap items-center justify-center sm:justify-start gap-3 sm:gap-4">
  {socialMedia.map((social, index) => (
    <a 
      key={index}
      href={social.href}
      target="_blank"
      rel="noopener noreferrer"
      className="group"
      aria-label={`Follow us on ${social.name}`}
    >
      <div className={`w-10 h-10 sm:w-14 sm:h-14 rounded-full  flex items-center justify-center transition-all duration-300 group-hover:scale-110 ${social.bgColor}`}>
        <img 
          src={social.src} 
          alt={social.alt}
          className="w-5 h-5 sm:w-8 sm:h-8 object-contain "
          loading="lazy"
        />
      </div>
    </a>
  ))}
</div>
                </div>
              </div>
            </div>

            {/* Links & Contact Section */}
            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-8 sm:gap-6">
              
              {/* Quick Links */}
              <div>
                <h3 className="text-lg sm:text-2xl font-semibold text-primary mb-4 uppercase tracking-wide text-[#a1503a]">
                  Quick Links
                </h3>
                <ul className="space-y-3">
                  {quickLinks.map((link) => (
                    <li key={link.name}>
                      <Link 
                        to={link.path}
                        className=" text-base inline-block  hover:underline hover:underline-offset-2"
                      >
                        {link.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Contact Info */}
              <div>
                <h3 className="text-lg sm:text-2xl font-semibold text-primary mb-4 uppercase tracking-wide text-[#a1503a]">
                  Contact Us
                </h3>
                <ul className="space-y-4">
                  {contactInfo.map((info, index) => (
                    <li key={index} className="">
                      {info.type === 'text' ? (
                        <div className="flex items-start gap-3 ">
                          <div className="w-6 h-6 sm:w-7 sm:h-7 flex-shrink-0 rounded-full flex items-center justify-center">
                            <span className="text-primary">{info.icon}</span>
                          </div>
                          <span className="text-sm sm:text-base pt-0.5">{info.content}</span>
                        </div>
                      ) : (
                        <a 
                          href={info.href}
                          className="group flex items-start gap-3 hover:text-primary transition-colors duration-200"
                        >
                          <div className="w-6 h-6 sm:w-7 sm:h-7 flex-shrink-0 rounded-full  flex items-center justify-center group-hover:bg-primary transition-colors duration-200">
                            <span className="text-primary  transition-colors duration-200">
                              {info.icon}
                            </span>
                          </div>
                          <span className="text-sm sm:text-base pt-0.5 break-words">{info.content}</span>
                        </a>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Copyright */}
          <div className="mt-12 pt-8 border-t border-gray-300">
            <p className="text-center text-sm text-gray-600">
              © {currentYear} Baranda Restro & Events | All rights reserved | 
              Crafted by{' '}
              <a 
                href="https://www.sait.com.np/" 
                className="text-primary hover:text-primary/80 transition-colors duration-200 font-medium underline-offset-2 hover:underline"
                target="_blank"
                rel="noopener noreferrer"
              >
                S.A I.T Solution Nepal
              </a>
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer