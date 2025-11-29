import express from "express";
import { adminStats } from "../controllers/adminController.js";
import { auth } from "../middleware/authMiddleware.js";
import { hasRole } from "../middleware/roleMiddleware.js";

const router = express.Router();

router.get("/stats", auth, hasRole("admin"), adminStats);

export default router;
