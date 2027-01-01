const express = require("express");
const { authenticate } = require("../middlewares/validate");
const { listTasks, viewTask, updateTask } = require("../controllers/taskcontroller");

const router = express.Router();

router.use(authenticate);
router.use((req, res, next) => {
    const track = req.query.track || req.user.track;
    if (!["web dev", "data analysis"].includes(track)) {
        return res.status(404).json({ message: "Track not found" });
    }
    next();
});

router.get("/", listTasks);
router.get("/:id", viewTask);
router.put("/:id", updateTask);

module.exports = router;
