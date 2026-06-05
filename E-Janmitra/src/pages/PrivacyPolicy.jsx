import React from 'react';

const PrivacyPolicy = () => {
    return (
        <div className="min-h-screen bg-gray-50 pt-20 px-4 sm:px-6 lg:px-8">
            <div className="max-w-4xl mx-auto py-12">
                <h1 className="text-4xl font-bold text-gray-900 mb-6 border-b pb-2">Privacy Policy</h1>
                <p className="text-gray-600 mb-6">
                    Last Updated: December 2025
                </p>

                <section className="mb-8">
                    <h2 className="text-2xl font-semibold text-gray-800 mb-3">1. Information We Collect</h2>
                    <p className="text-gray-700">
                        We collect information you provide directly to us when you register an account, file a complaint, or contact us. This may include your name, email address, location, and details regarding the civic issue.
                    </p>
                </section>

                <section className="mb-8">
                    <h2 className="text-2xl font-semibold text-gray-800 mb-3">2. How We Use Information</h2>
                    <p className="text-gray-700">
                        We use the collected information to process and track your complaints, forward them to the relevant department, and improve our services. We do not sell your personal data.
                    </p>
                </section>
                
                {/* Add more sections as needed */}

                <p className="mt-8 text-sm text-blue-600">
                    If you have any questions about this Privacy Policy, please contact us.
                </p>
            </div>
        </div>
    );
};

export default PrivacyPolicy;