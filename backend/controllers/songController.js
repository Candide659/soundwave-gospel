const pool = require('../db');
const { searchSongs: searchWorshipSongs, getSongLyrics } = require('../services/worshipCommonsService');
const {
  searchArchiveSongs,
  getArchiveAudio,
  searchArchiveVideos,
  getArchiveVideo
} = require('../services/internetArchiveService');


const getAllSongs = async (req, res) => {
  try {
    const { rows } = await pool.query('SELECT * FROM songs ORDER BY id');
    res.json(rows);
  } catch (error) {
    console.error('Erreur base de données :', error);
    res.status(500).json({ message: 'Impossible de lire les chansons.' });
  }
};


const searchSongs = async (req, res) => {
  try {
    const query = req.query.q;

    if (!query) {
      return res.status(400).json({
        message: 'Veuillez préciser une recherche.'
      });
    }

    const results = await searchWorshipSongs(query);

    res.json(results);

  } catch (error) {
    console.error('Erreur WorshipCommons :', error);

    res.status(500).json({
      message: 'Erreur lors de la recherche des chansons.'
    });
  }
};



const getSongById = async (req, res) => {
  try {
    const { rows } = await pool.query('SELECT * FROM songs WHERE id = $1', [parseInt(req.params.id)]);
    if (!rows[0]) return res.status(404).json({ message: 'Chanson introuvable.' });
    res.json(rows[0]);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Impossible de lire la chanson.' });
  }
};


const getSongLyricsController = async (req, res) => {
  try {
    const lyrics = await getSongLyrics(req.params.id);

    res.type('text/plain').send(lyrics);

  } catch (error) {
    console.error('Erreur récupération paroles :', error);

    res.status(500).json({
      message: 'Impossible de récupérer les paroles.'
    });
  }
};


const searchArchiveSongsController = async (req, res) => {
  try {
    const query = req.query.q;

    // if (!query) {
    //   return res.status(400).json({
    //     message: 'Veuillez préciser une recherche.'
    //   });
    // }

    const results = await searchArchiveSongs(query);

    res.json(results);

  } catch (error) {
    console.error('Erreur Internet Archive :', error);

    res.status(500).json({
      message: 'Erreur lors de la recherche sur Internet Archive.'
    });
  }
};


const getArchiveAudioController = async (req, res) => {
  try {
    const identifier = req.params.identifier;

    if (!identifier) {
      return res.status(400).json({
        message: 'Veuillez fournir un identifiant.'
      });
    }

    const result = await getArchiveAudio(identifier);

    res.json(result);

  } catch (error) {
    console.error('Erreur récupération audio :', error);

    res.status(500).json({
      message: 'Impossible de récupérer les fichiers audio.'
    });
  }
};

const searchArchiveVideosController = async (req, res) => {
  try {
    const query = req.query.q;

    if (!query) {
      return res.status(400).json({ message: 'Veuillez préciser une recherche.' });
    }

    res.json(await searchArchiveVideos(query));
  } catch (error) {
    console.error('Erreur recherche vidéos :', error);
    res.status(500).json({ message: 'Erreur lors de la recherche de vidéos.' });
  }
};

const getArchiveVideoController = async (req, res) => {
  try {
    res.json(await getArchiveVideo(req.params.identifier));
  } catch (error) {
    console.error('Erreur récupération vidéo :', error);
    res.status(500).json({ message: 'Impossible de récupérer la vidéo.' });
  }
};

const addSong = async (req, res) => {
  const { title, artist } = req.body || {};

  if (!title || !artist) {
    return res.status(400).json({ message: 'Le titre et l\'artiste sont obligatoires.' });
  }

  try {
    const { rows } = await pool.query(
      'INSERT INTO songs (title, artist) VALUES ($1, $2) RETURNING *',
      [title, artist]
    );
    res.status(201).json({ message: 'Chanson ajoutée avec succès !', song: rows[0] });
  } catch (error) {
    console.error('Erreur ajout chanson :', error);
    res.status(500).json({ message: "Impossible d'ajouter la chanson." });
  }
};



const updateSong = async (req, res) => {
  try {
    const { title, artist } = req.body || {};
    if (!title || !artist) return res.status(400).json({ message: 'Titre et artiste obligatoires.' });

    const { rows } = await pool.query(
      'UPDATE songs SET title = $1, artist = $2 WHERE id = $3 RETURNING *',
      [title, artist, parseInt(req.params.id)]
    );
    if (!rows[0]) return res.status(404).json({ message: 'Chanson introuvable.' });
    res.json({ message: 'Chanson modifiée avec succès !', song: rows[0] });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Impossible de modifier la chanson.' });
  }
};


const deleteSong = async (req, res) => {
  try {
    const { rows } = await pool.query('DELETE FROM songs WHERE id = $1 RETURNING *', [parseInt(req.params.id)]);
    if (!rows[0]) return res.status(404).json({ message: 'Chanson introuvable.' });
    res.json({ message: 'Chanson supprimée avec succès !', song: rows[0] });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Impossible de supprimer la chanson.' });
  }
};


  

module.exports = {
  getAllSongs,
  getSongById,
   addSong,
   updateSong,
   deleteSong,
  searchSongs, 
  getSongLyricsController,
  searchArchiveSongsController,
  getArchiveAudioController,
  searchArchiveVideosController,
  getArchiveVideoController
};


