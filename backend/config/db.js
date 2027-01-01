const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const { randomUUID } = require("crypto");
const User = require("../models/usermodel");
const TaskTrack = require("../models/taskmodel");
const Progress = require("../models/progressmodel");
const Content = require("../models/contentmodel");
const seedData = require("../data/seeddata");

async function connectDB() {
    if (!process.env.MONGO_URI) {
        throw new Error("MONGO_URI is missing");
    }

    await mongoose.connect(process.env.MONGO_URI, { dbName: "amd_techbridge" });
    await Promise.all([User.init(), TaskTrack.init(), Progress.init(), Content.init()]);
    console.log("MongoDB connected successfully");
}

//
async function seedTasks() {
    for (const [track, tasks] of Object.entries(seedData.tasks)) {
        await TaskTrack.updateOne(
            { _id: track },
            { $setOnInsert: { tasks, nextId: Math.max(0, ...tasks.map(task => task.id)) } },
            { upsert: true, runValidators: true }
        );
    }
}

async function seedContent() {
    for (const key of ["roadmap", "challenges", "technologies"]) {
        await Content.updateOne(
            { _id: key },
            { $setOnInsert: { data: seedData[key] } },
            { upsert: true }
        );
    }
}

async function seedAdmin() {
    const email = process.env.ADMIN_EMAIL?.trim().toLowerCase();
    const password = process.env.ADMIN_PASSWORD;

    if (!email && !password) return;
    if (!email || !password || password.length < 8 || Buffer.byteLength(password) > 72) {
        throw new Error("Provide Email and Password (8+ characters)");
    }

    const existing = await User.findOne({ email }).lean();
    if (existing) {
        if (existing.role !== "admin") {
            throw new Error("Email already belongs to a non-admin account. Choose a different email.");
        }
        return;
    }

    await User.updateOne(
        { email },
        { $setOnInsert: {
            id: randomUUID(), name: "Admin", email,
            password: await bcrypt.hash(password, 10),
            track: "web dev", role: "admin"
        } },
        { upsert: true, runValidators: true }
    );
    console.log("Admin account initialized");
}

module.exports = { connectDB, seedTasks, seedContent, seedAdmin };
