import express from "express";
import {
  createDepartment,
  getDepartments
} from "../controllers/department.controller.js";

import { verifyJWT } from "../middlewares/auth.middleware.js";

const router = express.Router();

router.post("/", verifyJWT, createDepartment);
router.get("/", verifyJWT, getDepartments);

export default router;