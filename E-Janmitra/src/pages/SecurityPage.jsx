import React from 'react';

const SecurityPage = () => {
    return (
        <div className="min-h-screen bg-gray-50 pt-20 px-4 sm:px-6 lg:px-8">
            <div className="max-w-4xl mx-auto py-12">
                <h1 className="text-4xl font-bold text-gray-900 mb-6 border-b pb-2 text-blue-600">Our Security Commitment</h1>
                <p className="text-gray-600 mb-8">
                    E-Janmitra is committed to protecting your data and privacy. We implement several security measures to ensure your information is safe.
                </p>

                <section className="space-y-6">
                    <div className="bg-white p-6 rounded-lg shadow">
                        <h2 className="text-2xl font-semibold text-gray-800 mb-2">Data Encryption</h2>
                        <p className="text-gray-700">All data transmitted between your browser and our server is secured using SSL/TLS encryption.</p>
                    </div>
                    
                    <div className="bg-white p-6 rounded-lg shadow">
                        <h2 className="text-2xl font-semibold text-gray-800 mb-2">Secure Authentication</h2>
                        <p className="text-gray-700">We use industry-standard hashing algorithms (like bcrypt) to securely store user passwords.</p>
                    </div>
                    
                    <div className="bg-white p-6 rounded-lg shadow">
                        <h2 className="text-2xl font-semibold text-gray-800 mb-2">Anonymity Option</h2>
                        <p className="text-gray-700">You have the option to submit complaints anonymously, ensuring your identity is not linked to the public report.</p>
                    </div>
                </section>

                <p className="mt-10 text-sm text-gray-500">
                    If you discover any security vulnerabilities, please contact us immediately.
                </p>
            </div>
        </div>
    );
};

export default SecurityPage;