import { useSelector } from "react-redux";
import { Link } from "react-router-dom";

const DashboardLayout = ({ children }) => {
  const user = useSelector((state) => state.auth.user);

  return (
    <div className="flex h-screen">

      {/* Sidebar */}
      <div className="w-64 bg-gray-900 text-white p-6">

        <h2 className="text-xl font-bold mb-8">Citizen pannel</h2>

        <ul className="space-y-4">

          <li>
            <Link
              to="/admin-dashboard"
              className="block px-3 py-2 rounded hover:bg-gray-700"
            >
              Overview
            </Link>
          </li>

          <li>
            <Link
              to="/admin/complaints"
              className="block px-3 py-2 rounded hover:bg-gray-700"
            >
              Complaints
            </Link>
          </li>

          <li>
            <Link
              to="/admin/users"
              className="block px-3 py-2 rounded hover:bg-gray-700"
            >
              Users
            </Link>
          </li>

          <li>
            <Link
              to="/admin/departments"
              className="block px-3 py-2 rounded hover:bg-gray-700"
            >
              Departments
            </Link>
          </li>

        </ul>
      </div>

      {/* Main Content */}
      <div className="flex-1 bg-gray-100 p-8 overflow-y-auto">
        {children}
      </div>

    </div>
  );
};

export default DashboardLayout;