import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';

const Header = () => {
	const [isMenuOpen, setIsMenuOpen] = useState(false);

	return (
		<header className='bg-gradient-to-r from-slate-900 via-blue-900 to-slate-900 shadow-lg sticky top-0 z-50 backdrop-blur-sm bg-opacity-95'>
			<div className='container mx-auto flex flex-wrap p-5 flex-col md:flex-row items-center justify-between'>
				{/* Logo */}
				<NavLink
					to='/'
					className='flex title-font font-medium items-center cursor-pointer mb-4 md:mb-0'
				>
					<div className='flex items-center gap-3'>
						<div className='p-2 bg-gradient-to-r from-blue-500 to-cyan-400 rounded-lg'>
							<svg
								className='w-6 h-6 text-white'
								fill='none'
								stroke='currentColor'
								strokeWidth='2'
								viewBox='0 0 24 24'
							>
								<path
									strokeLinecap='round'
									strokeLinejoin='round'
									d='M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z'
								/>
							</svg>
						</div>
						<span className='text-2xl font-bold text-white'>ScamGaurd</span>
					</div>
				</NavLink>

				{/* Mobile menu button */}
				<button
					className='md:hidden text-white p-2'
					onClick={() => setIsMenuOpen(!isMenuOpen)}
				>
					<svg
						className='w-6 h-6'
						fill='none'
						stroke='currentColor'
						strokeWidth='2'
						viewBox='0 0 24 24'
					>
						{isMenuOpen ? (
							<path
								strokeLinecap='round'
								strokeLinejoin='round'
								d='M6 18L18 6M6 6l12 12'
							/>
						) : (
							<path
								strokeLinecap='round'
								strokeLinejoin='round'
								d='M4 6h16M4 12h16M4 18h16'
							/>
						)}
					</svg>
				</button>

				{/* Navigation */}
				<nav
					className={`${
						isMenuOpen ? 'flex' : 'hidden'
					} md:flex flex-col md:flex-row items-center text-base font-semibold w-full md:w-auto mt-4 md:mt-0 space-y-2 md:space-y-0 md:space-x-1`}
				>
					<NavLink
						to='/'
						className={({ isActive }) =>
							isActive
								? 'px-4 py-2 text-blue-300 bg-blue-900/50 rounded-lg transition-all'
								: 'px-4 py-2 text-slate-200 hover:text-white hover:bg-white/10 rounded-lg transition-all'
						}
					>
						HOME
					</NavLink>
					<NavLink
						to='/features'
						className={({ isActive }) =>
							isActive
								? 'px-4 py-2 text-blue-300 bg-blue-900/50 rounded-lg transition-all'
								: 'px-4 py-2 text-slate-200 hover:text-white hover:bg-white/10 rounded-lg transition-all'
						}
					>
						WORKING
					</NavLink>
					<NavLink
						to='/about'
						className={({ isActive }) =>
							isActive
								? 'px-4 py-2 text-blue-300 bg-blue-900/50 rounded-lg transition-all'
								: 'px-4 py-2 text-slate-200 hover:text-white hover:bg-white/10 rounded-lg transition-all'
						}
					>
						ABOUT US
					</NavLink>
					<NavLink
						to='/faq'
						className={({ isActive }) =>
							isActive
								? 'px-4 py-2 text-blue-300 bg-blue-900/50 rounded-lg transition-all'
								: 'px-4 py-2 text-slate-200 hover:text-white hover:bg-white/10 rounded-lg transition-all'
						}
					>
						FAQs
					</NavLink>
					<NavLink
						to='/modeltryitout'
						className='px-6 py-2 bg-gradient-to-r from-blue-600 to-cyan-500 text-white rounded-lg font-semibold hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-blue-500/50 mt-2 md:mt-0 md:ml-2'
					>
						Try It Out
					</NavLink>
				</nav>
			</div>
		</header>
	);
};

export default Header;
