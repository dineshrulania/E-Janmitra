import React from 'react';

const FAQ = () => {
    const faqs = [
        { q: "How do I file a complaint?", a: "You can file a complaint by navigating to the 'Report Issue' page and filling out the required details, including location and description." },
        { q: "How long does it take to resolve an issue?", a: "Resolution time varies depending on the issue and the assigned department. You can track the real-time status on the 'Track Complaint' page." },
        { q: "Is my personal information public?", a: "No, your contact details are kept private. Only the complaint details and location are visible to the public or the assigned department." },
    ];

    return (
        <div className="min-h-screen bg-gray-50 pt-20 px-4 sm:px-6 lg:px-8">
            <div className="max-w-4xl mx-auto py-12">
                <h1 className="text-4xl font-bold text-gray-900 mb-10 border-b pb-2">Frequently Asked Questions (FAQ)</h1>
                
                <div className="space-y-6">
                    {faqs.map((faq, index) => (
                        <div key={index} className="bg-white p-6 rounded-lg shadow-md">
                            <h2 className="text-xl font-semibold text-blue-600 mb-2">{faq.q}</h2>
                            <p className="text-gray-700">{faq.a}</p>
                        </div>
                    ))}
                </div>

            </div>
        </div>
    );
};

export default FAQ;