import React from 'react';
import { FileText, Zap, CheckCircle, ArrowRight, TrendingUp, Shield, Layers, ThumbsUp } from 'lucide-react';
import { Link } from 'react-router-dom';

const Hero = () => (
  // Outer section provides full-width background
 <section className="pt-24 bg-gradient-to-r from-blue-700 to-indigo-800 text-white flex items-center justify-center relative overflow-hidden">
    
    {/* 🛑 Image Placeholder (Illustration/Diagram) */}
    {/*  */}
    
    {/* Subtle Background Shape/Graphic (Decorative) */}
    <div className="absolute top-0 left-1/2 w-[150%] h-[150%] bg-white/5 rounded-full transform -translate-x-1/2 -translate-y-1/2 opacity-20" />


    <div className="max-w-7xl w-full px-6 py-20 flex flex-col lg:flex-row items-center justify-between relative z-10"> 
      {/* Left Content: Title and CTA */}
      <div className="lg:w-1/2 lg:pr-16 text-center lg:text-left mb-12 lg:mb-0">
        <h2 className="text-6xl md:text-7xl font-extrabold leading-snug mb-4">
          <span className="text-yellow-400 block sm:inline">E-Janmitra:</span> Your Digital Voice
        </h2>
        <p className="text-2xl opacity-90 mb-10 font-light max-w-lg mx-auto lg:mx-0">
          Seamless platform for complaint registration, **real-time tracking**, and quick resolution with government agencies.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
          
            {/* Primary CTA: File Complaint */}
          <Link
                to="/report-issue"
                className="w-full sm:w-auto bg-yellow-400 text-indigo-900 hover:bg-yellow-500 font-extrabold py-4 px-10 rounded-xl shadow-2xl transition-all duration-300 text-xl transform hover:scale-[1.03] flex items-center justify-center"
            >
            <FileText size={22} className="mr-2" />
            **File New Complaint**
          </Link>
          
            {/* Secondary CTA: Track Complaint */}
          <Link 
                to="/track-complaint"
                className="w-full sm:w-auto bg-transparent border-2 border-white/70 text-white hover:bg-white/10 hover:border-white font-bold py-4 px-10 rounded-xl transition-all duration-300 text-xl transform hover:scale-[1.03] flex items-center justify-center"
            >
            <TrendingUp size={22} className="mr-2" />
            Track Progress
          </Link>
        </div>
      </div>

      {/* Right Content: Key Features/Value Proposition Card */}
      <div className="lg:w-1/2 flex justify-center lg:justify-end">
            <div className="bg-white text-gray-800 p-8 md:p-10 rounded-2xl shadow-2xl w-full max-w-md border-t-8 border-yellow-500">
                <h3 className="text-3xl font-bold mb-6 flex items-center">
                    <Layers size={28} className="text-indigo-600 mr-3"/>
                    Key Benefits
                </h3>
                
                <ul className="space-y-4">
                    
                    {/* Feature 1 */}
                    <li className="flex items-start">
                        <CheckCircle size={20} className="text-green-500 mt-1 flex-shrink-0 mr-3" />
                        <div>
                            <p className="font-semibold text-lg">Guaranteed Delivery</p>
                            <p className="text-sm text-gray-600">Your complaint is instantly routed to the correct department.</p>
                        </div>
                    </li>
                    
                    {/* Feature 2 */}
                    <li className="flex items-start">
                        <Shield size={20} className="text-indigo-500 mt-1 flex-shrink-0 mr-3" />
                        <div>
                            <p className="font-semibold text-lg">Full Transparency</p>
                            <p className="text-sm text-gray-600">Track progress, actions taken, and expected resolution dates.</p>
                        </div>
                    </li>

                    {/* Feature 3 */}
                    <li className="flex items-start">
                        <ThumbsUp size={20} className="text-yellow-500 mt-1 flex-shrink-0 mr-3" />
                        <div>
                            <p className="font-semibold text-lg">Verified Resolution</p>
                            <p className="text-sm text-gray-600">Department only closes the case after verified action is taken.</p>
                        </div>
                    </li>
                </ul>
            </div>
      </div>
    </div>
  </section>
);

export default Hero;