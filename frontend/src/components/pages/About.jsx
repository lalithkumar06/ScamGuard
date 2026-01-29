// PURPOSE: To explain the purpose of your project, the problem it's solving, and your motivation behind it.
import React from "react";

const About = () => {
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

        <div className="container mx-auto px-5 relative z-10">
          <div className="max-w-4xl mx-auto">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
              About Fake Product Detection
            </h1>
            <div className="h-1 w-24 bg-gradient-to-r from-blue-500 to-cyan-500 rounded mb-8"></div>
            <p className="text-xl text-slate-300 leading-relaxed">
              The Fake Product Detection project is designed to help consumers
              and businesses identify counterfeit products in the market. With
              the rise of online shopping and global trade, fake products have
              become a significant issue, leading to financial losses, brand
              damage, and even health risks.
            </p>
          </div>
        </div>
      </section>

      {/* Main Content Section */}
      <section className="bg-gradient-to-b from-slate-900 to-slate-800 py-20">
        <div className="container mx-auto px-5">
          <div className="max-w-5xl mx-auto space-y-16">
            {/* The Problem We're Solving */}
            <div className="bg-gradient-to-br from-slate-800 to-slate-900 border border-slate-700 rounded-2xl p-10 hover:shadow-2xl hover:shadow-blue-500/10 transition-all duration-300">
              <div className="flex items-center mb-6">
                <div className="w-16 h-16 rounded-full bg-gradient-to-r from-red-600 to-pink-500 flex items-center justify-center flex-shrink-0">
                  <svg
                    className="w-8 h-8 text-white"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
                    />
                  </svg>
                </div>
                <h2 className="text-3xl font-bold text-white ml-6">
                  The Problem We're Solving
                </h2>
              </div>
              <p className="text-slate-300 text-lg leading-relaxed">
                Counterfeit products are a growing concern worldwide. They not
                only harm legitimate businesses but also pose serious risks to
                consumers. Fake electronics, pharmaceuticals, and luxury goods
                can be dangerous and often fail to meet safety standards.
                Traditional methods of detecting counterfeit products are
                time-consuming and often ineffective. Our project aims to
                address this issue by using machine learning, image recognition,
                and other advanced techniques to quickly and accurately identify
                fake products.
              </p>
            </div>

            {/* Our Motivation */}
            <div className="bg-gradient-to-br from-slate-800 to-slate-900 border border-slate-700 rounded-2xl p-10 hover:shadow-2xl hover:shadow-green-500/10 transition-all duration-300">
              <div className="flex items-center mb-6">
                <div className="w-16 h-16 rounded-full bg-gradient-to-r from-green-600 to-emerald-500 flex items-center justify-center flex-shrink-0">
                  <svg
                    className="w-8 h-8 text-white"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
                    />
                  </svg>
                </div>
                <h2 className="text-3xl font-bold text-white ml-6">
                  Our Motivation
                </h2>
              </div>
              <p className="text-slate-300 text-lg leading-relaxed">
                We are passionate about creating a safer and more transparent
                marketplace for everyone. Our motivation stems from the desire
                to protect consumers from the dangers of counterfeit goods and
                to support businesses in maintaining their brand integrity. By
                developing this project, we hope to contribute to a more
                trustworthy and secure shopping experience for all.
              </p>
            </div>

            {/* Future Improvements */}
            <div className="bg-gradient-to-br from-slate-800 to-slate-900 border border-slate-700 rounded-2xl p-10 hover:shadow-2xl hover:shadow-purple-500/10 transition-all duration-300">
              <div className="flex items-center mb-6">
                <div className="w-16 h-16 rounded-full bg-gradient-to-r from-purple-600 to-pink-500 flex items-center justify-center flex-shrink-0">
                  <svg
                    className="w-8 h-8 text-white"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M13 10V3L4 14h7v7l9-11h-7z"
                    />
                  </svg>
                </div>
                <div className="flex-1 ml-6">
                  <h2 className="text-3xl font-bold text-white mb-2">
                    Future Improvements & Feature Additions
                  </h2>
                  <span className="inline-block text-sm font-semibold text-white bg-gradient-to-r from-green-500 to-emerald-500 rounded-full py-1 px-4">
                    Upcoming
                  </span>
                </div>
              </div>
              <p className="text-slate-300 text-lg leading-relaxed">
                Our platform allows users to upload images or descriptions of
                products they suspect might be counterfeit. Using a combination
                of machine learning algorithms and a comprehensive database of
                genuine products, our system analyzes the input and provides a
                confidence score indicating the likelihood of the product being
                fake. Users can then make informed decisions based on the
                results.
              </p>
            </div>

            {/* How It Works Preview */}
            <div className="bg-gradient-to-br from-blue-900/50 to-slate-900 border border-blue-700/50 rounded-2xl p-10">
              <h2 className="text-3xl font-bold text-white mb-6 text-center">
                How Our Platform Works
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="text-center">
                  <div className="w-16 h-16 rounded-full bg-gradient-to-r from-blue-500 to-cyan-500 flex items-center justify-center mx-auto mb-4">
                    <svg
                      className="w-8 h-8 text-white"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
                      />
                    </svg>
                  </div>
                  <h3 className="text-xl font-bold text-white mb-2">
                    Upload or Paste
                  </h3>
                  <p className="text-slate-300">
                    Submit product images or links for analysis
                  </p>
                </div>
                <div className="text-center">
                  <div className="w-16 h-16 rounded-full bg-gradient-to-r from-purple-500 to-pink-500 flex items-center justify-center mx-auto mb-4">
                    <svg
                      className="w-8 h-8 text-white"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"
                      />
                    </svg>
                  </div>
                  <h3 className="text-xl font-bold text-white mb-2">
                    AI Analysis
                  </h3>
                  <p className="text-slate-300">
                    Machine learning models process the data
                  </p>
                </div>
                <div className="text-center">
                  <div className="w-16 h-16 rounded-full bg-gradient-to-r from-green-500 to-emerald-500 flex items-center justify-center mx-auto mb-4">
                    <svg
                      className="w-8 h-8 text-white"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                      />
                    </svg>
                  </div>
                  <h3 className="text-xl font-bold text-white mb-2">
                    Get Results
                  </h3>
                  <p className="text-slate-300">
                    Receive authenticity score and insights
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default About;
