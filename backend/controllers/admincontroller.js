const TaskTrack = require("../models/taskmodel");
const Progress = require("../models/progressmodel");

function getTrack(req, res, next) {
    const track = req.query.track || "web dev";
    if (!["web dev", "data analysis"].includes(track)) {
        return res.status(400).json({ message: "Invalid track" });
    }
    req.track = track;
    next();
}

function getFields(body) {
    const fields = {};
    for (const key of ["title", "description", "details", "skills"]) {
        if (typeof body?.[key] !== "string" || !body[key].trim()) return null;
        fields[key] = body[key].trim();
    }
    return fields;
}

async function listTasks(req, res) {
    const data = await TaskTrack.findById(req.track).lean();
    res.json((data?.tasks || []).sort((a, b) => a.id - b.id));
}

async function createTask(req, res) {
    const fields = getFields(req.body);
    if (!fields) return res.status(400).json({ message: "All fields are required" });

    const data = await TaskTrack.findByIdAndUpdate(
        req.track, { $inc: { nextId: 1 } }, { returnDocument: "after" }
    );
    if (!data) return res.status(404).json({ message: "Track not found" });

    const task = { id: data.nextId, ...fields, status: "Not Started" };
    await TaskTrack.updateOne(
        { _id: req.track }, { $push: { tasks: task } }, { runValidators: true }
    );
    res.status(201).json(task);
}

async function updateTask(req, res) {
    const id = Number(req.params.id);
    const fields = getFields(req.body);
    if (!Number.isInteger(id)) return res.status(404).json({ message: "Task not found" });
    if (!fields) return res.status(400).json({ message: "All fields are required" });

    const updates = {};
    for (const [key, value] of Object.entries(fields)) {
        updates["tasks.$." + key] = value;
    }

    const data = await TaskTrack.findOneAndUpdate(
        { _id: req.track, "tasks.id": id },
        { $set: updates },
        { returnDocument: "after", runValidators: true }
    ).lean();

    if (!data) return res.status(404).json({ message: "Task not found" });
    res.json(data.tasks.find(task => task.id === id));
}

async function deleteTask(req, res) {
    const id = Number(req.params.id);
    if (!Number.isInteger(id)) return res.status(404).json({ message: "Task not found" });

    const result = await TaskTrack.updateOne(
        { _id: req.track, "tasks.id": id },
        { $pull: { tasks: { id } } }
    );

    if (!result.modifiedCount) return res.status(404).json({ message: "Task not found" });
    await Progress.deleteMany({ track: req.track, taskId: id });
    res.json({ message: "Task deleted successfully" });
}

module.exports = { getTrack, listTasks, createTask, updateTask, deleteTask };
