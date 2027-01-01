const Content = require("../models/contentmodel");

async function getContent(req, res) {
    const key = req.params.key;
    if (!["challenges", "technologies", "roadmap"].includes(key)) {
        return res.status(404).json({ message: "Content not found" });
    }
    const content = await Content.findById(key).lean();
    if (!content) return res.status(404).json({ message: "Content not found" });
    res.json(content.data);
}

module.exports = { getContent };
