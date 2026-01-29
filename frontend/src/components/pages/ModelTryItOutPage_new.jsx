import React, { useState } from "react";
import axios from "axios";

const ModelTryItOutPage = () => {
  const [activeTab, setActiveTab] = useState("csv");
  const [file, setFile] = useState(null);
  const [productLink, setProductLink] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);

  const handleFileChange = (event) => {
    const selectedFile = event.target.files[0];
    setFile(selectedFile);
    setError(null);
  };

  const handleUpload = async () => {
    if (!file) {
      setError("Please select a CSV file to upload.");
      return;
    }

    const formData = new FormData();
    formData.append("file", file);

    try {
      setLoading(true);
      setError(null);
      const response = await axios.post(
        "http://127.0.0.1:5000/upload",
        formData,
        {
          headers: { "Content-Type": "multipart/form-data" },
        }
      );
      setResult(response.data);
    } catch (err) {
      setError("Failed to upload file. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleLinkAnalysis = async () => {
    if (!productLink) {
      setError("Please enter a product link.");
      return;
    }
    try {
      setLoading(true);
      setError(null);
      const response = await axios.post("http://127.0.0.1:5000/analyze", {
        url: productLink,
      });
      setResult(response.data);
    } catch (err) {
      setError("Failed to analyze product link. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    setFile(null);
    setProductLink("");
    setResult(null);
    setError(null);
    if (document.getElementById("fileInput")) {
      document.getElementById("fileInput").value = "";
    }
  };

  const getFakePercentage = () => {
    if (!result) return 0;
    return result.fake_percentage || 0;
  };

  const getProductStatus = () => {
    const percentage = getFakePercentage();
    if (percentage >= 50) return { label: "Fake", color: "text-red-400" };
    return { label: "Genuine", color: "text-green-400" };
  };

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
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
            AI-Powered Fake Product Detection
          </h1>
          <p className="text-xl text-slate-300 max-w-4xl mx-auto leading-relaxed">
            Uncover fake product reviews with our advanced AI-based detection
            system. By analyzing customer feedback, sentiment patterns, and
            rating inconsistencies, our model provides an accurate authenticity
            score—helping you make informed decisions before purchasing
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="bg-slate-50 py-16">
        <div className="container mx-auto px-5">
          <div className="max-w-5xl mx-auto">
            {/* Tabs and Form Container */}
            <div className="bg-slate-800 rounded-2xl shadow-2xl overflow-hidden">
              {/* Tab Headers */}
              <div className="flex border-b border-slate-700">
                <button
                  className={`flex-1 py-4 px-6 font-semibold text-lg transition-all duration-300 ${
                    activeTab === "csv"
                      ? "bg-slate-700 text-white border-b-4 border-green-500"
                      : "text-slate-400 hover:text-white hover:bg-slate-750"
                  }`}
                  onClick={() => {
                    setActiveTab("csv");
                    handleReset();
                  }}
                >
                  Analyze via Scraped CSV File
                </button>
                <button
                  className={`flex-1 py-4 px-6 font-semibold text-lg transition-all duration-300 ${
                    activeTab === "link"
                      ? "bg-slate-700 text-white border-b-4 border-green-500"
                      : "text-slate-400 hover:text-white hover:bg-slate-750"
                  }`}
                  onClick={() => {
                    setActiveTab("link");
                    handleReset();
                  }}
                >
                  Analyze Product via Link
                </button>
              </div>

              {/* Tab Content */}
              <div className="p-8">
                {/* CSV Upload Tab */}
                {activeTab === "csv" && (
                  <div>
                    <h2 className="text-2xl font-bold text-white mb-3">
                      Upload CSV File
                    </h2>
                    <p className="text-slate-300 mb-6">
                      Upload a CSV file containing product reviews and ratings.
                      The system will analyze the data to detect fake reviews
                      and assess product authenticity.
                    </p>

                    {/* File Upload Area */}
                    <div className="bg-slate-700 border-2 border-dashed border-slate-600 rounded-xl p-8 mb-6 hover:border-blue-500 transition-colors">
                      <label
                        htmlFor="fileInput"
                        className="cursor-pointer flex flex-col items-center"
                      >
                        <svg
                          className="w-16 h-16 text-slate-400 mb-4"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12"
                          />
                        </svg>
                        <div className="text-center">
                          <span className="text-white font-semibold">
                            Choose File
                          </span>
                          <p className="text-slate-400 text-sm mt-1">
                            {file ? file.name : "No file chosen"}
                          </p>
                        </div>
                        <input
                          type="file"
                          id="fileInput"
                          accept=".csv"
                          onChange={handleFileChange}
                          className="hidden"
                        />
                      </label>
                    </div>

                    {/* Action Buttons */}
                    <div className="flex gap-4">
                      <button
                        onClick={handleUpload}
                        disabled={loading || !file}
                        className="flex-1 bg-green-600 hover:bg-green-700 disabled:bg-slate-600 disabled:cursor-not-allowed text-white font-semibold py-4 px-6 rounded-xl transition-all duration-300 flex items-center justify-center gap-2"
                      >
                        {loading ? (
                          <>
                            <svg
                              className="animate-spin h-5 w-5"
                              fill="none"
                              viewBox="0 0 24 24"
                            >
                              <circle
                                className="opacity-25"
                                cx="12"
                                cy="12"
                                r="10"
                                stroke="currentColor"
                                strokeWidth="4"
                              ></circle>
                              <path
                                className="opacity-75"
                                fill="currentColor"
                                d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                              ></path>
                            </svg>
                            Processing...
                          </>
                        ) : (
                          "Upload"
                        )}
                      </button>
                      <button
                        onClick={handleReset}
                        className="bg-red-600 hover:bg-red-700 text-white font-semibold py-4 px-8 rounded-xl transition-all duration-300"
                      >
                        Reset
                      </button>
                    </div>
                  </div>
                )}

                {/* Link Analysis Tab */}
                {activeTab === "link" && (
                  <div>
                    <h2 className="text-2xl font-bold text-white mb-3">
                      Analyze Product Link
                    </h2>
                    <p className="text-slate-300 mb-6">
                      Paste a product URL from supported e-commerce platforms.
                      The system will scrape reviews and analyze them for
                      authenticity.
                    </p>

                    {/* URL Input */}
                    <div className="mb-6">
                      <label className="block text-slate-300 text-sm font-semibold mb-2">
                        Product URL
                      </label>
                      <div className="relative">
                        <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                          <svg
                            className="w-5 h-5 text-slate-400"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            viewBox="0 0 24 24"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1"
                            />
                          </svg>
                        </div>
                        <input
                          type="text"
                          value={productLink}
                          onChange={(e) => setProductLink(e.target.value)}
                          placeholder="https://www.flipkart.com/product-name/p/..."
                          className="w-full bg-slate-700 border border-slate-600 text-white placeholder-slate-400 pl-12 pr-4 py-4 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        />
                      </div>
                    </div>

                    {/* Action Buttons */}
                    <div className="flex gap-4">
                      <button
                        onClick={handleLinkAnalysis}
                        disabled={loading || !productLink}
                        className="flex-1 bg-green-600 hover:bg-green-700 disabled:bg-slate-600 disabled:cursor-not-allowed text-white font-semibold py-4 px-6 rounded-xl transition-all duration-300 flex items-center justify-center gap-2"
                      >
                        {loading ? (
                          <>
                            <svg
                              className="animate-spin h-5 w-5"
                              fill="none"
                              viewBox="0 0 24 24"
                            >
                              <circle
                                className="opacity-25"
                                cx="12"
                                cy="12"
                                r="10"
                                stroke="currentColor"
                                strokeWidth="4"
                              ></circle>
                              <path
                                className="opacity-75"
                                fill="currentColor"
                                d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                              ></path>
                            </svg>
                            Analyzing...
                          </>
                        ) : (
                          <>
                            <svg
                              className="w-5 h-5"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="2"
                              viewBox="0 0 24 24"
                            >
                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1"
                              />
                            </svg>
                            Analyze
                          </>
                        )}
                      </button>
                      <button
                        onClick={handleReset}
                        className="bg-red-600 hover:bg-red-700 text-white font-semibold py-4 px-8 rounded-xl transition-all duration-300"
                      >
                        Reset
                      </button>
                    </div>
                  </div>
                )}

                {/* Error Message */}
                {error && (
                  <div className="mt-6 bg-red-500/20 border border-red-500 text-red-300 px-6 py-4 rounded-xl">
                    <div className="flex items-center gap-3">
                      <svg
                        className="w-6 h-6 flex-shrink-0"
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path
                          fillRule="evenodd"
                          d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z"
                          clipRule="evenodd"
                        />
                      </svg>
                      <p className="font-semibold">{error}</p>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Results Section */}
            {result && (
              <div className="mt-8 bg-slate-800 rounded-2xl shadow-2xl overflow-hidden">
                <div className="bg-gradient-to-r from-blue-600 to-cyan-500 px-8 py-4">
                  <h2 className="text-2xl font-bold text-white text-center">
                    Analysis Result
                  </h2>
                </div>

                <div className="p-8">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                    {/* Product ID */}
                    <div>
                      <p className="text-slate-400 text-sm mb-1">Product ID:</p>
                      <p className="text-white font-semibold text-lg">
                        {result.product_id || "N/A"}
                      </p>
                    </div>

                    {/* Total Reviews */}
                    <div>
                      <p className="text-slate-400 text-sm mb-1">
                        Total Reviews:
                      </p>
                      <p className="text-white font-semibold text-lg">
                        {result.total_reviews || 0}
                      </p>
                    </div>

                    {/* Fake Reviews Count */}
                    <div>
                      <p className="text-slate-400 text-sm mb-1">
                        Fake Reviews Count:
                      </p>
                      <p className="text-red-400 font-semibold text-lg">
                        {result.fake_reviews || 0}
                      </p>
                    </div>

                    {/* Fake Percentage */}
                    <div>
                      <p className="text-slate-400 text-sm mb-1">
                        Fake Percentage:
                      </p>
                      <p className="text-red-400 font-semibold text-lg">
                        {getFakePercentage().toFixed(0)}%
                      </p>
                    </div>
                  </div>

                  {/* Product Name */}
                  {result.product_name && (
                    <div className="mb-8">
                      <p className="text-slate-400 text-sm mb-2">
                        Product Name:
                      </p>
                      <p className="text-white font-bold text-xl">
                        {result.product_name}
                      </p>
                    </div>
                  )}

                  {/* Product Status Badge */}
                  <div className="mb-8">
                    <p className="text-slate-400 text-sm mb-3">
                      Product Status:
                    </p>
                    <span
                      className={`inline-block px-6 py-2 rounded-full font-semibold ${
                        getProductStatus().label === "Fake"
                          ? "bg-red-500/20 text-red-400 border border-red-500"
                          : "bg-green-500/20 text-green-400 border border-green-500"
                      }`}
                    >
                      {getProductStatus().label}
                    </span>
                  </div>

                  {/* Circular Progress Chart */}
                  <div className="flex flex-col items-center">
                    <div className="relative w-64 h-64">
                      <svg className="w-full h-full transform -rotate-90">
                        {/* Background Circle */}
                        <circle
                          cx="128"
                          cy="128"
                          r="100"
                          stroke="#374151"
                          strokeWidth="20"
                          fill="none"
                        />
                        {/* Progress Circle */}
                        <circle
                          cx="128"
                          cy="128"
                          r="100"
                          stroke={
                            getFakePercentage() >= 50 ? "#ef4444" : "#10b981"
                          }
                          strokeWidth="20"
                          fill="none"
                          strokeDasharray={`${
                            (getFakePercentage() / 100) * 628
                          } 628`}
                          strokeLinecap="round"
                          className="transition-all duration-1000 ease-out"
                        />
                      </svg>
                      {/* Center Text */}
                      <div className="absolute inset-0 flex flex-col items-center justify-center">
                        <span className="text-5xl font-bold text-white">
                          {getFakePercentage().toFixed(0)}%
                        </span>
                      </div>
                    </div>
                    <p className="text-slate-400 mt-4 text-lg">Fake</p>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>
    </>
  );
};

export default ModelTryItOutPage;
