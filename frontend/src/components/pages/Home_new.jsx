import React from 'react';
import { useNavigate } from 'react-router-dom';

const Home = () => {
	const navigate = useNavigate();

	const handleNavigateToTryItOut = () => {
		navigate('/modeltryitout');
	};

	const handleNavigateToAbout = () => {
		navigate('/about');
	};

	const stats = [
		{
			number: '3.2M+',
			label: 'Fraud Cases Prevented',
			color: 'from-blue-500 to-cyan-500',
		},
		{
			number: '62%',
			label: 'Of Products Have Fake Reviews',
			color: 'from-purple-500 to-pink-500',
		},
		{
			number: '$8.9B',
			label: 'Annual Fraud Losses Prevented',
			color: 'from-green-500 to-emerald-500',
		},
		{
			number: '4.1M+',
			label: 'Verified Product Reports',
			color: 'from-orange-500 to-red-500',
		},
	];

	const features = [
		{
			icon: (
				<svg
					className='w-12 h-12'
					fill='none'
					stroke='currentColor'
					strokeWidth='2'
					viewBox='0 0 24 24'
				>
					<path d='M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z' />
				</svg>
			),
			title: 'Advanced AI Detection',
			description:
				'Machine learning algorithms analyze review patterns, language, and behavior to identify fake reviews with 98.5% accuracy.',
			gradient: 'from-blue-500 to-cyan-500',
		},
		{
			icon: (
				<svg
					className='w-12 h-12'
					fill='none'
					stroke='currentColor'
					strokeWidth='2'
					viewBox='0 0 24 24'
				>
					<path d='M13 10V3L4 14h7v7l9-11h-7z' />
				</svg>
			),
			title: 'Real-Time Processing',
			description:
				'Get instant analysis results. Upload reviews and receive comprehensive authenticity reports in seconds.',
			gradient: 'from-purple-500 to-pink-500',
		},
		{
			icon: (
				<svg
					className='w-12 h-12'
					fill='none'
					stroke='currentColor'
					strokeWidth='2'
					viewBox='0 0 24 24'
				>
					<path d='M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z' />
				</svg>
			),
			title: 'Enterprise Security',
			description:
				'Bank-level encryption and compliance with data protection standards ensure your data stays secure.',
			gradient: 'from-green-500 to-emerald-500',
		},
		{
			icon: (
				<svg
					className='w-12 h-12'
					fill='none'
					stroke='currentColor'
					strokeWidth='2'
					viewBox='0 0 24 24'
				>
					<path d='M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z' />
				</svg>
			),
			title: 'Actionable Insights',
			description:
				'Detailed analytics and trust scores help you make informed purchasing decisions with confidence.',
			gradient: 'from-orange-500 to-red-500',
		},
	];

	const protectionFeatures = [
		{
			title: 'Smart Review Analysis',
			description: 'Deep learning algorithms examine review authenticity',
			icon: '🔍',
		},
		{
			title: 'Trust Score Dashboard',
			description: 'Visual analytics and comprehensive reporting tools',
			icon: '📊',
		},
		{
			title: 'Fraud Alerts',
			description: 'Instant notifications for suspicious activity',
			icon: '🚨',
		},
		{
			title: 'Product Authentication',
			description: 'Verify product legitimacy with confidence',
			icon: '✅',
		},
		{
			title: 'AI-Powered Insights',
			description: 'Machine learning continuously improves detection',
			icon: '🤖',
		},
		{
			title: 'Historical Analysis',
			description: 'Track review patterns over time',
			icon: '📈',
		},
		{
			title: 'Multi-Platform Support',
			description: 'Works with major e-commerce platforms',
			icon: '🌐',
		},
		{
			title: 'Mobile Friendly',
			description: 'Access from any device, anywhere',
			icon: '📱',
		},
	];

	return (
		<>
			{/* Hero Section */}
			<section className='relative bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 text-white overflow-hidden'>
				<div className='absolute inset-0 opacity-10'>
					<div
						className='absolute inset-0'
						style={{
							backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.4'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
						}}
					></div>
				</div>

				<div className='container mx-auto px-5 py-20 md:py-32 relative z-10'>
					<div className='flex flex-col lg:flex-row items-center gap-12'>
						{/* Left Content */}
						<div className='lg:w-1/2 space-y-8'>
							<div className='inline-block'>
								<span className='bg-blue-500/20 text-blue-300 px-4 py-2 rounded-full text-sm font-semibold backdrop-blur-sm border border-blue-400/30'>
									🛡️ AI-Powered Protection
								</span>
							</div>

							<h1 className='text-5xl md:text-6xl lg:text-7xl font-bold leading-tight'>
								Stop Fake Reviews,
								<span className='block text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-300 mt-2'>
									Build Real Trust
								</span>
							</h1>

							<p className='text-xl text-slate-300 leading-relaxed'>
								Leverage advanced AI to detect fraudulent product reviews
								instantly. Protect your customers and reputation with real-time
								analysis.
							</p>

							<div className='flex flex-col sm:flex-row gap-4'>
								<button
									onClick={handleNavigateToTryItOut}
									className='group relative px-8 py-4 bg-gradient-to-r from-blue-600 to-cyan-500 rounded-xl font-semibold text-lg overflow-hidden transition-all duration-300 hover:scale-105 hover:shadow-2xl hover:shadow-blue-500/50'
								>
									<span className='relative z-10 flex items-center justify-center gap-2'>
										Start Analyzing
										<svg
											className='w-5 h-5 group-hover:translate-x-1 transition-transform'
											fill='none'
											stroke='currentColor'
											strokeWidth='2'
											viewBox='0 0 24 24'
										>
											<path
												strokeLinecap='round'
												strokeLinejoin='round'
												d='M13 7l5 5m0 0l-5 5m5-5H6'
											/>
										</svg>
									</span>
								</button>

								<button className='px-8 py-4 bg-white/10 backdrop-blur-sm border border-white/20 rounded-xl font-semibold text-lg hover:bg-white/20 transition-all duration-300'>
									<span className='flex items-center justify-center gap-2'>
										<svg
											className='w-5 h-5'
											fill='currentColor'
											viewBox='0 0 20 20'
										>
											<path d='M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z' />
										</svg>
										Watch Demo
									</span>
								</button>
							</div>

							<div className='flex flex-wrap items-center gap-6 pt-4'>
								<div className='flex items-center gap-2'>
									<svg
										className='w-5 h-5 text-green-400'
										fill='currentColor'
										viewBox='0 0 20 20'
									>
										<path
											fillRule='evenodd'
											d='M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z'
											clipRule='evenodd'
										/>
									</svg>
									<span className='text-sm text-slate-300'>
										98.5% Accuracy Rate
									</span>
								</div>
								<div className='flex items-center gap-2'>
									<svg
										className='w-5 h-5 text-green-400'
										fill='currentColor'
										viewBox='0 0 20 20'
									>
										<path
											fillRule='evenodd'
											d='M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z'
											clipRule='evenodd'
										/>
									</svg>
									<span className='text-sm text-slate-300'>
										5M+ Reviews Analyzed
									</span>
								</div>
								<div className='flex items-center gap-2'>
									<svg
										className='w-5 h-5 text-green-400'
										fill='currentColor'
										viewBox='0 0 20 20'
									>
										<path
											fillRule='evenodd'
											d='M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z'
											clipRule='evenodd'
										/>
									</svg>
									<span className='text-sm text-slate-300'>
										24/7 Protection
									</span>
								</div>
							</div>
						</div>

						{/* Right Content - Dashboard Preview */}
						<div className='lg:w-1/2 relative'>
							<div className='relative'>
								{/* Floating Dashboard Card */}
								<div className='bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl p-6 shadow-2xl'>
									<div className='flex items-center justify-between mb-4'>
										<div className='flex items-center gap-2'>
											<div className='w-3 h-3 bg-green-400 rounded-full animate-pulse'></div>
											<span className='text-sm font-semibold'>
												Live Monitoring
											</span>
										</div>
										<span className='text-xs bg-green-500/20 text-green-300 px-3 py-1 rounded-full'>
											Active Protection
										</span>
									</div>

									<div className='bg-gradient-to-br from-green-500/20 to-blue-500/20 rounded-xl p-6 mb-4 border border-green-400/30'>
										<div className='flex items-center gap-3 mb-3'>
											<svg
												className='w-8 h-8 text-green-400'
												fill='currentColor'
												viewBox='0 0 20 20'
											>
												<path
													fillRule='evenodd'
													d='M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z'
													clipRule='evenodd'
												/>
											</svg>
											<div>
												<div className='text-sm text-slate-300'>
													Analysis Complete
												</div>
												<div className='text-2xl font-bold'>
													Trust Score: 94/100
												</div>
											</div>
										</div>
										<div className='space-y-2'>
											<div className='flex justify-between text-sm'>
												<span className='text-slate-300'>Authenticity</span>
												<span className='text-green-400 font-semibold'>
													High
												</span>
											</div>
											<div className='w-full bg-slate-700 rounded-full h-2'>
												<div
													className='bg-gradient-to-r from-green-500 to-cyan-400 h-2 rounded-full'
													style={{ width: '94%' }}
												></div>
											</div>
										</div>
									</div>

									<div className='grid grid-cols-2 gap-4'>
										<div className='bg-white/5 rounded-lg p-4'>
											<div className='text-3xl font-bold text-green-400'>
												847
											</div>
											<div className='text-xs text-slate-400'>
												Verified Reviews
											</div>
										</div>
										<div className='bg-white/5 rounded-lg p-4'>
											<div className='text-3xl font-bold text-red-400'>23</div>
											<div className='text-xs text-slate-400'>Suspicious</div>
										</div>
									</div>
								</div>

								{/* Decorative Elements */}
								<div className='absolute -top-4 -right-4 w-72 h-72 bg-blue-500/30 rounded-full blur-3xl -z-10'></div>
								<div className='absolute -bottom-4 -left-4 w-72 h-72 bg-cyan-500/30 rounded-full blur-3xl -z-10'></div>
							</div>
						</div>
					</div>
				</div>
			</section>

			{/* Stats Section */}
			<section className='bg-slate-50 py-16'>
				<div className='container mx-auto px-5'>
					<div className='text-center mb-12'>
						<h2 className='text-4xl font-bold text-slate-900 mb-4'>
							The Fake Review Crisis
						</h2>
						<p className='text-lg text-slate-600 max-w-2xl mx-auto'>
							Millions of shoppers are deceived every year. Our AI-powered
							system fights back with real-time fraud detection.
						</p>
					</div>

					<div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6'>
						{stats.map((stat, index) => (
							<div
								key={index}
								className='bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-shadow duration-300'
							>
								<div
									className={`w-16 h-16 bg-gradient-to-r ${stat.color} rounded-xl flex items-center justify-center mb-4`}
								>
									<svg
										className='w-8 h-8 text-white'
										fill='none'
										stroke='currentColor'
										strokeWidth='2'
										viewBox='0 0 24 24'
									>
										<path
											strokeLinecap='round'
											strokeLinejoin='round'
											d='M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z'
										/>
									</svg>
								</div>
								<div className='text-4xl font-bold text-slate-900 mb-2'>
									{stat.number}
								</div>
								<div className='text-slate-600 text-sm'>{stat.label}</div>
							</div>
						))}
					</div>
				</div>
			</section>

			{/* Features Section */}
			<section className='bg-white py-20'>
				<div className='container mx-auto px-5'>
					<div className='text-center mb-16'>
						<h2 className='text-4xl font-bold text-slate-900 mb-4'>
							Why Choose ScamGaurd?
						</h2>
						<p className='text-lg text-slate-600 max-w-3xl mx-auto'>
							Cutting-edge technology meets user-friendly design to deliver the
							most reliable fraud detection system available.
						</p>
					</div>

					<div className='grid grid-cols-1 md:grid-cols-2 gap-8'>
						{features.map((feature, index) => (
							<div
								key={index}
								className='group bg-gradient-to-br from-slate-50 to-slate-100 rounded-2xl p-8 hover:shadow-2xl transition-all duration-300 border border-slate-200'
							>
								<div
									className={`inline-flex p-4 bg-gradient-to-r ${feature.gradient} rounded-xl text-white mb-6 group-hover:scale-110 transition-transform duration-300`}
								>
									{feature.icon}
								</div>
								<h3 className='text-2xl font-bold text-slate-900 mb-4'>
									{feature.title}
								</h3>
								<p className='text-slate-600 leading-relaxed'>
									{feature.description}
								</p>
							</div>
						))}
					</div>
				</div>
			</section>

			{/* Protection Features Grid */}
			<section className='bg-slate-50 py-20'>
				<div className='container mx-auto px-5'>
					<div className='text-center mb-16'>
						<h2 className='text-4xl font-bold text-slate-900 mb-4'>
							Comprehensive Protection Features
						</h2>
						<p className='text-lg text-slate-600 max-w-3xl mx-auto'>
							Everything you need to identify fake products and make confident
							purchasing decisions.
						</p>
					</div>

					<div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6'>
						{protectionFeatures.map((feature, index) => (
							<div
								key={index}
								className='bg-white rounded-xl p-6 hover:shadow-lg transition-shadow duration-300 border border-slate-200'
							>
								<div className='text-4xl mb-4'>{feature.icon}</div>
								<h3 className='text-xl font-bold text-slate-900 mb-2'>
									{feature.title}
								</h3>
								<p className='text-slate-600 text-sm'>{feature.description}</p>
							</div>
						))}
					</div>
				</div>
			</section>

			{/* CTA Section */}
			<section className='relative bg-gradient-to-br from-blue-900 via-slate-900 to-blue-900 text-white py-20 overflow-hidden'>
				<div className='absolute inset-0 opacity-10'>
					<div
						className='absolute inset-0'
						style={{
							backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.4'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
						}}
					></div>
				</div>

				<div className='container mx-auto px-5 relative z-10'>
					<div className='max-w-4xl mx-auto text-center'>
						<h2 className='text-4xl md:text-5xl font-bold mb-6'>
							Ready to Protect Your Customers?
						</h2>
						<p className='text-xl text-slate-300 mb-10'>
							Join thousands of businesses using ScamGaurd to build authentic
							customer relationships and eliminate fake reviews.
						</p>

						<div className='flex flex-col sm:flex-row gap-4 justify-center mb-8'>
							<button
								onClick={handleNavigateToTryItOut}
								className='px-8 py-4 bg-gradient-to-r from-blue-600 to-cyan-500 rounded-xl font-semibold text-lg hover:scale-105 transition-all duration-300 hover:shadow-2xl hover:shadow-blue-500/50'
							>
								<span className='flex items-center justify-center gap-2'>
									Start Free Trial
									<svg
										className='w-5 h-5'
										fill='none'
										stroke='currentColor'
										strokeWidth='2'
										viewBox='0 0 24 24'
									>
										<path
											strokeLinecap='round'
											strokeLinejoin='round'
											d='M13 7l5 5m0 0l-5 5m5-5H6'
										/>
									</svg>
								</span>
							</button>

							<button
								onClick={handleNavigateToAbout}
								className='px-8 py-4 bg-white/10 backdrop-blur-sm border border-white/20 rounded-xl font-semibold text-lg hover:bg-white/20 transition-all duration-300'
							>
								<span className='flex items-center justify-center gap-2'>
									Schedule Demo
									<svg
										className='w-5 h-5'
										fill='none'
										stroke='currentColor'
										strokeWidth='2'
										viewBox='0 0 24 24'
									>
										<path
											strokeLinecap='round'
											strokeLinejoin='round'
											d='M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z'
										/>
									</svg>
								</span>
							</button>
						</div>

						<div className='flex flex-wrap justify-center items-center gap-6 text-sm text-slate-400'>
							<div className='flex items-center gap-2'>
								<svg
									className='w-4 h-4 text-green-400'
									fill='currentColor'
									viewBox='0 0 20 20'
								>
									<path
										fillRule='evenodd'
										d='M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z'
										clipRule='evenodd'
									/>
								</svg>
								<span>No credit card required</span>
							</div>
							<div className='flex items-center gap-2'>
								<svg
									className='w-4 h-4 text-green-400'
									fill='currentColor'
									viewBox='0 0 20 20'
								>
									<path
										fillRule='evenodd'
										d='M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z'
										clipRule='evenodd'
									/>
								</svg>
								<span>14-day free trial</span>
							</div>
							<div className='flex items-center gap-2'>
								<svg
									className='w-4 h-4 text-green-400'
									fill='currentColor'
									viewBox='0 0 20 20'
								>
									<path
										fillRule='evenodd'
										d='M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z'
										clipRule='evenodd'
									/>
								</svg>
								<span>Cancel anytime</span>
							</div>
						</div>
					</div>
				</div>
			</section>
		</>
	);
};

export default Home;
