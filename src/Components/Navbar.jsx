import React, {useState, useEffect, useRef} from 'react';
import {Menu, X} from 'lucide-react';
import { Link, Links } from 'react-router-dom';

const Navbar = () => {
	const [isMenuOpen, setIsMenuOpen] = useState(false);
	const menuRef = useRef(null);
	
	const menuItems = [
		{ name: 'Home', to: '/' },
		{ name: 'Services', to: '/services' },
		{ name: 'About Us', to: '/about' },
		{ name: 'Rooms & Suites', to: '/rooms' },
		{ name: 'Contact', to: '/contact' },
		{ name: 'Book now', to: '/booking' },
	];

	// Control body scroll when menu is open
	useEffect(() => {
		if (isMenuOpen) {
			document.body.style.overflow = 'hidden';
		} else {
			document.body.style.overflow = 'unset';
		}

		return () => {
			document.body.style.overflow = 'unset';
		};
	}, [isMenuOpen]);

	return (
		<>
			{/* Main Navigation Bar */}
			<nav className={`fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-sm transition-all duration-300  ${
				isMenuOpen ? '-translate-y-full opacity-0' : 'translate-y-0 opacity-100'
			}`}>
				<div className="px-6 sm:px-8 lg:px-20 mx-auto">
					<div className="flex justify-between items-center h-16 sm:h-20">
						{/* Mobile: Logo on Left */}
						<div className="lg:hidden">
							<Link to="/">
								<img 
									src="/images/barandalogo.png" 
									alt="Logo" 
									className='w-[70px] sm:w-[80px]'
								/>
							</Link>
						</div>

						{/* Desktop: Menu Button on Left */}
						<button 
							onClick={() => setIsMenuOpen(!isMenuOpen)}
							className="hidden lg:flex items-center gap-3 hover:opacity-70 transition-opacity z-50 cursor-pointer"
							aria-label={isMenuOpen ? "Close menu" : "Open menu"}
						>
							{!isMenuOpen && <Menu className='text-[#a1503a]' size={24}/>}
							<span className="text-lg font-semibold text-[#a1503a] cursor-pointer">
								MENU
							</span>
						</button>

						{/* Desktop: Center Logo */}
						<div className="hidden lg:block absolute left-1/2 transform -translate-x-1/2 sm:pt-2">
							<Link to="/">
								<img 
									src="/images/barandalogo.png" 
									alt="Logo" 
									className='w-[150px]'
								/>
							</Link>
						</div>

						{/* Right Side */}
						<div className="flex items-center gap-2 sm:gap-4">
							<Link
								to="/booking" 
								className="text-xs sm:text-sm md:text-lg font-semibold hover:opacity-70 transition-opacity px-3 py-2 sm:px-4 sm:py-2 text-white bg-[#a1503a] rounded"
							>
								BOOK NOW
							</Link>
							
							{/* Mobile Menu Button */}
							<button 
								onClick={() => setIsMenuOpen(!isMenuOpen)}
								className="lg:hidden flex items-center gap-2 hover:opacity-70 transition-opacity"
								aria-label={isMenuOpen ? "Close menu" : "Open menu"}
							>
								{isMenuOpen ? (
									<X className='text-[#a1503a]' size={24} />
								) : (
									<>
										<span className="text-sm font-semibold text-[#a1503a] hidden xs:inline">
											MENU
										</span>
										<Menu className='text-[#a1503a]' size={24}/>
									</>
								)}
							</button>
						</div>
					</div>
				</div>
			</nav>

			{/* Full Screen Menu Overlay - Simplified with immediate display */}
			<div 
				ref={menuRef}
				className={`fixed inset-0 bg-[#2a2a2a] z-40 transition-opacity duration-300 ease-out ${
					isMenuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
				}`}
				style={{
					// Ensure it's always in DOM but hidden when not needed
					display: isMenuOpen ? 'block' : 'none'
				}}
			>
				<div className="relative h-full w-full overflow-y-auto">
					{/* Close Button (Mobile) */}
					<button 
						onClick={() => setIsMenuOpen(false)}
						className="absolute top-6 right-6 sm:top-8 sm:right-8 text-white hover:opacity-70 transition-opacity z-10 lg:hidden"
						aria-label="Close menu"
					>
						<X size={28} className="sm:w-8 sm:h-8"/>
					</button>

					{/* Desktop Close Button */}
					<button 
						onClick={() => setIsMenuOpen(false)}
						className="absolute top-6 left-6 sm:top-8 sm:left-8 text-white hover:opacity-70 transition-opacity z-10 hidden lg:block"
						aria-label="Close menu"
					>
						<X size={28} className="sm:w-8 sm:h-8"/>
					</button>

					{/* Logo in Menu (Desktop) - Fixed spacing */}
					<div className="absolute top-6 left-1/2 transform -translate-x-1/2 sm:top-8 z-10 hidden lg:block mb-8">
						<Link to="/" onClick={() => setIsMenuOpen(false)}>
							<img 
								className='w-24 h-12 sm:w-32 sm:h-18' 
								src="/images/barandalogo.png" 
								alt="Hotel Logo"
							/>
						</Link> 
					</div>

					{/* Main Content Grid */}
					<div className="min-h-full flex items-center justify-center px-4 sm:px-8 lg:px-16 py-20 sm:py-24 lg:pt-32">
						<div className="w-full max-w-7xl">
							<div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">

								{/* Left Images Column */}
								<div className="hidden lg:flex lg:col-span-3 flex-col gap-8">
									<div className="aspect-[4/3] overflow-hidden ">
										<img 
											src="images/coffeepoint.jpg" 
											alt="Hotel room interior" 
											className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
										/>
									</div>
									<div className="aspect-[4/3] overflow-hidden  mt-12">
										<img 
											src="images/a4.jpeg" 
											alt="Hotel pool area" 
											className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
										/>
									</div>
								</div>

								{/* Center Menu Items */}
								<div className="lg:col-span-6">
									<nav>
										<div className="lg:hidden block absolute top-10 left-1/2 transform -translate-x-1/2 sm:pt-2">
							<Link to="/">
								<img 
									src="/images/barandalogo.png" 
									alt="Logo" 
									className='w-[150px]'
								/>
							</Link>
						</div>
										<ul className="space-y-4 sm:space-y-6 text-center">
											{menuItems.map((item, index) => (
												<li key={index}>
													<Link 
														to={item.to} 
														className="text-white text-2xl sm:text-3xl lg:text-4xl font-light tracking-wide hover:opacity-60 transition-opacity duration-300 block py-2 sm:py-3"
														style={{fontFamily: 'Georgia, serif'}}
														onClick={() => setIsMenuOpen(false)}
													>
														{item.name} 
													</Link>
												</li>
											))}
										</ul>
									</nav>
								</div>

								{/* Right Images Column */}
								<div className="hidden lg:flex lg:col-span-3 flex-col gap-8">
									<div className="aspect-[4/3] overflow-hidden ">
										<img 
											src="images/a2.jpeg" 
											alt="Hotel outdoor area" 
											className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
										/>
									</div>
									<div className="aspect-[4/3] overflow-hidden  mt-12">
										<img 
											src="images/about.jpeg" 
											alt="Hotel dining area" 
											className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
										/>
									</div>
								</div>

							</div>
						</div>
					</div>

					{/* Decorative Images for Mobile */}
					<div className="lg:hidden fixed bottom-0 left-0 right-0 pointer-events-none opacity-20">
						<div className="flex justify-between px-4 pb-4 gap-4">
							<div className="w-24 h-24 overflow-hidden ">
								<img 
									src="images/coffeepoint.jpg" 
									alt="CoffeePoint" 
									className="w-full h-full object-cover"
								/>
							</div>
							<div className="w-24 h-24 overflow-hidden ">
								<img 
									src="images/a2.jpeg" 
									alt="BARANDA" 
									className="w-full h-full object-cover"
								/>
							</div>
						</div>
					</div>
				</div>
			</div>
		</>
	);
};

export default Navbar;