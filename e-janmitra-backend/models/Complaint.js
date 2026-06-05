import mongoose from "mongoose";
import { COMPLAINT_STATUS, PRIORITY } from "../utils/constants.js";

const complaintSchema = new mongoose.Schema(
  {
    category: {
  type: String,
  required: true
},
    title: {
      type: String,
      required: true
    },

    description: {
      type: String,
      required: true
    },

    image: {
      type: String
    },

    status: {
      type: String,
      enum: Object.values(COMPLAINT_STATUS),
      default: COMPLAINT_STATUS.PENDING
    },

    priority: {
      type: String,
      enum: Object.values(PRIORITY),
      default: PRIORITY.MEDIUM
    },

    citizen: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true
    },

    department: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Department"
    },

    assignedOfficer: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User"
    },

    location: {
      address: String,
      city: String,
      pincode: String
    }
  },
  { timestamps: true }
);

export default mongoose.model("Complaint", complaintSchema);