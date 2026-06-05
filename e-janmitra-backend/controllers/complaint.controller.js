import Complaint from "../models/Complaint.js";
import { uploadToCloudinary } from "../utils/cloudinary.js";

export const createComplaint = async (req, res) => {

  try {

    console.log("FILE:", req.file);

    const { title, description, category, location } = req.body;

    let imageUrl = "";

    if (req.file) {

      const result = await uploadToCloudinary(req.file.path);

      if (result) {
        imageUrl = result.secure_url;
      }

    }

    const complaint = await Complaint.create({
      title,
      description,
      category,
      location,
      image: imageUrl,
      citizen: req.user.id
    });

    res.status(201).json({
      message: "Complaint submitted successfully",
      complaint
    });

  } catch (error) {

    console.error("Create Complaint Error:", error);

    res.status(500).json({
      error: error.message
    });

  }

};


export const getAllComplaints = async (req, res) => {

  try {

    const complaints = await Complaint.find()
      .populate("citizen", "name email")
      .populate("department", "name")
      .sort({ createdAt: -1 });

    res.status(200).json(complaints);

  } catch (error) {

    console.error("Get Complaints Error:", error);

    res.status(500).json({
      error: error.message
    });

  }

};


export const getComplaintById = async (req, res) => {

  try {

    const complaint = await Complaint.findById(req.params.id)
      .populate("citizen", "name email");

    if (!complaint) {
      return res.status(404).json({
        message: "Complaint not found"
      });
    }

    res.json(complaint);

  } catch (error) {

    res.status(500).json({ error: error.message });

  }

};


export const updateComplaintStatus = async (req, res) => {

  try {

    const { status } = req.body;

    const complaint = await Complaint.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true }
    );

    res.json({
      message: "Status updated",
      complaint
    });

  } catch (error) {

    res.status(500).json({
      error: error.message
    });

  }

};


export const getMyComplaints = async (req, res) => {

  try {

    const complaints = await Complaint.find({
      citizen: req.user.id
    });

    res.json(complaints);

  } catch (error) {

    res.status(500).json({
      error: error.message
    });

  }

};


export const getComplaintsByDepartment = async (req, res) => {

  try {

    const complaints = await Complaint.find({
      department: req.params.departmentId
    }).populate("citizen", "name email");

    res.json(complaints);

  } catch (error) {

    res.status(500).json({
      error: error.message
    });

  }

};


export const getComplaintStats = async (req, res) => {

  try {

    const pending = await Complaint.countDocuments({ status: "pending" });
    const resolved = await Complaint.countDocuments({ status: "resolved" });
    const inProgress = await Complaint.countDocuments({ status: "in_progress" });

    res.json({
      pending,
      resolved,
      in_progress: inProgress
    });

  } catch (error) {

    res.status(500).json({ error: error.message });

  }

};
export const assignDepartment = async (req, res) => {

  try {

    const { departmentId } = req.body;

    const complaint = await Complaint.findByIdAndUpdate(
      req.params.id,
      { department: departmentId },
      { new: true }
    );

    res.json({
      message: "Department assigned",
      complaint
    });

  } catch (error) {

    res.status(500).json({
      error: error.message
    });

  }

};