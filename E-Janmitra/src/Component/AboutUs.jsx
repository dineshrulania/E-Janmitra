import React from 'react';
import { Target, Lightbulb, Handshake, MapPin, Users } from 'lucide-react';

const AboutUs = () => {
    // Placeholder Data for Team Members
    const teamMembers = [
        { name: 'Dr. Ramesh Kumar', role: 'Chief Civic Strategist', icon: Users, bio: 'A veteran in public administration, ensuring our platform aligns with government standards and citizen needs.' },
        { name: 'Priya Sharma', role: 'Head of Technology & Development', icon: Lightbulb, bio: 'Leads the tech team, focusing on security, scalability, and delivering the best user experience.' },
        { name: 'Anil Varma', role: 'Community Outreach Coordinator', icon: Handshake, bio: 'Manages collaborations with local NGOs and community groups to maximize platform usage and impact.' },
    ];

    // --- FUNCTIONALITY ADDED: BACKGROUND IMAGE STYLES ---
    const civicBackgroundUrl = 'https://thumbs.dreamstime.com/z/abstract-city-map-blueprint-detailed-road-network-grid-digital-urban-infrastructure-design-interconnected-streets-415835173.jpg?ct=jpeg';
    
    const backgroundStyle = {
        // Applying the relevant civic blueprint image
        backgroundImage: `url('${civicBackgroundUrl}')`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundAttachment: 'fixed', // Keeps the background image fixed while content scrolls
        // Note: The original 'bg-gray-50' class will act as the fallback background color
    };
    // ---------------------------------------------------

    return (
        // UI CHANGE: The inline 'style' attribute is added here for background functionality.
        <div 
            className="min-h-screen bg-gray-50 pt-20"
            style={backgroundStyle}
        >
            <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
                
                {/* Hero Section */}
                <header className="text-center mb-16 bg-white p-8 rounded-xl shadow-lg border-t-4 border-blue-600">
                    <h1 className="text-5xl font-extrabold text-gray-900 mb-4">
                        Our Mission: Bridging the Civic Divide
                    </h1>
                    <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                        E-Janmitra (E-Citizen's Friend) is dedicated to empowering citizens by providing a transparent and efficient channel for civic engagement and issue resolution.
                    </p>
                </header>

                {/* Mission & Vision Section */}
                <div className="grid md:grid-cols-2 gap-12 mb-16">
                    
                    {/* Mission Card */}
                    <div className="bg-white p-8 rounded-xl shadow-xl border-l-4 border-red-500">
                        <Target size={40} className="text-red-500 mb-4" />
                        <h2 className="text-3xl font-bold text-gray-800 mb-3">Our Core Mission</h2>
                        <p className="text-gray-600">
                            To create a single digital window for all citizens to report local civic issues—from potholes to sanitation—and track them to confirmed resolution, ensuring accountability from all government departments.
                        </p>
                    </div>

                    {/* Vision Card */}
                    <div className="bg-white p-8 rounded-xl shadow-xl border-l-4 border-green-500">
                        <Lightbulb size={40} className="text-green-500 mb-4" />
                        <h2 className="text-3xl font-bold text-gray-800 mb-3">Our Vision</h2>
                        <p className="text-gray-600">
                            To be the most trusted and efficient civic technology platform in the nation, fostering a proactive partnership between the public and government bodies for cleaner, safer, and smarter communities.
                        </p>
                    </div>
                </div>

                {/* The E-Janmitra Team */}
                <section className="text-center">
                    <h2 className="text-4xl font-extrabold text-gray-900 mb-10 border-b-2 inline-block border-blue-200 pb-2">
                        Meet the Core Team
                    </h2>
                    
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {teamMembers.map((member, index) => (
                            <div key={index} className="bg-white p-6 rounded-xl shadow-lg hover:shadow-2xl transition-shadow duration-300">
                                <div className="mx-auto bg-blue-100 p-4 rounded-full w-20 h-20 flex items-center justify-center mb-4">
                                    <member.icon size={36} className="text-blue-600" />
                                </div>
                                <h3 className="text-xl font-bold text-gray-900">{member.name}</h3>
                                <p className="text-blue-600 font-semibold mb-3">{member.role}</p>
                                <p className="text-gray-500 text-sm">{member.bio}</p>
                            </div>
                        ))}
                    </div>
                </section>
                
            </div>
        </div>
    );
};

export default AboutUs;