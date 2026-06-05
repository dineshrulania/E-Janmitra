import React from 'react';
import { MapPin, Mail, Phone, Clock, Facebook, Twitter, Instagram } from 'lucide-react';

const Footer = () => (
    <footer className="bg-gray-800 text-white pt-16 pb-8">
        <div className="container mx-auto px-6">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-12 border-b border-gray-700 pb-10">
                
                {/* Column 1: Logo and Description */}
                <div>
                    <h3 className="text-2xl font-bold mb-4 text-blue-400">E-Janmitra</h3>
                    <p className="text-gray-400 text-sm">
                        Bridging the gap between citizens and local governance for a more transparent and accountable community.
                    </p>
                    
                    <div className="flex space-x-4 mt-6">
                        
                        {/* Facebook Link */}
                        <a 
                            href="https://www.facebook.com/yourprofile" // ⬅️ Replace with your Facebook URL
                            target="_blank" 
                            rel="noopener noreferrer"
                            aria-label="Follow us on Facebook"
                            className="text-gray-400 hover:text-blue-500 transition-colors"
                        >
                            <Facebook className="w-6 h-6" />
                        </a>
                        
                        {/* Twitter/X Link */}
                        <a 
                            href="https://twitter.com/yourhandle" // ⬅️ Replace with your Twitter/X URL
                            target="_blank" 
                            rel="noopener noreferrer"
                            aria-label="Follow us on X (Twitter)"
                            className="text-gray-400 hover:text-blue-400 transition-colors"
                        >
                            <Twitter className="w-6 h-6" />
                        </a>
                        
                        {/* Instagram Link */}
                        <a 
                            href="https://www.instagram.com/mohitsah2/" // ⬅️ Replace with your Instagram URL
                            target="_blank" 
                            rel="noopener noreferrer"
                            aria-label="Follow us on Instagram"
                            className="text-gray-400 hover:text-pink-500 transition-colors"
                        >
                            <Instagram className="w-6 h-6" />
                        </a>

                    </div>
                </div>

                {/* Column 2: Quick Links (FIXED: Converted li to a/Link) */}
                <div>
                    <h4 className="text-lg font-semibold mb-6 border-b-2 border-blue-400 inline-block">Quick Links</h4>
                    <ul className="space-y-3 text-sm">
                        {/* 🛑 FIX: Added href and hover styles to a tag */}
                        <li>
                            <a href="/" className="text-gray-400 hover:text-white transition-colors block">Home</a>
                        </li>
                        <li>
                            <a href="/report-issue" className="text-gray-400 hover:text-white transition-colors block">Report Issue</a>
                        </li>
                        <li>
                            <a href="/track-complaint" className="text-gray-400 hover:text-white transition-colors block">Track Complaint</a>
                        </li>
                        <li>
                            <a href="/how-it-works" className="text-gray-400 hover:text-white transition-colors block">How It Works</a>
                        </li>
                    </ul>
                </div>

                {/* Column 3: Legal (FIXED: Converted li to a/Link) */}
                <div>
                    <h4 className="text-lg font-semibold mb-6 border-b-2 border-blue-400 inline-block">Legal</h4>
                    <ul className="space-y-3 text-sm">
                         {/* 🛑 FIX: Added href and hover styles to a tag */}
                        <li>
                            <a href="/privacy-policy" className="text-gray-400 hover:text-white transition-colors block">Privacy Policy</a>
                        </li>
                        <li>
                            <a href="/terms-of-service" className="text-gray-400 hover:text-white transition-colors block">Terms of Service</a>
                        </li>
                        <li>
                            <a href="/security" className="text-gray-400 hover:text-white transition-colors block">Security</a>
                        </li>
                        <li>
                            <a href="/faq" className="text-gray-400 hover:text-white transition-colors block">FAQ</a>
                        </li>
                    </ul>
                </div>

                {/* Column 4: Contact Info (No change needed, these are static info) */}
                <div>
                    <h4 className="text-lg font-semibold mb-6 border-b-2 border-blue-400 inline-block">Contact Info</h4>
                    <ul className="space-y-4 text-sm">
                        <li className="flex items-center text-gray-400">
                            <MapPin className="w-5 h-5 mr-3 text-blue-400 flex-shrink-0" />
                            123 Civic Center, New Delhi, India 110001
                        </li>
                        <li className="flex items-center text-gray-400">
                             {/* 🛑 NOTE: Mail and Phone are inherently links via href */}
                            <Mail className="w-5 h-5 mr-3 text-blue-400 flex-shrink-0" />
                            <a href="mailto:23138@iiitu.ac.in" className="hover:text-white transition-colors">23138@iiitu.ac.in</a>
                        </li>
                        <li className="flex items-center text-gray-400">
                            <Phone className="w-5 h-5 mr-3 text-blue-400 flex-shrink-0" />
                            <a href="tel:+918103051711" className="hover:text-white transition-colors">+91 8103051711</a>
                        </li>
                        <li className="flex items-center text-gray-400">
                            <Clock className="w-5 h-5 mr-3 text-blue-400 flex-shrink-0" />
                            Mon-Fri: 9:00 AM - 5:00 PM
                        </li>
                    </ul>
                </div>
            </div>

            {/* Copyright */}
            <div className="mt-8 text-center text-gray-500 text-sm">
                &copy; {new Date().getFullYear()} E-Janmitra. All rights reserved. Developed for better governance.
            </div>
        </div>
    </footer>
);

export default Footer;