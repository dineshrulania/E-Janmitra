import React from 'react';
import { Truck, Droplet, Users, Zap } from 'lucide-react';
import { useNavigate } from 'react-router-dom'; // 👈 NEW IMPORT

// Helper component for individual issue cards
const IssueCard = ({ icon: Icon, title, description }) => (
  <div className="bg-white p-8 rounded-xl shadow-xl border-t-4 border-blue-500 hover:shadow-2xl transition-shadow duration-300 transform hover:scale-[1.02]">
    <div className="text-blue-600 mb-4">
      <Icon size={48} strokeWidth={1.5} />
    </div>
    <h3 className="text-2xl font-semibold text-gray-800 mb-3">{title}</h3>
    <p className="text-gray-600">{description}</p>
  </div>
);

const KeyIssues = () => {
    // 1. Initialize useNavigate hook
    const navigate = useNavigate(); // 👈 HOOK INITIALIZED

    const issues = [
    {
      icon: Truck,
      title: 'Waste Management',
      description: 'Irregular garbage collection and lack of proper recycling infrastructure leading to environmental hazards.',
    },
    {
      icon: Droplet,
      title: 'Water Supply',
      description: 'Scarcity, contamination, and unequal distribution of clean drinking water across different localities.',
    },
    {
      icon: Users,
      title: 'Social Inequality',
      description: 'Addressing disparities in access to education, healthcare, and economic opportunities for all citizens.',
    },
    {
      icon: Zap,
      title: 'Infrastructure',
      description: 'Poor road quality, inadequate public transport, and insufficient public utilities that hinder urban development.',
    },
  ];

    // 2. Define click handler function
    const handleViewComplaints = () => {
        // Navigate to the public live statistics dashboard
        navigate('/live-dashboard'); // 👈 NAVIGATION LOGIC
    };

  return (
    <section className="py-20 bg-gray-50" id="issues">
      <div className="container mx-auto px-6 text-center">
        <h2 className="text-4xl font-extrabold text-gray-800 mb-4">
          Key Civic Issues
        </h2>
        <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-16">
          Our platform is dedicated to tracking and resolving the most critical challenges facing the community.
        </p>
        
        {/* Issues Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {issues.map((issue, index) => (
            <IssueCard key={index} {...issue} />
          ))}
        </div>

        {/* 3. Attach the click handler */}
        <button 
            onClick={handleViewComplaints} // 👈 ATTACHED HANDLER
            className="mt-12 bg-blue-600 text-white hover:bg-blue-700 font-bold py-3 px-8 rounded-full shadow-lg transition-colors duration-200 text-lg transform hover:scale-105"
        >
          View All Active Complaints
        </button>
      </div>
    </section>
  );
};

export default KeyIssues;