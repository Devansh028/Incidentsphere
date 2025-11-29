import Incident from "../models/Incident.js";
import User from "../models/User.js";

export const adminStats = async (req, res) => {
  try {
    const totalIncidents = await Incident.countDocuments();
    const openIncidents = await Incident.countDocuments({ status: "open" });
    const inProgress = await Incident.countDocuments({ status: "in-progress" });
    const resolved = await Incident.countDocuments({ status: "resolved" });

    const totalUsers = await User.countDocuments();
    const engineers = await User.countDocuments({ role: "engineer" });

    res.json({
      totalIncidents,
      openIncidents,
      inProgress,
      resolved,
      totalUsers,
      engineers
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
