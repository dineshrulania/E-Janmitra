import React, { useState } from "react";
import { fetchAllComplaints } from "../api/complaints";
import {
  Search,
  Loader,
  Clock,
  CheckCircle,
  Send,
  MapPin,
  XCircle,
  BarChart
} from "lucide-react";

/* ================= TIMELINE ================= */

const StatusTimeline = ({ status }) => {

  const steps = [
    { label: "Submitted", icon: Send },
    { label: "Processing", icon: Clock },
    { label: "In Progress", icon: Loader },
    { label: "Resolved", icon: CheckCircle }
  ];

  const currentStep =
    status === "pending"
      ? 0
      : status === "processing"
      ? 1
      : status === "in_progress"
      ? 2
      : status === "resolved"
      ? 3
      : 0;

  return (
    <div className="relative p-6">

      <div className="absolute left-10 top-0 bottom-0 w-1 bg-gray-200"></div>

      <ul className="space-y-8">

        {steps.map((step, index) => {

          const Icon = step.icon;

          const completed = index <= currentStep;

          const iconStyle = completed
            ? "bg-green-500 text-white"
            : "bg-gray-100 text-gray-500 border border-gray-300";

          return (
            <li key={index} className="flex items-start">

              <div
                className={`w-8 h-8 flex items-center justify-center rounded-full mr-4 ${iconStyle}`}
              >
                <Icon size={16} />
              </div>

              <div>

                <h3 className="font-semibold text-lg">
                  {step.label}
                </h3>

                <p className="text-sm text-gray-500">
                  {completed ? "Completed" : "Pending"}
                </p>

              </div>

            </li>
          );
        })}
      </ul>
    </div>
  );
};

/* ================= HOW TRACKING WORKS ================= */

const PreSearchContent = () => {

  return (

    <div className="mb-10 p-8 bg-blue-50 rounded-xl shadow-inner border border-blue-200">

      <h2 className="text-3xl font-bold text-blue-800 text-center mb-6">
        How Complaint Tracking Works
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">

        <div className="p-4 bg-white rounded-lg shadow-md border-b-4 border-blue-500">

          <Send size={32} className="text-blue-600 mx-auto mb-3" />

          <h4 className="font-bold text-lg">1. Submit Issue</h4>

          <p className="text-sm text-gray-600">
            Report the problem and receive a complaint ID.
          </p>

        </div>

        <div className="p-4 bg-white rounded-lg shadow-md border-b-4 border-blue-500">

          <BarChart size={32} className="text-blue-600 mx-auto mb-3" />

          <h4 className="font-bold text-lg">2. Track Progress</h4>

          <p className="text-sm text-gray-600">
            Enter your complaint ID below to check status.
          </p>

        </div>

        <div className="p-4 bg-white rounded-lg shadow-md border-b-4 border-blue-500">

          <CheckCircle size={32} className="text-blue-600 mx-auto mb-3" />

          <h4 className="font-bold text-lg">3. Resolution</h4>

          <p className="text-sm text-gray-600">
            Authorities resolve the issue and close the complaint.
          </p>

        </div>

      </div>

    </div>

  );

};

/* ================= MAIN COMPONENT ================= */

const TrackComplaint = () => {

  const [complaintId, setComplaintId] = useState("");

  const [trackingResult, setTrackingResult] = useState(null);

  const [searchError, setSearchError] = useState(null);

  const [loading, setLoading] = useState(false);

  const handleSearch = async (e) => {

    e.preventDefault();

    setTrackingResult(null);
    setSearchError(null);

    if (!complaintId) {
      setSearchError("Please enter a Complaint ID.");
      return;
    }

    try {

      setLoading(true);

      const token = localStorage.getItem("authToken");

      const res = await fetchAllComplaints(token);

      const complaints = res.data;

      const foundComplaint = complaints.find(
        (c) => String(c._id).trim() === complaintId.trim()
      );

      if (foundComplaint) {

        setTrackingResult(foundComplaint);

      } else {

        setSearchError("Complaint ID not found.");

      }

    } catch (error) {

      console.error(error);

      setSearchError("Error fetching complaint.");

    } finally {

      setLoading(false);

    }

  };

  return (

    <div className="min-h-screen bg-gray-50 pt-20 pb-12">

      <div className="max-w-6xl mx-auto px-4">

        {/* Header */}

        <header className="text-center mb-10 bg-white p-8 rounded-xl shadow-lg border-b-4 border-blue-500">

          <MapPin size={48} className="text-blue-600 mx-auto mb-3" />

          <h1 className="text-4xl font-extrabold">
            Live Complaint Tracker
          </h1>

          <p className="text-lg text-gray-600 mt-2">
            Enter your complaint ID to see its real-time progress.
          </p>

        </header>

        <PreSearchContent />

        {/* SEARCH FORM */}

        <form
          onSubmit={handleSearch}
          className="mb-10 bg-white p-6 rounded-xl shadow-md flex space-x-4"
        >

          <div className="flex-grow relative">

            <Search
              className="absolute top-1/2 left-4 transform -translate-y-1/2 text-gray-400"
              size={20}
            />

            <input
              type="text"
              placeholder="Enter Complaint ID"
              value={complaintId}
              onChange={(e) => setComplaintId(e.target.value)}
              className="w-full pl-12 pr-4 py-3 border border-gray-300 rounded-lg"
            />

          </div>

          <button
            type="submit"
            className="px-6 py-3 bg-blue-600 text-white font-bold rounded-lg hover:bg-blue-700"
          >
            Track
          </button>

        </form>

        {/* ERROR */}

        {searchError && (

          <div className="bg-red-100 border-l-4 border-red-500 text-red-700 p-4 mb-8 rounded-lg flex items-center">

            <XCircle size={24} className="mr-3" />

            {searchError}

          </div>

        )}

        {/* LOADING */}

        {loading && (

          <div className="flex justify-center mb-10">

            <Loader className="animate-spin" size={30} />

          </div>

        )}

        {/* RESULT */}

        {trackingResult && (

          <div className="bg-white p-8 rounded-xl shadow-2xl">

            <h2 className="text-2xl font-bold mb-4">
              Complaint ID: {trackingResult._id}
            </h2>

            <p className="text-xl font-semibold mb-2">
              {trackingResult.title}
            </p>

            <p className="text-gray-600 mb-4">
              {trackingResult.description}
            </p>

            <p className="mb-2">
              <strong>Location:</strong> {trackingResult.location}
            </p>

            <p className="mb-4">
              <strong>Status:</strong> {trackingResult.status}
            </p>

            {trackingResult.image && (

              <img
                src={trackingResult.image}
                alt="Complaint"
                className="w-60 rounded-lg mb-6"
              />

            )}

            <h3 className="text-xl font-bold mb-3">
              Resolution Progress
            </h3>

            <StatusTimeline status={trackingResult.status} />

          </div>

        )}

      </div>

    </div>

  );

};

export default TrackComplaint;