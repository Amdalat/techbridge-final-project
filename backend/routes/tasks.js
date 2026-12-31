const express = require("express");
const fs = require("fs");
const path = require("path");
const { authenticate } = require("../middleware/auth");

const router = express.Router();

const tasksPath = path.join(__dirname, "../data/tasks.json");
const progressPath = path.join(__dirname, "../progress.json");

router.use(authenticate);

const startDate = "2026-12-03";
const taskDays = [1, 4, 8, 11, 15, 19, 22, 26];

function getCurrentTask() {
    const start = new Date(startDate + "T00:00:00");
    const today = new Date();

    const startUTC = Date.UTC(
        start.getFullYear(),
        start.getMonth(),
        start.getDate()
    );

    const todayUTC = Date.UTC(
        today.getFullYear(),
        today.getMonth(),
        today.getDate()
    );

    const currentDay =
        Math.floor((todayUTC - startUTC) / 86400000) + 1;

    let currentTask = null;

    if (currentDay >= 1 && currentDay <= 30) {
        taskDays.forEach((day, index) => {
            if (day <= currentDay) {
                currentTask = index + 1;
            }
        });
    }

    return currentTask;
}

// read intern progress
function readProgress() {
    return JSON.parse(
        fs.readFileSync(progressPath, "utf8")
    );
}

// get tasks
function getTasks(req) {
    const taskData = JSON.parse(
        fs.readFileSync(tasksPath, "utf8")
    );

    const track = req.user.track;
    const currentTask = getCurrentTask();

    const progress =
        readProgress()[req.user.id]?.[track] || {};

    return taskData[track].map(task => ({
        ...task,
        status: progress[task.id] === "Completed"
            ? "Completed"
            : task.id === currentTask
                ? "In Progress"
                : "Not Started"
    }));
}


router.get("/", (req, res) => {
    res.json(getTasks(req));
});

// get task
router.get("/:id", (req, res) => {
    const task = getTasks(req).find(task => {
        return task.id === Number(req.params.id);
    });

    if (!task) {
        return res.status(404).json({
            message: "Task not found"
        });
    }

    res.json(task);
});

// update intern progress
router.put("/:id", (req, res) => {
    const task = getTasks(req).find(task => {
        return task.id === Number(req.params.id);
    });

    const { status } = req.body || {};

    if (!task) {
        return res.status(404).json({
            message: "Task not found"
        });
    }

    if (!["Completed", "Not Started"].includes(status)) {
        return res.status(400).json({
            message: "Invalid status"
        });
    }

    const progress = readProgress();
    const { id, track } = req.user;

    progress[id] ||= {};
    progress[id][track] ||= {};
    progress[id][track][task.id] = status;

    fs.writeFileSync(
        progressPath,
        JSON.stringify(progress, null, 4)
    );

    const updatedTask = getTasks(req).find(task => {
        return task.id === Number(req.params.id);
    });

    res.json(updatedTask);
});

module.exports = router;