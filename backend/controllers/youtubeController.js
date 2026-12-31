const { searchGospel } = require("../services/youtubeService.js");

 async function searchYoutube(req, res) {
  try {
    const videos = await searchGospel(req.query.q);
    res.json(videos);
  } catch (error) {
    console.error(error.message);
    res.status(502).json({ message: "Impossible de contacter YouTube." });
  }
}

module.exports = { searchYoutube };