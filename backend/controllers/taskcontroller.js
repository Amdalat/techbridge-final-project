const TaskTrack = require("../models/taskmodel");
const Progress = require("../models/progressmodel");

const startDate = "2026-12-03";
const taskDays = [1, 4, 8, 11, 15, 19, 22, 26];

function getCurrentTask() {
    const start = new Date(startDate + "T00:00:00");
    const today = new Date();

    const startUTC = Date.UTC(
        start.getFullYear(), start.getMonth(), start.getDate()
    );
    const todayUTC = Date.UTC(
        today.getFullYear(), today.getMonth(), today.getDate()
    );

    const currentDay = Math.floor((todayUTC - startUTC) / 86400000) + 1;
    let currentTask = null;

    if (currentDay >= 1 && currentDay <= 30) {
        taskDays.forEach((day, index) => {
            if (day <= currentDay) currentTask = index + 1;
        });
    }

    return currentTask;
}

// get track and intern progress
async function getTasks(req) {
    const track = req.query.track || req.user.track;
    const currentTask = getCurrentTask();
    const data = await TaskTrack.findById(track).lean();
    const progress = await Progress.find({ userId: req.user.id, track }).lean();
    const completed = new Set(progress.filter(item => item.status === "Completed").map(item => item.taskId));

    return (data?.tasks || []).sort((a, b) => a.id - b.id).map(task => ({
        ...task,
        status: completed.has(task.id)
            ? "Completed"
            : task.id === currentTask
                ? "In Progress"
                : "Not Started"
    }));
}

async function listTasks(req, res) {
    res.json(await getTasks(req));
}

async function viewTask(req, res) {
    const task = (await getTasks(req)).find(task => task.id === Number(req.params.id));
    if (!task) return res.status(404).json({ message: "Task not found" });
    res.json(task);
}

async function updateTask(req, res) {
    const task = (await getTasks(req)).find(task => task.id === Number(req.params.id));
    const { status } = req.body || {};
    if (!task) return res.status(404).json({ message: "Task not found" });
    if (!["Completed", "Not Started"].includes(status)) {
        return res.status(400).json({ message: "Invalid status" });
    }

    const id = req.user.id;
    const track = req.query.track || req.user.track;

    await Progress.updateOne(
        { userId: id, track, taskId: task.id },
        { $set: { status } },
        { upsert: true, runValidators: true }
    );

    const updatedTask = (await getTasks(req)).find(item => item.id === task.id);
    if (!updatedTask) return res.status(404).json({ message: "Task not found" });
    res.json(updatedTask);
}

module.exports = { listTasks, viewTask, updateTask };
