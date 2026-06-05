import React from 'react';
import { Mail, Lock, User, XCircle, CheckCircle } from 'lucide-react'; 

// Status Alert component (for displaying success/error messages)
const StatusAlert = ({ type, text }) => {
    const isSuccess = type === 'success';
    const baseClasses = 'p-3 rounded-xl mb-6 flex items-start text-sm transition-all duration-300';
    const typeClasses = isSuccess 
    ? 'bg-green-100 text-green-700 border border-green-300' 
    : 'bg-red-100 text-red-700 border border-red-300';
    const Icon = isSuccess ? CheckCircle : XCircle;

    return (
        <div className={`${baseClasses} ${typeClasses}`}>
            <Icon size={20} className="mt-0.5 mr-3 flex-shrink-0" />
            <p className="font-medium flex-grow">{text}</p>
        </div>
    );
};


// Main reusable template
const AuthFormTemplate = ({ 
    children, 
    title, 
    subtitle, 
    icon: IconComponent, // Icon for the header/logo area
    statusMessage, 
    isSignup,
    onSubmit,
    form,
    handleInputChange,
    actionButtonText,
    isLoading=false, // 🎯 NEW: Prop to control loading state and button disable
    buttonIcon: ButtonIconComponent // 🎯 Optional: Icon for the button itself (useful if different from header icon)
}) => {
    
    // Fallback for button icon if not explicitly passed
    const FinalButtonIcon = ButtonIconComponent || IconComponent; 

    return (
        <div className="min-h-screen flex items-center justify-center p-4"
            style={{ 
                backgroundImage: 'linear-gradient(135deg, #1f2937 0%, #0f172a 100%)',
                fontFamily: 'Inter, sans-serif'
            }}
        >
            <style jsx="true">{`
            .auth-card {
                box-shadow: 0 40px 60px -15px rgba(0, 0, 0, 0.5), 0 15px 30px -5px rgba(0, 0, 0, 0.2);
                backdrop-filter: blur(8px);
            }
            `}</style>
            
            <div className="auth-card bg-white/95 rounded-3xl w-full max-w-sm p-8 md:p-10 border border-gray-100 transform transition-all duration-500 hover:scale-[1.02]">
                
                <div className="flex flex-col items-center mb-8">
                    <div className="bg-blue-600 text-white w-14 h-14 flex items-center justify-center rounded-full shadow-xl shadow-blue-500/50 mb-4">
                        <IconComponent size={28} /> {/* Header Icon */}
                    </div>
                    <h2 className="text-3xl font-extrabold text-gray-900 text-center">{title}</h2>
                    <p className="text-gray-500 text-base mt-1 text-center">{subtitle}</p>
                </div>
                
                {statusMessage && <StatusAlert type={statusMessage.type} text={statusMessage.text} />}
                
                <form onSubmit={onSubmit} className="space-y-6">

                    {/* Full Name Input (Only visible for Sign Up) */}
                    {isSignup && (
                        <div className="relative">
                            <User className="absolute top-1/2 left-4 transform -translate-y-1/2 text-gray-400" size={20} />
                            <input
                                type="text"
                                name="name"
                                placeholder="Full Name"
                                value={form.name}
                                onChange={handleInputChange}
                                required
                                className="w-full pl-12 pr-4 py-3 h-12 border-2 border-gray-200 rounded-xl focus:border-blue-500 focus:ring-4 focus:ring-blue-100 transition-all duration-200 text-gray-800 shadow-inner"
                            />
                        </div>
                    )}

                    {/* Email Input */}
                    <div className="relative">
                        <Mail className="absolute top-1/2 left-4 transform -translate-y-1/2 text-gray-400" size={20} />
                        <input
                            type="email"
                            name="email"
                            placeholder="Email Address"
                            value={form.email}
                            onChange={handleInputChange}
                            required
                            className="w-full pl-12 pr-4 py-3 h-12 border-2 border-gray-200 rounded-xl focus:border-blue-500 focus:ring-4 focus:ring-blue-100 transition-all duration-200 text-gray-800 shadow-inner"
                        />
                    </div>

                    {/* Password Input */}
                    <div className="relative">
                        <Lock className="absolute top-1/2 left-4 transform -translate-y-1/2 text-gray-400" size={20} />
                        <input
                            type="password"
                            name="password"
                            placeholder="Password"
                            value={form.password}
                            onChange={handleInputChange}
                            required
                            className="w-full pl-12 pr-4 py-3 h-12 border-2 border-gray-200 rounded-xl focus:border-blue-500 focus:ring-4 focus:ring-blue-100 transition-all duration-200 text-gray-800 shadow-inner"
                        />
                    </div>

                    {/* Action Button (Handles Disabled State and Loading Spinner) */}
                    <button
                        type="submit"
                        disabled={isLoading} 
                        className={`w-full h-12 flex items-center justify-center py-2 rounded-xl transition-all font-extrabold text-lg shadow-lg transform hover:scale-[1.01] 
                            ${isLoading 
                                ? 'bg-gray-400 cursor-not-allowed text-white shadow-none' 
                                : 'bg-blue-600 text-white hover:bg-blue-700 shadow-blue-500/30'
                            }`}
                    >
                        {isLoading ? (
                            <>
                                {/* Loading Spinner SVG */}
                                <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                </svg>
                                Processing...
                            </>
                        ) : (
                            <>
                                <FinalButtonIcon size={20} className="mr-2"/> {actionButtonText}
                            </>
                        )}
                    </button>
                </form>

                {/* Switch Link (children prop) */}
                {children}

            </div>
        </div>
    );
};

export default AuthFormTemplate;