// E:\React\e-janmitra-frontend\src\components\ContactUs.jsx

import React, { useState } from 'react';
import axios from 'axios';
import { Mail, Phone, MapPin, Send, MessageSquare, CheckCircle, XCircle } from 'lucide-react'; 

const ContactUs = () => {

    const [formData, setFormData] = useState({ name: '', email: '', message: '' });

    // 🎯 CRITICAL CHANGE 1: submissionStatus is now an object: { type: 'success'|'error', message: '...' }
    const [submissionStatus, setSubmissionStatus] = useState(null); 
    const [isSubmitting, setIsSubmitting] = useState(false); 

    const handleInputChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    // Helper Component for Alerts
    const StatusAlert = ({ type, message }) => {
        const isSuccess = type === 'success';
        const Icon = isSuccess ? CheckCircle : XCircle;
        const baseClasses = 'flex items-center p-4 mb-4 text-sm rounded-lg';
        const typeClasses = isSuccess 
            ? 'text-green-700 bg-green-100' 
            : 'text-red-700 bg-red-100';

        return (
            <div className={`${baseClasses} ${typeClasses}`} role="alert">
                <Icon size={20} className="mr-3 flex-shrink-0" />
                <div>
                    <span className="font-bold">{isSuccess ? 'Success!' : 'Error!'}</span> {message}
                </div>
            </div>
        );
    };


    const handleSubmit = async (e) => {
        e.preventDefault();
        setSubmissionStatus(null); // Clear previous status
        
        // Basic validation
        if (!formData.name || !formData.email || !formData.message) {
            setSubmissionStatus({ type: 'error', message: 'Please fill out all required fields.' });
            return;
        }

        setIsSubmitting(true); // Start loading

        try {
            // 🛑 Call the backend API endpoint
            const res = await axios.post('/api/contact', formData);
            
            // Success response
            setSubmissionStatus({ 
                type: 'success', 
                message: res.data.msg || 'Message Sent Successfully! We will respond soon.'
            });
            setFormData({ name: '', email: '', message: '' });
            
        } catch (error) {
            // 🎯 CRITICAL CHANGE 2: Detailed Error Handling
            let errorMsg = 'Network Error or Server Crash. Check if your backend is running and the console logs.';
            
            if (error.response) {
                // Server returned an error (4xx or 5xx)
                errorMsg = error.response.data.msg || error.response.statusText || 'Server responded with an error.';
                if (error.response.status === 404) {
                    errorMsg = 'Backend route /api/contact not found. Check server.js linking.';
                }
            }
            
            console.error('Contact Form Submission Error:', error.response?.data || error.message);
            
            // Set error status with the determined message
            setSubmissionStatus({ type: 'error', message: errorMsg }); 
            
        } finally {
            setIsSubmitting(false); // Stop loading
            
            // Clear status after a few seconds so the user can try again
            setTimeout(() => {
                setSubmissionStatus(null);
            }, 7000); // 7 seconds delay to read detailed error
        }
    };

    return (
        <div className="min-h-screen bg-gray-50 pt-20">
            <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">

                {/* Header */}
                <div className="text-center mb-12">
                    <MessageSquare size={50} className="text-blue-600 mx-auto mb-4" />
                    <h1 className="text-5xl font-extrabold text-gray-900 mb-3">
                        Get In Touch
                    </h1>
                    <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                        We are here to answer your questions and assist you with your civic issues. Reach out to us through any of the channels below.
                    </p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">

                    {/* Contact Info Column */}
                    <div className="lg:col-span-1 space-y-8 p-8 bg-white rounded-xl shadow-lg border-l-4 border-yellow-400">

                        {/* Email */}
                        <div className="flex items-start space-x-4">
                            <Mail size={30} className="text-yellow-500 mt-1 flex-shrink-0" />
                            <div>
                                <h3 className="text-lg font-bold text-gray-900">Email Support</h3>
                                <p className="text-gray-600">For platform inquiries and technical support.</p>
                                <a href="mailto:23138@iiitu.ac.in" className="text-blue-600 hover:text-blue-800 font-semibold">
                                    23138@iiitu.ac.in
                                </a>
                            </div>
                        </div>

                        {/* Phone */}
                        <div className="flex items-start space-x-4">
                            <Phone size={30} className="text-yellow-500 mt-1 flex-shrink-0" />
                            <div>
                                <h3 className="text-lg font-bold text-gray-900">Helpline Number</h3>
                                <p className="text-gray-600">Call us for immediate assistance (Mon-Fri, 9am-5pm).</p>
                                <a href="tel:+918103051711" className="text-blue-600 hover:text-blue-800 font-semibold">
                                    +91 8103051711
                                </a>
                            </div>
                        </div>

                        {/* Address */}
                        <div className="flex items-start space-x-4">
                            <MapPin size={30} className="text-yellow-500 mt-1 flex-shrink-0" />
                            <div>
                                <h3 className="text-lg font-bold text-gray-900">Office Address</h3>
                                <p className="text-gray-600">
                                    E-Janmitra Headquarters, <br />
                                    Digital Services Block, New Delhi - 110001
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* Form Column */}
                    <div className="lg:col-span-2 p-8 bg-white rounded-xl shadow-lg border-t-4 border-blue-600">
                        <h2 className="text-3xl font-bold text-gray-900 mb-6">Send Us a Message</h2>

                        {/* 🎯 Status Messages (Using the new StatusAlert component) */}
                        {submissionStatus && submissionStatus.message && (
                            <StatusAlert type={submissionStatus.type} message={submissionStatus.message} />
                        )}

                        <form onSubmit={handleSubmit} className="space-y-6">

                            {/* Full Name */}
                            <div>
                                <label htmlFor="name" className="block text-sm font-medium text-gray-700">Full Name</label>
                                <input
                                    type="text" id="name" name="name" required
                                    value={formData.name}
                                    onChange={handleInputChange}
                                    className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-3 focus:ring-blue-500 focus:border-blue-500"
                                />
                            </div>

                            {/* Email Address */}
                            <div>
                                <label htmlFor="email" className="block text-sm font-medium text-gray-700">Email Address</label>
                                <input
                                    type="email" id="email" name="email" required
                                    value={formData.email}
                                    onChange={handleInputChange}
                                    className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-3 focus:ring-blue-500 focus:border-blue-500"
                                />
                            </div>

                            {/* Message Text area */}
                            <div>
                                <label htmlFor="message" className="block text-sm font-medium text-gray-700">Your Message</label>
                                <textarea
                                    id="message" name="message" rows="4" required
                                    value={formData.message}
                                    onChange={handleInputChange}
                                    className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-3 focus:ring-blue-500 focus:border-blue-500"
                                ></textarea>
                            </div>

                            {/* Submit Button */}
                            <button
                                type="submit"
                                // Disable button during submission or if successfully sent
                                disabled={isSubmitting || (submissionStatus && submissionStatus.type === 'success')} 
                                className="w-full inline-flex justify-center items-center py-3 px-6 border border-transparent shadow-sm text-base font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-colors disabled:bg-gray-400"
                            >
                                {isSubmitting ? (
                                    <>
                                        <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                        </svg>
                                        Sending...
                                    </>
                                ) : (
                                    <>
                                        <Send size={20} className="mr-2" />
                                        {submissionStatus && submissionStatus.type === 'success' ? 'Message Sent!' : 'Send Message'}
                                    </>
                                )}
                            </button>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ContactUs;