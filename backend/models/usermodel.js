const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
    id: { type: String, required: true, unique: true },
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    track: { type: String, enum: ["web dev", "data analysis"], required: true },
    role: { type: String, enum: ["intern", "admin"], default: "intern" }
}, { id: false, versionKey: false });

module.exports = mongoose.model("User", userSchema);
