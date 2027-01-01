const mongoose = require("mongoose");

const progressSchema = new mongoose.Schema({
    userId: { type: String, required: true },
    track: { type: String, enum: ["web dev", "data analysis"], required: true },
    taskId: { type: Number, required: true },
    status: { type: String, enum: ["Completed", "Not Started"], required: true }
}, { versionKey: false });

progressSchema.index({ userId: 1, track: 1, taskId: 1 }, { unique: true });

module.exports = mongoose.model("Progress", progressSchema, "progress");
