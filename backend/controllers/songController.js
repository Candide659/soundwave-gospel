const { searchSongs: searchWorshipSongs, getSongLyrics } = require('../services/worshipCommonsService');
const {
  searchArchiveSongs,
  getArchiveAudio
} = require('../services/internetArchiveService');
let songs = [
  {
    id: 1,
    title: 'Amazing Grace',
    artist: 'John Newton'
  },
  {
    id: 2,
    title: 'Way Maker',
    artist: 'Sinach'
  }
];

const getAllSongs = (req, res) => {
  res.json(songs);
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



const getSongById = (req, res) => {
  const id = parseInt(req.params.id);

  const song = songs.find(song => song.id === id);

  if (!song) {
    return res.status(404).json({
      message: 'Chanson introuvable.'
    });
  }

  res.json(song);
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

    if (!query) {
      return res.status(400).json({
        message: 'Veuillez préciser une recherche.'
      });
    }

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

const addSong = (req, res) => {
   console.log('Content-Type :', req.headers['content-type']);
   console.log('Body reçu :', req.body);

  const newSong = {
    id: songs.length + 1,
    title: req.body.title,
    artist: req.body.artist
  };

  songs.push(newSong);

  res.status(201).json({
    message: 'Chanson ajoutée avec succès !',
    song: newSong
  });
};

const updateSong = (req, res) => {
  const id = parseInt(req.params.id);

  const song = songs.find(song => song.id === id);

  if (!song) {
    return res.status(404).json({
      message: 'Chanson introuvable.'
    });
  }

  song.title = req.body.title;
  song.artist = req.body.artist;

  res.json({
    message: 'Chanson modifiée avec succès !',
    song
  });
};


const deleteSong = (req, res) => {
  const id = parseInt(req.params.id);

  const songIndex = songs.findIndex(song => song.id === id);

  if (songIndex === -1) {
    return res.status(404).json({
      message: 'Chanson introuvable.'
    });
  }

  const deletedSong = songs.splice(songIndex, 1);

  res.json({
    message: 'Chanson supprimée avec succès !',
    song: deletedSong[0]
  });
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
  getArchiveAudioController
};


