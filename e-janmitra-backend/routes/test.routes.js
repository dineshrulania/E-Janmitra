import express from "express";
import { verifyJWT } from "../middlewares/auth.middleware.js";

const router = express.Router();

router.get("/profile", verifyJWT, (req, res) => {

  res.json({
    message: "Protected route working",
    user: req.user
  });

});

export default router;