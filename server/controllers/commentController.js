import Comment from "../models/Comment.js";
import Incident from "../models/Incident.js";


export const addComment = async (req, res) => {
  try {
    const { incidentId } = req.params;
    const { text } = req.body;

    const incident = await Incident.findById(incidentId);
    if (!incident) {
      return res.status(404).json({ msg: "Incident not found" });
    }


    const comment = await Comment.create({
      text,
      incident: incidentId,
      author: req.user.id   
    });

    res.json({
      msg: "Comment added",
      comment,
    });

  } catch (err) {
    console.error("Add comment error:", err);
    res.status(500).json({
      msg: "Server error",
      error: err.message,
    });
  }
};


export const getCommentsForIncident = async (req, res) => {
  try {
    const { incidentId } = req.params;

    const comments = await Comment.find({ incident: incidentId })
      .populate("author", "name email role")
      .sort({ createdAt: 1 });

    return res.status(200).json({ comments });
  } catch (err) {
    console.error("Get comments error:", err);
    return res.status(500).json({ msg: "Server error", error: err.message });
  }
};
