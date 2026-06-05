import { useEffect, useState } from "react";
import axios from "axios";
import {
  fetchAdminStats,
  fetchAllComplaints,
  updateComplaintStatus,
} from "../api/complaints";

const AdminDashboard = () => {

  const [stats, setStats] = useState({
    totalUsers: 0,
    totalComplaints: 0,
    totalDepartments: 0,
  });

  const [complaints, setComplaints] = useState([]);
  const [departments, setDepartments] = useState([]);

  useEffect(() => {

    const fetchData = async () => {

      try {

        const token = localStorage.getItem("authToken");

        // Fetch stats
        const statsRes = await fetchAdminStats(token);
        setStats(statsRes.data);

        // Fetch complaints
        const complaintsRes = await fetchAllComplaints(token);
        setComplaints(complaintsRes.data.slice(0, 5));

        // Fetch departments
        const depRes = await axios.get(
          "http://localhost:8000/api/departments",
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        setDepartments(depRes.data);

      } catch (error) {
        console.error("Dashboard error:", error);
      }

    };

    fetchData();

  }, []);

  const handleStatusChange = async (id, status) => {

    try {

      const token = localStorage.getItem("authToken");

      await updateComplaintStatus(token, id, status);

      setComplaints((prev) =>
        prev.map((c) =>
          c._id === id ? { ...c, status } : c
        )
      );

    } catch (error) {
      console.error("Status update error:", error);
    }

  };

  const assignDepartment = async (complaintId, departmentId) => {

    try {

      const token = localStorage.getItem("authToken");

      await axios.patch(
        `http://localhost:8000/api/complaints/${complaintId}/assign-department`,
        { departmentId },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setComplaints((prev) =>
        prev.map((c) =>
          c._id === complaintId
            ? { ...c, department: departmentId }
            : c
        )
      );

    } catch (error) {
      console.error("Department assign error:", error);
    }

  };

  return (

    <div className="p-8 bg-gradient-to-br from-gray-100 to-blue-50 min-h-screen">

      <h1 className="text-3xl font-bold mb-6">Admin Dashboard</h1>

      {/* Welcome Banner */}
      <div className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white p-6 rounded-xl mb-8 shadow-lg">
        <h2 className="text-2xl font-semibold">Welcome Admin 👋</h2>
        <p className="opacity-90">
          Monitor complaints, assign departments and track issues in real time.
        </p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">

        <div className="bg-white p-6 rounded-xl shadow">
          <p className="text-gray-500 text-sm">Total Users</p>
          <h2 className="text-4xl font-bold text-blue-600">
            {stats.totalUsers}
          </h2>
        </div>

        <div className="bg-white p-6 rounded-xl shadow">
          <p className="text-gray-500 text-sm">Complaints</p>
          <h2 className="text-4xl font-bold text-red-500">
            {stats.totalComplaints}
          </h2>
        </div>

        <div className="bg-white p-6 rounded-xl shadow">
          <p className="text-gray-500 text-sm">Departments</p>
          <h2 className="text-4xl font-bold text-green-600">
            {stats.totalDepartments}
          </h2>
        </div>

      </div>

      {/* Complaints Table */}
      <div className="bg-white rounded-xl shadow p-6">

        <h2 className="text-xl font-semibold mb-4">Recent Complaints</h2>

        <table className="w-full text-left border-collapse">

          <thead className="border-b bg-gray-50">

            <tr>
              <th className="p-3">ID</th>
              <th className="p-3">Citizen</th>
              <th className="p-3">Department</th>
              <th className="p-3">Assign Department</th>
              <th className="p-3">Status</th>
              <th className="p-3">Date</th>
            </tr>

          </thead>

          <tbody>

            {complaints.map((c) => (

              <tr key={c._id} className="border-b hover:bg-gray-100">

                <td className="p-3 font-mono">
                  {c._id.slice(-6)}
                </td>

                <td className="p-3">
                  {c.citizen?.name || "N/A"}
                </td>

                <td className="p-3">
                  {c.department?.name || "N/A"}
                </td>

                {/* Department Assign */}
                <td className="p-3">

                  <select
                    onChange={(e) =>
                      assignDepartment(c._id, e.target.value)
                    }
                    className="border rounded px-2 py-1 text-sm"
                  >

                    <option value="">Select</option>

                    {departments.map((dep) => (

                      <option key={dep._id} value={dep._id}>
                        {dep.name}
                      </option>

                    ))}

                  </select>

                </td>

                {/* Status */}
                <td className="p-3">

                  <select
                    value={c.status}
                    onChange={(e) =>
                      handleStatusChange(c._id, e.target.value)
                    }
                    className="border rounded px-2 py-1 text-sm"
                  >

                    <option value="pending">Pending</option>
                    <option value="in_progress">In Progress</option>
                    <option value="resolved">Resolved</option>

                  </select>

                </td>

                <td className="p-3">
                  {new Date(c.createdAt).toLocaleDateString()}
                </td>

              </tr>

            ))}

          </tbody>

        </table>

      </div>

    </div>

  );

};

export default AdminDashboard;