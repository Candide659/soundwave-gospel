
let artists = [
  { id: 1, name: 'Sinach' },
  { id: 2, name: 'John Newton' }
];

const getAllArtists = (req, res) => {
  res.json(artists);
};

const getArtistById = (req, res) => {
  const id = parseInt(req.params.id);

  const artist = artists.find(a => a.id === id);

  if (!artist) {
    return res.status(404).json({
      message: 'Artiste introuvable.'
    });
  }

  res.json(artist);
};

const addArtist = (req, res) => {
  const newArtist = {
    id: artists.length + 1,
    name: req.body.name
  };

  artists.push(newArtist);

  res.status(201).json({
    message: 'Artiste ajouté avec succès !',
    artist: newArtist
  });
};

const updateArtist = (req, res) => {
  const id = parseInt(req.params.id);

  const artist = artists.find(a => a.id === id);

  if (!artist) {
    return res.status(404).json({
      message: 'Artiste introuvable.'
    });
  }

  artist.name = req.body.name;

  res.json({
    message: 'Artiste modifié avec succès !',
    artist
  });
};

const deleteArtist = (req, res) => {
  const id = parseInt(req.params.id);

  const artistIndex = artists.findIndex(a => a.id === id);

  if (artistIndex === -1) {
    return res.status(404).json({
      message: 'Artiste introuvable.'
    });
  }

  artists.splice(artistIndex, 1);

  res.json({
    message: 'Artiste supprimé avec succès !'
  });
};

module.exports = {
  getAllArtists,
  getArtistById,
  addArtist,
  updateArtist,
  deleteArtist
};
