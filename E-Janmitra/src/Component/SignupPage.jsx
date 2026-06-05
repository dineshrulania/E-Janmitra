// src/pages/SignupPage.jsx

import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { UserPlus } from "lucide-react";
import axios from "axios";
import { useDispatch } from "react-redux";
import { login } from "../Store/authSlice";

import AuthFormTemplate from "../Component/AuthFormTemplate.jsx";

const SignupPage = () => {

  const navigate = useNavigate();
  const dispatch = useDispatch();

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: ""
  });

  const [statusMessage, setStatusMessage] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleInputChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const handleSignupSubmit = async (e) => {

    e.preventDefault();

    setStatusMessage(null);
    setIsLoading(true);

    try {

      const res = await axios.post("/api/auth/register", form);

      // ✅ Store token + user
      localStorage.setItem("authToken", res.data.token);
      localStorage.setItem("user", JSON.stringify(res.data.user));

      // ✅ Update Redux (VERY IMPORTANT)
      dispatch(login({ userData: res.data.user }));

      setStatusMessage({
        type: "success",
        text: "Account created successfully!"
      });

      setIsLoading(false);

      // 🚀 Redirect to dashboard
      setTimeout(() => {
        navigate("/dashboard");
      }, 1000);

    } catch (error) {

      const message =
        error.response?.data?.message || "Signup failed. Try again.";

      setStatusMessage({
        type: "error",
        text: message
      });

      setIsLoading(false);
    }
  };

  return (
    <AuthFormTemplate
      title="Create Account"
      subtitle="Join E-Janmitra to report and track civic issues"
      icon={UserPlus}
      isSignup={true}
      statusMessage={statusMessage}
      onSubmit={handleSignupSubmit}
      form={form}
      handleInputChange={handleInputChange}
      actionButtonText="Sign Up"
      isLoading={isLoading}
    >
      <p className="text-center text-sm text-gray-500 mt-6">
        Already have an account?{" "}
        <Link
          to="/signin"
          className="text-blue-600 hover:text-blue-800 font-semibold"
        >
          Sign In
        </Link>
      </p>
    </AuthFormTemplate>
  );
};

export default SignupPage;