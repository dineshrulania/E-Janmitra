import React from 'react';
import { Link } from 'react-router-dom'; 


const CallToAction = () => (
 
  <section className="bg-indigo-700 text-white py-16">
    
    <div className="w-full px-6 text-center">
      <h2 className="text-4xl font-extrabold mb-4">
        Ready to make a difference?
      </h2>
      <p className="text-xl mb-8 max-w-3xl mx-auto opacity-90">
        Join the E-Janmitra community. Report an issue today or explore our public dashboard to see how we're improving civic life across Jharkhand.
      </p>
      
      <div className="flex flex-col sm:flex-row gap-4 justify-center">
        
        {/* 1. Report an Issue Button -> Protected Route */}
        <Link 
            to="/report-issue" // 👈 Navigate to the new reporting page
            className="bg-yellow-400 text-gray-900 hover:bg-yellow-500 font-bold py-3 px-8 rounded-full shadow-xl transition-all duration-300 text-lg transform hover:scale-105"
        >
          Report an Issue Now
        </Link>
        
        
        <Link 
            to="/live-dashboard" // 👈 Navigate to the public data page
            className="bg-transparent border-2 border-white text-white hover:bg-white hover:text-indigo-700 font-bold py-3 px-8 rounded-full transition-all duration-300 text-lg transform hover:scale-105"
        >
          View Live Dashboard
        </Link>
      </div>
    </div>
  </section>
);

export default CallToAction;