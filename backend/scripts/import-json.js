require("dotenv").config({ path: require("path").join(__dirname, "../.env") });
const fs = require("fs");
const path = require("path");
const mongoose = require("mongoose");
const { connectDB, seedTasks } = require("../config/db");
const User = require("../models/usermodel");
const TaskTrack = require("../models/taskmodel");
const Progress = require("../models/progressmodel");

function readJSON(file, fallback) {
    const filename = path.join(__dirname, "..", file);
    return fs.existsSync(filename) ? JSON.parse(fs.readFileSync(filename, "utf8")) : fallback;
}

async function importData() {
    const users = readJSON("users.json", []);
    const progress = readJSON("progress.json", {});

    await connectDB();
    await seedTasks();

    let importedUsers = 0;
    let importedProgress = 0;

    for (const user of users) {
        const email = user.email.trim().toLowerCase();

        const existing = await User.findOne({ $or: [{ email }, { id: user.id }] }).lean();
        if (existing) {
            if (existing.email !== email || existing.id !== user.id) {
                throw new Error("A conflicting account already exists. Import stopped; existing accounts were not overwritten.");
            }
            continue;
        }
        await User.create({
            id: user.id, name: user.name, email,
            password: user.password, track: user.track, role: user.role
        });
        importedUsers++;
    }

    for (const [userId, tracks] of Object.entries(progress)) {
        if (!await User.exists({ id: userId })) continue;

        for (const [track, statuses] of Object.entries(tracks)) {
            const data = await TaskTrack.findById(track).lean();
            if (!data) continue;
            const taskIds = new Set(data.tasks.map(task => task.id));

            for (const [id, status] of Object.entries(statuses)) {
                const taskId = Number(id);
                if (!taskIds.has(taskId) || !["Completed", "Not Started"].includes(status)) continue;

                const result = await Progress.updateOne(
                    { userId, track, taskId },
                    { $setOnInsert: { status } },
                    { upsert: true, runValidators: true }
                );
                importedProgress += result.upsertedCount;
            }
        }
    }

    console.log(`Imported ${importedUsers} users and ${importedProgress} progress records.`);
}

importData()
    .catch(error => {
        console.error("Import failed:", error.message);
        process.exitCode = 1;
    })
    .finally(() => mongoose.disconnect());
