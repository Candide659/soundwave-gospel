const express = require("express");
const { searchYoutube } = require("../controllers/youtubeController.js");

const router = express.Router();

router.get("/search", searchYoutube);

module.exports = router;