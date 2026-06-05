import React from "react";
import DashboardLayout from "./DashboardLayout";

const Dashboard = () => {

  return (

    <DashboardLayout>

      <h1 className="text-3xl font-bold mb-6">
        Citizen Dashboard
      </h1>

      {/* Stats Cards */}

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">

        <div className="bg-white p-6 rounded-lg shadow">
          <h3 className="text-gray-500">Total Complaints</h3>
          <p className="text-3xl font-bold text-blue-600">12</p>
        </div>

        <div className="bg-white p-6 rounded-lg shadow">
          <h3 className="text-gray-500">Pending</h3>
          <p className="text-3xl font-bold text-yellow-500">5</p>
        </div>

        <div className="bg-white p-6 rounded-lg shadow">
          <h3 className="text-gray-500">Resolved</h3>
          <p className="text-3xl font-bold text-green-600">7</p>
        </div>

      </div>

      {/* Recent Complaints */}

      <div className="bg-white p-6 rounded-lg shadow">

        <h2 className="text-xl font-bold mb-4">
          Recent Complaints
        </h2>

        <ul className="space-y-3">

          <li className="border-b pb-2">
            Water Leakage - <span className="text-yellow-600">Pending</span>
          </li>

          <li className="border-b pb-2">
            Street Light Issue - <span className="text-green-600">Resolved</span>
          </li>

        </ul>

      </div>

    </DashboardLayout>
  );
};

export default Dashboard;