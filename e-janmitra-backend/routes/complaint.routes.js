import express from "express";
import {
  createComplaint,
  getAllComplaints,
  getComplaintById,
  updateComplaintStatus,
  getMyComplaints,
  getComplaintsByDepartment,
  getComplaintStats,
  assignDepartment
} from "../controllers/complaint.controller.js";

import upload from "../middlewares/multer.middleware.js";
import { verifyJWT } from "../middlewares/auth.middleware.js";

const router = express.Router();

// Create complaint with image upload
router.post("/", verifyJWT, upload.single("image"), createComplaint);

// Get all complaints
router.get("/", verifyJWT, getAllComplaints);

// Get user's complaints
router.get("/my", verifyJWT, getMyComplaints);

// Get complaint statistics
router.get("/stats", verifyJWT, getComplaintStats);

// Get complaints by department
router.get("/department/:departmentId", verifyJWT, getComplaintsByDepartment);

// Get single complaint
router.get("/:id", verifyJWT, getComplaintById);

// Update complaint status
router.patch("/:id/status", verifyJWT, updateComplaintStatus);

router.patch("/:id/assign-department", verifyJWT, assignDepartment);

export default router;