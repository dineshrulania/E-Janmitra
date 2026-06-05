import React, { useState } from 'react';
import { Link } from 'react-router-dom'; // Keep this import
import { useSelector, useDispatch } from 'react-redux';
import { LogOut, Menu, X, User as UserIcon, LogIn } from 'lucide-react'; 
import { logout } from '../Store/authSlice'; 


const GovernmentLogo = () => (
  <img 
    className="h-10 w-auto" 
    src="logo.png" 
    alt="Government of India Emblem" 
    onError={(e) => { 
      e.target.onerror = null; 
      e.target.src = "https://placehold.co/40x40/0033a0/ffffff?text=GOV"; 
    }}
  />
);

const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  
  // --- REDUX INTEGRATION ---
  const authStatus = useSelector(state => state.auth.status); // Get login status
  const userData = useSelector(state => state.auth.userData); // Get user data
  const dispatch = useDispatch();

const handleLogout = () => {

  localStorage.removeItem("authToken");
  localStorage.removeItem("user");

  dispatch(logout());

  setMenuOpen(false);

};
  
  // Helper function to create the navigation link/button
  const AuthControl = () => (
    <>
      {authStatus ? (
        // LOGGED IN: Show Dashboard link and Logout button
        <div className="flex items-center space-x-4">
          <Link 
  to={
    userData?.role === "admin"
      ? "/admin-dashboard"
      : userData?.role === "department"
      ? "/department-dashboard"
      : "/dashboard"
  }
  onClick={() => setMenuOpen(false)}
  className="text-lg font-semibold text-blue-700 hover:text-blue-900 transition duration-150 flex items-center"
>
            <UserIcon size={20} className="mr-2" />
            Dashboard
          </Link>
          
          <button
            onClick={handleLogout}
            className="text-lg font-bold text-white bg-red-500 hover:bg-red-600 px-4 py-1 rounded-full transition duration-200 flex items-center"
          >
            <LogOut size={20} className="mr-2" />
            Logout
          </button>
        </div>
      ) : (
        // LOGGED OUT: Show Login/Signup Link
        <Link
          to="/login"
          onClick={() => setMenuOpen(false)}
          className="text-lg font-bold text-blue-600 hover:text-white border-2 border-blue-600 px-4 py-1 rounded-full hover:bg-blue-600 transition duration-200 flex items-center justify-center"
        >
            <LogIn size={20} className="mr-2" />
            Login/Signup
        </Link>
      )}
    </>
  );
  
  return (
    <header className="bg-white w-full shadow-md fixed top-0 left-0 z-50">
      <div className="w-full flex justify-between items-center py-4 px-6 md:px-10">
        
        {/* Logo & Title (Use Link to home) */}
        <Link to="/" className="flex items-center space-x-3">
          <GovernmentLogo />
{/*           <h1 className="text-2xl font-bold text-gray-800">E-Janmitra</h1> */}
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex space-x-8 items-center">
          
          <Link to="/" className="text-lg font-medium text-gray-700 hover:text-blue-600 transition duration-150">Home</Link>
          
          {/* ⚠️ FIX 1: Change anchor tag to Link to /report-issue */}
         {authStatus && (
  <Link
    to="/report-issue"
    className="text-lg font-medium text-gray-700 hover:text-blue-600"
  >
    Report Issue
  </Link>
)}
          
          {/* ⚠️ FIX 2: Change anchor tag to Link to /track-complaint */}
          <Link to="/track-complaint" className="text-lg font-medium text-gray-700 hover:text-blue-600 transition duration-150">Track Complaint</Link>
          
          <Link to="/about" className="text-lg font-medium text-gray-700 hover:text-blue-600 transition duration-150">About Us</Link>
          <Link to="/contact" className="text-lg font-medium text-gray-700 hover:text-blue-600 transition duration-150">Contact Us</Link>

          {/* Login / Signup or Dashboard/Logout */}
          <AuthControl />
        </nav>

        {/* Mobile Menu Button */}
        <button 
          className="lg:hidden text-gray-700 focus:outline-none"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <X className="w-7 h-7" /> : <Menu className="w-7 h-7" />}
        </button>
      </div>

      {/* Mobile Navigation Dropdown */}
      {menuOpen && (
        <div className="lg:hidden bg-white shadow-md border-t border-gray-100 py-4 px-6 space-y-3">
          {/* Mobile Links */}
          <Link to="/" onClick={() => setMenuOpen(false)} className="block text-gray-700 font-medium hover:text-blue-600">Home</Link>
          
          {/* ⚠️ FIX 3: Change anchor tag to Link to /report-issue */}
          <Link to="/report-issue" onClick={() => setMenuOpen(false)} className="block text-gray-700 font-medium hover:text-blue-600">Report Issue</Link>
          
          {/* ⚠️ FIX 4: Change anchor tag to Link to /track-complaint */}
          <Link to="/track-complaint" onClick={() => setMenuOpen(false)} className="block text-gray-700 font-medium hover:text-blue-600">Track Complaint</Link>
          
          <Link to="/about" onClick={() => setMenuOpen(false)} className="block text-gray-700 font-medium hover:text-blue-600">About Us</Link>
          <Link to="/contact" onClick={() => setMenuOpen(false)} className="block text-gray-700 font-medium hover:text-blue-600">Contact Us</Link>
          
          {/* Mobile Auth Control */}
          <div className="pt-3 border-t mt-3 border-gray-100">
            <AuthControl />
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;