import mongoose from "mongoose";

const incidentSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    description: String,

    status: {
      type: String,
      enum: ["open", "in-progress", "resolved", "closed"],
      default: "open"
    },

    priority: {
      type: String,
      enum: ["low", "medium", "high", "critical"],
      default: "medium"
    },

    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true
    },

    assignedTo: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      default: null 
    },
    attachments: [
      {
        url: String,
        public_id: String,
        thumbnail: String,
      }
    ],
    
    tags: [String],
    attachments: [String]
  },
  { timestamps: true }
);

export default mongoose.model("Incident", incidentSchema);
