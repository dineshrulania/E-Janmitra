// src/pages/CitizenDashboardPage.js
import React, { useState, useEffect } from 'react';
import { useSelector } from 'react-redux';
import { fetchCitizenStats, fetchUserComplaints } from '../api/complaints';
// Assuming you have components for displaying the data
import StatCard from '../Component/StatCard'; 
import ComplaintList from '../Component/ComplaintList'; 

const CitizenDashboardPage = () => {
    // 🛑 Get token and user info from Redux store
    const token = useSelector((state) => state.auth.token);
    const user = useSelector((state) => state.auth.user); 

    const [stats, setStats] = useState(null);
    const [complaints, setComplaints] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        if (!token) {
            setLoading(false);
            return; // Exit if token is not available (should be handled by routing)
        }

        const loadDashboardData = async () => {
            try {
                // 1. Fetch Summary Statistics
                const statsResponse = await fetchCitizenStats(token);
                setStats(statsResponse.data);

                // 2. Fetch Detailed List of Complaints
                const listResponse = await fetchUserComplaints(token);
                setComplaints(listResponse.data);
                
                setError(null);
            } catch (err) {
                console.error('Citizen Dashboard Load Error:', err);
                setError('Failed to fetch dashboard data. Your session may have expired.');
            } finally {
                setLoading(false);
            }
        };

        loadDashboardData();
    }, [token]);


    if (loading) return <div className="p-8 text-center">Loading Citizen Dashboard...</div>;
    if (error) return <div className="p-8 text-center text-red-600">Error: {error}</div>;

    // Use default values if stats are null
    const { total, status, latest } = stats || { total: 0, status: {}, latest: [] };

    return (
        <div className="p-8">
            <h1 className="text-3xl font-bold mb-6">Welcome, {user?.name || 'Citizen'}!</h1>
            <p className="text-xl text-gray-600 mb-8">Your Complaint Overview</p>

            {/* Complaint Statistics Cards */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-10">
                <StatCard title="Total Filed" value={total} color="bg-blue-100" />
                <StatCard title="Pending" value={status.pending || 0} color="bg-yellow-100" />
                <StatCard title="In Progress" value={status.in_progress || 0} color="bg-purple-100" />
                <StatCard title="Resolved" value={status.resolved || 0} color="bg-green-100" />
            </div>

            {/* Latest Complaints Filed */}
            <div className="mb-10">
                <h2 className="text-2xl font-semibold mb-4">Your Latest Submissions</h2>
                <ComplaintList complaints={latest} isCitizenView={true} />
            </div>

            {/* Full List of Complaints */}
            <div>
                <h2 className="text-2xl font-semibold mb-4">All Your Complaints ({complaints.length})</h2>
                <ComplaintList complaints={complaints} isCitizenView={true} showFullList={true} />
            </div>
        </div>
    );
};

export default CitizenDashboardPage;