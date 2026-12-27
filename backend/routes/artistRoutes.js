const express = require('express');
const { getAllArtists, getArtistById, addArtist, updateArtist, deleteArtist } = require('../controllers/artistController');

const router = express.Router();

router.get('/', getAllArtists);
router.get('/:id', getArtistById);
router.post('/', addArtist);
router.put('/:id', updateArtist);
router.delete('/:id', deleteArtist);


module.exports = router;