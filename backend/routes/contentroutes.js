const express = require("express");
const { getContent } = require("../controllers/contentcontroller");

const router = express.Router();
router.get("/:key", getContent);

module.exports = router;
