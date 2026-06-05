import React from 'react';

const TermsOfService = () => {
    return (
        <div className="min-h-screen bg-gray-50 pt-20 px-4 sm:px-6 lg:px-8">
            <div className="max-w-4xl mx-auto py-12">
                <h1 className="text-4xl font-bold text-gray-900 mb-6 border-b pb-2">Terms of Service</h1>
                <p className="text-gray-600 mb-6">
                    Effective Date: December 2025
                </p>

                <section className="mb-8">
                    <h2 className="text-2xl font-semibold text-gray-800 mb-3">1. Acceptance of Terms</h2>
                    <p className="text-gray-700">
                        By accessing and using E-Janmitra, you agree to be bound by these Terms of Service. If you disagree with any part of the terms, you may not access the service.
                    </p>
                </section>

                <section className="mb-8">
                    <h2 className="text-2xl font-semibold text-gray-800 mb-3">2. User Responsibilities</h2>
                    <p className="text-gray-700">
                        Users must provide accurate information when registering and filing complaints. Submitting false or malicious reports is strictly prohibited.
                    </p>
                </section>

                {/* Add more sections as needed */}

                <p className="mt-8 text-sm text-blue-600">
                    Your use of the Service is at your sole risk.
                </p>
            </div>
        </div>
    );
};

export default TermsOfService;