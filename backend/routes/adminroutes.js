const express = require("express");
const { authenticate, verifyAdmin } = require("../middlewares/validate");
const { getTrack, listTasks, createTask, updateTask, deleteTask } = require("../controllers/admincontroller");

const router = express.Router();

router.use(authenticate, verifyAdmin, getTrack);

router.get("/tasks", listTasks);
router.post("/tasks", createTask);
router.put("/tasks/:id", updateTask);
router.delete("/tasks/:id", deleteTask);

module.exports = router;
