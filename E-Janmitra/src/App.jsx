import React, { useEffect } from "react";
import { Routes, Route, Navigate, useLocation } from "react-router-dom";
import { useDispatch } from "react-redux";

import { login, setInitialized } from "./Store/authSlice";

import Header from "./Component/Header";
import Footer from "./Component/Footer";

import Mission from "./Component/Mission";
import KeyIssues from "./Component/Keyissue";
import Hero from "./Component/Hero";
import CallToAction from "./Component/Calltoaction";

import CitizenDashboard from "./Component/Dashboard";
import AdminDashboardPage from "./Component/AdminDashboard";
import DepartmentDashboardPage from "./Component/DepartmentDashboard";

import ProtectedRoute from "./Component/ProtectedRoute";

import LiveDashboard from "./Component/LiveDashboard";
import ReportIssue from "./Component/ReportIssue";
import TrackComplaint from "./Component/TrackComplaint";
import AboutUs from "./Component/AboutUs";
import ContactUs from "./Component/ContactUs";
import SignupPage from "./Component/SignupPage";
import SigninPage from "./Component/SigninPage";

import PrivacyPolicy from "./pages/PrivacyPolicy";
import TermsOfService from "./pages/TermsOfService";
import FAQ from "./pages/FAQ";
import SecurityPage from "./pages/SecurityPage";
import HowItWorks from "./pages/HowItWorks";

import "./App.css";

function HomePage() {
  return (
    <>
      <Hero />
      <Mission />
      <KeyIssues />
      <CallToAction />
    </>
  );
}

function App() {

  const dispatch = useDispatch();
  const location = useLocation();

  // session persistence
  useEffect(() => {

    const token = localStorage.getItem("authToken");
    const user = localStorage.getItem("user");

    if (token && user) {
      dispatch(login({ userData: JSON.parse(user) }));
    }

    dispatch(setInitialized());

  }, []);

  const hideFooter =
    location.pathname.startsWith("/dashboard") ||
    location.pathname.startsWith("/admin-dashboard") ||
    location.pathname.startsWith("/department-dashboard");

  return (

    <div className="min-h-screen bg-white font-sans pt-20">

      <Header />

      <Routes>

        <Route path="/" element={<HomePage />} />

        <Route path="/signup" element={<SignupPage />} />
        <Route path="/signin" element={<SigninPage />} />

        <Route path="/live-dashboard" element={<LiveDashboard />} />
        <Route path="/track-complaint" element={<TrackComplaint />} />
        <Route path="/about" element={<AboutUs />} />
        <Route path="/contact" element={<ContactUs />} />

        <Route path="/privacy-policy" element={<PrivacyPolicy />} />
        <Route path="/terms-of-service" element={<TermsOfService />} />
        <Route path="/security" element={<SecurityPage />} />
        <Route path="/faq" element={<FAQ />} />
        <Route path="/how-it-works" element={<HowItWorks />} />

        <Route element={<ProtectedRoute />}>

          {/* <Route path="/dashboard" element={<CitizenDashboard />} /> */}
           <Route path="/dashboard/*" element={<CitizenDashboard />} />

          <Route path="/admin-dashboard" element={<AdminDashboardPage />} />

          <Route path="/department-dashboard" element={<DepartmentDashboardPage />} />

          <Route path="/report-issue" element={<ReportIssue />} />

        </Route>

        <Route path="/login" element={<Navigate to="/signin" />} />

      </Routes>

      {!hideFooter && <Footer />}

    </div>
  );
}

export default App;