import React, { useState } from "react";
import axios from "axios";
import { FileText, MapPin, Camera, Send, CheckCircle, XCircle } from "lucide-react";

const ReportIssue = () => {

  const [formData, setFormData] = useState({
    category: "",
    title: "",
    description: "",
    location: "",
    landmark: "",
    image: null,
    isAnonymous: false,
  });

  const [statusMessage, setStatusMessage] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const issueCategories = [
    "Road Damage (Pothole/Cracked Surface)",
    "Water Leakage/Drainage Blockage",
    "Garbage/Sanitation Issue",
    "Street Light Malfunction",
    "Traffic Signal Fault",
    "Illegal Encroachment",
    "Public Park Maintenance",
    "Other Civic Complaint",
  ];

  const handleInputChange = (e) => {

    const { name, value, type, checked, files } = e.target;

    if (type === "checkbox") {
      setFormData({ ...formData, [name]: checked });
    }

   else if (type === "file") {
  console.log("Selected file:", files[0]);
  setFormData({ ...formData, image: files[0] });
}

    else {
      setFormData({ ...formData, [name]: value });
    }
  };

  const handleSubmit = async (e) => {

    e.preventDefault();

    setStatusMessage(null);

    if (!formData.category || !formData.description || !formData.location) {
      setStatusMessage({
        type: "error",
        text: "Please fill Category, Description and Location",
      });
      return;
    }

    try {

      setIsSubmitting(true);

      const token = localStorage.getItem("authToken");

      const data = new FormData();

      data.append("category", formData.category);
      data.append("title", formData.title);
      data.append("description", formData.description);
      data.append("location", formData.location);
      data.append("landmark", formData.landmark);
      data.append("isAnonymous", formData.isAnonymous);

      if (formData.image) {
        data.append("image", formData.image);
      }

     const res = await axios.post(
  "http://localhost:8000/api/complaints",
  data,
  {
    headers: {
      Authorization: `Bearer ${token}`
    }
  }
);

      setStatusMessage({
        type: "success",
        text: `Complaint submitted successfully. ID: ${res.data.complaint._id}`,
      });

      setFormData({
        category: "",
        title: "",
        description: "",
        location: "",
        landmark: "",
        image: null,
        isAnonymous: false,
      });

    }

    catch (error) {

      console.error(error);

      setStatusMessage({
        type: "error",
        text: "Complaint submission failed",
      });

    }

    finally {
      setIsSubmitting(false);
    }

  };

  const StatusAlert = ({ type, text }) => {

    const isSuccess = type === "success";

    const Icon = isSuccess ? CheckCircle : XCircle;

    return (

      <div
        className={`p-4 rounded-lg mb-6 flex items-center ${
          isSuccess
            ? "bg-green-100 text-green-800"
            : "bg-red-100 text-red-800"
        }`}
      >

        <Icon size={20} className="mr-2" />

        {text}

      </div>

    );
  };

  return (

    <div className="min-h-screen pt-24 pb-12 bg-gray-100">

      <div className="max-w-4xl mx-auto px-4">

        <header className="text-center mb-10">

          <FileText size={40} className="mx-auto text-green-600 mb-3" />

          <h1 className="text-4xl font-bold">
            Report a Civic Issue
          </h1>

        </header>

        {statusMessage && (
          <StatusAlert
            type={statusMessage.type}
            text={statusMessage.text}
          />
        )}

        <form
          onSubmit={handleSubmit}
          className="bg-white p-8 rounded-xl shadow space-y-6"
        >

          <div>

            <label className="block mb-1 font-semibold">
              Category *
            </label>

            <select
              name="category"
              value={formData.category}
              onChange={handleInputChange}
              className="w-full border p-3 rounded"
            >

              <option value="">Select category</option>

              {issueCategories.map((cat) => (
                <option key={cat}>{cat}</option>
              ))}

            </select>

          </div>

          <div>

            <label className="block mb-1 font-semibold">
              Title
            </label>

            <input
              type="text"
              name="title"
              value={formData.title}
              onChange={handleInputChange}
              className="w-full border p-3 rounded"
            />

          </div>

          <div>

            <label className="block mb-1 font-semibold">
              Description *
            </label>

            <textarea
              name="description"
              rows="4"
              value={formData.description}
              onChange={handleInputChange}
              className="w-full border p-3 rounded"
            />

          </div>

          <div>

            <label className="block mb-1 font-semibold">
              Location *
            </label>

            <input
              type="text"
              name="location"
              value={formData.location}
              onChange={handleInputChange}
              className="w-full border p-3 rounded"
            />

          </div>

          <div>

            <label className="block mb-1 font-semibold">
              Landmark
            </label>

            <input
              type="text"
              name="landmark"
              value={formData.landmark}
              onChange={handleInputChange}
              className="w-full border p-3 rounded"
            />

          </div>

          <div>

            <label className="block mb-2 font-semibold flex items-center">
              <Camera size={18} className="mr-2" />
              Upload Image
            </label>

            <input
              type="file"
              name="image"
              accept="image/*"
              onChange={handleInputChange}
            />

          </div>

          <div className="flex items-center">

            <input
              type="checkbox"
              name="isAnonymous"
              checked={formData.isAnonymous}
              onChange={handleInputChange}
              className="mr-2"
            />

            Submit anonymously

          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="bg-green-600 text-white px-6 py-3 rounded-lg flex items-center"
          >

            <Send size={18} className="mr-2" />

            {isSubmitting ? "Submitting..." : "Submit Complaint"}

          </button>

        </form>

      </div>

    </div>
  );
};

export default ReportIssue;