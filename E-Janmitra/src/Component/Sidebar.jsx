import React from "react";
import { Link } from "react-router-dom";
import { LayoutDashboard, FileText, Settings, Users } from "lucide-react";

const Sidebar = () => {

  return (

    <div className="w-64 bg-white shadow-lg p-6">

      <h2 className="text-xl font-bold mb-6 text-blue-600">
        Dashboard
      </h2>

      <nav className="space-y-4">

        <Link
          to="/dashboard"
          className="flex items-center space-x-2 text-gray-700 hover:text-blue-600"
        >
          <LayoutDashboard size={18}/>
          <span>Overview</span>
        </Link>

        <Link
          to="/report-issue"
          className="flex items-center space-x-2 text-gray-700 hover:text-blue-600"
        >
          <FileText size={18}/>
          <span>Report Issue</span>
        </Link>

        <Link
          to="/track-complaint"
          className="flex items-center space-x-2 text-gray-700 hover:text-blue-600"
        >
          <Users size={18}/>
          <span>My Complaints</span>
        </Link>

        <Link
          to="/settings"
          className="flex items-center space-x-2 text-gray-700 hover:text-blue-600"
        >
          <Settings size={18}/>
          <span>Settings</span>
        </Link>

      </nav>

    </div>

  );
};

export default Sidebar;