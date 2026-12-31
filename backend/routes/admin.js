const express = require('express');
const fs = require('fs');
const path = require('path');
const { authenticate, verifyAdmin } = require('../middleware/auth');

const router = express.Router();
const tasksPath = path.join(__dirname, '../data/tasks.json');
const progressPath = path.join(__dirname, '../progress.json');

router.use(authenticate, verifyAdmin);

function readTasks() {
    return JSON.parse(fs.readFileSync(tasksPath, 'utf8'));
}

function saveTasks(data) {
    fs.writeFileSync(tasksPath, JSON.stringify(data, null, 4));
}

function getTrack(req, res, next) {
    const track = req.query.track || 'web dev';
    const data = readTasks();

    if (!['web dev', 'data analysis'].includes(track)) {
        return res.status(400).json({ message: 'Invalid track' });
    }

    req.taskData = data;
    req.tasks = data[track];
    req.track = track;
    next();
}

function getFields(body) {
    const fields = {};
    for (const key of ['title', 'description', 'details', 'skills']) {
        if (typeof body?.[key] !== 'string' || !body[key].trim()) {
            return null;
        }
        fields[key] = body[key].trim();
    }
    return fields;
}

router.use(getTrack);

router.get('/tasks', (req, res) => {
    res.json(req.tasks);
});

router.post('/tasks', (req, res) => {
    const fields = getFields(req.body);
    if (!fields) return res.status(400).json({ message: 'All fields are required' });

    const id = Math.max(0, ...req.tasks.map(task => task.id)) + 1;
    const task = { id, ...fields, status: 'Not Started' };

    req.tasks.push(task);
    saveTasks(req.taskData);
    res.status(201).json(task);
});

router.put('/tasks/:id', (req, res) => {
    const task = req.tasks.find(task => task.id === Number(req.params.id));
    if (!task) return res.status(404).json({ message: 'Task not found' });

    const fields = getFields(req.body);
    if (!fields) return res.status(400).json({ message: 'All fields are required' });

    Object.assign(task, fields);
    saveTasks(req.taskData);
    res.json(task);
});

router.delete('/tasks/:id', (req, res) => {
    const index = req.tasks.findIndex(task => task.id === Number(req.params.id));
    if (index === -1) return res.status(404).json({ message: 'Task not found' });

    const id = req.tasks[index].id;

    const progress = JSON.parse(fs.readFileSync(progressPath, 'utf8'));
    for (const user of Object.values(progress)) {
        if (user[req.track]) delete user[req.track][id];
    }
    fs.writeFileSync(progressPath, JSON.stringify(progress, null, 4));

    req.tasks.splice(index, 1);
    saveTasks(req.taskData);
    res.json({ message: 'Task deleted successfully' });
});

module.exports = router;
