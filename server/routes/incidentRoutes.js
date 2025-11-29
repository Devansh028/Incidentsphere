import express from "express";
import {
  createIncident,
  getMyIncidents,
  getAllIncidents,
  getIncidentById,
  updateIncident,
  updateIncidentStatus,
  assignIncident,
  uploadEvidence
} from "../controllers/incidentController.js";

import { auth } from "../middleware/authMiddleware.js";
import { hasRole } from "../middleware/roleMiddleware.js";
import { deleteEvidence } from "../controllers/incidentController.js";

import upload from "../middleware/uploadMiddleware.js";

const router = express.Router();

/**
 * @swagger
 * /api/incidents:
 *   post:
 *     summary: Create a new incident
 *     tags: [Incidents]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               title:
 *                 type: string
 *               description:
 *                 type: string
 *               priority:
 *                 type: string
 *                 enum: [low, medium, high]
 *               tags:
 *                 type: array
 *                 items:
 *                   type: string
 *     responses:
 *       201:
 *         description: Incident created successfully
 */
// Create incident (User/Admin)
router.post("/", auth, hasRole("user", "admin"), createIncident);



/**
 * @swagger
 * /api/incidents/{id}/evidence:
 *   post:
 *     summary: Upload evidence file for an incident
 *     tags: [Evidence]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     requestBody:
 *       required: true
 *       content:
 *         multipart/form-data:
 *           schema:
 *             type: object
 *             properties:
 *               file:
 *                 type: string
 *                 format: binary
 *     responses:
 *       200:
 *         description: Evidence uploaded
 */

// Upload evidence (Engineer/Admin & only assigned engineer)
router.post(
  "/:id/evidence",
  auth,
  upload.single("file"),   
  uploadEvidence
);


// Logged-in user's incidents
router.get("/my", auth, getMyIncidents);


/**
 * @swagger
 * /api/incidents:
 *   get:
 *     summary: Get all incidents (paginated)
 *     tags: [Incidents]
 *     parameters:
 *       - in: query
 *         name: page
 *         schema:
 *           type: integer
 *           example: 1
 *       - in: query
 *         name: limit
 *         schema:
 *           type: integer
 *           example: 10
 *     responses:
 *       200:
 *         description: List of incidents
 */
// Admin or engineer: get all
router.get("/", auth, hasRole("engineer", "admin"), getAllIncidents);



// Get one incident
router.get("/:id", auth, getIncidentById);

// Update incident details
router.put("/:id", auth, updateIncident);


/**
 * @swagger
 * /api/incidents/{id}/status:
 *   patch:
 *     summary: Update incident status (engineer/admin)
 *     tags: [Incidents]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               status:
 *                 type: string
 *                 enum: [open, in-progress, resolved, closed]
 *     responses:
 *       200:
 *         description: Status updated
 */
// Update status (Engineer/Admin)
router.patch("/:id/status", auth, hasRole("engineer", "admin"), updateIncidentStatus);


/**
 * @swagger
 * /api/incidents/{id}/assign:
 *   patch:
 *     summary: Assign incident to an engineer (admin only)
 *     tags: [Incidents]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               engineerId:
 *                 type: string
 *     responses:
 *       200:
 *         description: Incident assigned successfully
 */
// Assign incident (Admin only)
router.patch("/:id/assign", auth, hasRole("admin"), assignIncident);

router.delete("/:incidentId/evidence/:publicId", auth, deleteEvidence);


export default router;
