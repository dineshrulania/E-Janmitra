import express from "express";
import { getAdminStats } from "../controllers/admin.controller.js";
import { verifyJWT } from "../middlewares/auth.middleware.js";

const router = express.Router();

router.get("/stats", verifyJWT, getAdminStats);

export default router;