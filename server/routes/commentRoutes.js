import express from "express";
import { addComment, getCommentsForIncident } from "../controllers/commentController.js";
import { auth } from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/:incidentId", auth, addComment);
router.get("/:incidentId", auth, getCommentsForIncident);

export default router;
