// PURPOSE: A section where you can describe how your system works, its capabilities, and the accuracy of fake product detection.
import React from 'react'

const Features = () => {
    return (
        <>
            {/* Hero Section */}
            <section className="relative bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 text-white py-20">
                <div className="absolute inset-0 opacity-10">
                    <div
                        className="absolute inset-0"
                        style={{
                            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.4'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
                        }}
                    ></div>
                </div>

                <div className="container mx-auto px-5 relative z-10 text-center">
                    <p className="text-blue-300 font-semibold mb-4">Try Now & Verify the Authenticity of Your Next Purchase!</p>
                    <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
                        How Our System Works
                    </h1>
                    <p className="text-xl text-slate-300 max-w-3xl mx-auto">
                        Our AI-powered platform uses advanced machine learning to detect fake products and reviews
                    </p>
                </div>
            </section>

            {/* How It Works Section */}
            <section className="bg-gradient-to-b from-slate-900 to-slate-800 py-20">
                <div className="container mx-auto px-5">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {/* Step 1 */}
                        <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-2xl p-8 hover:scale-105 transition-all duration-300 hover:shadow-2xl hover:shadow-blue-500/20">
                            <div className="flex items-center mb-6">
                                <div className="w-12 h-12 rounded-full bg-gradient-to-r from-blue-600 to-cyan-500 flex items-center justify-center text-white font-bold text-xl">
                                    1
                                </div>
                                <h3 className="text-xl font-bold text-white ml-4">Paste Product Link</h3>
                            </div>
                            <p className="text-slate-300 leading-relaxed">
                                Users enter the <strong className="text-white">product link</strong> from an eCommerce site, and our system automatically fetches reviews.
                            </p>
                        </div>

                        {/* Step 2 */}
                        <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-2xl p-8 hover:scale-105 transition-all duration-300 hover:shadow-2xl hover:shadow-green-500/20">
                            <div className="flex items-center mb-6">
                                <div className="w-12 h-12 rounded-full bg-gradient-to-r from-green-600 to-emerald-500 flex items-center justify-center text-white font-bold text-xl">
                                    2
                                </div>
                                <h3 className="text-xl font-bold text-white ml-4">Web Scraping</h3>
                            </div>
                            <p className="text-slate-300 leading-relaxed">
                                Our system <strong className="text-white">extracts reviews</strong> using web scraping, collecting text data for analysis.
                            </p>
                        </div>

                        {/* Step 3 */}
                        <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-2xl p-8 hover:scale-105 transition-all duration-300 hover:shadow-2xl hover:shadow-yellow-500/20">
                            <div className="flex items-center mb-6">
                                <div className="w-12 h-12 rounded-full bg-gradient-to-r from-yellow-600 to-orange-500 flex items-center justify-center text-white font-bold text-xl">
                                    3
                                </div>
                                <h3 className="text-xl font-bold text-white ml-4">AI Review Analysis</h3>
                            </div>
                            <p className="text-slate-300 leading-relaxed">
                                The <strong className="text-white">machine learning model</strong> analyzes reviews and detects <strong className="text-white">fake vs. genuine reviews</strong>.
                            </p>
                        </div>

                        {/* Step 4 */}
                        <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-2xl p-8 hover:scale-105 transition-all duration-300 hover:shadow-2xl hover:shadow-red-500/20">
                            <div className="flex items-center mb-6">
                                <div className="w-12 h-12 rounded-full bg-gradient-to-r from-red-600 to-pink-500 flex items-center justify-center text-white font-bold text-xl">
                                    4
                                </div>
                                <h3 className="text-xl font-bold text-white ml-4">Fake Review Detection</h3>
                            </div>
                            <p className="text-slate-300 leading-relaxed">
                                The system flags <strong className="text-white">fake reviews</strong>, improving trust for online shoppers.
                            </p>
                        </div>

                        {/* Step 5 */}
                        <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-2xl p-8 hover:scale-105 transition-all duration-300 hover:shadow-2xl hover:shadow-purple-500/20">
                            <div className="flex items-center mb-6">
                                <div className="w-12 h-12 rounded-full bg-gradient-to-r from-purple-600 to-pink-500 flex items-center justify-center text-white font-bold text-xl">
                                    5
                                </div>
                                <h3 className="text-xl font-bold text-white ml-4">Trust Score Calculation</h3>
                            </div>
                            <p className="text-slate-300 leading-relaxed">
                                The <strong className="text-white">product gets an authenticity score</strong> based on real vs. fake reviews.
                            </p>
                        </div>

                        {/* Step 6 */}
                        <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-2xl p-8 hover:scale-105 transition-all duration-300 hover:shadow-2xl hover:shadow-indigo-500/20">
                            <div className="flex items-center mb-6">
                                <div className="w-12 h-12 rounded-full bg-gradient-to-r from-indigo-600 to-blue-500 flex items-center justify-center text-white font-bold text-xl">
                                    6
                                </div>
                                <h3 className="text-xl font-bold text-white ml-4">Final Result</h3>
                            </div>
                            <p className="text-slate-300 leading-relaxed">
                                Users see a <strong className="text-white">final rating</strong>, showing if the product is <strong className="text-white">genuine or fake</strong>.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Technologies Section */}
            <section className="bg-gradient-to-b from-slate-800 to-slate-900 py-20">
                <div className="container mx-auto px-5">
                    <div className="text-center mb-16">
                        <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
                            Technologies & Algorithms Used
                        </h2>
                        <p className="text-xl text-slate-300 max-w-3xl mx-auto">
                            Powered by cutting-edge AI and machine learning technologies
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {/* Technology 1 */}
                        <div className="bg-gradient-to-br from-slate-800 to-slate-900 border border-slate-700 rounded-2xl p-8 hover:scale-105 transition-all duration-300 hover:shadow-2xl hover:shadow-green-500/20">
                            <div className="w-16 h-16 rounded-full bg-gradient-to-r from-green-500 to-emerald-500 flex items-center justify-center mb-6">
                                <svg fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" className="w-8 h-8 text-white" viewBox="0 0 24 24">
                                    <path d="M22 12h-4l-3 9L9 3l-3 9H2"></path>
                                </svg>
                            </div>
                            <h3 className="text-xl font-bold text-white mb-4">Web Scraping & Data Collection</h3>
                            <p className="text-slate-300 leading-relaxed">
                                Tools like BeautifulSoup, Selenium, and Requests extract product reviews and ratings from eCommerce websites.
                            </p>
                        </div>

                        {/* Technology 2 */}
                        <div className="bg-gradient-to-br from-slate-800 to-slate-900 border border-slate-700 rounded-2xl p-8 hover:scale-105 transition-all duration-300 hover:shadow-2xl hover:shadow-blue-500/20">
                            <div className="w-16 h-16 rounded-full bg-gradient-to-r from-blue-500 to-cyan-500 flex items-center justify-center mb-6">
                                <svg fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" className="w-8 h-8 text-white" viewBox="0 0 24 24">
                                    <circle cx="6" cy="6" r="3"></circle>
                                    <circle cx="6" cy="18" r="3"></circle>
                                    <path d="M20 4L8.12 15.88M14.47 14.48L20 20M8.12 8.12L12 12"></path>
                                </svg>
                            </div>
                            <h3 className="text-xl font-bold text-white mb-4">Natural Language Processing (NLP)</h3>
                            <p className="text-slate-300 leading-relaxed">
                                TF-IDF is used to convert textual reviews into numerical representations for further analysis.
                            </p>
                        </div>

                        {/* Technology 3 */}
                        <div className="bg-gradient-to-br from-slate-800 to-slate-900 border border-slate-700 rounded-2xl p-8 hover:scale-105 transition-all duration-300 hover:shadow-2xl hover:shadow-purple-500/20">
                            <div className="w-16 h-16 rounded-full bg-gradient-to-r from-purple-500 to-pink-500 flex items-center justify-center mb-6">
                                <svg fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" className="w-8 h-8 text-white" viewBox="0 0 24 24">
                                    <path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2"></path>
                                    <circle cx="12" cy="7" r="4"></circle>
                                </svg>
                            </div>
                            <h3 className="text-xl font-bold text-white mb-4">Machine Learning Classification</h3>
                            <p className="text-slate-300 leading-relaxed">
                                Logistic Regression, Random Forest, and SVM classify reviews as real or fake based on linguistic features and metadata.
                            </p>
                        </div>

                        {/* Technology 4 */}
                        <div className="bg-gradient-to-br from-slate-800 to-slate-900 border border-slate-700 rounded-2xl p-8 hover:scale-105 transition-all duration-300 hover:shadow-2xl hover:shadow-orange-500/20">
                            <div className="w-16 h-16 rounded-full bg-gradient-to-r from-orange-500 to-red-500 flex items-center justify-center mb-6">
                                <svg fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" className="w-8 h-8 text-white" viewBox="0 0 24 24">
                                    <path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2"></path>
                                    <circle cx="12" cy="7" r="4"></circle>
                                </svg>
                            </div>
                            <h3 className="text-xl font-bold text-white mb-4">Deep Learning for Advanced Detection</h3>
                            <p className="text-slate-300 leading-relaxed">
                                LSTM is used to detect context-based fake reviews by analyzing sentiment inconsistencies and patterns.
                            </p>
                        </div>

                        {/* Technology 5 */}
                        <div className="bg-gradient-to-br from-slate-800 to-slate-900 border border-slate-700 rounded-2xl p-8 hover:scale-105 transition-all duration-300 hover:shadow-2xl hover:shadow-cyan-500/20">
                            <div className="w-16 h-16 rounded-full bg-gradient-to-r from-cyan-500 to-blue-500 flex items-center justify-center mb-6">
                                <svg fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" className="w-8 h-8 text-white" viewBox="0 0 24 24">
                                    <path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2"></path>
                                    <circle cx="12" cy="7" r="4"></circle>
                                </svg>
                            </div>
                            <h3 className="text-xl font-bold text-white mb-4">Model Deployment & API</h3>
                            <p className="text-slate-300 leading-relaxed">
                                The trained model is deployed using Flask, allowing real-time review analysis through a REST API.
                            </p>
                        </div>
                    </div>
                </div>
            </section>
        </>
    )
}

export default Features
