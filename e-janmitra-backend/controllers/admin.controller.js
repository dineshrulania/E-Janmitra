import User from "../models/User.js";
import Complaint from "../models/Complaint.js";
import Department from "../models/Department.js";

export const getAdminStats = async (req, res) => {

  try {

    const users = await User.countDocuments();
    const complaints = await Complaint.countDocuments();
    const departments = await Department.countDocuments();

    res.json({
      totalUsers: users,
      totalComplaints: complaints,
      totalDepartments: departments
    });

  } catch (error) {

    res.status(500).json({
      message: "Error fetching admin stats"
    });

  }

};