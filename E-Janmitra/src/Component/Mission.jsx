import React from 'react';

// --- 3. Mission Component ---
// FIX APPLIED: Inner div now uses 'w-full' instead of 'container mx-auto' to stretch content full width.
const Mission = () => (
  <section className="bg-gray-50 py-16">
    {/* Inner div now uses padding but removes container for full width */}
    <div className="w-full px-6">
      <div className="text-center mb-12">
        <h2 className="text-4xl font-bold text-gray-800 mb-4">Our Mission</h2>
        <p className="text-lg text-gray-600 max-w-4xl mx-auto">
          Jharkhand, a state rich in natural resources and cultural heritage, is also grappling with significant civic challenges. This project aims to shed light on critical issues like inadequate infrastructure, waste management, and governance gaps. By presenting data, real-life stories, and expert analysis, we hope to inform the public and government officials, driving sustainable change and improving quality of life.
        </p>
      </div>
      
      {/* Three Pillars Section */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center max-w-6xl mx-auto">
        {/* Pillar 1: Transparency */}
        <div className="p-6 bg-white rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-300">
          <svg className="w-12 h-12 mx-auto text-blue-600 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2l4 -4m6 2a9 9 0 11-18 0a9 9 0 0118 0z"></path>
          </svg>
          <h3 className="text-xl font-semibold text-gray-800 mb-3">Transparency</h3>
          <p className="text-gray-600">Provide public access to complaint status, resolution times, and agency performance data.</p>
        </div>

        {/* Pillar 2: Empowerment */}
        <div className="p-6 bg-white rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-300">
          <svg className="w-12 h-12 mx-auto text-blue-600 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z"></path>
          </svg>
          <h3 className="text-xl font-semibold text-gray-800 mb-3">Community Empowerment</h3>
          <p className="text-gray-600">Give citizens a unified, easy-to-use voice to report issues and hold agencies accountable.</p>
        </div>

        {/* Pillar 3: Efficiency */}
        <div className="p-6 bg-white rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-300">
          <svg className="w-12 h-12 mx-auto text-blue-600 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8c1.657 0 3 .895 3 2s-1.343 2-3 2s-3-.895-3-2s1.343-2 3-2z"></path>
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 14v7m-4-7v7m8-7v7"></path>
          </svg>
          <h3 className="text-xl font-semibold text-gray-800 mb-3">System Efficiency</h3>
          <p className="text-gray-600">Streamline the process for government bodies to receive, categorize, and address public issues promptly.</p>
        </div>
      </div>
    </div>
  </section>
);

export default Mission;
