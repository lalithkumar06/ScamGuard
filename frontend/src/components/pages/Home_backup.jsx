import React from "react";
import { useNavigate } from "react-router-dom";
import { Shield, CheckCircle, TrendingUp, Lock, Zap, BarChart3, Globe, Smartphone } from "lucide-react";

const Home = () => {
  const navigate = useNavigate();

  const handleNavigateToTryItOut = () => {
    navigate("/modeltryitout");
  };

  const handleNavigateToAbout = () => {
    navigate("/about");
  };

  const stats = [
    { icon: Shield, number: "3.2M+", label: "Fraud Cases Prevented" },
    { icon: TrendingUp, number: "62%", label: "Of Products Have Fake Reviews" },
    { icon: Lock, number: "$8.9B", label: "Annual Fraud Losses Prevented" },
    { icon: CheckCircle, number: "4.1M+", label: "Verified Product Reports" }
  ];

  const features = [
    {
      icon: Shield,
      title: "Advanced AI Detection",
      description: "Machine learning algorithms analyze review patterns, language, and behavior to identify fake reviews with 98.5% accuracy."
    },
    {
      icon: Zap,
      title: "Real-Time Processing",
      description: "Get instant analysis results. Upload reviews and receive comprehensive authenticity reports in seconds."
    },
    {
      icon: Lock,
      title: "Enterprise Security",
      description: "Bank-level encryption and compliance with data protection standards ensure your data stays secure."
    },
    {
      icon: BarChart3,
      title: "Actionable Insights",
      description: "Detailed analytics and trust scores help you make informed purchasing decisions with confidence."
    }
  ];

  const protectionFeatures = [
    { icon: CheckCircle, title: "Smart Review Analysis", description: "Deep learning algorithms examine review authenticity" },
    { icon: BarChart3, title: "Trust Score Dashboard", description: "Visual analytics and comprehensive reporting tools" },
    { icon: Shield, title: "Fraud Alerts", description: "Instant notifications for suspicious activity" },
    { icon: Lock, title: "Product Authentication", description: "Verify product legitimacy with confidence" },
    { icon: Zap, title: "AI-Powered Insights", description: "Machine learning continuously improves detection" },
    { icon: TrendingUp, title: "Historical Analysis", description: "Track review patterns over time" },
    { icon: Globe, title: "Multi-Platform Support", description: "Works with major e-commerce platforms" },
    { icon: Smartphone, title: "Mobile Friendly", description: "Access from any device, anywhere" }
  ];

  return (
    <>
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 text-white overflow-hidden">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iMC4wNSI+PHBhdGggZD0iTTM2IDEzNGg3djFoLTd2LTF6bTE0IDBoN3YxaC03di0xem0xNCAwaDd2MWgtN3YtMXptMTQgMGg3djFoLTd2LTF6bTE0IDBoN3YxaC03di0xem0xNCAwaDd2MWgtN3YtMXoiLz48L2c+PC9nPjwvc3ZnPg==')] opacity-20"></div>
        
        <div className="container mx-auto px-5 py-20 md:py-32 relative z-10">
          <div className="flex flex-col lg:flex-row items-center gap-12">
            {/* Left Content */}
            <div className="lg:w-1/2 space-y-8">
              <div className="inline-block">
                <span className="bg-blue-500/20 text-blue-300 px-4 py-2 rounded-full text-sm font-semibold backdrop-blur-sm border border-blue-400/30">
                  🛡️ AI-Powered Protection
                </span>
              </div>
              
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold leading-tight">
                Stop Fake Reviews,
                <span className="block text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-300">
                  Build Real Trust
                </span>
              </h1>
              
              <p className="text-xl text-slate-300 leading-relaxed">
                Leverage advanced AI to detect fraudulent product reviews instantly. Protect your customers and reputation with real-time analysis.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4">
                <button
                  onClick={handleNavigateToTryItOut}
                  className="group relative px-8 py-4 bg-gradient-to-r from-blue-600 to-cyan-500 rounded-xl font-semibold text-lg overflow-hidden transition-all duration-300 hover:scale-105 hover:shadow-2xl hover:shadow-blue-500/50"
                >
                  <span className="relative z-10 flex items-center justify-center gap-2">
                    Start Analyzing
                    <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                      <path d="M13 7l5 5m0 0l-5 5m5-5H6" />
                    </svg>
                  </span>
                </button>
                
                <button
                  className="px-8 py-4 bg-white/10 backdrop-blur-sm border border-white/20 rounded-xl font-semibold text-lg hover:bg-white/20 transition-all duration-300"
                >
                  <span className="flex items-center justify-center gap-2">
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z" />
                    </svg>
                    Watch Demo
                  </span>
                </button>
              </div>
              
              <div className="flex items-center gap-8 pt-4">
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-5 h-5 text-green-400" />
                  <span className="text-sm text-slate-300">98.5% Accuracy Rate</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-5 h-5 text-green-400" />
                  <span className="text-sm text-slate-300">5M+ Reviews Analyzed</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-5 h-5 text-green-400" />
                  <span className="text-sm text-slate-300">24/7 Protection</span>
                </div>
              </div>
            </div>
            
            {/* Right Content - Dashboard Preview */}
            <div className="lg:w-1/2 relative">
              <div className="relative">
                {/* Floating Dashboard Card */}
                <div className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl p-6 shadow-2xl">
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 bg-green-400 rounded-full animate-pulse"></div>
                      <span className="text-sm font-semibold">Live Monitoring</span>
                    </div>
                    <span className="text-xs bg-green-500/20 text-green-300 px-3 py-1 rounded-full">Active Protection</span>
                  </div>
                  
                  <div className="bg-gradient-to-br from-green-500/20 to-blue-500/20 rounded-xl p-6 mb-4 border border-green-400/30">
                    <div className="flex items-center gap-3 mb-3">
                      <CheckCircle className="w-8 h-8 text-green-400" />
                      <div>
                        <div className="text-sm text-slate-300">Analysis Complete</div>
                        <div className="text-2xl font-bold">Trust Score: 94/100</div>
                      </div>
                    </div>
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span className="text-slate-300">Authenticity</span>
                        <span className="text-green-400 font-semibold">High</span>
                      </div>
                      <div className="w-full bg-slate-700 rounded-full h-2">
                        <div className="bg-gradient-to-r from-green-500 to-cyan-400 h-2 rounded-full" style={{width: '94%'}}></div>
                      </div>
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-4">
                    <div className="bg-white/5 rounded-lg p-4">
                      <div className="text-3xl font-bold text-green-400">847</div>
                      <div className="text-xs text-slate-400">Verified Reviews</div>
                    </div>
                    <div className="bg-white/5 rounded-lg p-4">
                      <div className="text-3xl font-bold text-red-400">23</div>
                      <div className="text-xs text-slate-400">Suspicious</div>
                    </div>
                  </div>
                </div>
                
                {/* Decorative Elements */}
                <div className="absolute -top-4 -right-4 w-72 h-72 bg-blue-500/30 rounded-full blur-3xl animate-pulse"></div>
                <div className="absolute -bottom-4 -left-4 w-72 h-72 bg-cyan-500/30 rounded-full blur-3xl animate-pulse delay-700"></div>
              </div>
            </div>
          </div>
        </div>
      </section>
                  strokeWidth="2"
                  viewBox="0 0 24 24"
                >
                  <path d="M5 12h14M12 5l7 7-7 7"></path>
                </svg>
              </button>
              <button
                onClick={handleScroll}
                className="ml-4 inline-flex items-center justify-center text-[#142F32] bg-white border-2 font-semibold border-gray-900 rounded-lg py-2 px-6 focus:outline-none hover:bg-gray-300 hover:scale-105 transition-transform text-lg"
              >
                See More
                <svg
                  className="w-5 h-5 ml-2"
                  fill="none"
                  stroke="currentColor"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  viewBox="0 0 24 24"
                >
                  <path d="M19 9l-7 7-7-7"></path>
                </svg>
              </button>
            </div>
          </div>
          <div className="relative lg:max-w-lg lg:w-full md:w-1/2 w-5/6">
            {/* Frame Image */}
            <img src={frameImage} alt="Frame" className="w-full object-cover" />

            {/* Video Overlay (Placed Inside the Frame) */}
            <div className="absolute -top-3 -left-1 w-full h-full flex items-center justify-center p-4">
              <video
                className="w-[95.5%] h-[83%] object-cover"
                autoPlay
                loop
                muted
                playsInline
              >
                <source src={HomePageVideo} type="video/mp4" />
              </video>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#142F32] body-font" id="more-button">
        <div className="container px-5 py-16 mx-auto">
          <div className="flex flex-col text-center w-full mb-20">
            <h1 className="sm:text-3xl text-2xl font-medium title-font mb-4 text-white">
              Online Shopping Fraud Statistics
            </h1>
            <p className="text-gray-300 lg:w-2/3 mx-auto leading-relaxed text-base">
              Fake reviews and scam products affect millions of online shoppers
              every year. Our system helps users identify fraudulent products
              and make informed decisions.
            </p>
          </div>
          <div className="flex flex-wrap -m-4 text-center">
            {/* Total Online Shopping Scams */}
            <div className="p-4 md:w-1/4 sm:w-1/2 w-full">
              <div className="border-2 text-white white-glassmorphism px-4 py-6 rounded-lg hover:scale-105 transition-transform">
                <svg
                  fill="none"
                  stroke="currentColor"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  className="text-red-500 w-12 h-12 mb-3 inline-block"
                  viewBox="0 0 24 24"
                >
                  <path d="M8 17l4 4 4-4m-4-5v9"></path>
                  <path d="M20.88 18.09A5 5 0 0018 9h-1.26A8 8 0 103 16.29"></path>
                </svg>
                <h2 className="title-font font-medium text-3xl text-white">
                  1.8M+
                </h2>
                <p className="leading-relaxed">Scammed Shoppers in 2023</p>
              </div>
            </div>

            {/* Fake Products Detected */}
            <div className="p-4 md:w-1/4 sm:w-1/2 w-full">
              <div className="border-2 white-glassmorphism px-4 py-6 rounded-lg hover:scale-105 transition-transform">
                <svg
                  fill="none"
                  stroke="currentColor"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  className="text-yellow-500 w-12 h-12 mb-3 inline-block"
                  viewBox="0 0 24 24"
                >
                  <circle cx="9" cy="7" r="4"></circle>
                  <path d="M23 21v-2a4 4 0 00-3-3.87m-4-12a4 4 0 010 7.75"></path>
                </svg>
                <h2 className="title-font font-medium text-3xl text-white">
                  45%
                </h2>
                <p className="leading-relaxed text-white">
                  Products Found Fake
                </p>
              </div>
            </div>

            {/* Financial Losses Due to Fake Products */}
            <div className="p-4 md:w-1/4 sm:w-1/2 w-full">
              <div className="border-2 white-glassmorphism px-4 py-6 rounded-lg hover:scale-105 transition-transform">
                <svg
                  fill="none"
                  stroke="currentColor"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  className="text-green-500 w-12 h-12 mb-3 inline-block"
                  viewBox="0 0 24 24"
                >
                  <path d="M3 18v-6a9 9 0 0118 0v6"></path>
                  <path d="M21 19a2 2 0 01-2 2h-1a2 2 0 01-2-2v-3a2 2 0 012-2h3zM3 19a2 2 0 002 2h1a2 2 0 002-2v-3a2 2 0 00-2-2H3z"></path>
                </svg>
                <h2 className="title-font font-medium text-3xl text-white">
                  $5.8B+
                </h2>
                <p className="leading-relaxed text-white">
                  Losses Due to Scams
                </p>
              </div>
            </div>

            {/* User Reports of Fake Products */}
            <div className="p-4 md:w-1/4 sm:w-1/2 w-full">
              <div className="border-2 white-glassmorphism px-4 py-6 rounded-lg hover:scale-105 transition-transform">
                <svg
                  fill="none"
                  stroke="currentColor"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  className="text-indigo-500 w-12 h-12 mb-3 inline-block"
                  viewBox="0 0 24 24"
                >
                  <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path>
                </svg>
                <h2 className="title-font font-medium text-3xl text-white">
                  2.5M+
                </h2>
                <p className="leading-relaxed text-white">
                  Fake Product Reports
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="text-gray-600  bg-stone-100 body-font">
        <div className="container mx-auto flex px-5 py-16 items-center justify-center flex-col">
          <div className="text-center lg:w-2/3 w-full">
            <h1 className="title-font sm:text-4xl text-3xl mb-4 font-medium text-gray-900">
              Why Trust Our Detection System?
            </h1>
            <p className="mb-8 leading-relaxed">
              Meggings kinfolk echo park stumptown DIY, kale chips beard
              jianbing tousled. Chambray dreamcatcher trust fund, kitsch vice
              godard disrupt ramps hexagon mustache umami snackwave tilde
              chillwave ugh. Pour-over meditation PBR&B pickled ennui celiac
              mlkshk freegan photo booth af fingerstache pitchfork.
            </p>
          </div>
          <div className="flex flex-wrap lg:w-4/5 sm:mx-auto sm:mb-2 -mx-2">
            <div className="p-2 sm:w-1/2 w-full">
              <div className="bg-white shadow-lg rounded-lg flex p-4 h-full items-center hover:scale-105 transition-transform">
                <svg
                  className="text-green-500 w-6 h-6 flex-shrink-0 mr-4"
                  fill="none"
                  stroke="currentColor"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="3"
                  viewBox="0 0 24 24"
                >
                  <path d="M22 11.08V12a10 10 0 11-5.93-9.14"></path>
                  <path d="M22 4L12 14.01l-3-3"></path>
                </svg>
                <span className="title-font font-medium text-gray-950">
                  AI-Powered Detection – Machine learning ensures
                </span>
              </div>
            </div>
            <div className="p-2 sm:w-1/2 w-full">
              <div className="bg-white shadow-lg rounded-lg flex p-4 h-full items-center hover:scale-105 transition-transform">
                <svg
                  className="text-green-500 w-6 h-6 flex-shrink-0 mr-4"
                  fill="none"
                  stroke="currentColor"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="3"
                  viewBox="0 0 24 24"
                >
                  <path d="M22 11.08V12a10 10 0 11-5.93-9.14"></path>
                  <path d="M22 4L12 14.01l-3-3"></path>
                </svg>
                <span className="title-font font-medium text-gray-950">
                  Real-Time Review Processing – Fast and reliable results.
                </span>
              </div>
            </div>
            <div className="p-2 sm:w-1/2 w-full">
              <div className="bg-white shadow-lg rounded-lg flex p-4 h-full items-center hover:scale-105 transition-transform">
                <svg
                  className="text-green-500 w-6 h-6 flex-shrink-0 mr-4"
                  fill="none"
                  stroke="currentColor"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="3"
                  viewBox="0 0 24 24"
                >
                  <path d="M22 11.08V12a10 10 0 11-5.93-9.14"></path>
                  <path d="M22 4L12 14.01l-3-3"></path>
                </svg>
                <span className="title-font font-medium text-gray-950">
                  User-Friendly – Simple file upload & instant reports
                </span>
              </div>
            </div>
            <div className="p-2 sm:w-1/2 w-full">
              <div className="bg-white shadow-lg rounded-lg flex p-4 h-full items-center hover:scale-105 transition-transform">
                <svg
                  className="text-green-500 w-6 h-6 flex-shrink-0 mr-4"
                  fill="none"
                  stroke="currentColor"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="3"
                  viewBox="0 0 24 24"
                >
                  <path d="M22 11.08V12a10 10 0 11-5.93-9.14"></path>
                  <path d="M22 4L12 14.01l-3-3"></path>
                </svg>
                <span className="title-font font-medium text-gray-950">
                  Open Source – Community-driven development and improvements.
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="text-gray-600 body-font bg-[#0B0F12]">
        <div className="container px-5 py-16 mx-auto">
          <div className="text-center mb-12">
            <h1 className="sm:text-4xl text-3xl font-bold text-white mb-4">
              Key Features of Fake Product Detection System
            </h1>
            <p className="text-lg text-gray-300 leading-relaxed xl:w-2/4 lg:w-3/4 mx-auto">
              Our advanced AI-driven system helps users identify fake products
              by analyzing product reviews with real-time data insights.
            </p>
          </div>
          <div className="flex flex-wrap lg:w-4/5 sm:mx-auto sm:mb-2 -mx-2">
            <div className="p-2 sm:w-1/2 w-full">
              <div className="bg-white shadow-lg rounded-lg flex p-4 h-full items-center hover:scale-105 transition-transform">
                <svg
                  className="text-green-500 w-6 h-6 flex-shrink-0 mr-4"
                  fill="none"
                  stroke="currentColor"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="3"
                  viewBox="0 0 24 24"
                >
                  <path d="M22 11.08V12a10 10 0 11-5.93-9.14"></path>
                  <path d="M22 4L12 14.01l-3-3"></path>
                </svg>
                <span className="title-font font-medium text-gray-950">
                  AI-Powered Fake Review Detection
                </span>
              </div>
            </div>
            <div className="p-2 sm:w-1/2 w-full">
              <div className="bg-white shadow-lg rounded-lg flex p-4 h-full items-center hover:scale-105 transition-transform">
                <svg
                  className="text-green-500 w-6 h-6 flex-shrink-0 mr-4"
                  fill="none"
                  stroke="currentColor"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="3"
                  viewBox="0 0 24 24"
                >
                  <path d="M22 11.08V12a10 10 0 11-5.93-9.14"></path>
                  <path d="M22 4L12 14.01l-3-3"></path>
                </svg>
                <span className="title-font font-medium text-gray-950">
                  Real-Time Product Analysis
                </span>
              </div>
            </div>
            <div className="p-2 sm:w-1/2 w-full">
              <div className="bg-white shadow-lg rounded-lg flex p-4 h-full items-center hover:scale-105 transition-transform">
                <svg
                  className="text-green-500 w-6 h-6 flex-shrink-0 mr-4"
                  fill="none"
                  stroke="currentColor"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="3"
                  viewBox="0 0 24 24"
                >
                  <path d="M22 11.08V12a10 10 0 11-5.93-9.14"></path>
                  <path d="M22 4L12 14.01l-3-3"></path>
                </svg>
                <span className="title-font font-medium text-gray-950">
                  Trust Score Calculation
                </span>
              </div>
            </div>
            <div className="p-2 sm:w-1/2 w-full">
              <div className="bg-white shadow-lg rounded-lg flex p-4 h-full items-center hover:scale-105 transition-transform">
                <svg
                  className="text-green-500 w-6 h-6 flex-shrink-0 mr-4"
                  fill="none"
                  stroke="currentColor"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="3"
                  viewBox="0 0 24 24"
                >
                  <path d="M22 11.08V12a10 10 0 11-5.93-9.14"></path>
                  <path d="M22 4L12 14.01l-3-3"></path>
                </svg>
                <span className="title-font font-medium text-gray-950">
                  Product Authenticity Report
                </span>
              </div>
            </div>
            <div className="p-2 sm:w-1/2 w-full">
              <div className="bg-white shadow-lg rounded-lg flex p-4 h-full items-center hover:scale-105 transition-transform">
                <svg
                  className="text-green-500 w-6 h-6 flex-shrink-0 mr-4"
                  fill="none"
                  stroke="currentColor"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="3"
                  viewBox="0 0 24 24"
                >
                  <path d="M22 11.08V12a10 10 0 11-5.93-9.14"></path>
                  <path d="M22 4L12 14.01l-3-3"></path>
                </svg>
                <span className="title-font font-medium text-gray-950">
                  User-Friendly Dashboard
                </span>
              </div>
            </div>
            <div className="p-2 sm:w-1/2 w-full">
              <div className="bg-white shadow-lg rounded-lg flex p-4 h-full items-center hover:scale-105 transition-transform">
                <svg
                  className="text-green-500 w-6 h-6 flex-shrink-0 mr-4"
                  fill="none"
                  stroke="currentColor"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="3"
                  viewBox="0 0 24 24"
                >
                  <path d="M22 11.08V12a10 10 0 11-5.93-9.14"></path>
                  <path d="M22 4L12 14.01l-3-3"></path>
                </svg>
                <span className="title-font font-medium text-gray-950">
                  Cross-Platform Support
                </span>
              </div>
            </div>
            <div className="p-2 sm:w-1/2 w-full">
              <div className="bg-white shadow-lg rounded-lg flex p-4 h-full items-center hover:scale-105 transition-transform">
                <svg
                  className="text-green-500 w-6 h-6 flex-shrink-0 mr-4"
                  fill="none"
                  stroke="currentColor"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="3"
                  viewBox="0 0 24 24"
                >
                  <path d="M22 11.08V12a10 10 0 11-5.93-9.14"></path>
                  <path d="M22 4L12 14.01l-3-3"></path>
                </svg>
                <span className="title-font font-medium text-gray-950">
                  Automated Review Scraper
                </span>
              </div>
            </div>
            <div className="p-2 sm:w-1/2 w-full">
              <div className="bg-white shadow-lg rounded-lg flex p-4 h-full items-center hover:scale-105 transition-transform">
                <svg
                  className="text-green-500 w-6 h-6 flex-shrink-0 mr-4"
                  fill="none"
                  stroke="currentColor"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="3"
                  viewBox="0 0 24 24"
                >
                  <path d="M22 11.08V12a10 10 0 11-5.93-9.14"></path>
                  <path d="M22 4L12 14.01l-3-3"></path>
                </svg>
                <span className="title-font font-medium text-gray-950">
                  Fraud Warning Alerts
                </span>
              </div>
            </div>
            <div className="p-2 sm:w-1/2 w-full">
              <div className="bg-white shadow-lg rounded-lg flex p-4 h-full items-center hover:scale-105 transition-transform">
                <svg
                  className="text-green-500 w-6 h-6 flex-shrink-0 mr-4"
                  fill="none"
                  stroke="currentColor"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="3"
                  viewBox="0 0 24 24"
                >
                  <path d="M22 11.08V12a10 10 0 11-5.93-9.14"></path>
                  <path d="M22 4L12 14.01l-3-3"></path>
                </svg>
                <span className="title-font font-medium text-gray-950">
                  Data-Driven Scam Insights
                </span>
              </div>
            </div>
          </div>
          <button
            onClick={handleNevigateTOAbout}
            className="flex mx-auto mt-12 text-gray-950 bg-[#E2FECC] border-0 py-3 px-8 focus:outline-none hover:bg-white hover:scale-105 transition-transform duration-200 animate-pulse rounded-lg text-lg"
          >
            Learn More
          </button>
        </div>
      </section>
    </>
  );
};

export default Home;
