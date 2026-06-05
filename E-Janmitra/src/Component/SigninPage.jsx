// src/Component/SigninPage.jsx

import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { useNavigate, Link } from "react-router-dom";
import axios from "axios";
import { LogIn } from "lucide-react";

import { login } from "../Store/authSlice";
import AuthFormTemplate from "../Component/AuthFormTemplate.jsx";

const SigninPage = () => {

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [form, setForm] = useState({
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

  const handleSigninSubmit = async (e) => {

    e.preventDefault();

    setStatusMessage(null);
    setIsLoading(true);

    try {

      const res = await axios.post("/api/auth/login", form);

      const { token, user } = res.data;

      localStorage.setItem("authToken", token);
      localStorage.setItem("user", JSON.stringify(user));

      dispatch(login({ userData: user }));

      setStatusMessage({
        type: "success",
        text: "Login successful! Redirecting..."
      });

      setTimeout(() => {
        if (user.role === "admin") {
  navigate("/admin-dashboard");
} else if (user.role === "department") {
  navigate("/department-dashboard");
} else {
  navigate("/dashboard");
}
      }, 1000);

    } catch (error) {

      const message =
        error.response?.data?.message || "Invalid credentials";

      setStatusMessage({
        type: "error",
        text: message
      });

      setIsLoading(false);
    }
  };

  return (
    <AuthFormTemplate
      title="Welcome Back"
      subtitle="Sign in to access your E-Janmitra dashboard"
      icon={LogIn}
      isSignup={false}
      statusMessage={statusMessage}
      onSubmit={handleSigninSubmit}
      form={form}
      handleInputChange={handleInputChange}
      actionButtonText="Sign In"
      isLoading={isLoading}
    >
      <p className="text-center text-sm text-gray-500 mt-6">
        New here?{" "}
        <Link
          to="/signup"
          className="text-blue-600 hover:text-blue-800 font-semibold"
        >
          Create Account
        </Link>
      </p>
    </AuthFormTemplate>
  );
};

export default SigninPage;