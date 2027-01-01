const mongoose = require("mongoose");

const contentSchema = new mongoose.Schema({
    _id: String,
    data: { type: mongoose.Schema.Types.Mixed, required: true }
}, { versionKey: false });

module.exports = mongoose.model("Content", contentSchema, "content");
