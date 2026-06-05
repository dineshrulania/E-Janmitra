// src/api/complaints.js

import axios from "axios";

const API_BASE_URL = "http://localhost:8000/api";

// Authorization header
const getAuthHeaders = (token) => ({
  headers: {
    Authorization: `Bearer ${token}`,
  },
});

// --- Citizen Dashboard Stats ---
export const fetchCitizenStats = (token) => {
  return axios.get(
    `${API_BASE_URL}/dashboard/citizen_stats`,
    getAuthHeaders(token)
  );
};

// --- Admin Dashboard Stats ---
export const fetchAdminStats = (token) => {
  return axios.get(
    `${API_BASE_URL}/admin/stats`,
    getAuthHeaders(token)
  );
};

// --- Citizen: File Complaint ---
export const createComplaint = (token, complaintData) => {
  return axios.post(`${API_BASE_URL}/complaints`, complaintData, {
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "multipart/form-data",
    },
  });
};

// --- Admin: Update Complaint Status ---
export const updateComplaintStatus = (token, complaintId, status) => {
  return axios.patch(
    `http://localhost:8000/api/complaints/${complaintId}/status`,
    { status },
    {
      headers: {
        Authorization: `Bearer ${token}`
      }
    }
  );
};
// --- Citizen: Fetch own complaints ---
export const fetchUserComplaints = (token) => {
  return axios.get(`${API_BASE_URL}/complaints/my`, getAuthHeaders(token));
};

// --- Admin: Fetch all complaints ---
export const fetchAllComplaints = (token) => {
  return axios.get(`${API_BASE_URL}/complaints`, getAuthHeaders(token));
};
