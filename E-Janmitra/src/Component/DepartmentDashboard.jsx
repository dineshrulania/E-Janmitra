import { useEffect, useState } from "react";
import axios from "axios";

const DepartmentDashboard = () => {

  const [complaints, setComplaints] = useState([]);

  useEffect(() => {

    const fetchComplaints = async () => {

      try {

        const token = localStorage.getItem("authToken");
        const user = JSON.parse(localStorage.getItem("user"));

        const res = await axios.get(
          `http://localhost:8000/api/complaints/department/${user.department._id}`,
          {
            headers: {
              Authorization: `Bearer ${token}`
            }
          }
        );

        setComplaints(res.data);

      } catch (error) {

        console.error("Department dashboard error:", error);

      }

    };

    fetchComplaints();

  }, []);


  const handleStatusChange = async (id, status) => {

    try {

      const token = localStorage.getItem("authToken");

      await axios.patch(
        `http://localhost:8000/api/complaints/${id}`,
        { status },
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      setComplaints(prev =>
        prev.map(c =>
          c._id === id ? { ...c, status } : c
        )
      );

    } catch (error) {

      console.error("Status update error:", error);

    }

  };


  return (

    <div className="p-8 bg-gray-100 min-h-screen">

      <h1 className="text-3xl font-bold mb-8">
        Department Dashboard
      </h1>

      <div className="bg-white rounded-xl shadow p-6">

        <h2 className="text-xl font-semibold mb-4">
          Department Complaints
        </h2>

        <table className="w-full text-left">

          <thead className="border-b">

            <tr>
              <th className="p-3">ID</th>
              <th className="p-3">Citizen</th>
              <th className="p-3">Category</th>
              <th className="p-3">Status</th>
              <th className="p-3">Date</th>
            </tr>

          </thead>

          <tbody>

            {complaints.length === 0 ? (
              <tr>
                <td colSpan="5" className="p-5 text-center text-gray-500">
                  No complaints assigned to your department
                </td>
              </tr>
            ) : (

              complaints.map((c) => (

                <tr key={c._id} className="border-b hover:bg-gray-50">

                  <td className="p-3">{c._id.slice(-6)}</td>

                  <td className="p-3">
                    {c.citizen?.name || "N/A"}
                  </td>

                  <td className="p-3">
                    {c.category || "N/A"}
                  </td>

                  <td className="p-3">

                    <select
                      value={c.status}
                      onChange={(e) =>
                        handleStatusChange(c._id, e.target.value)
                      }
                      className="border rounded px-2 py-1"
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

              ))

            )}

          </tbody>

        </table>

      </div>

    </div>

  );

};

export default DepartmentDashboard;