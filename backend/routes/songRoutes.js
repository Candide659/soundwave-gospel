const express = require('express');
const router = express.Router();

const { getAllSongs, getSongById, searchSongs, getSongLyricsController, addSong, updateSong, deleteSong, searchArchiveSongsController, getArchiveAudioController } = require('../controllers/songController');

router.get('/', getAllSongs);

// Recherche WorshipCommons
router.get('/search', searchSongs);
router.get('/:id/lyrics', getSongLyricsController);

// Recherche Internet Archive
router.get('/archive/search', searchArchiveSongsController);

// Récupération des fichiers audio Internet Archive
router.get('/archive/:identifier/audio', getArchiveAudioController);

router.get('/:id', getSongById);


router.post('/', addSong);
router.put('/:id', updateSong);
router.delete('/:id', deleteSong);

module.exports = router;