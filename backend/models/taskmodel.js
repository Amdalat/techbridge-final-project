const mongoose = require("mongoose");

const taskSchema = new mongoose.Schema({
    id: { type: Number, required: true },
    title: { type: String, required: true },
    description: { type: String, required: true },
    details: { type: String, required: true },
    skills: { type: String, required: true },
    status: { type: String, default: "Not Started" }
}, { _id: false, id: false });

const trackSchema = new mongoose.Schema({
    _id: { type: String, enum: ["web dev", "data analysis"] },
    nextId: { type: Number, required: true },
    tasks: [taskSchema]
}, { versionKey: false });

module.exports = mongoose.model("TaskTrack", trackSchema, "tasks");
