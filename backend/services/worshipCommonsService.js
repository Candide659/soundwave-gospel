
const API_URL = 'https://api.churchapps.org';

const searchSongs = async (query) => {
  const response = await fetch(
    `${API_URL}/commons/songs?q=${encodeURIComponent(query)}`
  );

  if (!response.ok) {
    throw new Error('Erreur lors de la recherche WorshipCommons.');
  }

  return await response.json();
};


const getSongLyrics = async (songId) => {
  const response = await fetch(
    `${API_URL}/commons/songs/${songId}/lyrics`
  );

  if (!response.ok) {
    throw new Error('Erreur lors de la récupération des paroles.');
  }

  return await response.text();
};


module.exports = { searchSongs, getSongLyrics};

