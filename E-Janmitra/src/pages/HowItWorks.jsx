import React from 'react';
import { FileText, Clock, ThumbsUp } from 'lucide-react';

const HowItWorks = () => {
    const steps = [
        { icon: FileText, title: "1. Report the Issue", description: "Use the 'Report Issue' form to detail the civic problem. Include location and photo proof for clarity." },
        { icon: Clock, title: "2. Automatic Assignment", description: "Your complaint is automatically categorized and forwarded to the relevant government department based on the issue type." },
        { icon: ThumbsUp, title: "3. Track & Resolve", description: "You can track the status of your complaint in real-time. The department works to resolve the issue and updates the status when complete." },
    ];

    return (
        <div className="min-h-screen bg-gray-50 pt-20 px-4 sm:px-6 lg:px-8">
            <div className="max-w-4xl mx-auto py-12">
                <h1 className="text-4xl font-bold text-gray-900 mb-10 border-b pb-2 text-blue-600">How E-Janmitra Works</h1>
                
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {steps.map((step, index) => (
                        <div key={index} className="bg-white p-8 rounded-lg shadow-xl text-center border-t-4 border-blue-500">
                            <step.icon className="w-12 h-12 text-blue-500 mx-auto mb-4" />
                            <h2 className="text-xl font-semibold text-gray-800 mb-3">{step.title}</h2>
                            <p className="text-gray-600">{step.description}</p>
                        </div>
                    ))}
                </div>

                <div className="mt-12 p-6 bg-blue-100 rounded-lg text-center">
                    <p className="text-lg text-blue-800 font-medium">Our goal is to ensure every civic issue is addressed quickly and transparently.</p>
                </div>

            </div>
        </div>
    );
};

export default HowItWorks;