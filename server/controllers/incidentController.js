import cloudinary from "../config/cloudinary.js";
import Incident from "../models/Incident.js";

// User creates incident
export const createIncident = async (req, res) => {
  try {
    const { title, description, priority, tags } = req.body;

    const incident = await Incident.create({
      title,
      description,
      priority: priority || "medium",
      tags,
      createdBy: req.user._id
    });

    res.status(201).json({ msg: "Incident created", incident });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Get incidents created by logged-in user
export const getMyIncidents = async (req, res) => {
  try {
    const incidents = await Incident.find({ createdBy: req.user._id }).sort({ createdAt: -1 });
    res.json({ incidents });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Admin/engineer get all incidents (with pagination)
export const getAllIncidents = async (req, res) => {
  try {
    let { page = 1, limit = 10 } = req.query;

    page = parseInt(page);
    limit = parseInt(limit);

    const skip = (page - 1) * limit;

    const incidents = await Incident.find()
      .populate("createdBy", "name email")
      .populate("assignedTo", "name email role")
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit);

    const total = await Incident.countDocuments();

    res.status(200).json({
      msg: "Paginated incidents fetched",
      page,
      limit,
      total,
      totalPages: Math.ceil(total / limit),
      data: incidents,
    });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};


// Get single incident
export const getIncidentById = async (req, res) => {
  try {
    const incident = await Incident.findById(req.params.id)
      .populate("createdBy", "name email")
      .populate("assignedTo", "name email role");

    if (!incident) return res.status(404).json({ msg: "Incident not found" });

    res.json({ incident });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Update incident (only creator or admin)
export const updateIncident = async (req, res) => {
  try {
    const incident = await Incident.findById(req.params.id);
    if (!incident) return res.status(404).json({ msg: "Incident not found" });

    if (
      incident.createdBy.toString() !== req.user._id.toString() &&
      req.user.role !== "admin"
    ) {
      return res.status(403).json({ msg: "Not allowed" });
    }

    const { title, description, priority, tags } = req.body;

    incident.title = title ?? incident.title;
    incident.description = description ?? incident.description;
    incident.priority = priority ?? incident.priority;
    incident.tags = tags ?? incident.tags;

    await incident.save();

    res.json({ msg: "Incident updated", incident });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Update status (engineer/admin)
export const updateIncidentStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    const allowedStatuses = ["open", "in-progress", "resolved", "closed"];
    if (!allowedStatuses.includes(status)) {
      return res.status(400).json({ msg: "Invalid status value" });
    }

    const incident = await Incident.findById(id);
    if (!incident) {
      return res.status(404).json({ msg: "Incident not found" });
    }

    // Only assigned engineer can update
    if (incident.assignedTo.toString() !== req.user.id) {
      return res.status(403).json({ msg: "Not allowed to update this incident" });
    }

    incident.status = status;
    await incident.save();

    res.json({
      msg: "Status updated",
      incident,
    });
  } catch (error) {
    console.error("Error updating status:", error);
    res.status(500).json({ msg: "Server error", error: error.message });
  }
};


// Assign incident to engineer (admin)
export const assignIncident = async (req, res) => {
  try {
    const { engineerId } = req.body;

    const incident = await Incident.findById(req.params.id);
    if (!incident) return res.status(404).json({ msg: "Incident not found" });

    incident.assignedTo = engineerId;
    await incident.save();

    res.json({ msg: "Incident assigned", incident });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

export const uploadEvidence = async (req, res) => {
  try {
    const incident = await Incident.findById(req.params.id);
    if (!incident) {
      return res.status(404).json({ msg: "Incident not found" });
    }

    if (!req.file) {
      return res.status(400).json({ msg: "No file uploaded" });
    }

    const file = req.file;  // multer-storage-cloudinary file object

    // Create thumbnail (300x300)
    const thumbnail = cloudinary.url(file.public_id, {
      width: 300,
      height: 300,
      crop: "fill",
    });

    // Save into MongoDB
    incident.attachments.push({
      url: file.path,         // Cloudinary file URL
      public_id: file.filename, // Cloudinary public ID
      thumbnail: thumbnail,   // Auto-generated thumbnail
    });

    await incident.save();

    return res.status(200).json({
      msg: "Evidence uploaded successfully",
      url: file.path,
      public_id: file.filename,
      thumbnail,
    });

  } catch (err) {
    return res.status(500).json({
      msg: "Server error",
      error: err.message
    });
  }
};

export const deleteEvidence = async (req, res) => {
  try {
    const { incidentId, publicId } = req.params;

    const incident = await Incident.findById(incidentId);
    if (!incident) return res.status(404).json({ msg: "Incident not found" });

    // Delete from Cloudinary
    await cloudinary.uploader.destroy(publicId);

    // Delete from MongoDB
    incident.attachments = incident.attachments.filter(
      (f) => f.public_id !== publicId
    );

    await incident.save();

    res.status(200).json({ msg: "Evidence deleted successfully" });
  } catch (err) {
    res.status(500).json({ msg: "Server error", error: err.message });
  }
};


